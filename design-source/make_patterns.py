#!/usr/bin/env python
"""
Quadrant pattern filler.
Takes the hand-traced crease diagrams (7.png = body/back face, 8.png = nose/front face)
and fills every enclosed quadrant with a 'cool' pattern, keeping the exact crease
geometry: original black fold-lines AND letters are preserved on top of the fill,
and left<->right mirror quadrants get the same pattern (mirrored).

Output: pattern-7.png, pattern-8.png, and a 2-page quadrant-patterns.pdf (US Letter).
"""
import numpy as np
from PIL import Image
from scipy import ndimage

HERE = "C:/Users/serve/OneDrive/Desktop/Paper Air Plane/design-source/"
OUT  = "C:/Users/serve/OneDrive/Desktop/Paper Air Plane/"
CENTER_X = 772  # vertical centerline of the sheet (px)

# ---- curated palettes: (light base, mid, saturated accent) ----
GREEN = [('#e3f6ee','#8fdcc1','#16b582'), ('#e8f4e0','#aedd8e','#54a83a'),
         ('#dff4ec','#7fd6bd','#0e9c78'), ('#ecf5dd','#c4dd86','#7aa830')]
BLUE  = [('#e1ebfc','#9bb8f1','#2f6bdc'), ('#e6e4fb','#ada3ec','#5a4ad0'),
         ('#def0fb','#8cc6ee','#1f8ecc'), ('#ece2fb','#c2a0ec','#8a3ad0')]

def hx(c): return np.array([int(c[1:3],16),int(c[3:5],16),int(c[5:7],16)],np.float32)

# ---- raster pattern generators: f(X,Y, base,mid,acc) -> HxWx3 uint8 ----
def p_stripes(X,Y,b,m,a):
    t=((X+Y)//26)%3
    img=np.where(t[...,None]==0,b, np.where(t[...,None]==1,m,a))
    return img
def p_dots(X,Y,b,m,a):
    img=np.tile(b,X.shape+(1,)).astype(np.float32)
    for (ox,oy,col) in [(0,0,a),(15,15,m)]:
        d=np.hypot((X-ox)%30-15,(Y-oy)%30-15)
        img=np.where((d<6.5)[...,None],col,img)
    return img
def p_chevron(X,Y,b,m,a):
    period=30; zig=np.abs(((X)%period)-period/2)
    band=((Y - zig)//11)%2
    return np.where(band[...,None]==0,b,a)
def p_grid(X,Y,b,m,a):
    gx=(X%34<5); gy=(Y%34<5)
    img=np.tile(b,X.shape+(1,)).astype(np.float32)
    img=np.where((gx|gy)[...,None],a,img)
    img=np.where((gx&gy)[...,None],m,img)
    return img
def p_diamonds(X,Y,b,m,a):
    d=(np.abs((X%40)-20)+np.abs((Y%40)-20))
    img=np.where((np.abs(d-20)<4)[...,None],a,np.tile(b,X.shape+(1,)).astype(np.float32))
    img=np.where((d<5)[...,None],m,img)
    return img
def p_waves(X,Y,b,m,a):
    w=np.sin(X/13.0)*8
    band=((Y - w)//12)%2
    img=np.where(band[...,None]==0,b,a)
    band2=((Y-w-6)//12)%2
    return img
def p_triangles(X,Y,b,m,a):
    cx=(X%44); cy=(Y%44)
    upper=(cx+cy<44)
    img=np.where(upper[...,None],a,m)
    edge=(np.abs(cx+cy-44)<4)|(cx<3)|(cy<3)
    img=np.where(edge[...,None],b,img)
    return img
def p_scales(X,Y,b,m,a):
    R=22; col=(X//R); row=(Y//R)
    ox=np.where(row%2==0,0,R//2)
    d=np.hypot((X+ox)%R-R/2,(Y%R))
    img=np.where((d<R*0.55)[...,None],b,a)
    ring=np.abs(d-R*0.55)<3
    img=np.where(ring[...,None],m,img)
    return img

PATTERNS=[p_stripes,p_chevron,p_dots,p_triangles,p_scales,p_waves,p_diamonds,p_grid]

def regions_of(gray, extra_seeds=()):
    """Return (region-label map, black mask, region dicts). Only cells that
    contain a hand-written letter (or an extra seed) are kept -> the A..P
    quadrants. extra_seeds covers letters that merge into a fold-line."""
    black = gray < 110
    H,W = black.shape
    lbl,n = ndimage.label(black)
    sizes = ndimage.sum(np.ones_like(lbl),lbl,range(1,n+1))
    wall = np.zeros_like(black); letters=[]
    for i,s in enumerate(sizes,1):
        comp=(lbl==i)
        if s>1500:                       # long fold-lines -> walls
            wall |= comp
        elif 80<s<1500:                  # small blobs -> candidate letters
            ys,xs=np.where(comp)
            h=ys.max()-ys.min(); w=xs.max()-xs.min()
            if 14<h<70 and 2<w<70:       # letter-sized (incl. thin 'I')
                letters.append((xs.mean(),ys.mean()))
    # page edge is also a wall (so border cells close)
    wall[:3]=wall[-3:]=True; wall[:,:3]=wall[:,-3:]=True
    free = ~wall
    rlbl,rn = ndimage.label(free)
    # which region holds each letter / seed -> that region is a real quadrant
    keep={}
    for (lx,ly) in list(letters)+list(extra_seeds):
        v=rlbl[int(ly),int(lx)]
        if v>0: keep[v]=keep.get(v,0)+1
    regs=[]
    for i in keep:
        ys,xs=np.where(rlbl==i)
        regs.append(dict(id=i,cx=xs.mean(),cy=ys.mean(),
                         x0=xs.min(),x1=xs.max(),y0=ys.min(),y1=ys.max(),area=len(xs)))
    return rlbl,black,regs

def fill_image(path,out_png,extra_seeds=()):
    im=Image.open(path).convert('L'); gray=np.array(im); Hh,Ww=gray.shape
    rlbl,black,regs=regions_of(gray,extra_seeds)
    # pair regions by mirror about CENTER_X
    byid={r['id']:r for r in regs}
    def region_at(x,y):
        if 0<=y<Hh and 0<=x<Ww:
            v=rlbl[int(y),int(x)]
            return v if v in byid else None
        return None
    pair={}
    for r in regs:
        mx=2*CENTER_X-r['cx']
        twin=region_at(mx,r['cy'])
        if twin and twin!=r['id']: pair[r['id']]=twin
    # assign pattern+palette per mirror-pair (stable order: by |cx-center| then cy)
    order=sorted(regs,key=lambda r:(round(min(r['cx'],2*CENTER_X-r['cx'])), round(r['cy'])))
    assigned={}; gi=bi=pi=0
    for r in order:
        if r['id'] in assigned: continue
        is_strip = (r['y1']-r['y0'])>650          # tall -> wing/belly strip
        # nose/front sheet (8): strips are blue; body sheet (7): strips green. Detect by filename.
        blueface = ('8.png' in path) and is_strip
        pal_set = BLUE if blueface else GREEN
        pal = pal_set[(bi if blueface else gi)%len(pal_set)]
        pat = PATTERNS[pi%len(PATTERNS)]
        if blueface: bi+=1
        else: gi+=1
        pi+=1
        assigned[r['id']]=(pat,pal)
        tw=pair.get(r['id'])
        if tw and tw not in assigned: assigned[tw]=(pat,pal)  # twin shares (mirrored via X)

    # build output: start white, paint patterns, then stamp original black on top
    Y,X=np.mgrid[0:Hh,0:Ww]
    out=np.full((Hh,Ww,3),255,np.float32)
    for r in regs:
        pat,pal=assigned[r['id']]
        b,m,a=hx(pal[0]),hx(pal[1]),hx(pal[2])
        # mirror the pattern coordinate for right-of-centre pieces so pairs match
        Xs = X if r['cx']<=CENTER_X else (2*CENTER_X - X)
        tile=pat(Xs,Y,b,m,a)
        mask=(rlbl==r['id'])
        out[mask]=tile[mask]
    out[black]=[20,24,30]                # original fold-lines + letters on top
    Image.fromarray(out.astype(np.uint8)).save(out_png)
    print('wrote',out_png,'regions:',len(regs),'pairs:',len(pair)//2)
    return out_png

if __name__=='__main__':
    # A & F letters merge into fold-lines -> give explicit seeds for those tips
    p7=fill_image(HERE+'7.png',OUT+'pattern-7.png')
    p8=fill_image(HERE+'8.png',OUT+'pattern-8.png',extra_seeds=[(40,1245),(1505,1245)])
    # 2-page PDF, US Letter @ native res
    imgs=[Image.open(OUT+'pattern-8.png').convert('RGB'),
          Image.open(OUT+'pattern-7.png').convert('RGB')]
    imgs[0].save(OUT+'quadrant-patterns.pdf',save_all=True,append_images=[imgs[1]],
                 resolution=180.0,title='Paper Airplane Quadrant Patterns')
    print('wrote',OUT+'quadrant-patterns.pdf')
