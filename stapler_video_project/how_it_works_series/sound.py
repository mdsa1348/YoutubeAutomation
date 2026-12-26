"""Sound effects made from the event list in each topic file: [seconds, name, optional length]"""
import numpy as np, wave
SR = 44100
def make(events, dur, path):
    r = np.random.default_rng(5); N = int(dur*SR); o = np.zeros(N+SR*4); T = lambda d: np.arange(int(d*SR))/SR
    def nz(d, k): n = np.convolve(r.normal(size=int(d*SR)), np.ones(k)/k, 'same'); return n/abs(n).max()
    def put(x, t, g): i = int(t*SR); x = x[:max(0, len(o)-i)]; o[i:i+len(x)] += x*g
    hump = lambda d: np.sin(np.pi*T(d)/d)**.6
    def ping(f, d): x = T(d); return (np.sin(2*np.pi*f*x)+.5*np.sin(2*np.pi*f*2.76*x))*np.exp(-x*8/d)
    def rot(d, f0, f1):
        x = T(d); f = np.linspace(f0, f1, len(x)); ph = np.cumsum(f)/SR; e = np.minimum(1, np.minimum(x/.4, (d-x)/.5)); return ((np.exp(-((ph % 1)*7))*np.sin(2*np.pi*70*x)+.35*np.exp(-((ph % 1)*9))*nz(d, 12)))*np.clip(e, 0, 1)
    for ev in events:
        t, n = ev[0], ev[1]; d = ev[2] if len(ev) > 2 else 1
        if n == 'tick': put(ping(3100, .05), t, .12); put(nz(.02, 3), t, .1)
        elif n == 'click': put(ping(1900, .12), t, .25); put(nz(.03, 3)*np.linspace(1, 0, int(.03*SR)), t, .35)
        elif n == 'clunk': put(ping(190, .25), t, .5); put(nz(.06, 14)*np.exp(-T(.06)*50), t, .5)
        elif n == 'slide': put(nz(d, 6)*hump(d), t, .07)
        elif n == 'air': put(nz(d, 22)*hump(d), t, .22)
        elif n == 'rise': x = T(d); put(np.sin(2*np.pi*np.cumsum(90*2.4**(x/d))/SR)*hump(d), t, .16)
        elif n == 'gear': [put(ping(2400, .04), t+k*d/14, .1) for k in range(14)]
        elif n == 'boom': x = T(1.1); put((nz(1.1, 40)+np.sin(2*np.pi*np.cumsum(90*np.exp(-x*2))/SR))*np.exp(-x*4.5), t, .6)
        elif n == 'motor': put(rot(d, 9, 9), t, .3)
        elif n == 'motorup': put(rot(d, 3, 16), t, .3)
        elif n == 'hum': x = T(d); put((np.sin(2*np.pi*np.cumsum(np.linspace(70, ev[3], len(x)))/SR)+.4*np.sin(4*np.pi*np.cumsum(np.linspace(70, ev[3], len(x)))/SR))*hump(d), t, .13)
        elif n == 'screech': put(nz(d, 4)*hump(d)*np.linspace(1, .4, int(d*SR)), t, .16); put(np.sin(2*np.pi*np.cumsum(np.linspace(1500, 900, int(d*SR)))/SR)*hump(d), t, .02)
        elif n == 'whir': put(nz(d, 10)*np.minimum(1, np.minimum(T(d)/.5, (d-T(d))/.3)).clip(0, 1)*(1+.5*np.sin(2*np.pi*7*T(d))), t, .06)
        elif n == 'gulp': x = T(.3); put(np.sin(2*np.pi*np.cumsum(220+500*x)/SR)*np.sin(np.pi*x/.3), t, .28)
        elif n == 'drop': x = T(.14); put(np.sin(2*np.pi*np.cumsum(500+5200*x)/SR)*np.exp(-x*24), t, .35)
        elif n == 'ding': put(ping(1180, 1.1), t, .2); put(ping(3200, .5), t, .05)
        elif n == 'chime': [put(ping(f, 1.4), t+k*.1, .09) for k, f in enumerate((523, 659, 784, 1047))]
    x = np.arange(len(o))/SR; pad = sum(np.sin(2*np.pi*f*x+i) for i, f in enumerate((130.8, 196, 261.6, 329.6)))*.011*(1+.3*np.sin(x*.7)); o = (o+pad)[:N]
    o *= np.minimum(1, np.minimum(np.arange(N)/SR/.4, (dur-np.arange(N)/SR)/1.2)); o = np.tanh(o*1.3); o *= .75/max(.3, abs(o).max())
    with wave.open(str(path), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((o*32767).astype('<i2').tobytes())
