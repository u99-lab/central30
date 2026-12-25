import sys
from PIL import Image
fs=sys.argv[2:]; n=len(fs); c=min(4,n); r=(n+c-1)//c; S=480
im=Image.new('RGB',(c*S,r*S))
for i,f in enumerate(fs): im.paste(Image.open(f).convert('RGB').resize((S,S),Image.LANCZOS),((i%c)*S,(i//c)*S))
im.save(sys.argv[1])
