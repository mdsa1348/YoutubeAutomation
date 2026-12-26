"""python sheet.py 03_factory -> test_sheet.jpg with one picture per line (sound.py must have run)"""
import json, subprocess, sys, pathlib
from PIL import Image
R = pathlib.Path(__file__).resolve().parent; e = sys.argv[1]; H = R/e; L = json.loads((H/'data.js').read_text(encoding='utf-8')[12:])['lines']
for f in H.glob('test_*.jpg'): f.unlink()
subprocess.run([sys.executable, str(R/'render.py'), e, 'shots'] + [f"{l['s']+.55*(l['e']-l['s']):.2f}" for l in L] + [f"{L[-1]['e']+1.2:.2f}"], check=True)
f = sorted(H.glob('test_*.jpg')); s = Image.new('RGB', (2240, 1520))
for i, p in enumerate(f): s.paste(Image.open(p).crop((60, 340, 1020, 1500)).resize((310, 375)), ((i % 7)*320, (i//7)*380))
s.crop((0, 0, 2240, 380*((len(f)-1)//7+1))).save(H/'test_sheet.jpg')
