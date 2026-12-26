"""python render.py lock test 1.8 9.7  -> still pictures (test_lock_*.jpg)
python render.py lock full           -> How_a_lock_works.mp4
Topics: see the list T below. Add --cpu if the GPU gives an error or a blank picture."""
import sys, base64, subprocess, time, pathlib
from playwright.sync_api import sync_playwright
from sound import make
H = pathlib.Path(__file__).resolve().parent; FPS = 30; a = [x for x in sys.argv[1:] if x != '--cpu']
T = dict(lock='a_lock', engine='a_car_engine', brake='a_disc_brake', pump='a_soap_pump', motor='an_electric_motor', bearing='a_ball_bearing', ratchet='a_ratchet_wrench', pulley='a_pulley', hydraulic='a_hydraulic_jack',
    carjack='a_car_jack', shock='a_shock_absorber', clutch='a_car_clutch', steering='car_steering', jet='a_jet_engine', steam='a_steam_engine', toilet='a_toilet_tank', spray='a_spray_can', speaker='a_loudspeaker',
    doorbell='a_doorbell', combo='a_combination_lock', umbrella='an_umbrella', elevator='an_elevator', dryer='a_hair_dryer', fridge='a_refrigerator')
NAME = {k: f'How_{x}_works' for k, x in T.items()} | {'gears': 'How_gears_work'}
if len(a) < 2 or a[0] not in NAME: sys.exit(__doc__)
v = a[0]; subprocess.run(['node', 'node_modules/esbuild/bin/esbuild', v+'.js', '--bundle', '--minify', '--log-level=warning', f'--outfile=b_{v}.js'], cwd=H, check=True)
flags = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] if '--cpu' in sys.argv else ['--enable-gpu', '--use-angle='+{'win32': 'd3d11', 'darwin': 'metal'}.get(sys.platform, 'vulkan')]
with sync_playwright() as p:
    b = p.chromium.launch(channel='chromium', args=flags+['--ignore-gpu-blocklist']); g = b.new_page(); g.on('pageerror', lambda e: print('ERROR', e, flush=True)); g.on('console', lambda m: m.type == 'error' and print('LOG', m.text[:300], flush=True))
    g.goto((H/'index.html').as_uri()+'?'+v); g.wait_for_function('window.ready', timeout=30000)
    shot = lambda t: base64.b64decode(g.evaluate('t=>grab(t)', t).split(',')[1])
    if a[1] == 'test':
        for t in map(float, a[2:]): (H/f'test_{v}_{t:05.2f}.jpg').write_bytes(shot(t))
    else:
        dur = g.evaluate('DUR'); make(g.evaluate('EVENTS'), dur, H/f'{v}.wav'); n = int(FPS*dur); s = time.time()
        x = subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-i',f'{v}.wav','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','17','-preset','veryfast','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-af','volume=-8dB' if v == 'speaker' else 'volume=0dB','-c:a','aac','-b:a','160k','-movflags','+faststart',NAME[v]+'.mp4'], stdin=subprocess.PIPE, cwd=H)
        for i in range(n): x.stdin.write(shot(i/FPS))
        x.stdin.close(); print(v, 'done' if x.wait() == 0 else 'FAILED', n, 'frames', f'{time.time()-s:.0f}s')
    b.close()
