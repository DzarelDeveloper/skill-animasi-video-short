import numpy as np,wave,json
e=json.load(open('ev.json'));D=e['DUR'];L=e['L'];EV=e['EV'];A=lambda i:L[i]['a'];E=lambda i:L[i]['b']
sr=44100;N=int(sr*D);mu=np.zeros(N);fx=np.zeros(N);rng=np.random.default_rng(3)
def add(b,t,x):
    i=int(t*sr);n=min(len(x),N-i)
    if n>0:b[i:i+n]+=x[:n]
def tone(f,d,dec=8,h=.3):
    t=np.arange(int(d*sr))/sr;return (np.sin(2*np.pi*f*t)+h*np.sin(4*np.pi*f*t))*np.exp(-dec*t)*np.minimum(1,t*200)
def sweep(a,b,d):
    t=np.arange(int(d*sr))/sr;f=a+(b-a)*t/d;return np.sin(2*np.pi*np.cumsum(f)/sr)*np.minimum(1,t*60)*np.minimum(1,(d-t)*30)
m=lambda n:440*2**((n-69)/12)
beat=60/122;ch=[[60,64,67],[57,60,64],[65,69,72],[55,59,62]]
mel=[76,79,81,79,76,72,74,76,76,72,69,72,76,74,72,69]
for i in range(int(D/beat*2)):
    t=i*beat/2;c=ch[(i//8)%4]
    if i%2==0:add(mu,t,tone(m(c[0]-24),.32,8)*.5)
    else:
        for n in c:add(mu,t,tone(m(n),.18,16)*.11)
        add(mu,t,rng.standard_normal(1500)*np.exp(-np.arange(1500)/250)*.04)
    if i%4!=3 and (i//32)%2==0:add(mu,t,tone(m(mel[i%16]),.28,12,.15)*.14)
def ding(t):
    for k,n in enumerate([72,76,79]):add(fx,t+k*.13,tone(m(n),.5,6)*.35)
def fail(t):
    for i,n in enumerate([55,54,53,52]):add(fx,t+i*.2,tone(m(n),.3 if i<3 else .7,4,.6)*.35)
def steps(t,n):
    for i in range(n):add(fx,t+i*.19,tone(120,.1,35)*.4)
for i in ['b','d','t','z']:add(fx,A(i),tone(660,.18,18)*.25);add(fx,A(i)+.07,tone(990,.2,16)*.2)
for i in range(16):add(fx,A('f')+i*.13,tone(1400,.03,120)*.18)
for g in [EV['g1'],EV['g2'],EV['g3']]:add(fx,g,sweep(700,320,.55)*.2);add(fx,g+.75,tone(520,.14,26)*.55)
ding(E('g')-.6);add(fx,A('i'),sweep(300,540,1.4)*.11);add(fx,EV['drop'],sweep(1200,250,.4)*.33);add(fx,EV['drop']+.42,tone(90,.4,10)*.9);fail(E('j')+.1)
fail(EV['g2']+1.1);steps(E('j')-.2,6);steps(A('s')-1.0,6);steps(A('s')+.2,4)
for t in [A('k')+.3,A('u')+.2]:add(fx,t,tone(1568,.45,8)*.3);add(fx,t+.1,tone(2093,.5,8)*.25)
ding(EV['g3']+.9);add(fx,EV['rel'],sweep(1000,300,.4)*.3);add(fx,EV['out'],tone(110,.25,14)*.7);ding(EV['pick']+.45)
add(fx,A('C'),sweep(500,180,.8)*.25);ding(E('C')+.5)
y=np.load('vo.npy')[:N];N2=len(y);mu=mu[:N2];fx=fx[:N2]
def rms(a):
    f=a[:len(a)//2205*2205].reshape(-1,2205);r=np.sqrt((f**2).mean(1));r=r[r>r.max()*.08];return np.sqrt((r**2).mean())
v=rms(y);mu*=v*10**(-11/20)/rms(mu);fx*=v*10**(-6/20)/rms(fx)
pk=np.abs(y).max()*.7;fx=np.tanh(fx/pk)*pk
x=y+(mu+fx)*np.clip(np.minimum(np.arange(N2)/(sr*.2),(N2-np.arange(N2))/(sr*.8)),0,1);x/=max(1,np.abs(x).max()/.95)
w=wave.open('mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype(np.int16).tobytes());w.close()
