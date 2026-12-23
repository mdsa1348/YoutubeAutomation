"""python render.py test 1.8 9.7 13.0   -> still pictures at those seconds
python render.py full                -> How_a_stapler_works.mp4
Add --cpu if the GPU gives an error or a blank picture."""
import sys, base64, subprocess, time, pathlib
from playwright.sync_api import sync_playwright
here = pathlib.Path(__file__).resolve().parent
args = [a for a in sys.argv[1:] if a != '--cpu']
if not args: sys.exit(__doc__)
if '--cpu' in sys.argv: flags = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
else: flags = ['--enable-gpu', '--use-angle=' + {'win32': 'd3d11', 'darwin': 'metal'}.get(sys.platform, 'vulkan')]
FPS, DUR = 30, 18.5
with sync_playwright() as p:
    b = p.chromium.launch(channel='chromium', args=flags + ['--ignore-gpu-blocklist'])
    g = b.new_page(); g.on('pageerror', lambda e: print('ERROR', e))
    g.goto((here / 'index.html').as_uri()); g.wait_for_function('window.ready')
    print('Drawing with:', g.evaluate("()=>{const c=document.createElement('canvas').getContext('webgl2');const e=c.getExtension('WEBGL_debug_renderer_info');return e?c.getParameter(e.UNMASKED_RENDERER_WEBGL):'unknown'}"))
    shot = lambda t: base64.b64decode(g.evaluate('t=>grab(t)', t).split(',')[1])
    if args[0] == 'test':
        for t in map(float, args[1:] or ['1.8']):
            (here / f'test_{t:05.2f}.jpg').write_bytes(shot(t)); print('saved', t)
    else:
        subprocess.run([sys.executable, 'sound.py'], cwd=here, check=True)
        x = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', 'a.wav',
            '-c:v', 'libx264', '-crf', '17', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', 'How_a_stapler_works.mp4'], stdin=subprocess.PIPE, cwd=here)
        n = int(FPS * DUR); a = time.time()
        for i in range(n):
            x.stdin.write(shot(i / FPS))
            if i % 30 == 0: print(f'{i}/{n} frames, {time.time()-a:.0f}s', flush=True)
        x.stdin.close(); print('done' if x.wait() == 0 else 'ffmpeg failed')
    b.close()
