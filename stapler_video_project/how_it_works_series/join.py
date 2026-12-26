import sys
from PIL import Image
im=[Image.open(f'test_{v}_sheet.jpg') for v in sys.argv[2:]];s=Image.new('RGB',(2160,sum(i.height for i in im)));y=0
for i in im: s.paste(i,(0,y));y+=i.height
s.save(sys.argv[1])
