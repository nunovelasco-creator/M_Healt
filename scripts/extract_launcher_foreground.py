"""Extract only the existing launcher foreground artwork; remove the plate and external glow."""
from PIL import Image
from pathlib import Path
import math,sys
src=Image.open(sys.argv[1]).convert('RGBA')
assert src.size==(140,140)
mask=Image.new('RGBA',(140,140))
for y in range(140):
    for x in range(140):
        r,g,b,a=src.getpixel((x,y))
        peak=max(r,g,b)
        chroma=peak-min(r,g,b)
        # Keep the heart/ECG instrument and original wordmark, not the outer tile or stripes.
        core=((x-71)/49)**2+((y-55)/41)**2<=1 and y>=17 and y<=94
        word=19<=x<=123 and 94<=y<=114
        if not (core or word): continue
        low=105 if core else 100
        if core and x<42 and y<36: low=175
        if core and chroma>55 and b<100 and r<150: continue
        strength=max(0,min(1,(peak-low)/(225-low)))
        alpha=round(a*strength)
        if alpha>10: mask.putpixel((x,y),(r,g,b,alpha))
bounds=mask.getbbox()
assert bounds
fg=mask.crop(bounds)
fg.thumbnail((104,104),Image.Resampling.LANCZOS)
out=Image.new('RGBA',(140,140),(0,0,0,0))
out.alpha_composite(fg,((140-fg.width)//2,(140-fg.height)//2))
a=out.getchannel('A')
box=a.getbbox()
assert box and box[0]>=17 and box[1]>=17 and box[2]<=123 and box[3]<=123
assert sum(v>0 for v in a.getdata())<140*140*0.42
assert sum(v>160 for v in a.getdata())>180
out.save(sys.argv[2],optimize=True)
print('Launcher foreground only, real alpha, no opaque plate, 17px minimum clear margin:',box)
