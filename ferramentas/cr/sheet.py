import sys
from PIL import Image
n=sys.argv[2:];c=2;im=[Image.open('shots/%s.png'%x).convert('RGB').crop((0,0,1120,630)) for x in n];w,h=im[0].size;W,H=(980,551)
o=Image.new('RGB',(W*c,H*((len(n)+c-1)//c)))
for i,x in enumerate(im):o.paste(x.resize((W,H)),((i%c)*W,(i//c)*H))
o.save('shots/%s.png'%sys.argv[1])
