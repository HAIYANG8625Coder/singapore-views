from PIL import Image, ImageDraw
from collections import deque
im=Image.open("design/lion/lion-expressions.png").convert("RGB").crop((0,0,640,544)); w,h=im.size; p=im.load(); bg=p[3,3]
d=lambda c:max(abs(c[i]-bg[i]) for i in range(3))
def flood(seeds,ok):
    seen=set(); q=deque(seeds)
    while q:
        x,y=q.popleft()
        if (x,y) in seen or not(0<=x<w and 0<=y<h) or not ok(p[x,y]): continue
        seen.add((x,y)); q.extend(((x+1,y),(x-1,y),(x,y+1),(x,y-1)))
    return seen
out=flood([(0,0),(w-1,0),(0,h-1),(w-1,h-1)],lambda c:d(c)<=38)
# keep only the component containing the nose: drops the motion lines
keep=set(); q=deque([(390,290)])
while q:
    x,y=q.popleft()
    if (x,y) in keep or (x,y) in out or not(0<=x<w and 0<=y<h): continue
    keep.add((x,y)); q.extend(((x+1,y),(x-1,y),(x,y+1),(x,y-1)))
CREAM=(255,233,199)
a=Image.new("L",(w,h),0); A=a.load()
for x,y in keep: A[x,y]=255
for x,y in out:
    if any((x+i,y+j) in keep for i in(-1,0,1) for j in(-1,0,1)): A[x,y]=min(255,int(255*d(p[x,y])/60))
cut=im.convert("RGBA"); cut.putalpha(a)
def tile(size,box,round_):
    x0,y0,n=box; t=Image.new("RGBA",(n,n),CREAM+(255,)); t.alpha_composite(Image.new("RGBA",(n,n)))
    t.paste(cut,(-x0,-y0),cut); t=t.resize((size*4,size*4),Image.LANCZOS)
    if round_:
        m=Image.new("L",t.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,size*4-1,size*4-1),radius=int(size*4*.22),fill=255); t.putalpha(m)
    return t.resize((size,size),Image.LANCZOS)
big=(112,-56,526); small=(128,-6,494)
tile(512,big,False).convert("RGB").save("icon-512.png",optimize=True); tile(192,big,False).convert("RGB").save("icon-192.png",optimize=True)
tile(180,big,False).convert("RGB").save("apple-touch-icon.png",optimize=True)
tile(32,small,True).save("favicon-32.png",optimize=True); tile(96,small,True).save("favicon-96.png",optimize=True)
