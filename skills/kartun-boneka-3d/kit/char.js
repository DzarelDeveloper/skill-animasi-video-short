const CAST={
 gilang:{skin:'#f0b36e',hair:'#2e2521',shirt:'#2f9e68',trim:'#f4efe2',pants:'#3b4152',shoe:'#f4f0ea',sole:'#c9bfb2',style:'cap',cap:'#e2503c',jacket:true,logo:'7'},
 maya:{skin:'#d99a63',hair:'#33241f',shirt:'#f08aa8',trim:'#ffd23f',pants:'#4a76b8',shoe:'#fff3ea',sole:'#e5637f',style:'pony',overall:true},
 ucok:{skin:'#b97848',hair:'#221d1c',shirt:'#f3ecdc',trim:'#d9483b',pants:'#6a4c36',shoe:'#473631',sole:'#2c2220',style:'flat',stripe:true,mus:true,fat:1.14},
 nana:{skin:'#e8a96c',hair:'#2a1f1d',shirt:'#ffd23f',trim:'#e2503c',pants:'#7a5ac8',shoe:'#ff7d8f',sole:'#fff3ea',style:'twin',overall:true,logo:'★'},
 n1:{skin:'#d9975f',hair:'#2a2220',shirt:'#4f8fd0',trim:'#fff',pants:'#4a4a55',shoe:'#eee',sole:'#bbb',style:'flat'},
 n2:{skin:'#f0b778',hair:'#3a2a22',shirt:'#c96a4a',trim:'#ffe1a8',pants:'#3f6a5c',shoe:'#eee',sole:'#bbb',style:'pony'},
 n3:{skin:'#c4844f',hair:'#1f1b1b',shirt:'#8a70c8',trim:'#fff',pants:'#6b5a48',shoe:'#eee',sole:'#bbb',style:'cap',cap:'#3c78b0'},
};
const faces={},logos={};
function faceTex(name,s){const k=name+'|'+[s.eyes,s.mouth,s.brow,s.fx,Math.round((s.lx||0)*3),Math.round((s.ly||0)*3)].join();if(faces[k])return faces[k];
const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),ink='#2b1a18',d=CAST[name];g.lineCap='round';g.lineJoin='round';
const lx=(s.lx||0)*9,ly=(s.ly||0)*7;
for(const x of[78,178]){const cx=x+lx,cy=116+ly;g.fillStyle=ink;g.strokeStyle=ink;g.lineWidth=9;
 if(s.eyes=='star'){g.beginPath();g.ellipse(cx,cy,23,27,0,0,7);g.fill();g.fillStyle='#ffe25a';g.beginPath();for(let i=0;i<10;i++){const a=i*.628-1.57,r=i%2?8:19;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}g.fill();g.fillStyle='#fff';g.beginPath();g.arc(cx+9,cy-13,5,0,7);g.fill()}
 else if(s.eyes=='shock'){g.fillStyle='#fff';g.beginPath();g.arc(cx,cy,29,0,7);g.fill();g.lineWidth=6;g.stroke();g.fillStyle=ink;g.beginPath();g.arc(cx,cy,6,0,7);g.fill()}
 else if(s.eyes=='squeeze'){const d_=x<128?1:-1;g.beginPath();g.moveTo(cx-16*d_,cy-16);g.lineTo(cx+14*d_,cy);g.lineTo(cx-16*d_,cy+16);g.stroke()}
 else if(s.eyes=='happy'){g.beginPath();g.arc(cx,cy+8,17,Math.PI*1.1,Math.PI*1.9);g.stroke()}
 else if(s.eyes=='closed'){g.beginPath();g.moveTo(cx-17,cy);g.quadraticCurveTo(cx,cy+8,cx+17,cy);g.stroke()}
 else if(s.eyes=='wide'){g.fillStyle='#fff';g.beginPath();g.ellipse(cx,cy,22,27,0,0,7);g.fill();g.lineWidth=5;g.stroke();g.fillStyle=ink;g.beginPath();g.arc(cx+lx*.4,cy+ly*.4,12,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(cx+4,cy-5,5,0,7);g.fill()}
 else{const half=s.eyes=='half';g.save();if(half){g.beginPath();g.rect(cx-30,cy-5,60,50);g.clip()}g.beginPath();g.ellipse(cx,cy,16,22,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(cx+5,cy-(half?-2:9),6.5,0,7);g.fill();g.beginPath();g.arc(cx-5,cy+9,3,0,7);g.fill();g.restore();if(half){g.lineWidth=8;g.beginPath();g.moveTo(cx-21,cy-6);g.lineTo(cx+21,cy-6);g.stroke()}}}
g.strokeStyle='#3a2620';g.lineWidth=8;const b={neutral:[0,0],up:[-10,-10],worried:[-10,7],angry:[10,-6]}[s.brow||'neutral'];
for(const[x,sg]of[[78,1],[178,-1]]){g.beginPath();g.moveTo(x-19*sg,77+b[1]);g.quadraticCurveTo(x,68+(b[0]+b[1])/2,x+19*sg,77+b[0]);g.stroke()}
g.fillStyle='rgba(232,92,70,.33)';for(const x of[44,212]){g.beginPath();g.ellipse(x,160,24,14,0,0,7);g.fill()}
g.fillStyle=ink;g.strokeStyle=ink;g.lineWidth=7;const my=184,m=s.mouth||'smile';
if(d.mus){g.lineWidth=15;g.strokeStyle=d.hair;g.beginPath();g.moveTo(86,172);g.quadraticCurveTo(128,150,170,172);g.stroke();g.strokeStyle=ink;g.lineWidth=7}
g.beginPath();
if(m=='smile'){g.moveTo(108,my);g.quadraticCurveTo(128,my+14,148,my);g.stroke()}
else if(m=='flat'){g.moveTo(112,my+4);g.lineTo(144,my+4);g.stroke()}
else if(m=='sad'){g.moveTo(108,my+12);g.quadraticCurveTo(128,my-6,148,my+12);g.stroke()}
else if(m=='grin'){g.moveTo(96,my-8);g.lineTo(160,my-8);g.quadraticCurveTo(154,my+36,128,my+36);g.quadraticCurveTo(102,my+36,96,my-8);g.fill();g.fillStyle='#fff';g.fillRect(104,my-6,48,10);g.fillStyle='#e86060';g.beginPath();g.ellipse(128,my+27,17,7,0,0,7);g.fill()}
else if(m=='big'){g.ellipse(128,my+12,34,33,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(108,my-18,40,9);g.fillStyle='#e86060';g.beginPath();g.ellipse(128,my+30,20,11,0,0,7);g.fill()}
else if(m=='wavy'){g.moveTo(100,my+8);for(let i=1;i<=6;i++)g.lineTo(100+i*9.4,my+8+(i%2?-10:8));g.stroke()}
else if(m=='teeth'){g.fillStyle='#fff';g.roundRect(98,my-6,60,30,9);g.fill();g.stroke();g.beginPath();g.moveTo(98,my+9);g.lineTo(158,my+9);for(const x of[113,128,143]){g.moveTo(x,my-6);g.lineTo(x,my+24)}g.lineWidth=4;g.stroke()}
else if(m=='cat'){g.moveTo(102,my);g.quadraticCurveTo(116,my+20,128,my+2);g.quadraticCurveTo(140,my+20,154,my);g.stroke()}
else{const r={o:[13,18],open:[20,16],mid:[18,9]}[m]||[14,12];g.ellipse(128,my+6,r[0],r[1],0,0,7);g.fill();if(m=='open'){g.fillStyle='#e86060';g.beginPath();g.ellipse(128,my+15,11,5,0,0,7);g.fill()}}
return faces[k]=makeTex(c)}
function logoTex(txt,col){const k=txt+col;if(logos[k])return logos[k];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.font='100px Anton';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(txt,64,68);return logos[k]=makeTex(c)}
function bone(a,b,th,col,o){const d=V.sub(b,a),l=V.len(d)||1e-3,y=V.mul(d,1/l);let x=V.norm(V.cross(y,Math.abs(y[2])<.9?[0,0,1]:[1,0,0]));const z=V.cross(x,y),m=V.mul(V.add(a,b),.5);
put(rbox(th,1,th,th*.45),[x[0],x[1],x[2],0,y[0]*(l+th*.55),y[1]*(l+th*.55),y[2]*(l+th*.55),0,z[0],z[1],z[2],0,m[0],m[1],m[2],1],col,o)}
function ik(a,b,l1,l2,pole){let d=V.sub(b,a),L=V.len(d);const dir=V.mul(d,1/(L||1));L=Math.min(L,(l1+l2)*.999);const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x));let p=V.sub(pole,V.mul(dir,V.dot(pole,dir)));p=V.norm(p);return[V.add(V.add(a,V.mul(dir,x)),V.mul(p,h)),V.add(a,V.mul(dir,L))]}
const xf=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];
function drawChar(name,st){const d=CAST[name],f=d.fat||1,o={line:true};
const root=M.chain(M.T(...st.pos),M.RY(st.yaw||0),M.S(st.scale||1,st.scale||1,st.scale||1));
const sq=st.squash||0,hy=st.hipY??.46;
const body=M.chain(root,M.T(0,hy,0),M.RZ(st.side||0),M.RY(st.twist||0),M.RX(st.lean||0),M.S(1+sq*.5,1-sq,1+sq*.5));
const B=(x,y,z,w,h,dp,r,col,tp,opt,rz,rx)=>put(rbox(w,h,dp,r,tp||1),M.chain(body,M.T(x,y,z),M.RZ(rz||0),M.RX(rx||0)),col,opt||o);
B(0,.05,0,.43*f,.17,.3*f,.075,d.pants);
B(0,.31,0,.52*f,.46,.35*f,.15,d.shirt,.86);
if(d.jacket){for(const y of[.2,.33])B(0,y,0,.535*f-(y)*.06,.1,.368*f-y*.05,.05,d.shirt);B(0,.31,.182,.035,.39,.03,.012,d.trim);for(const s of[-1,1])B(s*.07,.41,.19,.02,.12,.02,.009,'#f1ead9',1,o,s*.06)}
if(d.stripe){for(const y of[.2,.32,.44])B(0,y,0,(.525-(y-.1)*.17)*f,.048,(.357-(y-.1)*.11)*f,.022,d.trim,1,{});B(.02,.54,0,.42,.08,.33,.04,'#57aecf')}
if(d.overall){B(0,.14,0,.54,.2,.37,.08,d.pants);B(0,.3,.165,.28,.22,.05,.02,d.pants);for(const s of[-1,1]){B(s*.13,.43,.158,.055,.22,.035,.015,d.pants,1,o,s*.04);B(s*.12,.39,.195,.05,.05,.03,.02,d.trim)}}
B(0,.535,0,.34,.07,.27,.035,d.stripe?'#57aecf':d.jacket?d.shirt:d.trim);
if(d.logo){const p=d.overall?[0,.29,.1945]:[-.145,.37,.183];put(quadMesh(),M.chain(body,M.T(...p),M.S(.13,.13,1)),'#ffffff',{tex:logoTex(d.logo,d.overall?'#ffffff':'#f4efe2')})}
for(const s of[-1,1]){const hip=xf(body,[s*.12*f,.02,0]);const ft=xf(root,(st.feet||[[-.14,0,0],[.14,0,0]])[s<0?0:1]);const an=V.add(ft,[0,.1*(st.scale||1),0]);const fwd=V.sub(xf(root,[0,0,1]),st.pos);
const[k,e]=ik(hip,an,.2,.2,fwd);bone(hip,k,.175,d.pants,o);bone(k,e,.155,d.pants,o);
const sm_=M.chain(M.T(...e),M.RY(st.yaw||0),M.S(st.scale||1,st.scale||1,st.scale||1),M.T(0,-.035,.045));put(rbox(.2,.12,.29,.055),sm_,d.shoe,o);put(rbox(.21,.045,.3,.02),M.mul(sm_,M.T(0,-.05,0)),d.sole,o);put(rbox(.09,.025,.06,.01),M.mul(sm_,M.T(0,.06,.04)),d.sole,{})}
const hands=[];
for(const s of[-1,1]){const sh=[s*.28*f,.44,0];const h=s<0?(st.handL||[-.37*f,.07,.04]):(st.handR||[.37*f,.07,.04]);const[el,hand]=ik(sh,h,.215,.215,[s*1,-.3,-.7]);
const a=xf(body,sh),b=xf(body,el),c=xf(body,hand);bone(a,b,.16,d.shirt,o);const mid=V.add(b,V.mul(V.sub(c,b),.45));bone(b,mid,.145,d.shirt,o);bone(mid,c,.105,d.skin,o);
const dir=V.norm(V.sub(c,b)),hc=V.add(c,V.mul(dir,.035));bone(V.sub(hc,V.mul(dir,.025)),V.add(hc,V.mul(dir,.025)),.155,d.skin,o);
const th=V.add(hc,V.add(V.mul(dir,-.005),[-s*.06,.03,.055]));put(rbox(.065,.065,.065,.032),M.T(...th),d.skin,o);hands.push(c)}
const hs=st.headScale||1;
const head=M.chain(body,M.T(0,.56,0),M.RY(st.headYaw||0),M.RX(st.headPitch||0),M.RZ(st.headTilt||0),M.S(hs,hs,hs));
const H=(x,y,z,w,h,dp,r,col,opt,rz,rx,tp)=>put(rbox(w,h,dp,r,tp||1),M.chain(head,M.T(x,y,z),M.RZ(rz||0),M.RX(rx||0)),col,opt||o);
H(0,.28,0,.57,.52,.5,.15,d.skin);
for(const s of[-1,1]){H(s*.29,.24,0,.07,.13,.1,.032,d.skin);H(s*.322,.24,.01,.02,.06,.04,.01,'#c9764a',{})}
put(quadMesh(),M.chain(head,M.T(0,.248,.2535),M.S(.43,.43,1)),'#ffffff',{tex:faceTex(name,st)});
const bangs=(y)=>[[-.21,-.012,.09,.17],[-.11,.012,.14,.06],[.02,-.006,.15,.12],[.15,.01,.13,-.05],[.235,-.02,.07,-.2]].forEach(([x,dy,w,rz])=>H(x,y+dy,.243,w,.085,.05,.022,d.hair,o,rz));
const slab=()=>{H(0,.52,-.01,.63,.17,.56,.07,d.hair);H(0,.37,-.21,.62,.33,.17,.07,d.hair);for(const s of[-1,1]){H(s*.288,.4,-.02,.085,.22,.42,.035,d.hair);H(s*.285,.27,.11,.07,.13,.09,.03,d.hair)}};
if(d.style=='cap'){H(0,.4,-.2,.6,.3,.19,.07,d.hair);for(const s of[-1,1])H(s*.29,.37,-.03,.08,.2,.35,.035,d.hair);H(0,.55,-.015,.62,.17,.55,.075,d.cap);H(.02,.5,.3,.42,.045,.2,.02,d.cap,o,0,.1);bangs(.453);H(0,.645,-.02,.09,.045,.09,.022,d.trim);H(0,.56,.262,.16,.08,.02,.01,d.trim)}
else if(d.style=='pony'){slab();bangs(.468);const sw=st.hairSwing||0;H(0,.52,-.31,.12,.12,.12,.05,d.trim);H(sw*.07,.4,-.39,.2,.3,.2,.09,d.hair,o,sw*.5,.35);H(sw*.16,.18,-.43,.15,.24,.15,.07,d.hair,o,sw*.9,.15)}
else if(d.style=='twin'){slab();bangs(.468);const sw=st.hairSwing||0;for(const s of[-1,1]){H(s*.34,.35,-.05,.09,.09,.09,.04,d.trim);H(s*(.39+sw*.02*s),.25,-.06,.15,.16,.15,.072,d.hair,o,s*.3+sw*.4);H(s*(.42+sw*.05*s),.12,-.06,.13,.14,.13,.063,d.hair,o,s*.3+sw*.6)}}
else{slab();bangs(.468);H(-.08,.63,-.02,.22,.08,.24,.03,d.hair,o,.14);H(.13,.62,.04,.16,.07,.2,.028,d.hair,o,-.18)}
return{head,body,hands}}
