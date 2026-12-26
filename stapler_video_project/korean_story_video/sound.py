"""Voices (Edge neural TTS, needs internet), effects and music -> a.wav + data.js"""
import asyncio, json, pathlib, subprocess, hashlib
import numpy as np, edge_tts
H = pathlib.Path(__file__).resolve().parent; SR = 44100; FPS = 30
S = json.loads((H/'story.json').read_text(encoding='utf-8')); C = H/'cache'; C.mkdir(exist_ok=True)
rng = np.random.default_rng(3)

async def say(who, text):
    v = S['voices'][who]; k = hashlib.md5(json.dumps([v, text]).encode()).hexdigest()[:12]
    mp3, meta = C/f'{k}.mp3', C/f'{k}.json'
    if not meta.exists():
        audio, marks = b'', []
        async for c in edge_tts.Communicate(text, v['voice'], rate=v['rate'], pitch=v['pitch'], boundary='WordBoundary').stream():
            if c['type'] == 'audio': audio += c['data']
            elif c['type'] == 'WordBoundary': marks.append([c['offset']/1e7, c['text']])
        mp3.write_bytes(audio); meta.write_text(json.dumps(marks, ensure_ascii=False), encoding='utf-8')
    raw = subprocess.run(['ffmpeg','-v','error','-i',str(mp3),'-f','f32le','-ac','1','-ar',str(SR),'-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32).copy(); on = np.where(abs(x) > .012)[0]
    a, b = max(0, on[0]-900), min(len(x), on[-1]+3000)
    x = x[a:b]; x *= .8/abs(x).max(); x[-1500:] *= np.linspace(1, 0, 1500)
    return x, [[max(0, m-a/SR), w] for m, w in json.loads(meta.read_text(encoding='utf-8'))]

async def voices():
    jobs = [say(l['who'], ' '.join(w[1] for w in l['words'])) for l in S['lines']] + [say(S['card']['who'], S['card']['speak'])]
    return await asyncio.gather(*jobs)
V = asyncio.run(voices())

t = 0; out = []
for l, (x, marks) in zip(S['lines'], V):
    d = len(x)/SR; st = t+l['pre']; on = []; clean = lambda s: ''.join(c for c in s if c.isalnum())
    full = ''.join(clean(w[1]) for w in l['words']); pos = 0; tab = []
    for m, w in marks:
        i = full.find(clean(w), pos)
        if i >= 0: tab.append((i, m)); pos = i+len(clean(w))
    n = 0
    for w in l['words']:                     # start time of each word on the card
        hit = [m for i, m in tab if i == n]
        on.append(round(st + (hit[0] if hit else d*n/max(1, len(full))), 3)); n += len(clean(w[1]))
    on[0] = round(st, 3); out.append(dict(t0=round(t, 3), s=round(st, 3), e=round(st+d, 3), on=on, **l)); t = st+d+l['post']; out[-1]['t1'] = round(t, 3)
story = t; total = story+S['card']['seconds']+S['outro']['seconds']; N = int(total*SR)+SR//2
voice = np.zeros(N); fx = np.zeros(N); mus = np.zeros(N)
def put(b, x, at, g=1.):
    i = int(at*SR); x = x[:max(0, N-i)]; b[i:i+len(x)] += x*g
for l, (x, _) in zip(out, V): put(voice, x, l['s'])
put(voice, V[-1][0], story+1.6)

T = lambda d: np.arange(int(d*SR))/SR
def bell(f, d=.6): x = T(d); return (np.sin(2*np.pi*f*x)+.35*np.sin(4*np.pi*f*x))*np.exp(-x*7/d)
def slide(a, b, d): x = T(d); f = a*(b/a)**(x/d); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*x/d)
def noise(d, k): n = rng.normal(size=int(d*SR)); n = np.convolve(n, np.ones(k)/k, 'same'); return n/abs(n).max()
s = lambda i: out[i]['s']; b0 = lambda i: out[i]['t0']
put(fx, bell(1320, .5), 0, .25)
for i in range(1, len(out)): put(fx, slide(500, 800, .07), b0(i), .07)
put(fx, bell(1760, .4), s(5)+.3, .2); put(fx, slide(300, 180, .12), s(5)+.55, .3)
for k in range(5): put(fx, noise(.07, 9)*np.exp(-T(.07)*40), b0(7)+.5+k*.24, .3)
w = noise(1.7, 30); put(fx, w*np.sin(np.pi*np.linspace(0, 1, len(w)))**.6, s(7)+.35, .5); put(fx, slide(250, 1500, .6), s(7)-.4, .16)
put(fx, bell(2100, .3), s(9)+1.0, .22); put(fx, bell(110, 1.1), s(10), .5); put(fx, bell(116, 1.1), s(10), .4)
for k, f in enumerate((1047, 1319, 1568, 2093)): put(fx, bell(f, .5), s(11)-.1+k*.07, .16)
for k in range(5): put(fx, slide(240, 420, .11), b0(12)+.35+k*.28, .3)
for k, f in enumerate((784, 988, 1175)): put(fx, bell(f, .4), s(14)+k*.07, .16)
put(fx, slide(700, 160, .5), out[15]['e']+.15, .25)
for k, f in enumerate((784, 1047)): put(fx, bell(f, .7), story+k*.12, .22)
for k, f in enumerate((523, 659, 784, 1047)): put(fx, bell(f, .8), story+S['card']['seconds']+k*.12, .2)
beat = .3; mel = [523,0,659,784,0,659,587,0,523,0,587,659,0,587,440,0, 440,0,523,659,0,523,587,0,494,0,587,784,0,659,587,0]
for i in range(int(total/beat)):
    f = mel[i % 32]
    if f: put(mus, bell(f, .45), i*beat, .5)
    if i % 4 == 0: put(mus, bell([131, 110, 110, 98][(i//8) % 4], .8), i*beat, .7)
g = np.ones(N)                               # drop music for the shock, duck under speech
i0, i1 = int((s(7)-.5)*SR), int(b0(8)*SR); g[i0:i1] = .15; i0, i1 = int(b0(10)*SR), int(b0(11)*SR); g[i0:i1] = 0
env = np.convolve(abs(voice[::100]), np.ones(120)/120, 'same'); env = np.interp(np.arange(N), np.arange(len(env))*100, env)
g *= 1/(1+9*env); g = np.interp(np.arange(N), np.arange(0, N, 2000), g[::2000])
mix = voice+fx*.7+mus*.13*g; n = int(total*SR); mix = np.tanh(mix[:n]*1.05); mix[-SR:] *= np.linspace(1, 0, SR)
(mix*.85*32767).astype('<i2').tofile(H/'a.raw')
subprocess.run(['ffmpeg','-y','-v','error','-f','s16le','-ar',str(SR),'-ac','1','-i','a.raw','a.wav'], cwd=H, check=True); (H/'a.raw').unlink()
h = SR//FPS; amp = [round(float(min(1, 5*np.sqrt(np.mean(voice[i*h:(i+1)*h]**2)))), 2) for i in range(int(total*FPS)+1)]
D = {**{k: S[k] for k in ('brand','title','footer','card','outro','output')}, 'lines': out, 'story': round(story, 3), 'total': round(total, 3), 'amp': amp}
(H/'data.js').write_text('window.DATA='+json.dumps(D, ensure_ascii=False), encoding='utf-8')
if __name__ == '__main__':
    print('total', round(total, 2))
    for l in out: print(l['t0'], l['s'], l['e'], l['on'], ' '.join(w[1] for w in l['words']))
