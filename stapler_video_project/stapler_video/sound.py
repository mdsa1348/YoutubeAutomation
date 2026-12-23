import numpy as np,wave
sr=48000;n=int(18.5*sr);r=np.random.default_rng(3);o=np.zeros(n)
def bp(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);X*=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4);return np.fft.irfft(X,len(x))
def add(t,x,g):
    i=int(t*sr);x=x[:n-i];o[i:i+len(x)]+=g*x/np.abs(x).max()
def T(d):return np.arange(int(d*sr))/sr
def swish(d,lo,hi):t=T(d);return bp(r.normal(size=len(t)),lo,hi)*np.sin(np.pi*t/d)**1.5
def click(fs,dec,d=.3):
    t=T(d);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*dec*(1+k*.4)) for k,f in enumerate(fs))+.8*bp(r.normal(size=len(t)),800,7000)*np.exp(-t*160)
add(.4,swish(1.7,900,5000),.16)
add(6.6,swish(1.0,250,1400),.10);add(7.5,click([170,410,900],38),.32)
add(9.25,click([1900,3100,4700],70),.30)
add(11.0,swish(.8,1500,6000),.16);add(12.8,click([120,300,760,2100],26,.4),.55)
add(13.7,swish(.9,300,1800),.10);add(14.6,click([240,620,1500],45),.22)
add(15.15,click([2300,3700,5200],55),.26);add(15.8,swish(1.2,900,5000),.15)
t=T(18.5);pad=sum(np.sin(2*np.pi*f*t+k)*(1+.3*np.sin(2*np.pi*(.07+.02*k)*t+k)) for k,f in enumerate([130.8,196,261.6,329.6,392]))
o+=.018*pad*np.minimum(1,t/1.5)*np.minimum(1,(18.5-t)/1.8)
o=np.clip(o,-.95,.95)
w=wave.open('a.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32000).astype('<i2').tobytes())
