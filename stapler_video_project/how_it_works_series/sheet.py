import sys, subprocess, glob, pathlib
from PIL import Image
H = pathlib.Path(__file__).resolve().parent; v = sys.argv[1]
for f in H.glob(f'test_{v}_*.jpg'): f.unlink()
subprocess.run([sys.executable, str(H/'render.py'), v, 'test', *sys.argv[2:]], check=True)
f = sorted(H.glob(f'test_{v}_*.jpg')); s = Image.new('RGB', (2160, 410*((len(f)+2)//3)))
for i, p in enumerate(f): s.paste(Image.open(p).resize((715, 402)), ((i % 3)*720, i//3*410))
s.save(H/f'test_{v}_sheet.jpg')
