"""python sound.py 03_factory  -> reads story.txt; writes a.wav and data.js in that folder (voices need internet)"""
import asyncio, json, pathlib, subprocess, hashlib, sys
import numpy as np, edge_tts
H = pathlib.Path(__file__).resolve().parent; E = H/sys.argv[1]; C = H/'cache'; C.mkdir(exist_ok=True)
SR = 44100; FPS = 30; rng = np.random.default_rng(3)
head, body = (E/'story.txt').read_text(encoding='utf-8').split('---\n'); VO = {}; tune = 0; lines = []
cut = lambda s, d: [x.strip() for x in s.split(d)]
for h in head.strip().splitlines():
    k, v = h.split(':', 1)
    if k.startswith('voice'): VO[k[-1]] = dict(zip(('voice', 'rate', 'pitch'), v.split()))
    elif k == 'tune': tune = int(v)
    elif k == 'card': card = dict(zip(('who', 'speak', 'q', 'a', 'note', 'ko', 'pron', 'bn', 'sum'), cut(v, '|')), seconds=6, tag='ভিডিওর উদাহরণ')
for b in body.strip().splitlines():
    p = cut(b, '|'); w, pre, post = p[0].split()
    words = [cut(x, '=') for x in cut(p[2], ';')]; assert all(len(x) == 3 for x in words), b
    lines.append(dict(who=w, pre=float(pre), post=float(post), bn=p[1], words=words, sfx=[x.split() for x in cut(p[3], ';')] if len(p) > 3 else []))
outro = dict(seconds=4, line='প্রতিদিন সহজ কোরিয়ান', cta='ফলো করুন, ভিডিওটি সেভ করে রাখুন')

async def say(who, text, gate):
    v = VO[who]; k = hashlib.md5(json.dumps([v, text]).encode()).hexdigest()[:12]; mp3, meta = C/f'{k}.mp3', C/f'{k}.json'
    async with gate:
        for go in range(4):
            if meta.exists(): break
            try:
                audio, marks = b'', []
                async for c in edge_tts.Communicate(text, v['voice'], rate=v['rate'], pitch=v['pitch'], boundary='WordBoundary').stream():
                    if c['type'] == 'audio': audio += c['data']
                    elif c['type'] == 'WordBoundary': marks.append([c['offset']/1e7, c['text']])
                mp3.write_bytes(audio); meta.write_text(json.dumps(marks, ensure_ascii=False), encoding='utf-8')
            except Exception:
                if go == 3: raise
                await asyncio.sleep(2)
    raw = subprocess.run(['ffmpeg','-v','error','-i',str(mp3),'-f','f32le','-ac','1','-ar',str(SR),'-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32).copy(); on = np.where(abs(x) > .012)[0]; a, b = max(0, on[0]-900), min(len(x), on[-1]+3000)
    x = x[a:b]; x *= .8/abs(x).max(); x[-1500:] *= np.linspace(1, 0, 1500)
    return x, [[max(0, m-a/SR), w] for m, w in json.loads(meta.read_text(encoding='utf-8'))]
async def voices():
    g = asyncio.Semaphore(4)
    return await asyncio.gather(*[say(l['who'], ' '.join(w[1] for w in l['words']), g) for l in lines], say(card['who'], card['speak'], g))
V = asyncio.run(voices())

t = 0; out = []; clean = lambda s: ''.join(c for c in s if c.isalnum())
for l, (x, marks) in zip(lines, V):
    d = len(x)/SR; st = t+l['pre']; full = ''.join(clean(w[1]) for w in l['words']); pos = n = 0; tab = {}; on = []
    for m, w in marks:
        i = full.find(clean(w), pos)
        if i >= 0: tab[i] = m; pos = i+len(clean(w))
    for w in l['words']: on.append(round(float(st+tab.get(n, d*n/max(1, len(full)))), 3)); n += len(clean(w[1]))
    on[0] = round(st, 3); out.append(dict(l, t0=round(t, 3), s=round(st, 3), e=round(st+d, 3), on=on)); t = st+d+l['post']; out[-1]['t1'] = round(t, 3)
story = t; total = story+card['seconds']+outro['seconds']; N = int(total*SR)+SR; voice, fx, mus = np.zeros(N), np.zeros(N), np.zeros(N)
def put(b, x, at, g=1.): i = max(0, int(at*SR)); x = x[:max(0, N-i)]; b[i:i+len(x)] += x*g
for l, (x, _) in zip(out, V): put(voice, x, l['s'])
put(voice, V[-1][0], story+1.6)
T = lambda d: np.arange(int(d*SR))/SR
def bell(f, d=.6): x = T(d); return (np.sin(2*np.pi*f*x)+.35*np.sin(4*np.pi*f*x))*np.exp(-x*7/d)
def slide(a, b, d): x = T(d); return np.sin(2*np.pi*np.cumsum(a*(b/a)**(x/d))/SR)*np.sin(np.pi*x/d)
def noise(d, k): n = np.convolve(rng.normal(size=int(d*SR)), np.ones(k)/k, 'same'); return n/abs(n).max()
def tones(fs, gap, d, g): return lambda a: [put(fx, bell(f, d), a+k*gap, g) for k, f in enumerate(fs)]
FX = dict(tada=tones((784, 988, 1175, 1568), .07, .45, .16), chime=tones((1047, 1568), .1, .5, .18), shock=lambda a: [put(fx, bell(f, 1.1), a, .4) for f in (110, 116)],
    sad=tones((392, 370, 349, 330), .3, .7, .28), doorbell=tones((1319, 1047), .32, .9, .3), cash=tones((2093, 2637), .06, .35, .16), pop=lambda a: put(fx, slide(400, 900, .09), a, .4),
    slide=lambda a: put(fx, slide(1200, 250, .45), a, .22), buzz=lambda a: put(fx, np.sign(np.sin(2*np.pi*140*T(.45))), a, .12), tick=lambda a: [put(fx, noise(.03, 4)*np.exp(-T(.03)*120), a+k*.14, .4) for k in range(4)],
    bell=lambda a: [put(fx, bell(1500+90*(k % 2), .16), a+k*.07, .16) for k in range(9)], steps=lambda a: [put(fx, noise(.05, 25)*np.exp(-T(.05)*50), a+k*.13, .4) for k in range(6)],
    growl=lambda a: put(fx, slide(70, 120, .8)*(1+.7*np.sin(2*np.pi*17*T(.8))), a, .35), snore=lambda a: put(fx, slide(75, 120, .6)*(1+.8*np.sign(np.sin(2*np.pi*28*T(.6)))), a, .22),
    door=lambda a: put(fx, slide(320, 620, .5)*(1+.6*np.sin(2*np.pi*40*T(.5))), a, .12), cluck=lambda a: [put(fx, slide(700, 1100 if k < 3 else 1700, .07 if k < 3 else .2), a+k*.13, .28) for k in range(4)])
for i, l in enumerate(out):
    if i: put(fx, slide(500, 800, .07), l['t0'], .06)
    for n, ref, d in l['sfx']: FX[n](l[{'t': 't0', 's': 's', 'e': 'e'}[ref]]+float(d))
for k, f in enumerate((784, 1047)): put(fx, bell(f, .7), story+k*.12, .22)
for k, f in enumerate((523, 659, 784, 1047)): put(fx, bell(f, .8), story+card['seconds']+k*.12, .2)
sc = np.array([523, 587, 659, 784, 880, 1047])*[1, 1.122, .944, 1.06, .891][tune]; r = np.random.default_rng(40+tune); beat = [.28, .31, .27, .29, .3][tune]
ph = [[int(r.integers(0, 6)) if (k % 2 == 0 and r.random() < .9) or r.random() < .35 else -1 for k in range(8)] for _ in range(3)]; mel = ph[0]+ph[1]+ph[0]+ph[2]
for i in range(int(total/beat)):
    if mel[i % 32] >= 0: put(mus, bell(sc[mel[i % 32]], .45), i*beat, .5)
    if i % 4 == 0: put(mus, bell(sc[0]/4*[1, .841, .667, .749][(i//8) % 4], .8), i*beat, .7)
g = np.ones(N)
for l in out:
    if any(x[0] in ('shock', 'sad') for x in l['sfx']): g[int(l['s']*SR):int(l['t1']*SR)] = 0
env = np.convolve(abs(voice[::100]), np.ones(120)/120, 'same'); g *= 1/(1+9*np.interp(np.arange(N), np.arange(len(env))*100, env)); g = np.interp(np.arange(N), np.arange(0, N, 2000), g[::2000])
n = int(total*SR); mix = np.tanh((voice+fx*.7+mus*.13*g)[:n]*1.05); mix[-SR:] *= np.linspace(1, 0, SR)
subprocess.run(['ffmpeg','-y','-v','error','-f','s16le','-ar',str(SR),'-ac','1','-i','-',str(E/'a.wav')], input=(mix*.85*32767).astype('<i2').tobytes(), check=True)
h = SR//FPS; amp = [round(float(min(1, 5*np.sqrt(np.mean(voice[i*h:(i+1)*h]**2)))), 2) for i in range(int(total*FPS)+1)]
D = dict(brand='গল্পে কোরিয়ান', title='গল্পে গল্পে শিখুন কোরিয়ান!', footer='প্রতিদিন একটি নতুন গল্প', card=card, outro=outro, lines=out, story=round(story, 3), total=round(total, 3), amp=amp)
(E/'data.js').write_text('window.DATA='+json.dumps(D, ensure_ascii=False), encoding='utf-8'); print(E.name, round(total, 1), 's')
