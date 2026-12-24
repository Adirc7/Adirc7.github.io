// The five places of the journey, with a small motion each: the water of V-12 shimmers, Vera turns, light runs up the Core and its ring turns,
// the instrument turns, the wheel of Helios turns. Each begins as the still picture and rests while it is out of sight.
{
const DATA={"v12":{"w":219,"h":210,"fit":[0.0120841,-0.0120676,-1.2553571,1.0729167]},"vera":{"w":212,"h":213,"fit":[0.0108986,-0.0108938,-1.1635914,1.1600874],"sec":64,"m":14},"helios":{"w":226,"h":155,"fit":[0.0112327,-0.0112405,-1.2261214,0.7517483],"n":48,"cols":8,"fw":219,"fh":141,"x":0,"y":-4,"z":1,"sec":8,"o":[109.1565,60.3618],"e":[83.6284,17.7248],"f":[-30.5268,48.5572]},"tool":{"n":16,"cols":8,"fw":95,"fh":142,"x":-4,"y":-4,"z":2,"w":101,"h":160,"sec":2.9},"core":{"n":75,"cols":5,"fw":190,"fh":64,"x":-2,"y":77,"z":1,"w":197,"h":230,"sec":5.4}}, list=document.querySelector('.trip');
if(list&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
const io=new IntersectionObserver(e=>{ if(e.some(x=>x.isIntersecting)){ io.disconnect(); begin().catch(e=>self.__why?.(e)); } },{rootMargin:'900px 0px'}); io.observe(list);
}
async function begin(){
const raw=async s=>{ const i=new Image(); i.src='img/'+s; await i.decode(); return i; }, pic=async s=>{ const i=await raw(s); return self.createImageBitmap?createImageBitmap(i).catch(()=>i):i; };
const plate=k=>{ const D=DATA[k], box=list.querySelector(`[data-k=${k}]`), c=document.createElement('canvas'), x=c.getContext('2d'), m=D.m||0, a=D.w-2*m, b=D.h-2*m; c.setAttribute('aria-hidden','true'); c.style.cssText=`inset:auto;left:${-m/a*100}%;top:${-m/b*100}%;width:${100+200*m/a}%;height:${100+200*m/b}%`; box.append(c);
 // fits the board to the screen; says whether it had to change
 return {c,x,on(){ box.classList.add('on'); },fit(){ const q=c.getBoundingClientRect(), w=Math.max(8,Math.round(q.width*Math.min(3,devicePixelRatio||1))), h=Math.max(8,Math.round(q.height*Math.min(3,devicePixelRatio||1))); if(w===c.width&&h===c.height&&c.ok) return false; c.width=w; c.height=h; c.ok=true; x.setTransform(w/D.w,0,0,h/D.h,0,0); x.imageSmoothingQuality='high'; return true; }}; };
const acts=[], chip=[], add=async(f,to=acts)=>{ try{ to.push(await f()); }catch(e){ self.__why?.(e); } };
const core=async()=>{ const D=DATA.core, [dim,lit,ring,lines,s]=await Promise.all(['','-lit','=ring','-lines','-shade'].map(n=>pic(n[0]==='='?'live-ring.webp':`live-core${n}.webp`))), p=plate('core'), {x,c}=p, q=document.createElement('canvas'), y=q.getContext('2d');
 return t=>{ if(p.fit()){ q.width=c.width; q.height=c.height; y.setTransform(c.width/D.w,0,0,c.height/D.h,0,0); y.imageSmoothingQuality='high'; } x.clearRect(0,0,D.w,D.h); x.drawImage(s,0,0,D.w,D.h); x.drawImage(dim,0,0,D.w,D.h); const g=y.createLinearGradient(0,0,0,D.h); for(let i=0;i<=16;i++){ const w=.66+.36*Math.sin(2*Math.PI*(i/16*1.35+t/4.2)+1.2); g.addColorStop(i/16,`rgba(0,0,0,${w*w})`); } y.globalCompositeOperation='copy'; y.drawImage(lit,0,0,D.w,D.h); y.globalCompositeOperation='destination-in'; y.fillStyle=g; y.fillRect(0,0,D.w,D.h); x.drawImage(q,0,0,D.w,D.h); const v=t/D.sec*D.n, k=Math.floor(v), at=(k,w)=>{ y.globalAlpha=w; y.drawImage(ring,k%D.cols*D.fw,Math.floor(k/D.cols)*D.fh,D.fw,D.fh,D.x,D.y,D.fw,D.fh); }; y.globalCompositeOperation='copy'; at(k%D.n,1-v+k); y.globalCompositeOperation='lighter'; at((k+1)%D.n,v-k); y.globalAlpha=1; x.drawImage(q,0,0,D.w,D.h); x.drawImage(lines,0,0,D.w,D.h); p.on(); }; };
const tool=async()=>{ const D=DATA.tool, [a,s]=await Promise.all([pic('live-tool.webp'),pic('live-tool-shade.webp')]), p=plate('tool'), {x}=p, at=(k,w)=>{ x.globalAlpha=w; x.drawImage(a,k%D.cols*D.fw*D.z,Math.floor(k/D.cols)*D.fh*D.z,D.fw*D.z,D.fh*D.z,D.x,D.y,D.fw,D.fh); };
 return t=>{ const v=t/D.sec*D.n, k=Math.floor(v), f=v-k; p.fit(); x.clearRect(0,0,D.w,D.h); x.globalCompositeOperation='source-over'; at(k%D.n,1-f); x.globalCompositeOperation='lighter'; at((k+1)%D.n,f); x.globalCompositeOperation='destination-over'; x.globalAlpha=1; x.drawImage(s,0,0,D.w,D.h); p.on(); }; };
// the planet, the water and the lamps of the wheel are drawn on the graphics chip, by the same rules as the still pictures
const cv=document.createElement('canvas'), gl=cv.getContext('webgl2',{alpha:true,antialias:false,depth:false,powerPreference:'low-power'});
const NOISE=`#version 300 es
precision highp float; precision highp int;
#define ss(a,b,x) smoothstep(a,b,x)
float h3(ivec3 p){ uint n=uint(p.x)*374761393u+uint(p.y)*668265263u+uint(p.z)*2147483647u; n=(n^(n>>13))*1274126177u; return float((n^(n>>16))&0xffffffu)/16777215.; }
float noise(vec3 p){ ivec3 i=ivec3(floor(p)); vec3 f=p-floor(p); f=f*f*(3.-2.*f); vec2 e=vec2(0,1);
#define H(a,b,c) h3(i+ivec3(a,b,c))
return mix(mix(mix(H(0,0,0),H(1,0,0),f.x),mix(H(0,1,0),H(1,1,0),f.x),f.y),mix(mix(H(0,0,1),H(1,0,1),f.x),mix(H(0,1,1),H(1,1,1),f.x),f.y),f.z); }
float fbm(vec3 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+vec3(7.1,3.3,5.7); a*=.5; } return s; }
vec3 rx(vec3 p,float a){ float c=cos(a), s=sin(a); return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z); } vec3 ry(vec3 p,float a){ float c=cos(a), s=sin(a); return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z); } vec3 rz(vec3 p,float a){ float c=cos(a), s=sin(a); return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z); }
vec3 ready(vec3 c){ c=max(c,0.); return pow(clamp(c/(1.+.18*c*c),0.,1.),vec3(1./2.2)); }
uniform vec4 fit; uniform vec2 big; uniform float t; out vec4 o; vec2 eye(vec2 px){ return vec2(px.x,big.y-px.y)*fit.xy+fit.zw; }
`;
const WATER=NOISE+`void main(){ vec2 e=eye(gl_FragCoord.xy);
#define TO(p) ry(rx(rz(p,-.18),-1.02),.2)
vec3 d=TO(vec3(0,0,-1)), q=TO(vec3(1,0,0))*e.x+TO(vec3(0,1,0))*e.y-d*4.; q+=d*(-q.y/d.y); float r=length(q.xz); if(r>.9){ o=vec4(0); return; } float a=.045*t, c=cos(a), s=sin(a); q.xz=vec2(c*q.x-s*q.z,s*q.x+c*q.z);
vec3 w=vec3(q.x*2.2,q.z*2.2,1.3+.050*t); float a1=fbm(w), b1=fbm(w+vec3(5,2,1)); vec3 v=vec3(q.x*3.4+a1*2.6,q.z*3.4+b1*2.6,.4+.085*t); float f=fbm(v), ca=pow(max(0.,1.-abs(2.*fbm(v*1.3+vec3(2,8,3))-1.)),9.), g=ss(.62,.875,r);
o=vec4(ready(vec3(.020,.17,.46)*(.55+1.2*f)+vec3(.42,.72,.92)*(.62*ca+.50*g*g)),1.); }`;
const AXIS=`const float PI=3.14159265; const vec3 A=vec3(-.0196078,.9803922,.1960784), U=vec3(.9998001,.0199960,0.), V=vec3(-.0039208,.1960392,-.9805882);\n`;
// the skin of the planet once: its colours, and how it slopes
const SKIN=NOISE.replace('out vec4 o;','layout(location=0) out vec4 o; layout(location=1) out vec4 s;')+AXIS+`void main(){ float ph=gl_FragCoord.x/1024.*2.*PI, th=gl_FragCoord.y/512.*PI; vec3 ep=-sin(ph)*U+cos(ph)*V, m=cos(ph)*U+sin(ph)*V, p=sin(th)*m+cos(th)*A, et=cos(th)*m-sin(th)*A; float e=.003, n=fbm(p*2.6), gp=(fbm((p+e*ep)*2.6)-fbm((p-e*ep)*2.6))/(2.*e), gt=(fbm((p+e*et)*2.6)-fbm((p-e*et)*2.6))/(2.*e); p*=1.+.045*(n-.5);
float n1=fbm(p*3.4), n2=fbm(p*8.+vec3(4,2,9)); vec3 c=mix(vec3(.42,.49,.56),vec3(.80,.88,.94),ss(.38,.58,n1)); c=mix(c,vec3(.20,.23,.27),ss(.60,.72,n2)*.8); o=vec4(c,1.); s=vec4(.045*gp+.5,.045*gt+.5,n,1.); }`;
const PLANET=NOISE+AXIS+`uniform sampler2D skin,slope; const vec3 D[7]=vec3[7](vec3(-.02,.20,.150),vec3(.27,.05,.105),vec3(-.30,.12,.120),vec3(.17,.36,.080),vec3(-.17,.42,.075),vec3(.45,.20,.070),vec3(-.48,.30,.065));
vec3 spin(vec3 p,float a){ float c=cos(a), s=sin(a); return p*c+cross(A,p)*s+A*dot(A,p)*(1.-c); }
float bulge(vec3 p){ float d=length(p)-1.; for(int i=0;i<7;i++) d=min(d,length(p-normalize(vec3(D[i].x,1.,D[i].y)))-D[i].z); return d; }
vec4 look(vec2 e){ 
#define TO(p) spin(rx(p,-.42),-t)
 vec3 d=TO(vec3(0,0,-1)), up=TO(vec3(0,1,0)), org=TO(vec3(1,0,0))*e.x+up*e.y-d*4., L=TO(normalize(vec3(-.55,.66,.62))), Ro=TO(normalize(vec3(.5191,-.3737,-.55))); float best=1e9; int m=0; vec3 n=vec3(0), p=n; float b=dot(org,d), k=b*b-dot(org,org)+1.;
 vec2 uv=vec2(0); if(k>0.){ best=-b-sqrt(k); p=org+d*best; for(int j=0;j<2;j++){ vec3 u=normalize(p); uv=vec2(atan(dot(u,V),dot(u,U))/(2.*PI),acos(clamp(dot(u,A),-1.,1.))/PI); float R=1.+.045*(textureLod(slope,uv,0.).b-.5), q=b*b-dot(org,org)+R*R; if(q<0.) break; best=-b-sqrt(q); p=org+d*best; } m=1; }
 for(int i=0;i<7;i++){ vec3 c=normalize(vec3(D[i].x,1.,D[i].y)), w=org-c; float R=D[i].z, bb=dot(w,d), q=bb*bb-dot(w,w)+R*R; if(q>0.){ float s=-bb-sqrt(q); if(s<best){ best=s; m=i==0?3:2; p=org+d*s; n=normalize(p-c); } }
  float h=.28*R, rc=1.10*R, dn=dot(d,c), wn=dot(w,c); vec3 dp=d-c*dn, wp=w-c*wn; float aa=dot(dp,dp), bc=dot(dp,wp), qc=bc*bc-aa*(dot(wp,wp)-rc*rc); if(qc>0.){ float s=(-bc-sqrt(qc))/aa; if(abs(wn+dn*s)<h&&s<best&&s>0.){ best=s; m=4; p=org+d*s; n=normalize(wp+dp*s); } float s2=((dn<0.?h:-h)-wn)/dn; if(length(wp+dp*s2)<rc&&s2<best&&s2>0.){ best=s2; m=4; p=org+d*s2; n=dn<0.?c:-c; } } }
 if(m==0) return vec4(0); vec3 al, E=vec3(0); float sp=.2, nz;
 if(m==1){ vec3 u=normalize(p); nz=max(.12,-dot(u,d)); float lod=clamp(log2(.95/nz),0.,3.), ph=uv.x*2.*PI, th=uv.y*PI; al=textureLod(skin,uv,lod).rgb; vec2 g=textureLod(slope,uv,lod).rg-.5; vec3 mm=cos(ph)*U+sin(ph)*V; n=normalize(u-g.x*(-sin(ph)*U+cos(ph)*V)-g.y*(cos(th)*mm-sin(th)*A)); }
 else{ al=m==2?vec3(.50,.55,.60):m==3?vec3(.66,.70,.74):vec3(.30,.34,.38); if(m<4&&fract((atan(p.z,p.x)+PI)/(2.*PI)*40.)<.10) al*=.7; vec3 q=p-A; if(m==3&&q.z>0.&&abs(q.x)<.030&&q.y>.035&&q.y<.14) E=vec3(3.4,1.45,.28); if(m==4&&length(q)<.21&&q.z>.05&&abs(q.x-.07)<.022&&abs(q.y+.02)<.03) E=vec3(2.8,1.2,.25); }
 al*=1.12; if(max(E.x,max(E.y,E.z))>.25) al*=.25; E*=.35; float dif=max(dot(n,L),0.), sh=1.; if(dif>0.) for(int i=0;i<7;i++){ vec3 w=normalize(vec3(D[i].x,1.,D[i].y))-p-n*.004; float s=dot(w,L); if(s>.02) sh=min(sh,clamp(10.*(sqrt(max(0.,dot(w,w)-s*s))-D[i].z)/s,0.,1.)); }
 float ao=0., sc=1.; for(int j=1;j<5;j++){ float h=.035*float(j); ao+=(h-bulge(p+n*h))*sc; sc*=.7; } ao=.25+.75*clamp(1.-3.2*max(ao,0.),0.,1.);
 float spec=pow(max(dot(n,normalize(L-d)),0.),28.)*sp*dif*sh*2., fr=pow(1.-max(-dot(n,d),0.),3.), rim=max(dot(n,Ro),0.), hs=dot(n,up)*.5+.5; vec3 kc=vec3(.97,1.,1.), li=kc*dif*(.12+.88*sh)*.92+mix(vec3(.62,.64,.70),vec3(1),hs)*.42*ao+vec3(.05,.09,.13)*(rim*.55+fr*.35)*ao;
 return vec4(al*li+kc*spec+E,1.); }
void main(){ const vec2 S[8]=vec2[8](vec2(1,-3),vec2(-1,3),vec2(5,1),vec2(-3,-5),vec2(-5,5),vec2(-7,-1),vec2(3,7),vec2(7,-7)); vec4 c=vec4(0); for(int j=0;j<8;j++) c+=look(eye(gl_FragCoord.xy+S[j]/16.)); c*=.125; if(c.a<.004){ o=vec4(0); return; } vec3 v=clamp(pow(ready(c.rgb/c.a),vec3(.92))*vec3(.90,.98,1.05),0.,1.); o=vec4(v*c.a,c.a); }`;
// the wheel comes as a sheet of pictures, a sixth of a turn that closes on itself; between two of them each is turned a little to meet the other. The lamps are lit here
const WHEEL=NOISE+(D=>`const float PI=3.14159265; uniform sampler2D sheet,rim; uniform vec3 at; uniform float turn; uniform vec2 k; const vec2 C=vec2(${D.o}); const mat2 E=mat2(${D.e},${D.f}), I=inverse(E); const float STEP=PI/3./${D.n}.;
vec2 swing(vec2 p,float a){ vec2 q=I*(p-C); float c=cos(a), s=sin(a); return C+E*vec2(c*q.x+s*q.y,c*q.y-s*q.x); }
vec4 cell(sampler2D m,float n,vec2 p){ const vec2 z=vec2(${D.fw},${D.fh}); vec2 q=p-vec2(${D.x},${D.y}); if(any(lessThan(q,vec2(.5)))||any(greaterThan(q,z-.5))) return vec4(0); return textureLod(m,(vec2(mod(n,${D.cols}.),floor(n/${D.cols}.))*z+q)/vec2(textureSize(m,0)),0.); }
vec3 light(vec3 c){ vec3 y=pow(c,vec3(2.2)); return (1.-sqrt(max(vec3(0),1.-.72*y*y)))/max(.36*y,1e-4); }
#define TO(p) ry(rx(p,-.62),.35)
void main(){ vec3 d=TO(vec3(0,0,-1)), R=TO(vec3(1,0,0)), U=TO(vec3(0,1,0)); float aa=dot(d.xz,d.xz); vec4 sum=vec4(0); const int N=16; for(int j=0;j<N;j++){ vec2 q=vec2(gl_FragCoord.x,big.y-gl_FragCoord.y)+fract(vec2(.7548777,.5698403)*float(j)+.25)-.5, e=q*fit.xy+fit.zw, p0=swing(q*k,-at.z*STEP), p1=swing(q*k,(1.-at.z)*STEP);
 vec4 b=mix(cell(sheet,at.x,p0),cell(sheet,at.y,p1),at.z); if(b.a<.01) continue; vec3 c=b.rgb/b.a; float v=mix(cell(rim,at.x,p0).r,cell(rim,at.y,p1).r,at.z);
 if(v>.03){ vec3 g=R*e.x+U*e.y-d*4.; float t=1e9, bb=dot(g.xz,d.xz), gg=dot(g.xz,g.xz), w=bb*bb-aa*(gg-1.288225), s; int side=0; if(w>0.){ s=(-bb-sqrt(w))/aa; if(abs(g.y+d.y*s)<.105){ t=s; side=2; } } s=(.105-g.y)/d.y; w=length(g.xz+d.xz*s); if(w>.865&&w<1.135&&s<t){ t=s; side=1; } if(side==0){ w=bb*bb-aa*(gg-.748225); if(w>0.){ s=(-bb+sqrt(w))/aa; if(abs(g.y+d.y*s)<.105){ t=s; side=3; } } }
  if(side>0){ vec3 p=g+d*t, l=light(c), h; float a=mod(atan(p.z,p.x)+turn+PI,2.*PI), row=side==1?(length(p.xz)-1.)/.05:p.y/.05, n=a/(2.*PI)*150., x=fract(n), y=fract(row); h=fract(n*.32)<.05?l*.45:l;
   if(abs(row)<(side==1?2.:1.5)&&x>.22&&x<.78&&y>.25&&y<.72){ float z=h3(ivec3(int(n),int(floor(row))+9,side)); h=a>PI+.35&&a<PI+1.25?h*.25+vec3(.12,1.,.28)*(.682+.434*z):z>.52?h*.25+vec3(1.,.5,.12)*(.248+.93*z):h*vec3(.13,.155,.19); } c=mix(c,ready(h),v); } }
 sum+=vec4(c*b.a,b.a); } o=sum/float(N); }`)(DATA.helios);
const FULL='#version 300 es\nvoid main(){ gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0,1); }';
const quick=gl?.getExtension('KHR_parallel_shader_compile'), rest=ms=>new Promise(r=>setTimeout(r,ms));
const make=async f=>{ const p=gl.createProgram(), S=[[gl.VERTEX_SHADER,FULL],[gl.FRAGMENT_SHADER,f]].map(([k,s])=>{ const x=gl.createShader(k); gl.shaderSource(x,s); gl.compileShader(x); gl.attachShader(p,x); return x; }); gl.linkProgram(p); if(quick) for(let n=0;n<200&&!gl.getProgramParameter(p,quick.COMPLETION_STATUS_KHR);n++) await rest(30); if(!gl.getProgramParameter(p,gl.LINK_STATUS)) throw Error(gl.getShaderInfoLog(S[1])||gl.getProgramInfoLog(p)); const u={}; for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){ const n=gl.getActiveUniform(p,i).name; u[n]=gl.getUniformLocation(p,n); } return {p,u}; };
const paint=({p,u},D,{c,x},t)=>{ const w=c.width, h=c.height; if(cv.width<w||cv.height<h){ cv.width=Math.max(w,cv.width); cv.height=Math.max(h,cv.height); } gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(0,cv.height-h,w,h); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(p); gl.uniform4f(u.fit,D.fit[0]*D.w/w,D.fit[1]*D.h/h,D.fit[2],D.fit[3]); gl.uniform2f(u.big,w,cv.height); gl.uniform1f(u.t,t); if(u.k) gl.uniform2f(u.k,D.w/w,D.h/h); gl.drawArrays(gl.TRIANGLES,0,3); x.globalCompositeOperation='copy'; x.drawImage(cv,0,0,w,h,0,0,D.w,D.h); };
const water=async()=>{ const D=DATA.v12, [g,mask]=await Promise.all([make(WATER),pic('live-water.webp')]), p=plate('v12'), {x}=p; return t=>{ p.fit(); paint(g,D,p,t); x.globalCompositeOperation='destination-in'; x.drawImage(mask,0,0,D.w,D.h); p.on(); }; };
const vera=async()=>{ const D=DATA.vera, g=await make(PLANET), k=await make(SKIN), T=[0,1].map(()=>{ const a=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,a); gl.texStorage2D(gl.TEXTURE_2D,8,gl.RGBA8,1024,512); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE); return a; }), f=gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,f); T.forEach((a,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,a,0)); gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]); gl.viewport(0,0,1024,512); gl.useProgram(k.p); gl.drawArrays(gl.TRIANGLES,0,3); T.forEach((a,i)=>{ gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,a); gl.generateMipmap(gl.TEXTURE_2D); }); gl.useProgram(g.p); gl.uniform1i(g.u.skin,0); gl.uniform1i(g.u.slope,1);
 const p=plate('vera'); return t=>{ p.fit(); paint(g,D,p,t*2*Math.PI/D.sec); p.on(); }; };
await Promise.all([add(core),add(tool)]);
const wheel=async()=>{ const D=DATA.helios, [g,a,m,s]=await Promise.all([make(WHEEL),raw('live-wheel.webp'),raw('live-rim.webp'),pic('live-helios-shade.webp')]), p=plate('helios'), {x}=p; gl.useProgram(g.p); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true); [a,m].forEach((i,n)=>{ gl.activeTexture(gl.TEXTURE2+n); gl.bindTexture(gl.TEXTURE_2D,gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE); }); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(g.u.sheet,2); gl.uniform1i(g.u.rim,3);
 return t=>{ const v=t/D.sec*D.n, k=Math.floor(v); p.fit(); gl.useProgram(g.p); gl.uniform3f(g.u.at,k%D.n,(k+1)%D.n,v-k); gl.uniform1f(g.u.turn,t/D.sec*Math.PI/3%(2*Math.PI)); paint(g,D,p,t); x.globalCompositeOperation='destination-over'; x.drawImage(s,0,0,D.w,D.h); p.on(); }; };
if(gl){ cv.width=cv.height=16; await add(water,chip); await add(vera,chip); await add(wheel,chip); }
// a phone that cannot keep up lets the water, the planet and the wheel rest
let t=0, last=0, slow=0, on=false, seen=false; const tick=now=>{ if(!on) return; requestAnimationFrame(tick); const d=now-last; if(d<38) return; last=now; if(d<250) t+=d/1000; slow=Math.max(0,slow+(d>125?1:-1)); if(slow>14) chip.length=0; for(const f of acts) f(t); for(const f of chip) f(t); };
const go=()=>{ const want=seen&&!document.hidden; if(want&&!on){ on=true; last=performance.now(); requestAnimationFrame(tick); } else if(!want) on=false; };
new IntersectionObserver(e=>{ seen=e[e.length-1].isIntersecting; go(); }).observe(list); document.addEventListener('visibilitychange',go);
}
}
