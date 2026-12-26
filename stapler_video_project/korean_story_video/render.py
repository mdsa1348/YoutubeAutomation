"""python render.py sound          -> voices, effects and music (after editing story.json)
python render.py test 1.8 9.7   -> still pictures at those seconds (test_*.jpg)
python render.py full           -> finished mp4"""
import sys, json, base64, subprocess, time, pathlib
from playwright.sync_api import sync_playwright
H = pathlib.Path(__file__).resolve().parent; FPS = 30; JOBS = 3
def page(p):
    b = p.chromium.launch(); g = b.new_page(); g.on('pageerror', lambda e: print('ERROR', e, flush=True))
    g.goto((H/'index.html').as_uri()); g.wait_for_function('window.ready'); return b, g
shot = lambda g, t: base64.b64decode(g.evaluate('t=>grab(t)', t).split(',')[1])
cmd = sys.argv[1] if len(sys.argv) > 1 else sys.exit(__doc__)
if cmd == 'sound': subprocess.run([sys.executable, '-X', 'utf8', 'sound.py'], cwd=H, check=True)
elif cmd == 'test' and len(sys.argv) > 5:
    ps = [subprocess.Popen([sys.executable, __file__, 'shots', *sys.argv[2+k::JOBS]], cwd=H) for k in range(JOBS)]
    sys.exit(any([q.wait() for q in ps]))
elif cmd in ('test', 'shots'):
    with sync_playwright() as p:
        b, g = page(p)
        for t in map(float, sys.argv[2:]): (H/f'test_{t:05.2f}.jpg').write_bytes(shot(g, t))
        b.close()
elif cmd == 'part':
    k, a, z = map(int, sys.argv[2:])
    x = subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-threads','1','-crf','18','-preset','veryfast','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',f'part{k}.mp4'], stdin=subprocess.PIPE, cwd=H)
    with sync_playwright() as p:
        b, g = page(p)
        for i in range(a, z): x.stdin.write(shot(g, i/FPS))
        b.close()
    x.stdin.close(); sys.exit(x.wait())
elif cmd == 'full':
    D = json.loads((H/'data.js').read_text(encoding='utf-8')[12:]); n = int(D['total']*FPS); c = [n*k//JOBS for k in range(JOBS+1)]; t = time.time()
    ps = [subprocess.Popen([sys.executable, __file__, 'part', str(k), str(c[k]), str(c[k+1])], cwd=H) for k in range(JOBS)]
    if any([q.wait() for q in ps]): sys.exit('a part failed')
    (H/'parts.txt').write_text(''.join(f"file 'part{k}.mp4'\n" for k in range(JOBS)))
    subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-i','parts.txt','-i','a.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',D['output']], cwd=H, check=True)
    for k in range(JOBS): (H/f'part{k}.mp4').unlink()
    (H/'parts.txt').unlink(); print(f"{D['output']}: {n} frames in {time.time()-t:.0f}s")
