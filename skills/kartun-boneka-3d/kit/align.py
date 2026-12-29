import subprocess,re,json
src=open('story.js').read().split('const SCRIPT=[')[1].split('const L={}')[0]
lines=re.findall(r"\['([^']+)','([^']+)',",src)
o=subprocess.run(['ffmpeg','-i','vo.mp3','-af','silencedetect=noise=-38dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
total=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','vo.mp3'],capture_output=True,text=True).stdout)
ss=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)];se=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
gaps=[(a,b) for a,b in zip(ss,se) if b<total-.05]
if gaps and gaps[0][0]<0.05: start=gaps.pop(0)[1]
else: start=0.0
end=ss[-1] if ss[-1]>total-1 else total
def syl(t): return len(re.findall(r'[aiueo]+',t.lower()))+0.5*len(re.findall(r'[.!?,]',t[:-1]))
S=[len(re.findall(r'[aiueo]',re.sub(r'([aiueo])\1+',r'\1\1',t.lower()))) for _,t in lines]
P=[len(re.findall(r'[.!?,]+(?=\s)',t)) for _,t in lines];argv=__import__('sys').argv;W=float(argv[1]) if len(argv)>1 else 1.5;G=float(argv[2]) if len(argv)>2 else 5;sp=(end-start-sum(b-a for a,b in gaps))/sum(S)
pts=[(start,start)]+gaps+[(end,end)];n=len(S);M=len(pts);INF=1e18
best=[[INF]*M for _ in range(n+1)];bk=[[0]*M for _ in range(n+1)];best[0][0]=0
for i in range(1,n+1):
    for j in range(1,M):
        for k in range(j):
            if best[i-1][k]>=INF:continue
            sil=sum(min(pts[x][1],pts[j][0])-pts[x][0] for x in range(k+1,j))
            dur=pts[j][0]-pts[k][1]-sil;exp=sp*S[i-1]
            c=best[i-1][k]+(dur-exp)**2/(0.08+0.06*exp)+W*(j-k-1-P[i-1])**2-(G*min(pts[j][1]-pts[j][0],.6) if j<M-1 else 0)+sum(4*max(0,pts[x][1]-pts[x][0]-.25) for x in range(k+1,j))
            if c<best[i][j]:best[i][j]=c;bk[i][j]=k
j=M-1;out=[]
for i in range(n,0,-1):
    k=bk[i][j];out.append((pts[k][1],pts[j][0]));j=k
out=out[::-1]
for (w,t),(a,b),s in zip(lines,out,S):print(f'{a:6.2f} {b:6.2f} {b-a:4.2f} exp {sp*s:4.2f}  {t}')
json.dump(out,open('seg.json','w'))
