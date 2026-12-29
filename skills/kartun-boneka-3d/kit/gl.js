// mini engine WebGL2: toon shading, bayangan, outline
const V={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],len:a=>Math.hypot(...a),norm:a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]};
const M={id:()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],
mul(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
T:(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],S:(x,y,z)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1],
RX:a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]},
RY:a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]},
RZ:a=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]},
chain(...m){return m.reduce((a,b)=>M.mul(a,b))},
persp(fov,asp,n,f){const t=1/Math.tan(fov/2);return[t/asp,0,0,0,0,t,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]},
ortho(s,n,f){return[1/s,0,0,0,0,1/s,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]},
look(e,t){const z=V.norm(V.sub(e,t)),x=V.norm(V.cross([0,1,0],z)),y=V.cross(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V.dot(x,e),-V.dot(y,e),-V.dot(z,e),1]}};
let gl,P,SP,LN,shadowFB,shadowTex;const SM=2048;
function prog(vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);gl.attachShader(p,h)}
['p','n','uv'].forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);p.u={};const k=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<k;i++){const n=gl.getActiveUniform(p,i).name.replace('[0]','');p.u[n]=gl.getUniformLocation(p,n)}return p}
function initGL(cv){gl=cv.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true,premultipliedAlpha:false});
P=prog(`#version 300 es
in vec3 p,n;in vec2 uv;uniform mat4 M,VP,LVP;uniform mat3 NM;out vec3 N,W;out vec4 L;out vec2 U;
void main(){vec4 w=M*vec4(p,1);W=w.xyz;N=NM*n;U=uv;L=LVP*w;gl_Position=VP*w;}`,
`#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 N,W;in vec4 L;in vec2 U;uniform vec3 col,eye,sun,sunCol,amb,fogCol;uniform float fogD,emis,useTex,alpha;uniform vec3 lp[8],lc[8];uniform sampler2DShadow sh;uniform sampler2D tex;out vec4 o;
void main(){vec4 base=vec4(col,alpha);if(useTex>.5){vec4 t=texture(tex,U);if(t.a<.02)discard;base=vec4(t.rgb,t.a*alpha);}
vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;vec3 c;
if(emis>.5){c=base.rgb;}else{
vec3 q=L.xyz/L.w*.5+.5;float s=1.;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){s=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(sh,vec3(q.xy+vec2(i,j)/1400.,q.z-.0022));s/=9.;}
float d=dot(n,sun);float k=smoothstep(-.02,.1,d)*.7+smoothstep(.55,.7,d)*.3;
vec3 light=amb*(.85+.25*n.y)+sunCol*k*s;
for(int i=0;i<8;i++){vec3 v=lp[i]-W;float r=length(v);float a=1./(1.+r*r*2.);light+=lc[i]*a*(.35+.65*smoothstep(-.1,.35,dot(n,v/r)));}
c=base.rgb*light;vec3 e=normalize(eye-W);c+=pow(1.-max(dot(n,e),0.),3.)*vec3(.06,.05,.04);}
float f=1.-exp(-max(length(eye-W)-6.,0.)*fogD);c=mix(c,fogCol,f*(emis>.5?.35:1.));o=vec4(c,base.a);}`);
SP=prog(`#version 300 es
in vec3 p;uniform mat4 M,LVP;void main(){gl_Position=LVP*M*vec4(p,1);}`,`#version 300 es
precision highp float;out vec4 o;void main(){o=vec4(1);}`);
LN=prog(`#version 300 es
in vec3 p,n;uniform mat4 M,VP;uniform mat3 NM;uniform float w;void main(){vec4 a=VP*M*vec4(p,1);vec4 b=VP*M*vec4(p+n*.01,1);vec2 d=normalize(b.xy/b.w-a.xy/a.w+1e-6);d.x*=9./16.;a.xy+=d*w*a.w*vec2(1.78,1)*min(1.,3./a.w);gl_Position=a;}`,`#version 300 es
precision highp float;uniform vec3 col;out vec4 o;void main(){o=vec4(col,1);}`);
shadowTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,shadowTex);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SM,SM);
for(const[k,v]of[['MIN_FILTER','LINEAR'],['MAG_FILTER','LINEAR'],['WRAP_S','CLAMP_TO_EDGE'],['WRAP_T','CLAMP_TO_EDGE'],['COMPARE_MODE','COMPARE_REF_TO_TEXTURE']])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl[v]);
shadowFB=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFB);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shadowTex,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);}
function mesh(P_,N_,U_,I){const vao=gl.createVertexArray();gl.bindVertexArray(vao);[[P_,3],[N_,3],[U_,2]].forEach(([d,s],i)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,gl.FLOAT,false,0,0)});const e=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);gl.bindVertexArray(null);return{vao,n:I.length}}
const cache={};
// kotak membulat ukuran w,h,d radius r; taper = skala atas
function rbox(w,h,d,r,taper=1){const key=[w,h,d,r,taper].join();if(cache[key])return cache[key];r=Math.min(r,w/2,h/2,d/2);const P_=[],N_=[],U_=[],I=[];const S=5;
const axis=(half,rr)=>{const a=[];for(let i=0;i<=S;i++)a.push(-half+rr-rr*Math.cos(i/S*Math.PI/2));for(let i=0;i<=S;i++)a.push(half-rr+rr*Math.sin(i/S*Math.PI/2));return a};
const H=[w/2,h/2,d/2],A=H.map(x=>axis(x,r));
for(let f=0;f<3;f++)for(const s of[-1,1]){const u=(f+1)%3,v=(f+2)%3,base=P_.length/3,au=A[u],av=A[v];
for(let j=0;j<av.length;j++)for(let i=0;i<au.length;i++){const q=[0,0,0];q[f]=s*H[f];q[u]=au[i];q[v]=av[j];const inner=q.map((x,k)=>Math.max(-H[k]+r,Math.min(H[k]-r,x)));let n=V.norm(V.sub(q,inner));const p=V.add(inner,V.mul(n,r));const t=1+(taper-1)*(p[1]/h+.5);p[0]*=t;p[2]*=t;P_.push(...p);N_.push(...n);U_.push(i/(au.length-1),j/(av.length-1))}
for(let j=0;j<av.length-1;j++)for(let i=0;i<au.length-1;i++){const a=base+j*au.length+i,b=a+1,c=a+au.length,e=c+1;s>0?I.push(a,b,e,a,e,c):I.push(a,e,b,a,c,e)}}
return cache[key]=mesh(P_,N_,U_,I)}
function quadMesh(){return cache.q||(cache.q=mesh([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],[0,0,1,0,0,1,0,0,1,0,0,1],[0,1,1,1,1,0,0,0],[0,1,2,0,2,3]))}
function torus(R,r,n=48,m=8){const P_=[],N_=[],U_=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const a=i/n*6.2832,b=j/m*6.2832,c=[Math.cos(a),Math.sin(a),0],nn=V.add(V.mul(c,Math.cos(b)),[0,0,Math.sin(b)]);P_.push(...V.add(V.mul(c,R),V.mul(nn,r)));N_.push(...nn);U_.push(0,0)}
for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;I.push(a,b,a+1,b,b+1,a+1)}return mesh(P_,N_,U_,I)}
function makeTex(cv,t){t=t||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
let LIST=[];
function put(msh,m,color,o={}){LIST.push({msh,m,c:typeof color=='string'?hex(color):color,o})}
function nmat(m){const a=[m[0],m[1],m[2]],b=[m[4],m[5],m[6]],c=[m[8],m[9],m[10]];return[...V.cross(b,c),...V.cross(c,a),...V.cross(a,b)]}
function render(env){const lvp=M.mul(M.ortho(6,.1,30),M.look(V.add(env.focus,V.mul(V.norm(env.sun),12)),env.focus));
gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);
gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFB);gl.viewport(0,0,SM,SM);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(SP);gl.uniformMatrix4fv(SP.u.LVP,false,lvp);
for(const it of LIST){if(it.o.emis||it.o.tex||it.o.noShadow)continue;gl.uniformMatrix4fv(SP.u.M,false,it.m);gl.bindVertexArray(it.msh.vao);gl.drawElements(gl.TRIANGLES,it.msh.n,gl.UNSIGNED_SHORT,0)}
gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,gl.canvas.width,gl.canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
const vp=M.mul(M.persp(env.fov,9/16,.1,120),M.look(env.eye,env.tgt));
gl.useProgram(LN);gl.uniformMatrix4fv(LN.u.VP,false,vp);gl.uniform1f(LN.u.w,.0028);gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);
for(const it of LIST){if(!it.o.line)continue;gl.uniformMatrix4fv(LN.u.M,false,it.m);gl.uniformMatrix3fv(LN.u.NM,false,nmat(it.m));gl.uniform3fv(LN.u.col,it.c.map((x,i)=>x*[.22,.14,.18][i]));gl.bindVertexArray(it.msh.vao);gl.drawElements(gl.TRIANGLES,it.msh.n,gl.UNSIGNED_SHORT,0)}
gl.disable(gl.CULL_FACE);gl.useProgram(P);const u=P.u;gl.uniformMatrix4fv(u.VP,false,vp);gl.uniformMatrix4fv(u.LVP,false,lvp);gl.uniform3fv(u.eye,env.eye);gl.uniform3fv(u.sun,V.norm(env.sun));gl.uniform3fv(u.sunCol,env.sunCol);gl.uniform3fv(u.amb,env.amb);gl.uniform3fv(u.fogCol,env.fog);gl.uniform1f(u.fogD,env.fogD);
gl.uniform3fv(u.lp,env.lp.flat());gl.uniform3fv(u.lc,env.lc.flat());gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shadowTex);gl.uniform1i(u.sh,0);gl.uniform1i(u.tex,1);gl.activeTexture(gl.TEXTURE1);
for(const pass of[0,1]){if(pass){gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)}
for(const it of LIST){const tr=!!(it.o.tex||it.o.alpha<1);if(tr!=!!pass)continue;gl.uniformMatrix4fv(u.M,false,it.m);gl.uniformMatrix3fv(u.NM,false,nmat(it.m));gl.uniform3fv(u.col,it.c);gl.uniform1f(u.emis,it.o.emis?1:0);gl.uniform1f(u.alpha,it.o.alpha??1);gl.uniform1f(u.useTex,it.o.tex?1:0);if(it.o.tex)gl.bindTexture(gl.TEXTURE_2D,it.o.tex);gl.bindVertexArray(it.msh.vao);gl.drawElements(gl.TRIANGLES,it.msh.n,gl.UNSIGNED_SHORT,0)}}
gl.depthMask(true);LIST=[];return vp}
