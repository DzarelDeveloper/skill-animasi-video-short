const W=1080,H=1920,FPS=30;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,sm=x=>{x=clamp(x);return x*x*(3-2*x)};
const R=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};
let cvGL,cv2,g2,T={},ring,ring2;
function textTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));return makeTex(c)}
function banner(txt,bg,fg,w=1024,h=256){return textTex(w,h,g=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle='#f7d77a';g.lineWidth=16;g.strokeRect(14,14,w-28,h-28);g.font=h*.55+'px Anton';g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg;g.fillText(txt,w/2,h*.53)})}
function setup(){cvGL=document.createElement('canvas');cvGL.width=W;cvGL.height=H;initGL(cvGL);cv2=document.getElementById('c');g2=cv2.getContext('2d');
T.sign=banner('CAPIT HOKI','#c73f3a','#fff4cf');T.gate=banner('PASAR RAKYAT','#2f7d6d','#fff4cf');T.es=banner('ES TEH 3RB','#f4e3bd','#a8432f');T.bakso=banner('BAKSO','#d9633c','#fff4cf');T.main=banner('LEMPAR GELANG','#3f6fa8','#fff4cf');
T.price=textTex(512,192,g=>{g.fillStyle='#f7cf55';g.fillRect(0,0,512,192);g.font='80px Anton';g.textAlign='center';g.fillStyle='#3b1c1c';g.fillText('1 KOIN = 1X',256,90);g.font='52px Anton';g.fillText('NGGAK ADA REFUND',256,162)});
T.floor=textTex(1024,1024,g=>{const s=128;for(let i=0;i<8;i++)for(let j=0;j<8;j++){const x=i*s,y=j*s;g.fillStyle=(i+j)%2?'#c8694a':'#efe0bb';g.fillRect(x,y,s,s);g.fillStyle=(i+j)%2?'#efe0bb':'#c8694a';g.beginPath();g.moveTo(x+64,y+22);g.lineTo(x+106,y+64);g.lineTo(x+64,y+106);g.lineTo(x+22,y+64);g.fill();g.fillStyle='#3f7a63';g.beginPath();g.arc(x+64,y+64,13,0,7);g.fill();g.strokeStyle='rgba(90,50,30,.45)';g.lineWidth=3;g.strokeRect(x,y,s,s)}});
ring=torus(3,.07);ring2=torus(1.6,.05)}
function box(x,y,z,w,h,d,col,r=.03,o={}){put(rbox(w,h,d,r),M.T(x,y,z),col,o)}
function sign(tex,x,y,z,w,h,ry=0){put(quadMesh(),M.chain(M.T(x,y,z),M.RY(ry),M.S(w,h,1)),'#ffffff',{tex,emis:true})}
function doll(x,y,z,col,s,rz){const m=M.chain(M.T(x,y,z),M.RZ(rz),M.S(s,s,s)),o={line:true};put(rbox(.2,.18,.16,.07),m,col,o);put(rbox(.22,.19,.18,.08),M.mul(m,M.T(0,.17,0)),col,o);for(const a of[-1,1]){put(rbox(.07,.08,.05,.03),M.chain(m,M.T(a*.08,.28,0)),col,o);put(rbox(.028,.036,.02,.01),M.chain(m,M.T(a*.045,.19,.092)),'#2a1a18',{})}put(rbox(.07,.05,.03,.02),M.chain(m,M.T(0,.13,.09)),'#fff1dc',{})}
const DC=['#f0809f','#f7cf55','#6fc3b4','#a995e0','#ef9554','#94c25a'];
const MX=.98;
function machine(t,claw){const o={line:true},x=MX,z=0;
box(x,.36,z,1.0,.72,.8,'#c7463f',.08,o);box(x,.74,z,1.06,.07,.86,'#f7cf55',.03,o);
for(const a of[-.48,.48])for(const b of[-.37,.37])box(x+a,1.36,z+b,.06,1.2,.06,'#f7cf55',.022,o);
box(x,2.01,z,1.06,.12,.86,'#c7463f',.04,o);box(x,2.23,z+.3,1.02,.3,.1,'#a8362f',.04,o);sign(T.sign,x,2.23,z+.356,.96,.25);
box(x,1.4,z-.38,.94,1.14,.03,'#8fc4c0',.01);
box(x-.25,.42,z+.405,.3,.22,.02,'#3b1c1c',.03);box(x+.2,.55,z+.41,.14,.035,.08,'#3a3a44');put(rbox(.09,.09,.09,.045),M.T(x+.2,.63,z+.44),'#3fbf78',o);
sign(T.price,x+.18,.28,z+.403,.46,.17);
for(let i=0;i<22;i++){const px=x-.1+R(i)*.5,pz=z-.27+R(i+40)*.42,py=.81+R(i+80)*.06;doll(px,py,pz,DC[1+i%5],.7,(R(i+7)-.5)*1.1)}
const cx=x+claw.x,cy=claw.y,cz=.14,q=cx+claw.sw*.05;box(x,1.9,cz,.94,.035,.035,'#b9bfc8',.01);box(cx,1.9,cz,.14,.08,.12,'#d8dce6',.03,o);
bone([cx,1.88,cz],[q,cy+.12,cz],.024,'#c9ced8',o);put(rbox(.14,.09,.14,.04),M.T(q,cy+.1,cz),'#e9ecf3',o);
for(const s of[-1,1]){const k=[q+s*(.075+claw.open*.08),cy+.01,cz];bone([q+s*.04,cy+.08,cz],k,.034,'#dfe3ec',o);bone(k,[q+s*(.03+claw.open*.11),cy-.1,cz],.03,'#dfe3ec',o)}
box(x,1.4,z+.405,.94,1.14,.004,'#e6f6ff',.001,{alpha:.06,emis:true});
for(const[a,w]of[[-.3,.05],[-.21,.02]])put(rbox(w,1.0,.004,.001),M.chain(M.T(x+a,1.42,z+.41),M.RZ(-.28)),'#ffffff',{alpha:.14,emis:true});
for(let i=0;i<11;i++)box(x-.5+i*.1,2.07,z+.44,.05,.05,.05,(Math.floor(t*5)+i)%3?'#fff3b0':'#ff9d7a',.024,{emis:true})}
function stall(x,z,ry,c1,sg,t){const m=M.chain(M.T(x,0,z),M.RY(ry));const B=(px,py,pz,w,h,d,c,r=.03,o={line:true},rx=0)=>put(rbox(w,h,d,r),M.chain(m,M.T(px,py,pz),M.RX(rx)),c,o);
B(0,.48,0,1.7,.96,.6,'#b5784a',.05);B(0,1.0,.05,1.82,.09,.75,'#e6bb78');for(const a of[-.82,.82])B(a,1.35,-.25,.08,2.7,.08,'#7a4c38',.02);
for(let i=0;i<8;i++){const c=i%2?c1:'#f6ecd4';B(-.875+i*.25,2.55,.03,.25,.06,.95,c,.02,{line:true},.32);B(-.875+i*.25,2.33,.48,.24,.2,.04,c,.08)}
for(let i=-2;i<=2;i++){const p=xf(m,[i*.3,1.14,.1]);if(i%2)doll(p[0],p[1],p[2],DC[(i+8+Math.round(x*3+9))%6],.8,Math.sin(t*2+i)*.05);else{B(i*.3,1.17,.1,.17,.25,.17,DC[(i+10)%6],.07);B(i*.3,1.33,.1,.06,.08,.06,'#f6ecd4',.02)}}
if(sg)put(quadMesh(),M.chain(m,M.T(0,.55,.31),M.S(1.3,.33,1)),'#ffffff',{tex:sg,emis:false})}
function tree(x,z,s,t){box(x,.8*s,z,.22*s,1.6*s,.22*s,'#8a5a3a',.08,{line:true});for(const[a,b,c,d]of[[0,2.0,0,1.2],[-.55,1.7,.1,.8],[.55,1.75,.1,.85],[.1,2.55,0,.75]]){put(rbox(d*s,d*.85*s,d*.8*s,d*.4*s),M.T(x+a*s+Math.sin(t*1.2+x)*.02,b*s,z+c),b>2.3?'#86b85a':'#6da352',{line:true})}}
function house(x,z,w,h,c,i){box(x,h/2,z,w,h,1.2,c,.05,{line:true});put(rbox(w+.25,.22,1.5,.05),M.chain(M.T(x,h+.1,z),M.RX(.12)),i%2?'#b85a40':'#99493a',{line:true});for(let j=0;j<3;j++){box(x-w*.3+j*w*.3,h*.58,z+.61,.32,.44,.05,'#6fa3b8',.02,{line:true});box(x-w*.3+j*w*.3,h*.58,z+.64,.03,.44,.02,'#f6ecd4',.005,{})}box(x,.45,z+.61,.42,.9,.05,'#8a5a3a',.02,{line:true})}
function carousel(x,z,t){box(x,.15,z,2.4,.3,1.8,'#e6bb78',.14,{line:true});box(x,1.3,z,.22,2.3,.22,'#f7cf55',.08,{line:true});put(rbox(2.7,.55,2.1,.2,.25),M.T(x,2.7,z),'#d9633c',{line:true});put(rbox(2.75,.14,2.15,.06),M.T(x,2.43,z),'#f6ecd4',{line:true});
for(let i=0;i<6;i++){const a=t*.8+i*1.047,px=x+Math.sin(a)*1.0,pz=z+Math.cos(a)*.7,py=.85+Math.sin(t*3+i*2)*.16;box(px,1.5,pz,.04,1.8,.04,'#f7cf55',.01);put(rbox(.42,.24,.22,.1),M.chain(M.T(px,py,pz),M.RY(a)),DC[i],{line:true});put(rbox(.16,.24,.16,.07),M.chain(M.T(px,py,pz),M.RY(a),M.T(.2,.17,0)),DC[i],{line:true})}}
function world(t){
put(rbox(40,.2,40,.02),M.T(0,-.11,-8),'#c9b08a');
put(quadMesh(),M.chain(M.T(0,.001,0),M.RX(-Math.PI/2),M.S(8.8,8.8,1)),'#ffffff',{tex:T.floor});
box(0,.02,-4.55,9,.06,.18,'#8d7a62',.02,{line:true});
stall(-2.35,-2.5,.3,'#d9633c',T.bakso,t);stall(.15,-3.5,0,'#2f9e8d',T.es,t);stall(2.75,-2.6,-.35,'#d99a34',T.main,t);
stall(-3.7,.1,1.25,'#8a70c8',null,t);stall(3.9,.0,-1.25,'#d9546a',null,t);
for(const s of[-1,1])box(s*1.75,1.7,-4.9,.22,3.4,.22,'#a8362f',.07,{line:true});box(0,3.45,-4.9,3.9,.62,.14,'#2f7d6d',.05,{line:true});sign(T.gate,0,3.45,-4.82,3.6,.52);
tree(-4.0,-4.4,1.15,t);tree(3.6,-5.2,1.3,t);tree(5.4,-2.4,1,t);tree(-5.6,-1.6,1,t);
['#e8c9a0','#d9a08a','#b9cbb0','#e6d3a8','#c4bfd8','#e0b59a'].forEach((c,i)=>house(-7.2+i*2.9,-10.5,2.5,2.0+R(i+4)*1.1,c,i));
carousel(3.1,-7.2,t);
const fc=[-3.6,3.9,-9],a0=t*.3;put(ring,M.T(...fc),'#d9546a',{noShadow:true,line:true});put(ring2,M.T(...fc),'#f7cf55',{noShadow:true});
for(let i=0;i<10;i++){const a=a0+i*.6283,p=[fc[0]+Math.cos(a)*3,fc[1]+Math.sin(a)*3,fc[2]];bone(fc,p,.05,'#f6ecd4',{noShadow:true});put(rbox(.5,.42,.36,.14),M.T(p[0],p[1]-.28,p[2]+.1),DC[i%6],{noShadow:true,line:true})}
for(const s of[-1,1])bone([fc[0]+s*1.6,0,fc[2]-.2],fc,.18,'#7d8fa8',{noShadow:true,line:true});
for(const[z,y0]of[[-2.1,3.25],[-4.4,3.0]])for(let i=0;i<16;i++){const f=k=>[-4.5+k*.6,y0-.28*Math.sin((k%8)/8*3.1416)+Math.sin(t*2+k)*.012,z];const p=f(i),n=f(i+1);bone(p,n,.014,'#5d4438',{noShadow:true});put(rbox(.17,.2,.04,.02,.1),M.chain(M.T(p[0]+.25,(p[1]+n[1])/2-.12,z),M.RZ(Math.sin(t*3+i)*.14)),DC[i%6],{noShadow:true,line:true})}
// pengunjung yang lalu-lalang
[[0,-1.85,.55,0],[1,-4.2,.42,2.6],[2,-2.0,-.5,5.1]].forEach(([i,z,sp,off])=>{const dir=sp>0?1:-1,x=((((t*Math.abs(sp)+off)%9)+9)%9-4.5)*dir,ph=t*9+off;
drawChar('n'+(i+1),{pos:[x,Math.abs(Math.sin(ph))*.04,z-(i==0?.0:0)],yaw:dir*1.57,scale:.88,side:Math.sin(ph)*.05,lean:.07,feet:[[-.13,Math.max(0,Math.sin(ph))*.11,Math.cos(ph)*.17],[.13,Math.max(0,-Math.sin(ph))*.11,-Math.cos(ph)*.17]],handL:[-.36,.1,-Math.cos(ph)*.2],handR:[.36,.1,Math.cos(ph)*.2],eyes:'open',mouth:'smile'})});
for(const[bx,bz]of[[-1.75,-1.3],[2.2,-1.2]]){box(bx,.3,bz,.05,.6,.05,'#7a4c38',.01);for(let i=0;i<5;i++){const x=bx-.28+i*.14+Math.sin(t*1.7+i*2+bx)*.04,y=1.55+(i%2)*.3+Math.sin(t*2+i)*.05;put(rbox(.24,.3,.24,.115),M.T(x,y,bz),DC[(i+2)%6],{line:true});bone([x,y-.15,bz],[bx,.6,bz],.008,'#f6ecd4',{noShadow:true})}}}
