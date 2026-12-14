/* Floret game logic (three.js r128). data.js must load first. */
const $=s=>document.querySelector(s),rnd=(a,b)=>a+Math.random()*(b-a);
/* renderer + shaders */
const R=new THREE.WebGLRenderer({canvas:$('#cv'),antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(58,1,.1,400);S.fog=new THREE.Fog(0xcfe9ff,40,150);
const U={t:{value:0},top:{value:new THREE.Color(0x4a9be8)},hor:{value:new THREE.Color(0xcfe9ff)},sunD:{value:new THREE.Vector3(0,1,0)},night:{value:0},lit:{value:1}};
const NZ='float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}';
const SM=(v,f,o)=>new THREE.ShaderMaterial(Object.assign({uniforms:U,vertexShader:v,fragmentShader:NZ+f},o));
const WV='varying vec3 w;varying float d;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;d=length((viewMatrix*p).xyz);gl_Position=projectionMatrix*viewMatrix*p;}';
const sky=new THREE.Mesh(new THREE.SphereGeometry(300,32,16),SM('varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
'uniform vec3 top,hor,sunD;uniform float night,t;varying vec3 vP;void main(){vec3 d=normalize(vP);float y=max(d.y,0.);vec3 c=mix(hor,top,pow(y,.5));float s=max(dot(d,sunD),0.);c+=vec3(1.,.85,.6)*(pow(s,600.)*3.+pow(s,10.)*.22);vec2 q=d.xz/(d.y+.35)*2.;float cl=n(q+t*.02)*.6+n(q*2.1-t*.03)*.3+n(q*4.3)*.1;cl=smoothstep(.55,.9,cl)*smoothstep(0.,.25,d.y);c=mix(c,mix(vec3(1.),hor,.35)*(1.-.7*night),cl*.8);c+=step(.9975,h(floor(d.xz/(d.y+.4)*90.)))*night*smoothstep(.1,.5,d.y);gl_FragColor=vec4(c,1.);}',{side:THREE.BackSide,depthWrite:false,fog:false}));S.add(sky);
const gnd=new THREE.Mesh(new THREE.CircleGeometry(130,64),SM(WV,'uniform float lit;uniform vec3 hor,ga,gb;varying vec3 w;varying float d;void main(){float a=n(w.xz*.35)*.6+n(w.xz*1.7)*.3+n(w.xz*7.)*.1;vec3 c=mix(ga,gb,a);c=mix(c,vec3(.55,.42,.25),smoothstep(.62,.75,n(w.xz*.12))*.3);c*=lit;gl_FragColor=vec4(mix(c,hor,smoothstep(40.,150.,d)),1.);}'));gnd.rotation.x=-Math.PI/2;S.add(gnd);
const shp=new THREE.Mesh(new THREE.CircleGeometry(60,32),new THREE.ShadowMaterial({opacity:.35}));shp.rotation.x=-Math.PI/2;shp.position.y=.02;shp.receiveShadow=true;S.add(shp);
const gg=new THREE.PlaneGeometry(.09,.7,1,3).translate(0,.35,0),gi=new THREE.InstancedMesh(gg,SM('uniform float t;varying float vH;varying vec3 vW;varying float vD;void main(){float hh=position.y/.7;vec3 pp=position;pp.x*=1.-hh*.85;vec4 p=instanceMatrix*vec4(pp,1.);float w=sin(t*1.6+p.x*.6+p.z*.5)*.2*hh*hh+sin(t*3.1+p.x*1.7+p.z)*.05*hh;p.x+=w;p.z+=w*.6;vH=hh;vW=p.xyz;vec4 mv=modelViewMatrix*p;vD=length(mv.xyz);gl_Position=projectionMatrix*mv;}',
'uniform vec3 hor,ga,gb;uniform float lit;varying float vH;varying vec3 vW;varying float vD;void main(){vec3 c=mix(ga*.45,gb*1.3,vH);c*=(.8+.4*h(floor(vW.xz*3.)))*lit;gl_FragColor=vec4(mix(c,hor,smoothstep(40.,150.,vD)),1.);}',{side:2}),9000),dm=new THREE.Object3D();
for(let i=0;i<9000;i++){const a=rnd(0,6.28),r=Math.sqrt(Math.random())*44;dm.position.set(Math.cos(a)*r,0,Math.sin(a)*r);dm.rotation.y=rnd(0,6.3);dm.scale.set(1,rnd(.5,1.6),1);dm.updateMatrix();gi.setMatrixAt(i,dm.matrix)}gi.frustumCulled=false;S.add(gi);
const pond=new THREE.Mesh(new THREE.CircleGeometry(4,40),SM(WV,'uniform float t,lit;uniform vec3 hor;varying vec3 w;void main(){float r=length(w.xz-vec2(-10.,-8.));vec3 c=mix(vec3(.1,.35,.5),vec3(.45,.8,.9),n(w.xz*1.5+t*.2));c+=(sin(r*7.-t*2.)*.5+.5)*.04+pow(n(w.xz*8.+t),6.)*.6;gl_FragColor=vec4(mix(c,hor,.2)*lit,.92);}',{transparent:true}));pond.rotation.x=-Math.PI/2;pond.position.set(-10,.04,-8);S.add(pond);
const rim=new THREE.Mesh(new THREE.TorusGeometry(4.05,.25,8,40),new THREE.MeshStandardMaterial({color:0xcfc4b8,roughness:.9}));rim.rotation.x=Math.PI/2;rim.position.set(-10,.1,-8);rim.receiveShadow=true;S.add(rim);
const hemi=new THREE.HemisphereLight(0xcfe9ff,0x4a7a38,.6),sun=new THREE.DirectionalLight(0xffffff,1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:160});sun.shadow.bias=-.0004;S.add(hemi,sun,sun.target);
/* petals */
const PM=new THREE.MeshStandardMaterial({vertexColors:true,side:2,roughness:.55}),GC={};
function pg(L,W,cup,bend,tip,c0,c1){const nu=6,nv=10,Q=[],C=[],I=[],a=new THREE.Color(c0),b=new THREE.Color(c1),t=new THREE.Color();
for(let j=0;j<=nv;j++){const v=j/nv,w=W*Math.sin(Math.PI*Math.pow(v,.65))*(1-tip*Math.pow(v,3));for(let i=0;i<=nu;i++){const u=i/nu*2-1;Q.push(u*w,cup*u*u*w*.9+bend*L*v*v,v*L);t.copy(a).lerp(b,Math.pow(v,1.1)*(.85+.15*Math.cos(u*2)));C.push(t.r,t.g,t.b)}}
for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=j*(nu+1)+i;I.push(k,k+1,k+nu+1,k+1,k+nu+2,k+nu+1)}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(Q,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return g}
function dtex(a,n){const k='d'+a+n;if(GC[k])return GC[k];const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');x.fillStyle=a;x.fillRect(0,0,256,256);x.fillStyle='#0004';for(let i=0;i<n;i++){const r=Math.sqrt(i/n)*122,t=i*2.39996;x.beginPath();x.arc(128+Math.cos(t)*r,128+Math.sin(t)*r,2+r/45,0,6.3);x.fill()}return GC[k]=new THREE.CanvasTexture(cv)}
const AR={r:[[5,1,.62,.95,.55,-.12,.15,0],[5,.86,.56,.75,.6,.05,.15,.6],[5,.7,.5,.5,.65,.12,.15,.3],[4,.52,.4,.3,.7,.18,.15,.8],[3,.36,.3,.12,.8,.22,.1,.2]],d:[[22,1,.1,1.45,0,.08,.3,0],[22,.9,.1,1.35,0,.1,.3,.12]],s:[[3,1.1,.34,.9,.35,.1,.4,0],[3,1.05,.36,.8,.35,.1,.4,.52]],b:[[3,1.3,.62,.2,.6,.1,.2,0],[3,1.25,.6,.12,.6,.08,.2,1.05]],l:[[8,1.2,.42,1,.35,.15,.45,0],[8,1.05,.4,.7,.4,.1,.45,.39],[6,.9,.36,.4,.45,.08,.45,.2]]};
const gP=new THREE.SphereGeometry(1,10,8),gSt=new THREE.CylinderGeometry(.012,.012,.34,5).translate(0,.17,0);
function mkF(f,H){const k=H/3.2,g=new THREE.Group(),h=new THREE.Group(),c=new THREE.Color(f.c),gm=new THREE.MeshStandardMaterial({color:0x4f9a4a,roughness:.7}),V=(x,y,z)=>new THREE.Vector3(x,y,z);
g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0,0,0),V(.05*H,H*.35,.03*H),V(-.03*H,H*.7,-.02*H),V(0,H,0)]),12,.06*k+.007,6),gm));
const lw=f.t==='p'?.1:.42,lk='L'+lw,lg=GC[lk]||(GC[lk]=pg(lw<.2?1.5:1.1,lw,.3,-.22,.3,'#3f8a47','#8fd08a'));
[[.22,0],[.42,2.5],[.1,4.4]].forEach(a=>{const v=new THREE.Group();v.rotation.order='YXZ';v.rotation.y=a[1];v.rotation.x=-.7;v.position.y=H*a[0];const m=new THREE.Mesh(lg,PM);m.scale.setScalar(k*.9+.05);v.add(m);g.add(v)});
const fm=[0,.06,-.06].map(d=>new THREE.MeshStandardMaterial({color:c.clone().offsetHSL(0,0,d),roughness:.6}));
h.position.y=H;h.rotation.x=.25;h.scale.setScalar(.8*k*({c:1.5}[f.t]||1));g.add(h);
if(f.t==='p'){for(let i=0;i<34;i++){const s=(1-i/60)*.22*k+.015,m=new THREE.Mesh(gP,fm[i%3]);m.scale.set(s,s*1.4,s);m.position.set(Math.cos(i*2.4)*.12*k,H*(.55+i/34*.43),Math.sin(i*2.4)*.12*k);g.add(m)}}
else if(f.t==='c'){for(let i=0;i<46;i++){const u=Math.acos(1-Math.random()),v=rnd(0,6.28),m=new THREE.Mesh(gP,fm[i%3]);m.scale.setScalar(.13);m.position.set(Math.sin(u)*Math.cos(v)*.55,Math.cos(u)*.38,Math.sin(u)*Math.sin(v)*.55);h.add(m)}}
else{const sf=f.n==='Sunflower',r0=sf?.48:f.t==='d'?.18:0,b0=c.clone().multiplyScalar(.8).lerp(new THREE.Color('#ffe9a8'),.2).getHexString();
AR[f.t].forEach((l,i)=>{const key=f.n+i,geo=GC[key]||(GC[key]=pg(l[1],l[2],l[4],l[5],l[6],'#'+b0,f.c));for(let j=0;j<l[0];j++){const v=new THREE.Group();v.rotation.order='YXZ';v.rotation.y=l[7]+j*6.2832/l[0]+(Math.random()-.5)*.1;v.rotation.x=-Math.max(.02,Math.min(1.5,1.55-l[3]))+(Math.random()-.5)*.06;v.position.y=i*.012;const m=new THREE.Mesh(geo,PM);m.position.z=r0;v.add(m);h.add(v)}});
if(f.t==='d'){const r=sf?.5:.2;const dk=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.92,.14,36),new THREE.MeshStandardMaterial({map:dtex(f.d,sf?420:120),roughness:.9}));dk.position.y=.04;h.add(dk)}
else for(let i=0;i<10;i++){const s=new THREE.Group();s.rotation.order='YXZ';s.rotation.y=i*2.4;s.rotation.x=.1+(i%4)*.1;s.add(new THREE.Mesh(gSt,fm[1]));const t=new THREE.Mesh(gP,new THREE.MeshStandardMaterial({color:0xf2c14e}));t.scale.setScalar(.035);t.position.y=.34;s.add(t);h.add(s)}}
g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.userData={h};return g}
const grow=(g,p)=>{g.scale.setScalar(.1+.9*p);g.userData.h.visible=p>.45};
/* world */
const M0=(c,r)=>new THREE.MeshStandardMaterial({color:c,roughness:r||.7});
for(let i=0;i<26;i++){const a=rnd(0,6.28),r=rnd(30,70),t=new THREE.Group(),h=rnd(2,4),tr=new THREE.Mesh(new THREE.CylinderGeometry(.2,.32,h,8),M0(0x6b4a2b));tr.position.y=h/2;t.add(tr);const cc=[0x3f8f45,0x4fa352,0xf6a9c4,0x8fcf7a][i%4];for(let j=0;j<3;j++){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(rnd(1.2,1.8),1),M0(cc,.8));b.position.set(rnd(-.7,.7),h+.4+j*.7,rnd(-.7,.7));t.add(b)}t.position.set(Math.cos(a)*r,0,Math.sin(a)*r);t.traverse(o=>{if(o.isMesh)o.castShadow=true});S.add(t)}
const P=new THREE.Group(),sk=0xf1c27d,bd=new THREE.Mesh(new THREE.CylinderGeometry(.26,.3,.75,14),M0(0xff7ab8)),hd=new THREE.Mesh(new THREE.SphereGeometry(.24,18,14),M0(sk)),hat=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.03,24),M0(0xf4dc9a)),dome=new THREE.Mesh(new THREE.SphereGeometry(.26,16,10,0,6.283,0,1.57),M0(0xf4dc9a));
bd.position.y=.95;hd.position.y=1.55;hat.position.y=1.72;dome.position.y=1.72;P.add(bd,hd,hat,dome);
[-1,1].forEach(s=>{const e=new THREE.Mesh(gP,M0(0x3b2a3a));e.scale.setScalar(.035);e.position.set(s*.09,1.57,.22);P.add(e)});
const lg2=[-1,1].map(s=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.18,.6,.2).translate(0,-.3,0),M0(0x7a74b0));l.position.set(s*.14,.6,0);return l}),ar=[-1,1].map(s=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.12,.55,.14).translate(0,-.25,0),M0(sk));l.position.set(s*.36,1.28,0);return l});
P.add(...lg2,...ar);P.traverse(o=>{if(o.isMesh)o.castShadow=true});S.add(P);
/* time of day */
const ST=[[0,'#070b24','#1c2350',0,.3,'#7a8cff'],[.2,'#1e2a63','#ff9d78',.15,.4,'#ffb27a'],[.3,'#4a9be8','#cfe9ff',1,.65,'#fff4dd'],[.7,'#4a9be8','#cfe9ff',1,.65,'#fff4dd'],[.8,'#4b3f8f','#ff7a6b',.3,.45,'#ff9b6b'],[.9,'#0a1030','#232a5a',0,.3,'#7a8cff'],[1,'#070b24','#1c2350',0,.3,'#7a8cff']];
function env(t){let a=ST[0],b=ST[1];for(let i=0;i<6;i++)if(t>=ST[i][0]&&t<=ST[i+1][0]){a=ST[i];b=ST[i+1];break}const k=(t-a[0])/(b[0]-a[0]),L=(x,y)=>new THREE.Color(x).lerp(new THREE.Color(y),k),si=a[3]+(b[3]-a[3])*k,an=(t-.25)*6.2832,d=new THREE.Vector3(Math.cos(an),Math.sin(an),.35).normalize(),d2=d.y>0?d:d.clone().negate();
U.top.value.copy(L(a[1],b[1]));U.hor.value.copy(L(a[2],b[2]));U.sunD.value.copy(d);U.night.value=Math.max(0,Math.min(1,1-si*1.6));U.lit.value=.3+.7*si;S.fog.color.copy(U.hor.value);hemi.color.copy(U.top.value);hemi.groundColor.set(0x3a5a2a);hemi.intensity=a[4]+(b[4]-a[4])*k;
sun.color.copy(L(a[5],b[5]));sun.intensity=Math.max(si,.22)*1.1;sun.target.position.copy(P.position);sun.position.copy(P.position).addScaledVector(d2,60)}
/* game state */
let run=false,modal=null,T=0,cy=0,ta=0,walk=0,drag=false,lx=0,mi=0,tod=.3;const K={},Ms=[],GT=60000,pr=f=>Math.min(1,Math.max(0,(Date.now()-f.t)/GT));
function fixSave(g){
  /* make any saved game safe: drop flowers that do not exist, fill in missing parts */
  if(!g||typeof g!=='object')g={};
  const ok=f=>f&&FL[f.i]&&isFinite(f.x)&&isFinite(f.z)&&isFinite(f.t);
  const old=Array.isArray(g.fl)?g.fl:[];
  const H=Array.isArray(g.H)?g.H:[];
  g.H=HO.map((_,i)=>{const h=H[i]||(i===0&&!H.length?{fl:old}:{});return{fl:(Array.isArray(h.fl)?h.fl:[]).filter(ok),type:GS[h.type]?h.type:0}});
  g.h=HO[g.h]?g.h:0;g.fl=g.H[g.h].fl;
  g.dex=g.dex&&typeof g.dex==='object'?g.dex:{};
  g.bag=g.bag&&typeof g.bag==='object'?g.bag:{};FD.forEach(f=>{if(g.bag[f]===undefined)g.bag[f]=3});
  g.joy=g.joy&&typeof g.joy==='object'?g.joy:{};
  g.pet=AN[g.pet]?g.pet:-1;g.sel=FL[g.sel]?g.sel:0;
  return g}
let G;try{G=fixSave(JSON.parse(localStorage.getItem('floret-hd')||'null'))}catch(e){G=fixSave(null)}
const save=()=>{try{localStorage.setItem('floret-hd',JSON.stringify(G))}catch(e){}};
function add(f){const m=mkF(FL[f.i],1.25);m.position.set(f.x,0,f.z);m.rotation.y=f.x*7;S.add(m);Ms.push(m)}
function toast(m){const t=$('#toast');t.textContent=m;t.style.opacity=1;clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.opacity=0,2600)}
function ui(h){$('#pop').innerHTML=h;$('#ov').style.display='flex'}
function shut(){$('#ov').style.display='none';modal=null;hud();save()}
function near(r,ready){let b=null,bd=r;G.fl.forEach((f,j)=>{const d=Math.hypot(f.x-P.position.x,f.z-P.position.z);if(d<bd&&(!ready||pr(f)>=1)){bd=d;b=j}});return b}
function learn(i){modal='learn';const f=FL[i];ui(`<h3>${f.n}</h3><i>${f.s}</i><p>\u{1F30D} Native to <b>${f.o}</b></p><p>\u{1F497} Symbolises <b>${f.m}</b></p><p>\u2728 ${f.f}</p><button class="opt on" data-q="${i}">QUIZ ME!</button><button class="opt" data-x="1">CONTINUE</button>`)}
function quiz(i){const f=FL[i],w=Math.random()<.5,k=w?'o':'m',ch=[...new Set(FL.map(x=>x[k]))].filter(x=>x!==f[k]).sort(()=>Math.random()-.5).slice(0,2).concat(f[k]).sort(()=>Math.random()-.5);ui(`<h3>QUIZ</h3><p>${w?'Where is the '+f.n+' native to?':'What does the '+f.n+' symbolise?'}</p>`+ch.map(c=>`<button class="opt" data-a="${c===f[k]?1:0}" data-i="${i}" data-r="${f[k]}">${c}</button>`).join(''))}
$('#hb').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a)return act(b.dataset.a);G.sel=+b.dataset.s;sfx.tick();hud();save()};
$('#btn').onclick=e=>{const b=e.target.closest('button');if(b)act(b.dataset.a)};
/* sound */
let AC=null;function au(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();setInterval(()=>{if(run&&!modal)tn([523,587,659,784,880][Math.floor(Math.random()*5)]/(tod<.25||tod>.75?2:1),2.2,.04)},1900)}catch(e){}if(AC&&AC.state==='suspended')AC.resume()}
function tn(f,d,v,ty,t0){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(t0||0);o.type=ty||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.05)}
const sfx={tick(){tn(1300,.05,.04,'square')},pop(){tn(600,.12,.1);tn(900,.15,.08,'sine',.06)},chime(){[523,659,784,1047].forEach((f,i)=>tn(f,.5,.07,'triangle',i*.09))},step(){tn(110+Math.random()*50,.07,.04,'triangle')}};
/* menu */
function menu(){run=false;$('#menu').style.display='flex';$('#hud').style.display='none';$('#ov').style.display='none';modal=null;$('#mo').innerHTML='<button class="opt on" data-m="p">PLAY</button><button class="opt" data-m="x">EXIT</button>';mi=0}
function mact(m){au();sfx.tick();if(m==='p'){run=true;$('#menu').style.display='none';$('#hud').style.display='block';hud();rs();toast('WASD MOVE')}
else if(m==='x'){$('#mo').innerHTML='<p class="sub">THANKS FOR PLAYING!<br>SEE YOU IN THE GARDEN</p><button class="opt on" data-m="b">BACK</button>';try{window.close()}catch(e){}}else menu()}
$('#mo').onclick=e=>{const b=e.target.closest('button');if(b)mact(b.dataset.m)};
function msel(d){const b=document.querySelectorAll('#mo .opt');if(!b.length)return;mi=(mi+d+b.length)%b.length;b.forEach((x,j)=>x.classList.toggle('on',j===mi));sfx.tick()}
const KM={KeyW:'f',ArrowUp:'f',KeyS:'b',ArrowDown:'b',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r'};
addEventListener('keydown',e=>{if(!run){if(e.code==='ArrowUp')msel(-1);else if(e.code==='ArrowDown')msel(1);else if(e.code==='Enter'){const b=document.querySelectorAll('#mo .opt')[mi];if(b)mact(b.dataset.m)}return}
if(KM[e.code]){K[KM[e.code]]=1;e.preventDefault()}else if(e.code==='KeyE'||e.code==='Space'){e.preventDefault();act('E')}else if(e.code==='KeyR')act('R');else if(e.code==='KeyB'){modal==='shop'?shut():act('B')}else if(e.code==='Escape'){modal?shut():menu()}});
addEventListener('keyup',e=>{if(KM[e.code])K[KM[e.code]]=0});
document.querySelectorAll('#dp button').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();K[b.dataset.k]=1};['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>K[b.dataset.k]=0))});
$('#cv').onpointerdown=e=>{drag=true;lx=e.clientX};addEventListener('pointerup',()=>drag=false);addEventListener('pointermove',e=>{if(drag&&run){cy-=(e.clientX-lx)*.008;lx=e.clientX}});
function rs(){R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',rs);rs();
/* loop */
let last=performance.now(),clk=0;
function upd(dt){tod=(.3+T/240)%1;env(tod);const f=(K.f?1:0)-(K.b?1:0),s=(K.r?1:0)-(K.l?1:0),mv=!modal&&(f||s);
if(mv){const l=Math.hypot(f,s),fx=-Math.sin(cy),fz=-Math.cos(cy),vx=(fx*f+Math.cos(cy)*s)/l,vz=(fz*f-Math.sin(cy)*s)/l;P.position.x+=vx*4.2*dt;P.position.z+=vz*4.2*dt;const d=Math.hypot(P.position.x,P.position.z);if(d>42){P.position.x*=42/d;P.position.z*=42/d}ta=Math.atan2(vx,vz);const pw=walk;walk+=dt*9;if(Math.floor(pw/3.1416)!==Math.floor(walk/3.1416))sfx.step()}
P.rotation.y+=Math.atan2(Math.sin(ta-P.rotation.y),Math.cos(ta-P.rotation.y))*Math.min(1,dt*10);const sw=mv?Math.sin(walk)*.7:0;lg2[0].rotation.x=sw;lg2[1].rotation.x=-sw;ar[0].rotation.x=-sw;ar[1].rotation.x=sw;P.position.y=mv?Math.abs(Math.sin(walk))*.05:0;
cam.position.lerp(new THREE.Vector3(P.position.x+Math.sin(cy)*7,4.4,P.position.z+Math.cos(cy)*7),1-Math.exp(-dt*6));cam.lookAt(P.position.x,1.2,P.position.z);sky.position.copy(cam.position);
G.fl.forEach((f,j)=>{const m=Ms[j];grow(m,pr(f));m.rotation.z=Math.sin(T*1.6+j)*.03;m.rotation.x=Math.cos(T*1.3+j)*.02});
clk+=dt;if(clk>.5){clk=0;const m=Math.floor(tod*1440);$('#ck').textContent=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');const j=near(2.4,true);$('#hint').textContent=j!==null?'E: HARVEST '+FL[G.fl[j].i].n.toUpperCase():''}}
(function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(!run)return;T+=dt;U.t.value=T;upd(dt);extra(dt);R.render(S,cam)})(last);
cam.position.set(0,4.4,7);

/* v3: houses, garden styles, 56 flowers, companions */


U.ga={value:new THREE.Color(.16,.36,.12)};U.gb={value:new THREE.Color(.36,.6,.2)};
const Mm=(c,r,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:r||.8},o)),winM=Mm(0xfff2c4,.5,{emissive:0xffd77a,emissiveIntensity:0});
function mkH(h){const k=h[3],W=h[4],H=h[5],D=h[6],g=new THREE.Group(),bx=(m,w,hh,d,X,Y,Z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),m);o.position.set(X,Y,Z);g.add(o);return o},y0=k==='tree'?4.8:0;
if(k==='tree'){const t=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.5,5,12),Mm(0x7a5a3a));t.position.y=2.5;g.add(t);bx(Mm(0x9a7a50),W+2,.3,D+2,0,4.65,0);const c=new THREE.Mesh(new THREE.IcosahedronGeometry(3.4,1),Mm(h[2]));c.position.set(0,11,-1);g.add(c)}
bx(Mm(h[1],.8,k==='dome'?{transparent:true,opacity:.4,roughness:.1}:{}),W,H,D,0,y0+H/2,0);bx(Mm(0x6b4a3a),1.2,2.2,.15,0,y0+1.1,D/2+.05);[-1,1].forEach(q=>bx(winM,1.4,1.2,.15,q*W*.28,y0+H*.58,D/2+.05));
if(k==='flat')bx(Mm(h[2]),W+.8,.4,D+.8,0,y0+H+.2,0);else if(k==='dome'){const d=new THREE.Mesh(new THREE.SphereGeometry(1,24,12,0,6.283,0,1.571),Mm(h[1],.1,{transparent:true,opacity:.35}));d.scale.set(W/2,H*.8,D/2);d.position.y=H;g.add(d)}
else{const sh=new THREE.Shape([new THREE.Vector2(-D/2-.6,0),new THREE.Vector2(D/2+.6,0),new THREE.Vector2(0,H*.55)]),gm=new THREE.ExtrudeGeometry(sh,{depth:W+1.2,bevelEnabled:false});gm.translate(0,0,-(W+1.2)/2);gm.rotateY(Math.PI/2);const r=new THREE.Mesh(gm,Mm(k==='tree'?0x9a5a3a:h[2]));r.position.y=y0+H;g.add(r);if(k==='gable')bx(Mm(0xb06050),.8,2,.8,W*.3,y0+H+1.6,0)}
g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}
const dec={z:new THREE.Group(),c:new THREE.Group(),t:new THREE.Group()};
for(let i=0;i<12;i++){const a=rnd(0,6.28),r=rnd(8,32),x=Math.cos(a)*r,z=Math.sin(a)*r;if(z<-17)continue;const m=new THREE.Mesh(new THREE.DodecahedronGeometry(rnd(.5,1.2)),Mm(0x9a9a9a,.9));m.position.set(x,.3,z);m.scale.y=.7;dec.z.add(m)}
[[-9,2],[10,6],[3,-8]].forEach(p=>[1.6,2.4,3.2].forEach(r=>{const o=new THREE.Mesh(new THREE.TorusGeometry(r,.04,4,48),Mm(0xb8ab8c));o.rotation.x=1.5708;o.position.set(p[0],.04,p[1]);dec.z.add(o)}));
for(let i=0;i<80;i++){const a=i/80*6.283,m=new THREE.Mesh(new THREE.BoxGeometry(.25,1.1,.12),Mm(0xfffaf0));m.position.set(Math.cos(a)*34,.55,Math.sin(a)*34);m.rotation.y=-a+1.5708;dec.c.add(m)}[.35,.8].forEach(y=>{const r=new THREE.Mesh(new THREE.TorusGeometry(34,.05,6,100),Mm(0xfffaf0));r.rotation.x=1.5708;r.position.y=y;dec.c.add(r)});
for(let i=0;i<12;i++){const a=rnd(0,6.28),r=rnd(12,36),x=Math.cos(a)*r,z=Math.sin(a)*r;if(z<-18)continue;const g=new THREE.Group(),t=new THREE.Mesh(new THREE.CylinderGeometry(.15,.28,5,8),Mm(0x8a6a4a));t.position.y=2.5;g.add(t);for(let j=0;j<7;j++){const q=new THREE.Group(),l=new THREE.Mesh(new THREE.ConeGeometry(.35,3,4),Mm(0x3fa34d));l.scale.z=.25;l.rotation.z=-1.15;l.position.set(.9,5,0);q.rotation.y=j*.9;q.add(l);g.add(q)}g.position.set(x,0,z);dec.t.add(g)}
Object.values(dec).forEach(g=>{g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.visible=false;S.add(g)});
let houseG=null,pet=null;const HT=[],HTX=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.font='46px serif';x.textAlign='center';x.fillText('💗',32,50);return new THREE.CanvasTexture(c)})();
function buildHouse(){if(houseG)S.remove(houseG);houseG=mkH(HO[G.h]);houseG.position.set(HX,0,HZ);S.add(houseG)}
function applyType(){const ty=G.H[G.h].type||0,g=GS[ty];U.ga.value.setRGB(...g[1]);U.gb.value.setRGB(...g[2]);gi.visible=ty!==1;dec.z.visible=ty===1;dec.c.visible=ty===2;dec.t.visible=ty===3}
function setHouse(i){G.h=i;G.fl=G.H[i].fl;Ms.forEach(m=>S.remove(m));Ms.length=0;G.fl.forEach(add);buildHouse();applyType();P.position.set(0,0,-19);cy=0;if(pet)pet.position.set(1.5,0,-17.5);save();hud()}
function mkA(a){const c=a[1],b=a[2],e=a[3],t=a[4],x=a[7],g=new THREE.Group(),ad=(m,X,Y,Z,sx,sy,sz)=>{m.position.set(X,Y,Z);if(sx)m.scale.set(sx,sy,sz);g.add(m);return m},sp=(k,X,Y,Z,r,sy,sz)=>ad(new THREE.Mesh(gP,Mm(k,.85)),X,Y,Z,r,sy||r,sz||r),ec=x==='panda'?'#222':c;
sp(c,0,.5,0,.42,.34,.5);sp(b,0,.42,.1,.34,.26,.4);sp(c,0,.88,.38,.3);
[-1,1].forEach(q=>{sp('#2b2433',q*.11,.93,.63,.045);if(x==='frog'){sp(c,q*.14,1.17,.45,.11);sp('#2b2433',q*.14,1.19,.54,.05)}
if(e==='p'){const m=ad(new THREE.Mesh(new THREE.ConeGeometry(.09,.22,4),Mm(c)),q*.17,1.2,.36);m.rotation.z=-q*.2}if(e==='r')sp(ec,q*.21,1.14,.33,.1);if(e==='l')sp(c,q*.12,1.32,.32,.07,.28,.05);
sp(ec==='#222'&&x==='panda'?'#222':c,q*.18,.13,.25,.07,.14,.07);sp(c,q*.18,.13,-.25,.07,.14,.07);if(x==='panda')sp('#222',q*.11,.93,.57,.08,.06,.05)});
if(x==='beak'){const m=ad(new THREE.Mesh(new THREE.ConeGeometry(.09,.22,8),Mm('#ff9f1c')),0,.85,.7);m.rotation.x=1.5708}else if(x==='snout')sp('#ff8fa3',0,.83,.68,.12,.09,.07);else sp('#ff8fa3',0,.85,.67,.05);
if(t==='l'){const m=ad(new THREE.Mesh(new THREE.CylinderGeometry(.04,.025,.6,6),Mm(c)),0,.7,-.55);m.rotation.x=-.9}else if(t==='p')sp(c,0,.55,-.5,.11);
if(x==='spikes')for(let i=0;i<28;i++){const m=ad(new THREE.Mesh(new THREE.ConeGeometry(.05,.2,4),Mm('#4a3526')),rnd(-.25,.25),rnd(.7,.9),rnd(-.3,.1));m.rotation.set(rnd(-.5,.2),0,rnd(-.4,.4))}
if(x==='wool')for(let i=0;i<14;i++)sp('#fdfbf5',rnd(-.3,.3),rnd(.55,.8),rnd(-.35,.3),.2);if(x==='spots')for(let i=0;i<8;i++)sp('#fff',rnd(-.25,.25),.82,rnd(-.3,.3),.04,.02,.04);if(x==='patch')sp('#8a5a30',.2,.93,.55,.1,.08,.06);
g.scale.setScalar(+a[5]);g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.userData={bn:0,sc:+a[5]};return g}
function pt(){$('#pt').innerHTML=pet?'🐾 '+AN[G.pet][0].toUpperCase()+' ♥ '+(G.joy[G.pet]||0):'🐾 NO COMPANION (N)'}
function setPet(i){if(pet){S.remove(pet);pet=null}G.pet=i;if(i>=0){pet=mkA(AN[i]);pet.position.set(P.position.x+1.5,0,P.position.z+.5);S.add(pet);sfx.pet()}pt();save()}
function hearts(n){if(!pet)return;for(let i=0;i<n;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:HTX,transparent:true,depthTest:false}));s.scale.setScalar(.5);s.position.set(pet.position.x+rnd(-.4,.4),1.6+rnd(0,.4),pet.position.z+rnd(-.4,.4));S.add(s);HT.push(s)}pet.userData.bn=1}
sfx.pet=function(){tn(720,.14,.07);tn(960,.2,.06,'sine',.1)};
function petIt(){if(!pet)return toast('NO COMPANION: PRESS N');if(Math.hypot(pet.position.x-P.position.x,pet.position.z-P.position.z)>3.4)return toast('COME CLOSER');G.joy[G.pet]=Math.min(100,(G.joy[G.pet]||0)+6);hearts(3);sfx.pet();toast(AN[G.pet][0].toUpperCase()+' LOVES THE PETS!');pt();save()}
function feed(fd){if(!pet)return toast('PICK A COMPANION FIRST (N)');if(!(G.bag[fd]>0))return;G.bag[fd]--;const fv=AN[G.pet][6].split(',').includes(fd);G.joy[G.pet]=Math.min(100,(G.joy[G.pet]||0)+(fv?20:10));hearts(fv?6:3);sfx.chime();toast(fv?'YUM! '+AN[G.pet][0].toUpperCase()+' LOVES '+fd.toUpperCase()+'!':AN[G.pet][0].toUpperCase()+' ATE THE '+fd.toUpperCase());pt();save();bMenu()}
function fMenu(){modal='f';ui('<h3>FLOWERS ('+FL.length+')</h3><input id="fq" placeholder="SEARCH"><div class="gr" id="fg"></div><button class="opt on" data-x="1">CLOSE</button>'.replace(/\\"/g,'"'));const q=$('#fq'),f=()=>{$('#fg').innerHTML=FL.map((x,i)=>x.n.toLowerCase().includes(q.value.toLowerCase())?`<button class='gb ${i==G.sel?'on':''}' data-f='${i}'><span style='color:${x.c==='#ffffff'?'#bbb':x.c}'>●</span> ${x.n}${G.dex[i]?' ✓':''}</button>`:'').join('')};q.oninput=f;q.onkeydown=e=>e.stopPropagation();f()}
function hMenu(){modal='h';ui(`<h3>HOUSES</h3><div class='gr'>${HO.map((h,i)=>`<button class='gb ${i==G.h?'on':''}' data-hs='${i}'>🏠 ${h[0]}</button>`).join('')}</div><h3>GARDEN STYLE</h3><div class='gr'>${GS.map((g,i)=>`<button class='gb ${i==(G.H[G.h].type||0)?'on':''}' data-gt='${i}'>🌿 ${g[0]}</button>`).join('')}</div><button class='opt on' data-x='1'>CLOSE</button>`)}
function aMenu(){modal='a';ui(`<h3>COMPANIONS</h3><div class='gr'>${AN.map((a,i)=>`<button class='gb ${i==G.pet?'on':''}' data-an='${i}'>${a[0]} ♥${G.joy[i]||0}</button>`).join('')}<button class='gb' data-an='-1'>NO COMPANION</button></div><button class='opt on' data-x='1'>CLOSE</button>`)}
function bMenu(){modal='b';ui(`<h3>BACKPACK</h3><p>${pet?AN[G.pet][0]+' loves '+AN[G.pet][6].replace(',',' & ')+'.':'Pick a companion (N) to feed.'}</p>${FD.map(f=>`<div class='rw'><span>${FE[f]} ${f}</span><b>x${G.bag[f]||0}</b><button data-fd='${f}'>FEED</button></div>`).join('')}<button class='opt on' data-x='1'>CLOSE</button>`)}
function plant(){const i=G.sel,x=P.position.x+Math.sin(P.rotation.y)*1.3,z=P.position.z+Math.cos(P.rotation.y)*1.3,h=HO[G.h];if(G.fl.some(f=>Math.hypot(f.x-x,f.z-z)<.9))return toast('TOO CLOSE!');if(G.fl.length>=80)return toast('GARDEN FULL');if(Math.abs(x-HX)<h[4]/2+1&&Math.abs(z-HZ)<h[6]/2+1)return toast('CANNOT PLANT INSIDE THE HOUSE');const f={i,x:+x.toFixed(2),z:+z.toFixed(2),t:Date.now()};G.fl.push(f);add(f);sfx.pop();save();learn(i)}
function act(k){if(!run||modal)return;if(k==='E'){const j=near(2.4,true);if(j!==null){S.remove(Ms[j]);Ms.splice(j,1);G.fl.splice(j,1);const fd=FD[Math.floor(Math.random()*FD.length)];G.bag[fd]=(G.bag[fd]||0)+1;sfx.chime();toast('HARVESTED! +1 '+FE[fd]+' '+fd.toUpperCase());save()}else plant()}
else if(k==='R'){const j=near(2.8);if(j===null)return toast('NO FLOWER NEARBY');G.fl[j].t-=GT*.25;sfx.pop();toast('WATERED! GROWING FASTER')}else if(k==='F'||k==='B')fMenu();else if(k==='H')hMenu();else if(k==='N')aMenu();else if(k==='I')bMenu();else if(k==='P')petIt();else if(k==='M')menu()}
function hud(){$('#co').textContent='🏠 '+HO[G.h][0];$('#dx').textContent='DEX '+Object.keys(G.dex).length+'/'+FL.length;$('#hb').innerHTML=`<button data-a='F'>🌼 ${FL[G.sel].n.toUpperCase()} ▾</button>`;pt()};
$('#pop').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.x){sfx.tick();shut()}else if(d.q)quiz(+d.q);else if(d.f){G.sel=+d.f;shut();toast(FL[G.sel].n.toUpperCase()+' SELECTED: PRESS E')}else if(d.hs){setHouse(+d.hs);hMenu()}else if(d.gt){G.H[G.h].type=+d.gt;applyType();save();hMenu()}else if(d.an){setPet(+d.an);aMenu()}else if(d.fd)feed(d.fd);
else if(d.a!==undefined){if(d.a==='1'){G.dex[d.i]=1;const fd=FD[Math.floor(Math.random()*FD.length)];G.bag[fd]=(G.bag[fd]||0)+2;sfx.chime();ui(`<h3>CORRECT!</h3><p>${FL[d.i].n} added to your Dex! +2 ${FE[fd]} ${fd} in your backpack.</p><button class='opt on' data-x='1'>CONTINUE</button>`)}else ui(`<h3>NOT QUITE</h3><p>The answer was <b>${d.r}</b>. Try again next time!</p><button class='opt on' data-x='1'>CONTINUE</button>`)}};
$('#btn').innerHTML=['E|🌱','R|💧','F|🌼','H|🏠','N|🐾','I|🎒','P|✋','M|☰'].map(s=>{const a=s.split('|');return `<button data-a='${a[0]}'>${a[1]}</button>`}).join('');
$('#hud').insertAdjacentHTML('beforeend',"<div class='pnl' id='pt'></div>");
addEventListener('keydown',e=>{if(!run||modal)return;const m={KeyF:'F',KeyH:'H',KeyN:'N',KeyI:'I',KeyP:'P'}[e.code];if(m){e.preventDefault();act(m)}});
function extra(dt){const h=HO[G.h],hw=h[4]/2+.8,hd=h[6]/2+.8,dx=P.position.x-HX,dz=P.position.z-HZ;if(Math.abs(dx)<hw&&Math.abs(dz)<hd){if(hw-Math.abs(dx)<hd-Math.abs(dz))P.position.x=HX+Math.sign(dx||1)*hw;else P.position.z=HZ+Math.sign(dz||1)*hd}
winM.emissiveIntensity=U.night.value*1.6;
if(pet){const tx=P.position.x-Math.sin(P.rotation.y+.7)*1.8,tz=P.position.z-Math.cos(P.rotation.y+.7)*1.8,ex=tx-pet.position.x,ez=tz-pet.position.z,d=Math.hypot(ex,ez);if(d>.4){const sp=Math.min(5.5,d*2.5);pet.position.x+=ex/d*sp*dt;pet.position.z+=ez/d*sp*dt;pet.rotation.y=Math.atan2(ex,ez);pet.position.y=Math.abs(Math.sin(T*10))*.12}else{pet.position.y*=.8;pet.rotation.y+=Math.atan2(Math.sin(P.rotation.y-pet.rotation.y),Math.cos(P.rotation.y-pet.rotation.y))*dt*2}
const u=pet.userData;u.bn=Math.max(0,u.bn-dt*1.5);pet.scale.y=u.sc*(1+u.bn*Math.sin(T*18)*.15)}
for(let i=HT.length-1;i>=0;i--){const s=HT[i];s.position.y+=dt*1.2;s.material.opacity-=dt*.6;if(s.material.opacity<=0){S.remove(s);HT.splice(i,1)}}}
Ms.forEach(m=>S.remove(m));Ms.length=0;G.fl.forEach(add);buildHouse();applyType();if(G.pet>=0)setPet(G.pet);hud();
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setTimeout(()=>b.blur(),0)});
