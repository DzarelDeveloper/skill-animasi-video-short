import json,wave,subprocess,numpy as np
seg=json.load(open('seg.json'))  # hasil align.py; perbaiki manual di sini kalau ada baris geser
assert seg
sr=44100
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','vo.mp3','-f','s16le','-ac','1','-ar',str(sr),'-'],capture_output=True).stdout,np.int16).astype(float)/32768
ADD={6:1.1,9:.5,17:1.5,23:3.6}  # jeda adegan setelah baris ke-n (suara tidak diubah)
out=[np.zeros(int(.35*sr))];cut=0;off=.35;times=[];prevoff=off
for i,(a,b) in enumerate(seg,1):
    times.append([round(a+off,3),round(b+off,3)])
    if i in ADD:
        m=int((b+seg[i][0])/2*sr);out.append(x[cut:m]);out.append(np.zeros(int(ADD[i]*sr)));cut=m;off+=ADD[i]
out.append(x[cut:]);y=np.concatenate(out)
DUR=round(times[-1][1]+2.0,1);y=np.pad(y,(0,max(0,int(DUR*sr)-len(y))))[:int(DUR*sr)]
np.save('vo.npy',y)
env=[float(np.sqrt(np.mean(y[i*1470:(i+1)*1470]**2)+1e-12)) for i in range(round(DUR*30))]
ref=np.percentile([e for e in env if e>.01],90)
open('timing.js','w').write(f'const TIMES={json.dumps(times)},DUR={DUR},ENV={json.dumps([round(min(1,e/ref),2) for e in env])};\n')
print(DUR)
