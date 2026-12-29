const NC={GILANG:'#7fe0a4',MAYA:'#ffb3c9','BANG UCOK':'#ffc06b',NANA:'#ffe36b'};
const ID={GILANG:'gilang',MAYA:'maya','BANG UCOK':'ucok',NANA:'nana'};
// [siapa, teks, jeda sesudah, penanda]
const SCRIPT=[
['GILANG','Tenang, May. Boneka pink itu pasti gue dapet.',0,'a'],
['MAYA','Yang bener? Kemarin lu habis lima puluh ribu.',0,'b'],
['GILANG','Itu namanya pemanasan.',0,'c'],
['MAYA','Pemanasan apaan sampai dompet lu gosong?',0,'d'],
['GILANG','Diem dulu. Raja capit lagi konsentrasi.',.2,'e'],
['GILANG','Kiri dikit... maju dikit... pas!',1.2,'f'],
['MAYA','Eh, kena! Kena, Lang!',.2,'g'],
['GILANG','Liat kan? Gue bilang juga apa!',0,'h'],
['MAYA','Eh, eh, eh... kok goyang?',.6,'i'],
['GILANG','Yaaah! Jatoh!',.9,'j'],
['BANG UCOK','Tenang, Dek. Koinnya masih Abang jual.',0,'k'],
['GILANG','Bang, capitnya lemes banget. Belum makan apa?',0,'l'],
['BANG UCOK','Capitnya sehat. Tangan kamu yang gemeteran.',0,'m'],
['MAYA','Udah, Lang. Duit lu tinggal berapa?',0,'n'],
['GILANG','Goceng. Buat ongkos pulang.',0,'o'],
['MAYA','Ya udah, simpen.',0,'p'],
['GILANG','Sekali lagi! Kalau gagal, gue jalan kaki.',1.8,'q'],
['GILANG','Ternyata rumah gue deket kok.',.9,'r'],
['NANA','Om, udah selesai? Nana mau main.',0,'s'],
['GILANG','Om?! Gue masih SMA!',0,'t'],
['NANA','Satu koin aja ya, Bang.',0,'u'],
['GILANG','Percuma, Dek. Mesinnya curang.',0,'v'],
['NANA','Liatin aja, Om.',3.0,'w'],
['MAYA','Gila... sekali doang langsung dapet!',0,'x'],
['GILANG','Dek... ajarin Om dong.',0,'y'],
['NANA','Boleh. Biayanya lima puluh ribu.',0,'z'],
['BANG UCOK','Dia itu murid terbaik Abang.',0,'A'],
['MAYA','Pantesan.',.1,'B'],
['GILANG','Abaaang!',1.8,'C']];
const L={},LINES=SCRIPT.map(([who,text,gap,id],i)=>L[id]={who,text,id,a:TIMES[i][0],b:TIMES[i][1]});
const CAPS=[];for(const l of LINES){const w=l.text.split(' '),ch=[];for(let i=0;i<w.length;){let n=w.length-i<=4?w.length-i:3;ch.push(w.slice(i,i+n).join(' '));i+=n}const tot=ch.join('').length;let s=l.a;ch.forEach((c,i)=>{const d=(l.b-l.a)*c.length/tot;CAPS.push({who:l.who,text:c.toUpperCase(),a:s,b:i==ch.length-1?l.b+.15:s+d});s+=d})}
const A=id=>L[id].a,E=id=>L[id].b;
// pose: tangan kiri, tangan kanan, condong, miring, kepala(tunduk), miringKepala
const POSE={idle:[[-.37,.07,.04],[.37,.07,.04],0,0,0,0],hip:[[-.3,.14,.07],[.3,.14,.07],-.04,.04,-.03,.06],
boast:[[-.3,.14,.07],[.12,.4,.33],-.1,-.04,-.12,.12],point:[[-.34,.1,.04],[.5,.5,.3],.08,-.05,0,-.06],pointL:[[-.5,.5,.3],[.34,.1,.04],.08,.05,0,.06],
shrug:[[-.54,.4,.17],[.54,.4,.17],-.05,.03,-.04,.14],cheer:[[-.46,.92,.12],[.46,.92,.12],-.12,0,-.14,0],think:[[-.1,.27,.24],[.11,.55,.3],.03,.05,.05,.15],
cross:[[.1,.3,.25],[-.1,.25,.27],-.04,-.04,.02,-.09],play:[[-.06,.24,.4],[.2,.26,.4],.16,0,.06,.06],slump:[[-.3,-.05,.14],[.3,-.05,.14],.3,0,.34,.05],
hold:[[-.14,.3,.34],[.14,.3,.34],0,0,.04,.08],gasp:[[-.13,.52,.3],[.13,.52,.3],.14,0,-.08,0],beg:[[-.06,.42,.37],[.06,.42,.37],.3,0,-.08,.13],
coin:[[-.33,.12,.05],[.3,.55,.36],.05,0,0,.07],wave:[[-.34,.1,.04],[.54,.78,.16],0,-.05,-.04,.1],face:[[-.33,.08,.05],[.06,.66,.34],.14,0,.26,.08],
fist:[[-.33,.12,.05],[.36,.66,.24],-.08,-.08,-.1,-.05],yell:[[-.52,.28,-.06],[.52,.28,-.06],.2,0,-.24,0]};
Object.assign(POSE,{grab:[[-.1,.02,.4],[.1,.02,.4],.45,0,-.05,0],shock:[[-.5,.62,.2],[.5,.62,.2],-.2,0,-.1,0],panic:[[-.2,.72,.26],[.2,.72,.26],.05,0,-.05,.08],rage:[[-.42,.1,.2],[.42,.1,.2],.22,0,-.06,0]});
const T_=(a,d=0)=>a+d;
// [waktu, pose, {eyes,mouth,brow,fx,look:'cam'|'mesin'|nama}]
const K={
gilang:[[0,'boast',{eyes:'happy',mouth:'cat',brow:'up'}],[A('a')+1.4,'point',{brow:'angry',mouth:'grin',look:'mesin'}],[A('b'),'idle',{eyes:'half',mouth:'flat'}],[A('b')+1.5,'face',{eyes:'squeeze',mouth:'wavy',fx:'gloom'}],[A('c'),'shrug',{eyes:'happy',mouth:'grin',brow:'up'}],[A('d'),'hip',{eyes:'half',mouth:'flat'}],[A('d')+1.3,'gasp',{eyes:'shock',mouth:'wavy',brow:'worried'}],[A('e'),'point',{brow:'angry',eyes:'open',mouth:'teeth'}],[A('e')+1.2,'boast',{eyes:'closed',brow:'angry',mouth:'cat'}],
[A('f')-.25,'play',{brow:'angry',mouth:'teeth',look:'mesin'}],[A('g'),'play',{eyes:'shock',mouth:'o',brow:'up',look:'mesin'}],[A('h'),'cheer',{eyes:'star',mouth:'grin',brow:'up'}],[A('h')+1.1,'boast',{eyes:'happy',mouth:'cat',brow:'up'}],[A('i'),'panic',{eyes:'shock',mouth:'wavy',brow:'worried',look:'mesin'}],[A('j'),'yell',{eyes:'squeeze',mouth:'big',brow:'worried',fx:'tears',look:'cam'}],[E('j')+.15,'slump',{eyes:'closed',mouth:'sad',brow:'worried',fx:'gloom',look:'cam'}],
[A('k')+1.2,'idle',{eyes:'half',mouth:'flat'}],[A('l'),'point',{eyes:'open',brow:'angry',mouth:'teeth',fx:'red'}],[A('l')+1.6,'shrug',{brow:'worried',eyes:'wide'}],[A('m'),'idle',{eyes:'half',mouth:'flat'}],[A('m')+1.4,'hold',{eyes:'shock',mouth:'wavy',brow:'worried'}],[A('n'),'idle',{mouth:'sad',brow:'worried'}],[A('o'),'coin',{mouth:'sad',brow:'worried',eyes:'wide'}],[A('p'),'hold',{mouth:'sad',brow:'worried'}],
[A('q'),'fist',{brow:'angry',eyes:'star',mouth:'grin'}],[A('q')+1.4,'boast',{brow:'angry',eyes:'open',mouth:'teeth'}],[E('q')+.05,'play',{brow:'angry',mouth:'teeth',look:'mesin'}],[E('q')+1.0,'slump',{eyes:'shock',mouth:'o',brow:'worried',fx:'gloom',look:'cam'}],[A('r'),'shrug',{eyes:'squeeze',mouth:'wavy',brow:'worried',fx:'tears',look:'cam'}],
[A('s'),'idle',{eyes:'wide',mouth:'o'}],[A('t'),'yell',{brow:'angry',eyes:'shock',mouth:'big',fx:'red'}],[A('u'),'cross',{eyes:'half',mouth:'flat'}],[A('v'),'shrug',{eyes:'closed',mouth:'cat',brow:'up'}],[A('w'),'cross',{eyes:'half',mouth:'cat'}],[E('w')+1.3,'gasp',{eyes:'shock',mouth:'o',brow:'up',look:'mesin'}],[E('w')+2.3,'shock',{eyes:'shock',mouth:'big',brow:'worried'}],
[A('y'),'beg',{brow:'worried',eyes:'star',mouth:'wavy'}],[A('z'),'gasp',{eyes:'shock',mouth:'o',brow:'worried'}],[A('A'),'slump',{eyes:'wide',mouth:'wavy',fx:'gloom'}],[A('C'),'yell',{eyes:'squeeze',mouth:'big',brow:'worried',fx:'tears'}]],
maya:[[0,'cross',{eyes:'half',mouth:'flat'}],[A('b'),'pointL',{brow:'up',eyes:'open'}],[A('b')+1.5,'hip',{eyes:'half',mouth:'cat'}],[A('c'),'face',{eyes:'closed',mouth:'flat'}],[A('d'),'shrug',{brow:'angry',eyes:'wide'}],[A('e'),'cross',{eyes:'half'}],[A('f')+1.2,'think',{look:'mesin'}],
[A('g'),'point',{eyes:'star',brow:'up',mouth:'grin',look:'mesin'}],[A('h'),'cheer',{eyes:'happy',mouth:'grin'}],[A('i'),'gasp',{eyes:'shock',brow:'worried',mouth:'wavy',look:'mesin'}],[A('j'),'face',{eyes:'squeeze',mouth:'wavy',look:'cam'}],[A('k'),'hip',{eyes:'open',brow:'up'}],[A('l'),'idle',{}],[A('m'),'think',{eyes:'happy',mouth:'cat'}],
[A('n'),'hip',{brow:'worried',eyes:'open'}],[A('o'),'gasp',{eyes:'shock',mouth:'o',brow:'up'}],[A('p'),'point',{eyes:'half'}],[A('q'),'shrug',{eyes:'shock',brow:'worried'}],[E('q')+1.1,'face',{eyes:'closed',mouth:'flat',look:'cam'}],[A('r'),'cross',{eyes:'half',mouth:'flat'}],[A('s'),'idle',{eyes:'happy',mouth:'smile'}],[A('t'),'think',{eyes:'happy',mouth:'grin'}],[A('v'),'cross',{eyes:'half'}],
[E('w')+1.3,'gasp',{eyes:'shock',mouth:'o',look:'mesin'}],[E('w')+2.3,'cheer',{eyes:'star',mouth:'grin'}],[A('x'),'gasp',{eyes:'star',brow:'up'}],[A('y'),'face',{eyes:'squeeze',mouth:'grin'}],[A('z'),'think',{mouth:'cat',eyes:'happy'}],[A('B'),'cross',{eyes:'half',mouth:'cat',brow:'up'}],[A('C'),'shrug',{eyes:'happy',mouth:'grin'}]],
ucok:[[0,'idle',{}],[A('k')-.3,'coin',{eyes:'happy',mouth:'grin',brow:'up'}],[A('k')+1.4,'wave',{eyes:'happy',mouth:'grin'}],[A('l'),'cross',{eyes:'half',mouth:'flat'}],[A('m'),'hip',{brow:'up',mouth:'cat'}],[A('m')+1.3,'point',{brow:'up',mouth:'grin',eyes:'open'}],[A('n'),'cross',{}],[A('q'),'coin',{mouth:'grin',eyes:'star'}],[A('r'),'think',{eyes:'half'}],[A('s'),'hip',{eyes:'happy'}],[A('u')+.3,'coin',{mouth:'grin'}],[E('w')+1.3,'shock',{eyes:'shock',mouth:'o',look:'mesin'}],[E('w')+2.5,'cheer',{eyes:'happy',mouth:'grin'}],[A('y'),'cross',{eyes:'happy'}],[A('A'),'boast',{brow:'up',eyes:'happy',mouth:'cat'}],[A('C'),'shrug',{eyes:'happy',mouth:'grin'}]],
nana:[[0,'idle',{}],[A('s'),'wave',{brow:'up',eyes:'happy',mouth:'grin'}],[A('s')+1.6,'hip',{eyes:'open'}],[A('t'),'think',{brow:'up'}],[A('u'),'coin',{eyes:'happy',mouth:'grin'}],[A('v'),'cross',{eyes:'half',mouth:'flat'}],[A('w'),'point',{brow:'angry',mouth:'cat'}],[E('w'),'play',{eyes:'open',brow:'angry',mouth:'cat',look:'mesin'}],[E('w')+1.9,'cheer',{eyes:'star',mouth:'grin',look:'cam'}],[E('w')+2.45,'grab',{eyes:'happy',mouth:'grin',look:'palka'}],[E('w')+3.15,'hold',{eyes:'happy',mouth:'grin',look:'cam'}],[A('x')+.9,'hold',{eyes:'closed',mouth:'cat'}],[A('y'),'hold',{eyes:'open'}],[A('z'),'coin',{eyes:'half',mouth:'cat',brow:'up'}],[A('A'),'hold',{eyes:'happy',mouth:'grin'}]]};
// lawan bicara per baris
const TO={a:'maya',b:'gilang',c:'maya',d:'gilang',e:'maya',f:'mesin',g:'gilang',h:'maya',i:'mesin',j:'mesin',k:'gilang',l:'ucok',m:'gilang',n:'gilang',o:'maya',p:'gilang',q:'maya',r:'maya',s:'gilang',t:'nana',u:'ucok',v:'nana',w:'gilang',x:'nana',y:'nana',z:'gilang',A:'gilang',B:'ucok',C:'ucok'};
// posisi: [t_mulai_jalan, lama, x, z]
const PATH={gilang:[[0,0,.0,.55],[A('f')-.4,.35,.14,.55],[A('k')-.1,.5,-.02,.6],[E('q')-.15,.35,.14,.55],[A('r')-.2,.4,0,.6],[A('s')-.2,.7,-.62,.6]],
maya:[[0,0,-.85,.5],[E('j')+.1,.8,-1.5,.05],[A('n')-.5,.6,-.82,.52],[A('s')-.6,.8,-1.38,.1]],
ucok:[[0,0,-3.8,-.1],[E('j')-.4,1.4,-.86,.64],[A('n')-.6,.8,-1.75,-.2],[A('s')-.2,.7,-2.05,-.35],[A('A')-.5,.6,-1.4,.75]],
nana:[[0,0,3.2,1.4],[A('s')-1.3,1.45,.06,.76],[E('w')+2.0,.5,.3,.72],[E('w')+3.2,.55,.02,.82]]};
const START={ucok:E('j')-.4,nana:A('s')-1.3};
function posOf(n,t){const p=PATH[n];let x=p[0][2],z=p[0][3],ph=0,amt=0,dir=0;for(let i=1;i<p.length;i++){const[t0,d,nx,nz]=p[i];if(t<t0)break;const u=clamp((t-t0)/d),e=u*u*(3-2*u),dx=nx-x,dz=nz-z,dist=Math.hypot(dx,dz);if(u<1){ph=e*dist*9.5;amt=Math.min(1,Math.sin(u*3.1416)*2.2);dir=Math.atan2(dx,dz)}x+=dx*e;z+=dz*e}return{x,z,ph,amt,dir}}
const spring=u=>u<=0?0:u>1.2?1:1-Math.exp(-13*u)*Math.cos(13*u*.9);
const keyAt=(n,t)=>{const k=K[n];let i=0;while(i+1<k.length&&t>=k[i+1][0])i++;return i};
function poseAt(n,t){const k=K[n],i=keyAt(n,t);
const mixP=(a,b,u)=>a.map((x,m)=>Array.isArray(x)?x.map((y,j)=>lerp(y,b[m][j],spring(u-(m==1?.03:0)))):lerp(x,b[m],spring(u-(m>3?.06:0))));
let prev=POSE[k[Math.max(0,i-2)][1]];if(i>0)prev=mixP(prev,POSE[k[i-1][1]],k[i][0]-k[Math.max(0,i-1)][0]);
return{v:i?mixP(prev,POSE[k[i][1]],t-k[i][0]):POSE[k[0][1]],face:k[i][2],since:t-k[i][0],key:k[i][1]}}
const speakerAt=t=>{let s=LINES[0];for(const l of LINES)if(t>=l.a-.12)s=l;return s};
const PT={mesin:[.95,.1],palka:[.73,.55]};
// arah hadap: saling berhadapan dengan lawan bicara
function yawTarget(n,t){const p=posOf(n,t),f=K[n][keyAt(n,t)][2],l=speakerAt(t),sp=ID[l.who];let tg=f.look;
if(!tg)tg=sp==n?TO[l.id]:sp;if(tg==n)tg=TO[l.id];
if(tg=='cam')return clamp(-p.x*.2,-.3,.3);
const q=PT[tg]||(t>=(START[tg]??0)?(o=>[o.x,o.z])(posOf(tg,t)):[p.x-1,p.z+1]);
const y=Math.atan2(q[0]-p.x,q[1]-p.z);return tg=='palka'?y:clamp(y,-.98,.98)}
function yawOf(n,t){let s=0,w=0;for(let i=0;i<9;i++){const q=Math.pow(.8,i);s+=yawTarget(n,Math.max(0,t-i*.035))*q;w+=q}return s/w}
const SIZE={gilang:1,maya:.96,ucok:1.07,nana:.76};const PH={gilang:0,maya:1.7,ucok:3.1,nana:4.6};
let STATE={};
function actor(n,t){const q=poseAt(n,t),p=posOf(n,t),o=PH[n];const[hl,hr,lean,side,pitch,tilt]=q.v;
let hL=[...hl],hR=[...hr],y=0,sq=0,yaw=yawOf(n,t),feet=[[-.14,0,.02],[.14,0,-.02]];const f=q.face;
const l=speakerAt(t),talking=ID[l.who]==n&&t>=l.a&&t<l.b;const env=talking?Math.max(ENV[Math.round(t*30)]||0,(ENV[Math.round(t*30)-1]||0)*.6):0;
const br=Math.sin(t*3.1+o),sway=Math.sin(t*1.9+o);
if((q.key=='cheer'||q.key=='yell')&&q.since<1.6){const h=Math.abs(Math.sin(q.since*8));y=h*.16*(1-q.since/1.6);sq=(h<.3?.08:-.045)*(1-q.since/1.6)}
if(q.key=='shock'&&q.since<.5){y=Math.sin(clamp(q.since/.4)*3.1416)*.2}
sq+=q.since<.3?Math.sin(q.since/.3*6.283)*.07:0;
let beat=0;if(talking){const u=t-l.a,g=Math.sin(u*7.2);beat=env;if(!['play','hold','grab','coin','yell','cheer'].includes(q.key)){hR[1]+=Math.max(0,g)*.16;hR[2]+=Math.max(0,g)*.09;hR[0]+=Math.cos(u*7.2)*.07;hL[1]+=Math.max(0,-g)*.13;hL[2]+=Math.max(0,-g)*.07}y+=env*.025;sq-=env*.035}
if(q.key=='play'){hR[0]+=Math.sin(t*14)*.04;hR[2]+=Math.cos(t*14)*.025}
if(q.key=='wave')hR[0]+=Math.sin(t*12)*.09;
if(q.key=='panic'){hL[0]+=Math.sin(t*23)*.03;hR[0]+=Math.sin(t*23)*.03}
let x=p.x,z=p.z,lean_=lean+beat*.07,side_=side+sway*.03;
if(f.fx=='red'||f.mouth=='teeth')x+=Math.sin(t*38)*.006;
let hip=.46+br*.009;if(q.key=='grab')hip-=.12*spring(q.since);
if(p.amt>0){const w=p.amt,s=Math.sin(p.ph),c=Math.cos(p.ph);y+=Math.abs(s)*.055*w;side_+=s*.07*w;lean_+=.1*w;feet=[[-.14,Math.max(0,s)*.13*w,c*.18*w],[.14,Math.max(0,-s)*.13*w,-c*.18*w]];if(q.key!='hold'){hL=[-.38,.12,-c*.24*w];hR=[.38,.12,c*.24*w]}let d=p.dir-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*w}
const react=q.since<.4&&['shock','big'].some(v=>f.eyes==v||f.mouth==v)?Math.sin(q.since/.4*3.1416):0;
const blink=((t+o*1.3)%2.7)<.1;
let mouth=f.mouth||'smile';if(talking){mouth=env>.62?(['yell','shock'].includes(q.key)?'big':'open'):env>.34?'mid':env>.13?'o':(mouth=='big'?'open':mouth)}
const r=drawChar(n,{pos:[x,y,z],yaw,scale:SIZE[n],headScale:1+react*.14,hipY:hip,lean:lean_,side:side_,twist:sway*.05,squash:sq+br*.008,headYaw:clamp(-yaw*.22,-.3,.3),headPitch:pitch+(talking?Math.sin((t-l.a)*9)*.05+env*.06:0),headTilt:tilt+Math.sin(t*2.3+o)*.035+(talking?Math.sin((t-l.a)*4.1)*.09:0),handL:hL,handR:hR,feet,hairSwing:Math.sin(t*4+o)*.3+side_*2+y*3,
eyes:blink&&!['closed','happy','star','squeeze','shock'].includes(f.eyes)?'closed':f.eyes||'open',mouth,brow:f.brow||'neutral',fx:f.fx,lx:0,ly:q.key=='slump'?.7:0});
STATE[n]={x,z,y,yaw,hands:r.hands,top:xf(r.head,[0,.66,0]),mid:xf(r.head,[0,.3,.1])};return r}
// ---- capit
const EV={g1:E('f')+.05,drop:E('i')+.12,g2:E('q')+.1,g3:E('w')+.2};EV.rel=EV.g3+1.7;EV.out=EV.g3+2.1;EV.pick=EV.g3+2.6;
function track(k,t){if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<=k[i][0]){const a=k[i-1],b=k[i];return lerp(a[1],b[1],sm((t-a[0])/(b[0]-a[0])))}return k[k.length-1][1]}
function clawAt(t){const{g1,drop,g2,g3,rel}=EV;
const c={x:track([[0,-.2],[A('f'),-.2],[A('f')+.9,.12],[A('f')+1.6,.05],[g1-.1,.16],[drop-.9,.16],[drop,-.12],[drop+1.6,-.24],[g2-.2,-.24],[g2+.2,-.02],[g2+1.3,-.02],[g2+1.8,-.28],[g3-.25,-.28],[g3+.3,-.12],[g3+1.0,-.12],[rel-.1,-.3]],t),
y:track([[0,1.68],[g1,1.68],[g1+.55,1.08],[g1+.8,1.08],[g1+1.4,1.66],[g2+.2,1.68],[g2+.7,1.08],[g2+.9,1.08],[g2+1.4,1.68],[g3+.25,1.68],[g3+.7,1.08],[g3+.9,1.08],[g3+1.4,1.66]],t),
open:track([[0,.6],[g1+.4,1],[g1+.75,.05],[drop,.05],[drop+.12,1],[g2+.5,1],[g2+.85,.15],[g2+1.8,.6],[g3+.3,1],[g3+.85,.05],[rel,.05],[rel+.15,1]],t),sw:0};
const carry=(t>g1+.75&&t<drop)||(t>g3+.85&&t<rel);c.sw=Math.sin(t*7)*(t>A('i')&&t<drop?.9*clamp((t-A('i'))*2):carry?.2:.06);c.carry=carry;return c}
// satu boneka pink: posisinya selalu bersambung (tidak pernah muncul tiba-tiba)
function pinkDoll(t,c){const{g1,drop,g2,g3,rel,out,pick}=EV,q=MX+c.x+c.sw*.05;let p,rz=c.sw*.3,s=.85;
if(c.carry)p=[q,c.y-.17,.14];
else if(t<=g1+.75){p=[MX+.16,.91,.14];rz=.06}
else if(t<g3+.85){const u=t-drop;let y=Math.max(.91,1.49-3*u*u);if(u>.44)y=.91+Math.abs(Math.sin((u-.44)*9))*.13*Math.exp(-(u-.44)*4);p=[MX-.12,y,.14];rz=Math.min(u*2,.35);const w=t-g2-.75;if(w>0&&w<1)rz+=Math.sin(w*14)*.25*(1-w)}
else if(t<out){const u=t-rel;p=[MX-.3,Math.max(.42,1.49-6*u*u),.14];rz=u*2}
else{const u=spring((t-out)*1.4);p=[MX-.25,.34,lerp(.3,.62,u)];rz=(1-u)*1.2;s=.78;
 if(t>pick&&STATE.nana){const h=STATE.nana.hands,m=[(h[0][0]+h[1][0])/2+Math.sin(STATE.nana.yaw)*.03,(h[0][1]+h[1][1])/2-.02,(h[0][2]+h[1][2])/2+Math.cos(STATE.nana.yaw)*.03],v=sm((t-pick)/.45);p=p.map((x,i)=>lerp(x,m[i],v));s=lerp(.78,.95,v);rz=0}}
doll(p[0],p[1],p[2],'#f0809f',s,rz)}
// ---- kamera
const who=(n,d=2.7,a=0,fov=36,h=1.04)=>({type:'c',n,d,a,fov,h});
const wide=(x=0,d=6.2,a=0,fov=42,h=1.15,ey=1.7)=>({type:'w',x,d,a,fov,h,ey});
const claw=(d=2.9,a=.1)=>({type:'m',d,a});
const two=(n,m,a=0,h=1.0,extra=0)=>({type:'t',n,m,a,h,fov:40,extra});
const SH=[[0,wide(0,6.2,-.15)],[A('a')+1.5,who('gilang',2.6,-.2)],[A('b'),two('maya','gilang',.12)],[A('b')+1.6,who('gilang',2.1,-.3,34,1.1)],[A('c'),who('gilang',2.6,-.4)],[A('d'),who('maya',2.5,.45)],[A('d')+1.4,who('gilang',2.1,-.45,34,1.1)],[A('e'),two('maya','gilang',-.15)],
[A('f'),claw(2.9,-.12)],[A('f')+1.5,who('gilang',2.3,.6,34)],[EV.g1-.1,claw(2.7,.08)],[A('g'),who('maya',2.5,.35)],[A('h'),two('maya','gilang',.1)],[A('i'),claw(2.8,.2)],[A('j'),who('gilang',2.3,-.05,37,1.05)],[E('j')+.35,wide(-.35,5.8,.12)],
[A('k'),two('ucok','gilang',.05)],[A('k')+1.3,who('ucok',2.6,.3)],[A('l'),who('gilang',2.4,-.45)],[A('l')+1.7,two('ucok','gilang',-.2)],[A('m'),who('ucok',2.5,.4)],[A('m')+1.5,who('gilang',2.1,-.4,34,1.1)],[A('n'),two('maya','gilang',.15)],[A('o'),who('gilang',2.4,-.4)],[A('p'),who('maya',2.4,.4)],[A('q'),who('gilang',2.6,-.3)],[A('q')+1.4,two('maya','gilang',-.2)],[E('q'),claw(2.9,-.1)],[E('q')+1.3,who('gilang',2.5,.1,38,.98)],[A('r')+.4,two('maya','gilang',.2)],
[A('s')-1.1,wide(.15,6.0,.12)],[A('s')+1.5,who('nana',2.4,-.45,35,.85)],[A('t'),who('gilang',2.2,.45,35,1.1)],[A('u'),two('ucok','nana',.1,.9)],[A('v'),two('gilang','nana',-.12,.95)],[A('w'),who('nana',2.1,-.35,34,.85)],[E('w'),wide(.3,4.5,-.35,38,1.0,1.5)],[EV.g3+.2,claw(2.9,.12)],[EV.g3+1.5,{type:'w',x:.38,d:3.9,a:-.12,fov:40,h:.78,ey:1.35}],
[A('x'),who('maya',2.5,.4)],[A('x')+1.1,two('gilang','nana',0,.95,.3)],[A('y'),who('gilang',2.3,.5,36,.98)],[A('z'),who('nana',2.3,-.45,35,.85)],[A('A'),who('ucok',2.6,.4)],[A('B'),who('maya',2.3,-.5,34)],[A('C'),who('gilang',2.3,-.35,38,1.05)],[E('C')+.25,wide(-.45,6.6,.08,43)]];
function camera(t){let i=0;while(i+1<SH.length&&t>=SH[i+1][0])i++;const s=SH[i][1],u=t-SH[i][0],len=(SH[i+1]?.[0]??DUR)-SH[i][0];
const push=1.09-.09*(1-Math.exp(-u*7))-.055*clamp(u/len),drift=(i%2?1:-1)*(u/len-.5)*.13,a=s.a+drift;let tgt,fov=s.fov||36,ey;
if(s.type=='c'){const p=posOf(s.n,t),p2=posOf(s.n,t-.15);tgt=[(p.x+p2.x)/2,s.h,(p.z+p2.z)/2];ey=s.h+.22}
else if(s.type=='t'){const p=posOf(s.n,t),q=posOf(s.m,t);tgt=[(p.x+q.x)/2,s.h,(p.z+q.z)/2];ey=s.h+.35;s.d=4.0+Math.abs(p.x-q.x)*1.25+s.extra}
else if(s.type=='w'){tgt=[s.x,s.h,.1];ey=s.ey}else{tgt=[MX-.08,1.3,0];ey=1.52}
const d=s.d*push*(s.type=='c'?1.48:s.type=='m'?1.12:1.06);const eye=[tgt[0]+Math.sin(a)*d,ey+Math.sin(t*1.7)*.012,tgt[2]+Math.cos(a)*d];
let sh=0;for(const[h,m]of[[EV.drop+.42,.05],[A('j'),.04],[A('t'),.035],[A('C'),.055]]){const v=t-h;if(v>0&&v<.45)sh=Math.max(sh,m*(1-v/.45))}
eye[0]+=Math.sin(t*51)*sh;eye[1]+=Math.cos(t*59)*sh;
return{eye,tgt,fov:fov*Math.PI/180,a}}
function sky(g,a,t){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#77b4dc');gr.addColorStop(.35,'#a9d2e4');gr.addColorStop(.55,'#f2e2bd');gr.addColorStop(1,'#d9bd92');g.fillStyle=gr;g.fillRect(0,0,W,H);
g.fillStyle='rgba(255,255,255,.88)';for(let i=0;i<9;i++){const x=(((R(i)*2200+t*(9+i)+a*700)%1700)+1700)%1700-300,y=60+R(i+5)*620,s=.6+R(i+9);g.beginPath();g.roundRect(x,y,230*s,46*s,23*s);g.roundRect(x+45*s,y-30*s,110*s,60*s,30*s);g.fill()}}
function render_at(t){const c=camera(t);world(t);STATE={};
for(const n of['gilang','maya','ucok','nana'])if(t>=(START[n]??0))actor(n,t);
const cw=clawAt(t);machine(t,cw);pinkDoll(t,cw);
// koin dipegang di tangan
for(const[n,a0,a1]of[['ucok',A('k')-.3,A('k')+1.4],['ucok',A('q'),A('q')+1.6],['gilang',A('o'),A('o')+1.2],['nana',A('u'),A('u')+1.3],['nana',A('z'),A('z')+1.6]])if(t>a0&&t<a1&&STATE[n]){const h=STATE[n].hands[1];put(rbox(.13,.13,.035,.06),M.chain(M.T(h[0],h[1]+.11,h[2]+.03),M.RY(t*7)),'#f7cf55',{line:true})}
const focus=[c.tgt[0]*.6,0,0];
const vp=render({eye:c.eye,tgt:c.tgt,fov:c.fov,focus,sun:[.45,.8,.55],sunCol:[.46,.4,.32],amb:[.72,.68,.66],fog:[.82,.84,.82],fogD:.035,lp:Array(8).fill([0,-9,0]),lc:Array(8).fill([0,0,0])});
const g=g2;sky(g,c.a,t);g.drawImage(cvGL,0,0);
let gr=g.createRadialGradient(W/2,H*.48,H*.3,W/2,H*.5,H*.68);gr.addColorStop(0,'rgba(60,30,10,0)');gr.addColorStop(1,'rgba(60,30,10,.25)');g.fillStyle=gr;g.fillRect(0,0,W,H);
emotes(g,vp,t);
const cp=CAPS.find(c=>t>=c.a&&t<c.b);if(cp){const u=t-cp.a,k=1+.2*Math.exp(-u*16)*Math.cos(u*22);g.save();g.translate(W/2,1440);g.scale(k,k);g.textAlign='center';g.lineJoin='round';let fs=92;g.font=fs+'px Anton';while(g.measureText(cp.text).width>920){fs-=4;g.font=fs+'px Anton'}
g.lineWidth=15;g.strokeStyle='#241410';g.strokeText(cp.text,0,42);g.fillStyle='#fff';g.fillText(cp.text,0,42);g.font='38px Anton';const w=g.measureText(cp.who).width+40;g.fillStyle=NC[cp.who];g.beginPath();g.roundRect(-w/2,-96,w,54,14);g.fill();g.fillStyle='#241410';g.fillText(cp.who,0,-54);g.restore()}
const end=t-(E('C')+.5);if(end>0){g.fillStyle=`rgba(30,14,10,${clamp(end*3)*.55})`;g.fillRect(0,0,W,H);const k=spring(end);g.save();g.translate(W/2,860);g.scale(k,k);g.textAlign='center';g.font='140px Anton';g.lineWidth=18;g.lineJoin='round';g.strokeStyle='#241410';g.strokeText('BERSAMBUNG...',0,0);g.fillStyle='#ffd34d';g.fillText('BERSAMBUNG...',0,0);g.font='58px Anton';g.fillStyle='#fff';g.fillText('Bagian 2: Guru Capit Umur 7 Tahun',0,110);g.restore()}
if(t<.15){g.fillStyle=`rgba(20,10,5,${1-t/.15})`;g.fillRect(0,0,W,H)}}

// ---- efek ekspresi di atas kepala
function proj(vp,p){const x=vp[0]*p[0]+vp[4]*p[1]+vp[8]*p[2]+vp[12],y=vp[1]*p[0]+vp[5]*p[1]+vp[9]*p[2]+vp[13],w=vp[3]*p[0]+vp[7]*p[1]+vp[11]*p[2]+vp[15];return{x:(x/w*.5+.5)*W,y:(.5-y/w*.5)*H,s:2.2/w}}
const EMO=[['sweat','gilang',A('b')+1.4,E('b')],['!','maya',A('d'),A('d')+1],['sweat','gilang',A('d')+1.3,E('d')],['fire','gilang',A('e'),A('e')+1.3],['spark','maya',A('g'),E('g')],['spark','gilang',A('h'),E('h')],['!','maya',A('i'),E('i')],['sweat','gilang',A('i'),E('i')],['gloom','gilang',E('j')+.2,A('k')+1],['vein','gilang',A('l'),A('l')+1.6],['?','gilang',A('m')+1.4,E('m')+.2],['!','maya',A('o'),E('o')],['spark','ucok',A('q'),A('q')+1.3],['fire','gilang',A('q'),A('q')+1.6],['gloom','gilang',E('q')+1,A('r')+1.2],['?','gilang',A('s')+.8,A('t')],['vein','gilang',A('t'),E('t')+.3],['!','gilang',EV.g3+1.0,EV.g3+2],['!','ucok',EV.g3+1.0,EV.g3+2],['spark','nana',EV.g3+1.7,EV.g3+2.6],['!','maya',A('x'),A('x')+1],['?','gilang',A('z')+1,E('z')+.2],['sweat','gilang',A('A'),E('A')],['spark','ucok',A('A'),E('A')],['vein','gilang',A('C'),E('C')+.3]];
function emotes(g,vp,t){for(const[k,n,a,b]of EMO){if(t<a||t>b||!STATE[n])continue;const p=proj(vp,STATE[n].top),u=t-a,s=clamp(p.s,.9,1.6)*spring(u*1.6)*clamp((b-t)*6);const x=clamp(p.x,110,W-110),y=clamp(p.y,150,1250);g.save();g.translate(x,y);g.scale(s,s);g.lineJoin=g.lineCap='round';g.strokeStyle='#241410';g.lineWidth=12;
const paint=(c)=>{g.stroke();g.fillStyle=c;g.fill()};
if(k=='!'||k=='?'){g.font='170px Anton';g.textAlign='center';g.rotate(.18+Math.sin(u*14)*.08);g.lineWidth=20;g.strokeText(k,110,20);g.fillStyle=k=='!'?'#ffd23f':'#7fd0ff';g.fillText(k,110,20)}
else if(k=='sweat'){const d=Math.min(u*50,45);g.translate(125,70+d);g.beginPath();g.moveTo(0,-50);g.bezierCurveTo(45,10,32,42,0,42);g.bezierCurveTo(-32,42,-45,10,0,-50);paint('#8fd4ff')}
else if(k=='vein'){g.translate(110,45);const q=1+Math.sin(u*16)*.12;g.scale(q,q);for(const[c,w]of[['#241410',30],['#ff4638',16]]){g.strokeStyle=c;g.lineWidth=w;for(let i=0;i<4;i++){g.save();g.rotate(i*1.571);g.beginPath();g.moveTo(14,48);g.quadraticCurveTo(14,14,48,14);g.stroke();g.restore()}}}
else if(k=='spark'){for(const[dx,dy,r,o]of[[-150,30,42,0],[140,-5,55,2],[175,135,28,4]]){const q=r*(.75+.35*Math.sin(u*11+o));g.beginPath();g.moveTo(dx,dy-q);g.quadraticCurveTo(dx,dy,dx+q,dy);g.quadraticCurveTo(dx,dy,dx,dy+q);g.quadraticCurveTo(dx,dy,dx-q,dy);g.quadraticCurveTo(dx,dy,dx,dy-q);paint('#fff27a')}}
else if(k=='fire'){for(const sd of[-1,1]){g.save();g.translate(sd*190,60);g.scale(1,1+Math.sin(u*19+sd)*.14);g.beginPath();g.moveTo(0,-80);g.bezierCurveTo(55,-20,45,45,0,45);g.bezierCurveTo(-45,45,-55,-10,-20,-30);g.quadraticCurveTo(-10,-55,0,-80);paint('#ff8a2a');g.restore()}}
else if(k=='gloom'){g.strokeStyle='#4b5aa8';g.lineWidth=13;for(let i=0;i<7;i++){const dx=-110+i*36,l=50+((i*37+Math.floor(u*8)*13)%45);g.beginPath();g.moveTo(dx,-40);g.lineTo(dx,-40+l);g.stroke()}}
g.restore()}}
