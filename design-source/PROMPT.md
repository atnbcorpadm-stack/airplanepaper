# Prompt → fill spec

The geometry of the 16 quadrants (A–P) is **fixed and baked** into `quadrants.py`
(traced from the crease sheets `8.png` = nose, `7.png` = body). To "skin" the plane
you only ever produce one thing: a **fill spec** JSON. Paste the prompt below into any
LLM (Claude/ChatGPT), give it a theme, and it returns the JSON. Then render it.

## Workflow

```bash
# 1. (optional) see the quadrant catalog the model should reason over
python design-source/quadrants.py brief

# 2. get a fill spec from an LLM using the prompt below + your theme
#    -> save it as my-theme.json

# 3. bake it onto the two sheets + a print-ready PDF
python design-source/quadrants.py render my-theme.json my-theme.pdf
```

## The prompt (paste this, then add your theme)

> You are skinning a paper airplane. The plane is built from one sheet divided into
> 16 lettered quadrants, **A–P**. I will give you a THEME; you output **only** a JSON
> "fill spec" that paints each quadrant.
>
> **Hard rules**
> - Output JSON only. No prose.
> - The plane is left–right symmetric. Only specify ONE quadrant of each mirror pair;
>   set `"auto_mirror": true` and the twin is filled automatically (mirrored).
>   Pairs: A·F, B·E, C·D, G·J, H·I, K·P, L·O, M·N.
> - Quadrants on the **nose sheet (8)** are the front: A–F (nose tip + wingtips) and
>   K–P (the wings). Quadrants on the **body sheet (7)**: G–J (the belly/sides).
> - Keep it readable when small: nose pieces (A–F) and center strips (M·N) are tiny —
>   use solids or bold patterns there, not fine detail.
>
> **Each quadrant entry is one of:**
> - `{"type":"solid","color":"#rrggbb"}`
> - `{"type":"pattern","pattern":NAME,"colors":["#base","#mid","#accent"]}`
>   NAME ∈ stripes · dots · chevron · grid · diamonds · waves · triangles · scales
> - `{"type":"gradient","colors":["#a","#b"],"angle":DEG}`
> - `{"type":"image","src":"art/FILE.png"}`   ← only if I gave you image files
>
> **Shape of the answer**
> ```json
> {
>   "title": "<theme name>",
>   "auto_mirror": true,
>   "show_letters": false,
>   "quadrants": {
>     "C": { ... }, "B": { ... }, "A": { ... }, "D": { ... },
>     "L": { ... }, "K": { ... }, "M": { ... },
>     "H": { ... }, "G": { ... }
>   }
> }
> ```
> (That's one quadrant per mirror pair = 9 entries: C,B,A,D on the nose tip/wingtips,
> L,K,M on the wings, H,G on the body. Their twins D→… auto-fill.)
>
> THEME: **<<describe your theme here — e.g. "Brazilian flag", "make it look like a koi fish", "vaporwave sunset">>**

## Quadrant reference (what each letter is)

| Pair | Letters | Sheet | Where it lands |
|------|---------|-------|----------------|
| nose flap   | C · D | 8 | top of the nose, both sides of the tip |
| wingtip     | B · E | 8 | outer leading edge |
| wingtip sm. | A · F | 8 | the small folded tips (tiny) |
| wing strip  | K · P | 8 | thin outer edge of each wing |
| wing panel  | L · O | 8 | the big wing faces |
| center strip| M · N | 8 | thin keel strips at the centerline (tiny) |
| side strip  | G · J | 7 | thin sides of the belly |
| belly panel | H · I | 7 | the big belly faces |

`show_letters:false` hides the A–P labels in the output (for a clean final skin);
keep it `true` while you're checking placement.
