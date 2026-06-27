#!/usr/bin/env python
"""
quadrants.py  —  promptable paper-airplane skin baker.

Two stages, cleanly separated:

  1) GEOMETRY (baked, fixed): the A..P quadrants are traced from the hand-drawn
     crease sheets 8.png (nose) and 7.png (body). Each quadrant is found by
     seeding a flood-fill at the known letter position, so every region is
     NAMED. This never needs to change.

  2) FILL (data-driven, promptable): a JSON "fill spec" says what to paint into
     each quadrant — a named pattern, a solid colour, a gradient, or an external
     image. An LLM can produce this JSON from a plain-English theme.

CLI:
  python quadrants.py brief                 # print the quadrant catalog (paste into a prompt)
  python quadrants.py render spec.json out.pdf
  python quadrants.py render spec.json      # -> quadrant-patterns.pdf
  python quadrants.py demo                  # render fillspec.example.json
"""
import sys, json, os
import numpy as np
from PIL import Image
from scipy import ndimage

HERE = os.path.dirname(os.path.abspath(__file__)) + "/"
OUT  = os.path.abspath(HERE + "..") + "/"
CENTER_X = 772

# ---------- BAKED GEOMETRY: letter -> seed point inside its quadrant ----------
SHEETS = {
    "8": {"src": "8.png", "letters": {
        "A": (1505,1245), "B": (1461,1103), "C": (1055,963), "D": (505,973),
        "E": (86,1087),  "F": (40,1245),
        "K": (50,1669), "L": (382,1674), "M": (717,1669),
        "N": (835,1669), "O": (1173,1669), "P": (1484,1664)}},
    "7": {"src": "7.png", "letters": {
        "G": (44,1646), "H": (386,1645), "I": (1107,1645), "J": (1503,1650)}},
}
PAGE_ORDER = ["8", "7"]                       # nose page first, then body
TWIN = {"A":"F","F":"A","B":"E","E":"B","C":"D","D":"C","G":"J","J":"G",
        "H":"I","I":"H","K":"P","P":"K","L":"O","O":"L","M":"N","N":"M"}
FACE = {**{c:"green" for c in "ABCDEFGHIJ"}, **{c:"blue" for c in "KLMNOP"}}
ROLE = {"A":"wingtip (small)","F":"wingtip (small)","B":"wingtip","E":"wingtip",
        "C":"nose flap","D":"nose flap","G":"side strip","J":"side strip",
        "H":"belly panel","I":"belly panel","K":"wing strip","P":"wing strip",
        "L":"wing panel","O":"wing panel","M":"center strip","N":"center strip"}

def hx(c):
    c=c.lstrip("#"); return np.array([int(c[0:2],16),int(c[2:4],16),int(c[4:6],16)],np.float32)

# ---------------- pattern generators: f(X,Y, base,mid,acc) -> HxWx3 ----------------
def p_stripes(X,Y,b,m,a):
    t=((X+Y)//26)%3; return np.where(t[...,None]==0,b,np.where(t[...,None]==1,m,a))
def p_dots(X,Y,b,m,a):
    img=np.tile(b,X.shape+(1,)).astype(np.float32)
    for ox,oy,col in [(0,0,a),(15,15,m)]:
        d=np.hypot((X-ox)%30-15,(Y-oy)%30-15); img=np.where((d<6.5)[...,None],col,img)
    return img
def p_chevron(X,Y,b,m,a):
    zig=np.abs((X%30)-15); band=((Y-zig)//11)%2; return np.where(band[...,None]==0,b,a)
def p_grid(X,Y,b,m,a):
    gx=X%34<5; gy=Y%34<5; img=np.tile(b,X.shape+(1,)).astype(np.float32)
    img=np.where((gx|gy)[...,None],a,img); return np.where((gx&gy)[...,None],m,img)
def p_diamonds(X,Y,b,m,a):
    d=np.abs((X%40)-20)+np.abs((Y%40)-20)
    img=np.where((np.abs(d-20)<4)[...,None],a,np.tile(b,X.shape+(1,)).astype(np.float32))
    return np.where((d<5)[...,None],m,img)
def p_waves(X,Y,b,m,a):
    w=np.sin(X/13.0)*8; band=((Y-w)//12)%2; return np.where(band[...,None]==0,b,a)
def p_triangles(X,Y,b,m,a):
    cx=X%44; cy=Y%44; img=np.where((cx+cy<44)[...,None],a,m)
    edge=(np.abs(cx+cy-44)<4)|(cx<3)|(cy<3); return np.where(edge[...,None],b,img)
def p_scales(X,Y,b,m,a):
    R=22; row=Y//R; ox=np.where(row%2==0,0,R//2)
    d=np.hypot((X+ox)%R-R/2,Y%R); img=np.where((d<R*0.55)[...,None],b,a)
    return np.where((np.abs(d-R*0.55)<3)[...,None],m,img)
PATTERNS={"stripes":p_stripes,"dots":p_dots,"chevron":p_chevron,"grid":p_grid,
          "diamonds":p_diamonds,"waves":p_waves,"triangles":p_triangles,"scales":p_scales}

# ---------------- geometry ----------------
def bake(sheet):
    """Return (gray, black_mask, {letter: bool mask}) for one sheet."""
    meta=SHEETS[sheet]
    gray=np.array(Image.open(HERE+meta["src"]).convert("L")); black=gray<110
    lbl,n=ndimage.label(black)
    sizes=ndimage.sum(np.ones_like(lbl),lbl,range(1,n+1))
    wall=np.zeros_like(black)
    for i,s in enumerate(sizes,1):
        if s>1500: wall|=(lbl==i)
    wall[:3]=wall[-3:]=True; wall[:,:3]=wall[:,-3:]=True
    rlbl,_=ndimage.label(~wall)
    masks={}
    for letter,(x,y) in meta["letters"].items():
        rid=rlbl[y,x]
        masks[letter]=(rlbl==rid) if rid>0 else np.zeros_like(black)
    return gray,black,masks

def catalog():
    out={}
    for sheet in PAGE_ORDER:
        _,_,masks=bake(sheet)
        for letter,mask in masks.items():
            ys,xs=np.where(mask)
            out[letter]=dict(sheet=sheet,face=FACE[letter],twin=TWIN[letter],role=ROLE[letter],
                             bbox=[int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())],
                             area=int(mask.sum()))
    return out

# ---------------- fill one quadrant from a spec entry ----------------
def render_fill(entry, mask, X, Y, mirror):
    """Return HxWx3 float layer for the masked region per the spec entry."""
    t=entry.get("type","pattern")
    if t=="solid":
        col=hx(entry.get("color","#cccccc")); return np.tile(col,mask.shape+(1,))
    if t=="gradient":
        cols=[hx(c) for c in entry.get("colors",["#ffffff","#000000"])]
        ang=np.deg2rad(entry.get("angle",0)); g=(np.cos(ang)*X+np.sin(ang)*Y).astype(np.float32)
        ys,xs=np.where(mask); lo,hi=g[ys,xs].min(),g[ys,xs].max(); tt=np.clip((g-lo)/(hi-lo+1e-6),0,1)
        return cols[0]*(1-tt[...,None])+cols[1]*tt[...,None]
    if t=="image":
        ys,xs=np.where(mask); x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max()
        bw,bh=x1-x0+1,y1-y0+1
        im=Image.open(entry["src"]).convert("RGB")
        if mirror: im=im.transpose(Image.FLIP_LEFT_RIGHT)
        iw,ih=im.size; s=max(bw/iw,bh/ih)               # cover
        im=im.resize((max(1,int(iw*s)),max(1,int(ih*s))))
        iw,ih=im.size; im=im.crop(((iw-bw)//2,(ih-bh)//2,(iw-bw)//2+bw,(ih-bh)//2+bh))
        layer=np.full(mask.shape+(3,),255,np.float32); layer[y0:y1+1,x0:x1+1]=np.array(im,np.float32)
        return layer
    # default: pattern
    fn=PATTERNS.get(entry.get("pattern","stripes"),p_stripes)
    cols=entry.get("colors",["#e3f6ee","#8fdcc1","#16b582"])
    while len(cols)<3: cols=cols+[cols[-1]]
    b,m,a=hx(cols[0]),hx(cols[1]),hx(cols[2])
    Xs=(2*CENTER_X-X) if mirror else X
    return fn(Xs,Y,b,m,a)

def render(spec, out_pdf):
    auto=spec.get("auto_mirror",True)
    quads=spec.get("quadrants",{})
    show_letters=spec.get("show_letters",True)
    pages=[]
    for sheet in PAGE_ORDER:
        gray,black,masks=bake(sheet); Hh,Ww=gray.shape
        Y,X=np.mgrid[0:Hh,0:Ww]
        out=np.full((Hh,Ww,3),255,np.float32)
        for letter,mask in masks.items():
            entry=quads.get(letter)
            mirror_self = masks_centroid_x(mask)>CENTER_X
            if entry is None and auto:                  # inherit from twin (mirrored)
                tw=TWIN[letter]
                if tw in quads: entry=quads[tw]
            if entry is None: continue
            layer=render_fill(entry,mask,X,Y,mirror=mirror_self)
            out[mask]=layer[mask]
        if show_letters:
            out[black]=[20,24,30]
        else:                                            # keep only fold-lines, drop letters
            big=fold_lines_only(gray); out[big]=[20,24,30]
        img=Image.fromarray(out.astype(np.uint8))
        png=OUT+f"pattern-{sheet}.png"; img.save(png); print("wrote",png)
        pages.append(img.convert("RGB"))
    pages[0].save(out_pdf,save_all=True,append_images=pages[1:],resolution=180.0,
                  title="Paper Airplane Quadrant Skin")
    print("wrote",out_pdf)

def masks_centroid_x(mask):
    xs=np.where(mask.any(0))[0]; return xs.mean() if len(xs) else CENTER_X

def fold_lines_only(gray):
    black=gray<110; lbl,n=ndimage.label(black)
    sizes=ndimage.sum(np.ones_like(lbl),lbl,range(1,n+1))
    keep=np.zeros_like(black)
    for i,s in enumerate(sizes,1):
        if s>1500: keep|=(lbl==i)
    return keep

# ---------------- colorways + random skins (for the easy wizard) ----------------
import random as _rnd
THEMES = {
    "ocean":  [["#e1ebfc","#9bb8f1","#2f6bdc"],["#def0fb","#8cc6ee","#1f8ecc"],["#e6e4fb","#ada3ec","#5a4ad0"]],
    "forest": [["#e3f6ee","#8fdcc1","#16b582"],["#ecf5dd","#c4dd86","#7aa830"],["#e8f4e0","#aedd8e","#54a83a"]],
    "sunset": [["#ffe7c2","#ff9e6b","#ff5e62"],["#ffd6e0","#ff8fb1","#e23e7a"],["#fff0c2","#ffcf5e","#ff8a3d"]],
    "candy":  [["#ffe3f3","#ff9ad5","#ff4fa3"],["#e6e0ff","#b39bff","#7a4fff"],["#d9fbef","#7fe6c4","#1fc99b"]],
    "earth":  [["#efe6d6","#cbb189","#8a6d3b"],["#e7ead6","#b6c08a","#6e7d3a"],["#efe0d0","#cfa07a","#9b5b3a"]],
    "mono":   [["#f0f0f0","#b8b8b8","#3a3a3a"],["#eaeaea","#9a9a9a","#222222"],["#f4f4f4","#cccccc","#555555"]],
    "neon":   [["#10131a","#28e0c8","#ff2bd1"],["#10131a","#ffe600","#00e5ff"],["#10131a","#7CFF00","#ff007a"]],
}
PAIR_REPS = ["A","B","C","G","H","K","L","M"]   # one quadrant per mirror pair

def random_spec(theme=None, seed=None):
    if seed is not None: _rnd.seed(seed)
    theme = theme if theme in THEMES else _rnd.choice(list(THEMES))
    pals, pats = THEMES[theme], list(PATTERNS)
    quads={}
    for q in PAIR_REPS:
        quads[q]={"type":"pattern","pattern":_rnd.choice(pats),"colors":_rnd.choice(pals)}
    return {"title":f"{theme} skin","auto_mirror":True,"show_letters":False,"quadrants":quads}

def _open(path):
    try:
        if os.name=="nt": os.startfile(path)            # noqa
        elif sys.platform=="darwin": os.system(f'open "{path}"')
        else: os.system(f'xdg-open "{path}"')
    except Exception: pass

def wizard():
    print("\n  ======================================")
    print("     PAPER AIRPLANE SKIN MAKER")
    print("  ======================================\n")
    out = OUT+"my-skin.pdf"
    while True:
        print("What do you want to do?")
        print("   1) Surprise me  (random cool patterns)")
        print("   2) Pick a colour theme")
        print("   3) Use a spec file I made (JSON from ChatGPT/Claude)")
        print("   q) Quit")
        c = input("\n  Choose 1/2/3/q: ").strip().lower()
        if c=="q": print("  Bye!"); return
        if c=="1":
            spec=random_spec()
        elif c=="2":
            names=list(THEMES)
            print("\n  Themes: "+"  ".join(f"{i+1}){n}" for i,n in enumerate(names)))
            t=input("  Pick a number (or name): ").strip().lower()
            if t.isdigit() and 1<=int(t)<=len(names): t=names[int(t)-1]
            spec=random_spec(theme=t)
        elif c=="3":
            f=input("  Path to your .json file: ").strip().strip('"')
            if not os.path.exists(f): print("  Can't find that file.\n"); continue
            spec=json.load(open(f))
        else:
            print("  ?\n"); continue
        render(spec, out)
        _open(out)
        print(f"\n  [done] Made '{spec.get('title','skin')}'  ->  {out}  (opening it now)\n")
        again=input("  Make another? Enter = yes,  q = quit: ").strip().lower()
        if again=="q": print("  Bye!"); return
        print()

# ---------------- CLI ----------------
if __name__=="__main__":
    cmd=sys.argv[1] if len(sys.argv)>1 else "wizard"
    if cmd=="wizard":
        wizard()
    elif cmd=="brief":
        print(json.dumps({"patterns":list(PATTERNS),"quadrants":catalog()},indent=2))
    elif cmd=="random":
        theme=sys.argv[2] if len(sys.argv)>2 else None
        render(random_spec(theme), OUT+"my-skin.pdf"); _open(OUT+"my-skin.pdf")
    elif cmd=="render":
        spec=json.load(open(sys.argv[2]))
        out=sys.argv[3] if len(sys.argv)>3 else OUT+"quadrant-patterns.pdf"
        render(spec,out); _open(out)
    elif cmd=="demo":
        render(json.load(open(HERE+"fillspec.example.json")),OUT+"quadrant-patterns.pdf")
    else:
        print(__doc__)
