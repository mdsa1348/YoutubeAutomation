import numpy as np, wave
DUR = 24.5; sr = 48000; n = int(DUR*sr); r = np.random.default_rng(5); o = np.zeros(n)
# slider position over time: keep the same as SK in main.js
SK = [(0,-4.8),(.4,-4.8),(2.4,-3),(6.3,-3),(8,-1.3),(8.8,-1.3),(12.2,.5),(12.5,.5),(13.2,2.6),(18,2.6),(20.6,-1.2),(21.2,-1.2),(22.8,4.1),(99,4.1)]
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1/sr); X *= 1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4); return np.fft.irfft(X, len(x))
def add(t, x, g):
    i = int(t*sr); x = x[:n-i]; o[i:i+len(x)] += g*x/np.abs(x).max()
def T(d): return np.arange(int(d*sr))/sr
def swish(d, lo, hi): t = T(d); return bp(r.normal(size=len(t)), lo, hi)*np.sin(np.pi*t/d)**1.5
def click(fs, dec, d=.3):
    t = T(d); return sum(np.sin(2*np.pi*f*t)*np.exp(-t*dec*(1+k*.4)) for k, f in enumerate(fs))+.8*bp(r.normal(size=len(t)), 800, 7000)*np.exp(-t*160)
# one tick each time the slider passes a tooth: this makes the real "zzzip"
for (a, p), (b, q) in zip(SK, SK[1:]):
    if p == q: continue
    tt = np.linspace(a, b, 4000); k = (tt-a)/(b-a); s = p+(q-p)*k*k*(3-2*k)
    for u in np.arange(-6, 6, .25):
        if min(p, q) < u < max(p, q):
            t0 = tt[np.argmin(np.abs(s-u))]; j = r.uniform(.93, 1.07)
            add(t0, click([1500*j, 2700*j, 4300*j], 110, .09), .10+.10*(8.8 <= a <= 12))
    add(a, swish(b-a, 1500, 6000), .05)
add(2.6, swish(1.0, 300, 1800), .06); add(12.95, swish(.6, 300, 1800), .08)
add(14.0, click([420, 1150, 2300], 40), .28)                      # lock
for t in (16.3, 16.9): add(t, click([140, 330, 700], 34), .22)    # sideways tugs
add(22.8, click([240, 620, 1500], 40), .28)                       # end stop
t = T(DUR); pad = sum(np.sin(2*np.pi*f*t+k)*(1+.3*np.sin(2*np.pi*(.07+.02*k)*t+k)) for k, f in enumerate([130.8,196,261.6,329.6,392]))
m = min(len(t), n); o[:m] += (.018*pad*np.minimum(1, t/1.5)*np.minimum(1, (DUR-t)/1.8))[:m]
o = np.clip(o, -.95, .95)
w = wave.open('a.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((o*32000).astype('<i2').tobytes())
