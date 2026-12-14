/* Floret v4: game menu, wardrobe, story, GPS, seasons. Loads after game.js */
(()=>{
const SE=[['Spring',[.2,.46,.2],[.5,.75,.35],[0xf6a9c4,0x8fcf7a,0xf6a9c4,0x9fd98a],0xf8b8d0,0xffd9ec,.12,1.1,.13,.9,450],
['Summer',[.1,.34,.1],[.3,.62,.16],[0x3f8f45,0x2f8f3f,0x4fa352,0x3b8a40],0xfff2b0,0xfff2b0,.1,1.22,.06,.12,110],
['Fall',[.35,.25,.08],[.7,.5,.2],[0xd9602a,0xe8a33a,0xb03a1f,0xc9862a],0xe0722a,0xffa860,.18,1.05,.15,1.1,350],
['Winter',[.78,.82,.88],[.95,.97,1],[0xe8f0f7,0xdde8f2],0xffffff,0xcfe0ff,.22,1.15,.1,1.5,500]];
const QU=['Spring: the garden’s overture. Every petal seems to be rehearsing.','Summer. The light is generous, and so, I suspect, is the soil.','Autumn: the estate dresses in amber, as if for a quiet gala.','Winter. Even the silence here feels carefully composed.'];

G.wd=Object.assign({st:0,top:0,pants:0,shoe:0,hair:0,hc:1,hat:0,sf:0,sc:0,pn:0,ph:0,ps:0,pc:0},G.wd);G.se=G.se||0;G.mp=G.mp||0;G.st=G.st||0;
$('#hud').insertAdjacentHTML('beforeend',"<canvas id='gps' width='224' height='224'></canvas>");
document.body.insertAdjacentHTML('beforeend',"<div id='vg'></div><div id='dlg'></div>");
/* ---- dialogue (white text) ---- */
const dl=$('#dlg');let dq=[],dtm=null;
function nxt(){clearTimeout(dtm);dtm=null;if(!dq.length){dl.style.display='none';return}const l=dq.shift();dl.textContent='“'+l+'”';dl.style.display='block';dtm=setTimeout(nxt,Math.max(3400,l.length*70))}
function say(a){dq.push(...a);if(!dtm)nxt()}dl.onclick=nxt;
const CH=[[()=>1,['Fifty-six species. My grandmother catalogued every one before the garden fell silent.','She wrote that a garden is a conversation conducted slowly. Very well. I shall begin it.','Press E, and let us plant the first seed.']],
[()=>G.H.some(h=>h.fl.length),['There. A small promise in the soil. Even the grandest estates began with a single seed.']],
[()=>Object.keys(G.dex).length>=3,['Three entries in the codex. Each flower carries a story older than its name.']],
[()=>Object.keys(G.dex).length>=8,['Eight species restored. The air above the estate has begun to remember its fragrance.']],
[()=>Object.keys(G.dex).length>=15,['Fifteen. I can almost hear her in the margins of the codex: patient, amused, quietly proud.']],
[()=>Object.keys(G.dex).length>=25,['Twenty-five. The estate no longer feels inherited. It feels earned.']],
[()=>Object.keys(G.dex).length>=FL.length,['Every species restored. The codex is complete, grandmother. The garden speaks again, and tonight, so shall I.']]];
setInterval(()=>{if(!run||modal||dtm||G.st>=CH.length)return;if(CH[G.st][0]()){say(CH[G.st][1]);G.st++;save()}},700);
/* ---- seasons ---- */
const cn=[];S.traverse(o=>{if(o.isMesh&&o.geometry.type==='IcosahedronGeometry'){let p=o,h=0;while(p){if(p===houseG)h=1;p=p.parent}if(!h)cn.push(o)}});
const N=450,pa=new Float32Array(N*3),pg=new THREE.BufferGeometry();for(let i=0;i<N;i++){pa[i*3]=rnd(-16,16);pa[i*3+1]=rnd(0,9);pa[i*3+2]=rnd(-16,16)}
pg.setAttribute('position',new THREE.BufferAttribute(pa,3));const pm=new THREE.PointsMaterial({size:.12,transparent:true,opacity:.9,depthWrite:false}),pts=new THREE.Points(pg,pm),tc=new THREE.Color();pts.frustumCulled=false;S.add(pts);
const MP=[['Meadow'],['Pine forest',[.1,.3,.14],[.22,.45,.22],.5],['Lakeside',[.14,.38,.16],[.36,.62,.26],.6],['Mountains',[.3,.36,.25],[.5,.55,.38],.6],['Beach',[.78,.68,.46],[.93,.85,.62],.15]];
const MG=[[],[],[],[],[]],mk=(i,m)=>{m.traverse(o=>{if(o.isMesh)o.castShadow=true});m.visible=false;MG[i].push(m);S.add(m);return m},
pineM=Mm(0x2d6a3c,.85),rockM=Mm(0x8a8f96,.9),mtM=Mm(0x6f7a86,.9),capM=Mm(0xffffff,.8),lakeM=Mm(0x3a8fb7,.2,{transparent:true,opacity:.9}),seaM=Mm(0x2aa6c8,.3,{transparent:true,opacity:.92}),flat=(g,m,x,z,y)=>{const o=new THREE.Mesh(g,m);o.rotation.x=-Math.PI/2;o.position.set(x,y,z);return o};
for(let n=0;n<70;n++){const a=rnd(0,6.28),r=rnd(10,62),x=Math.cos(a)*r,z=Math.sin(a)*r;if((z<-14&&Math.abs(x)<16)||Math.hypot(x+10,z+8)<7)continue;const t=new THREE.Group(),h=rnd(4,8);const tr=new THREE.Mesh(new THREE.CylinderGeometry(.25,.35,h*.3,6),Mm(0x5a3d26));tr.position.y=h*.15;t.add(tr);[0,1,2].forEach(k=>{const c=new THREE.Mesh(new THREE.ConeGeometry(2.1-k*.5,h*.5,8),pineM);c.position.y=h*.35+k*h*.2;t.add(c)});t.position.set(x,0,z);mk(1,t)}
mk(2,flat(new THREE.CircleGeometry(14,40),lakeM,30,16,.05));
for(let n=0;n<16;n++){const a=n/16*6.28,m=new THREE.Mesh(new THREE.DodecahedronGeometry(rnd(.5,1.1)),rockM);m.position.set(30+Math.cos(a)*14.3,.3,16+Math.sin(a)*14.3);mk(2,m)}
for(let n=0;n<16;n++){const a=n/16*6.28+rnd(-.1,.1),r=rnd(78,102),h=rnd(26,46),w=rnd(14,24),g=new THREE.Group(),b=new THREE.Mesh(new THREE.ConeGeometry(w,h,7),mtM),c=new THREE.Mesh(new THREE.ConeGeometry(w*.45,h*.32,7),capM);b.position.y=h/2;c.position.y=h*.84;g.add(b,c);g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);mk(3,g)}
for(let n=0;n<12;n++){const a=rnd(0,6.28),r=rnd(20,36),m=new THREE.Mesh(new THREE.DodecahedronGeometry(rnd(.6,1.4)),rockM);m.position.set(Math.cos(a)*r,.4,Math.sin(a)*r);mk(3,m)}
{const o=new THREE.Mesh(new THREE.RingGeometry(46,200,64),seaM);o.rotation.x=-Math.PI/2;o.position.y=.03;mk(4,o)}
const at0=applyType;applyType=function(){at0();const s=SE[G.se];let k=(G.H[G.h].type===1)?.35:.8;if(G.mp){const m=MP[G.mp];U.ga.value.setRGB(...m[1]);U.gb.value.setRGB(...m[2]);k=m[3];gi.visible=G.mp!==4;dec.z.visible=dec.c.visible=false;dec.t.visible=G.mp===4}U.ga.value.lerp(new THREE.Color(...s[1]),k);U.gb.value.lerp(new THREE.Color(...s[2]),k)};
function setMp(i){G.mp=i;MG.forEach((a,j)=>a.forEach(o=>o.visible=j===i));cn.forEach(o=>o.parent.visible=i!==4);applyType();save()}
function setSe(i,q){G.se=i;const s=SE[i];cn.forEach((o,j)=>o.material.color.setHex(s[3][j%s[3].length]));applyType();pm.color.setHex(s[4]);pm.size=s[8];pg.setDrawRange(0,s[10]);tc.setHex(s[5]);pineM.color.setHex(i==3?0xdfe9ef:0x2d6a3c);lakeM.color.setHex(i==3?0xcfe6f2:0x3a8fb7);save();if(q)say([QU[i]])}
/* ---- wardrobe ---- */
const STY=['T-shirt','Blazer','Trench coat','Dress','Hoodie'],TOP=['#ff7ab8','#f2efe6','#1f2a44','#8fae8b','#2e2e34','#7a2033','#c9a24b'],TN=['Rose','Ivory','Navy','Sage','Charcoal','Burgundy','Gold'],
PN=['#7a74b0','#222228','#b49b6a','#3d5a80','#e8e8e8'],PNn=['Indigo','Black','Khaki','Denim','White'],SHC=['#6b4a2b','#222228','#f2f2f2','#b03a3a'],SHn=['Brown','Black','White','Red'],
HS=['Short','Long','Bun','Bald'],HC=['#2a1a12','#6b4423','#d9b96a','#a4472b','#e8e8e8'],HCn=['Black','Brown','Blonde','Auburn','Silver'],HT=['Straw hat','Beret','Crown','No hat'],
SF=['None','Wrapped','Long'],SC=['#b03a3a','#2f4f8f','#e8e3d6','#2f7a4f','#7a4fa0'],SCn=['Red','Navy','Cream','Green','Plum'],
PNK=['None','Bow tie','Bow','Scarf','Bandana','Collar'],PHD=['None','Party hat','Beanie','Crown','Flower crown','Glasses'],PSW=['None','Knit sweater'],
PC=['#ff7ab8','#d8c3a5','#4a7bd8','#e8452c','#2f8f45'],PCn=['Rose','Champagne','Blue','Red','Green'];
const skC=0xf1c27d,jM=M0(0xff7ab8),hrM=M0(0x2a1a12),scM=M0(0xb03a3a),shM=M0(0x6b4a2b),
A=(g,m,x,y,z,par)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;(par||P).add(o);return o};
const crown=A(new THREE.CylinderGeometry(.2,.15,.18,5),M0(0xe0b84a),0,1.8,0),neck=A(new THREE.CylinderGeometry(.09,.1,.16,10),M0(skC),0,1.33,0),nose=A(gP,M0(0xe0ac6c),0,1.54,.25),
jk=A(new THREE.CylinderGeometry(.29,.33,.52,16),jM,0,1.0,0),coat=A(new THREE.CylinderGeometry(.3,.42,.95,16),jM,0,.78,0),skirt=A(new THREE.CylinderGeometry(.28,.5,.5,16),jM,0,.45,0),hood=A(gP,jM,0,1.38,-.18),
hCap=A(new THREE.SphereGeometry(.27,16,10,0,6.283,0,1.9),hrM,0,1.58,-.02),hBack=A(new THREE.BoxGeometry(.46,.55,.1),hrM,0,1.36,-.2),bun=A(gP,hrM,0,1.84,-.1),
sc1=A(new THREE.TorusGeometry(.16,.06,8,16),scM,0,1.28,0),sc2=A(new THREE.BoxGeometry(.1,.36,.05),scM,.1,1.1,.18);
nose.scale.setScalar(.035);hood.scale.setScalar(.17);bun.scale.setScalar(.1);sc1.rotation.x=Math.PI/2;
ar.forEach(a=>A(gP,M0(skC),0,-.54,0,a).scale.setScalar(.065));lg2.forEach(l=>A(new THREE.BoxGeometry(.2,.1,.32),shM,0,-.57,.05,l));
function applyWD(){const w=G.wd,st=w.st,tc2=TOP[w.top],bare=st===0||st===3;jM.color.set(tc2);bd.material.color.set(bare?tc2:'#f2efe6');
jk.visible=st===1||st===4;coat.visible=st===2;skirt.visible=st===3;hood.visible=st===4;ar.forEach(a=>a.material.color.set(bare?'#f1c27d':tc2));
lg2.forEach(l=>l.material.color.set(PN[w.pants]));shM.color.set(SHC[w.shoe]);hrM.color.set(HC[w.hc]);
hCap.visible=w.hair<3&&w.hat===3;hBack.visible=w.hair===1;bun.visible=w.hair===2&&w.hat===3;
hat.visible=w.hat===0;dome.visible=w.hat<=1;dome.material.color.set(w.hat===1?'#7a2033':'#f4dc9a');crown.visible=w.hat===2;
scM.color.set(SC[w.sc]);sc1.visible=w.sf>0;sc2.visible=w.sf===2}
let pacc=null;
function applyPet(){if(pacc&&pacc.parent)pacc.parent.remove(pacc);pacc=null;if(!pet)return;const w=G.wd,mt=Mm(PC[w.pc],.7),gd=Mm('#e0b84a',.4),g=new THREE.Group(),
B=(geo,x,y,z,m)=>{const o=new THREE.Mesh(geo,m||mt);o.position.set(x,y,z);g.add(o);return o},Sp=(x,y,z,sx,sy,sz,m)=>B(gP,x,y,z,m).scale.set(sx,sy,sz);
if(w.pn===1){[-1,1].forEach(q=>Sp(q*.08,.68,.58,.08,.05,.04));Sp(0,.68,.6,.035,.035,.035)}
else if(w.pn===2){[-1,1].forEach(q=>Sp(q*.1,1.2,.36,.09,.06,.06));Sp(0,1.2,.36,.05,.05,.05)}
else if(w.pn===3){B(new THREE.TorusGeometry(.26,.05,6,16),.0,.72,.3).rotation.x=1.35;B(new THREE.BoxGeometry(.08,.3,.04),.12,.55,.52)}
else if(w.pn===4){B(new THREE.TorusGeometry(.25,.02,6,16),0,.72,.3).rotation.x=1.35;const c=B(new THREE.ConeGeometry(.12,.22,3),0,.6,.52);c.rotation.set(Math.PI,0,0)}
else if(w.pn===5){B(new THREE.TorusGeometry(.25,.018,6,16),0,.72,.3,gd).rotation.x=1.35;Sp(0,.62,.54,.035,.035,.035,gd)}
if(w.ph===1)B(new THREE.ConeGeometry(.12,.3,8),0,1.33,.38);
else if(w.ph===2){const b=B(new THREE.SphereGeometry(.32,14,8,0,6.283,0,1.57),0,.95,.34);b.rotation.x=-.55;Sp(0,1.27,.26,.06,.06,.06)}
else if(w.ph===3)B(new THREE.CylinderGeometry(.14,.11,.12,6),0,1.22,.38,gd);
else if(w.ph===4)for(let n=0;n<8;n++){const a=n/8*6.283;Sp(Math.cos(a)*.2,1.1+Math.abs(Math.sin(a))*.04,.38+Math.sin(a)*.2,.05,.05,.05,n%2?mt:Mm('#fff'))}
else if(w.ph===5)[-1,1].forEach(q=>B(new THREE.TorusGeometry(.06,.012,6,12),q*.11,.95,.66,Mm('#222')));
if(w.ps){const s=Sp(0,.5,-.03,.45,.37,.52);for(let n=0;n<2;n++)B(new THREE.TorusGeometry(.3,.02,6,18),0,.5,-.2+n*.3,Mm('#ffffff')).scale.set(1.2,1,1)}
pet.add(g);pacc=g}
const mkA0=mkA;mkA=function(a){const g=mkA0(a),e=a[3],D=(x,y,z,sx,sy,sz,c)=>{const m=new THREE.Mesh(gP,Mm(c,.85));m.position.set(x,y,z);m.scale.set(sx,sy,sz);g.add(m)};
[-1,1].forEach(q=>{D(q*.125,.945,.668,.018,.018,.018,'#fff');D(q*.2,.84,.58,.05,.03,.02,'#ff9fb0');if(e==='r')D(q*.21,1.14,.4,.06,.06,.03,'#ffb0c4');else if(e==='p')D(q*.17,1.18,.41,.04,.07,.02,'#ffb0c4');else if(e==='l')D(q*.12,1.32,.35,.035,.2,.02,'#ffb0c4')});
D(0,.81,.6,.13,.1,.12,a[2]);return g};
const sp0=setPet;setPet=function(i){sp0(i);applyPet()};
let wt='p',wa=0;
const sw=(k,L,C,cur)=>L.map((n,i)=>`<button class='gb ${cur==i?'on':''}' data-w='${k}:${i}' style='${C?'border-left:14px solid '+C[i]:''}'>${n}</button>`).join('');
function wdm(t){if(t)wt=t;modal='w';const w=G.wd,p=wt==='p',X=(k,L,C,cur,h)=>`<p>${h}</p><div class='gr'>${sw(k,L,C,cur)}</div>`;
ui(`<h3>${p?'MY WARDROBE':'PET WARDROBE'}</h3>`+(p?X('st',STY,0,w.st,'Outfit')+X('top',TN,TOP,w.top,'Outfit colour')+X('pants',PNn,PN,w.pants,'Trousers')+X('shoe',SHn,SHC,w.shoe,'Shoes')+X('hair',HS,0,w.hair,'Hair')+X('hc',HCn,HC,w.hc,'Hair colour')+X('hat',HT,0,w.hat,'Hat')+X('sf',SF,0,w.sf,'Scarf')+X('sc',SCn,SC,w.sc,'Scarf colour'):(pet?X('pn',PNK,0,w.pn,'Neckwear')+X('ph',PHD,0,w.ph,'Headwear')+X('ps',PSW,0,w.ps,'Sweater')+X('pc',PCn,PC,w.pc,'Colour'):`<p>Choose a companion first (menu, Companions).</p>`))+`<button class='opt on' data-x='1'>DONE</button>`);$('#ov').classList.add('side')}
/* ---- game menu ---- */
function gm(){if(modal&&modal!=='gm')return;modal='gm';ui(`<h3>MENU</h3><div class='gr'>${[['F','🌼 Flowers'],['H','🏠 Houses'],['N','🐾 Companions'],['I','🎒 Backpack'],['W','👗 My wardrobe'],['V','🐾 Pet wardrobe'],['P','✋ Pet it'],['A',(G.ar?'⏸ Stop':'⟳ Auto')+' rotate'],['X','☰ Main menu']].map(a=>`<button class='gb' data-g='${a[0]}'>${a[1]}</button>`).join('')}</div><p>Map</p><div class='gr'>${MP.map((m,i)=>`<button class='gb ${G.mp==i?'on':''}' data-mp='${i}'>${m[0]}</button>`).join('')}</div><p>Season</p><div class='gr'>${SE.map((s,i)=>`<button class='gb ${G.se==i?'on':''}' data-ss='${i}'>${s[0]}</button>`).join('')}</div><button class='opt on' data-x='1'>CLOSE</button>`)}
const ui0=ui;ui=function(h){$('#ov').classList.remove('side');ui0(h)};
$('#pop').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.g){const g=d.g;shut();({F:fMenu,H:hMenu,N:aMenu,I:bMenu,W:()=>wdm('p'),V:()=>wdm('a'),P:petIt,X:menu})[g]?.();if(g==='A'){G.ar=!G.ar;save();toast(G.ar?'AUTO ROTATE ON':'AUTO ROTATE OFF')}}
else if(d.mp!==undefined){setMp(+d.mp);toast(MP[G.mp][0].toUpperCase());gm()}
else if(d.ss!==undefined){setSe(+d.ss,1);gm()}
else if(d.w){const[k,v]=d.w.split(':');if(k==='tab')wt=v;else G.wd[k]=+v;applyWD();applyPet();save();wdm()}});
$('#btn').innerHTML=['E|🌱','R|💧','Q|⟲','C|⟳','X|☰'].map(s=>{const a=s.split('|');return `<button data-a='${a[0]}'>${a[1]}</button>`}).join('');
const K2={q:0,c:0};
$('#btn').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;if(a==='X')gm();else if(a!=='Q'&&a!=='C')act(a)};
$('#btn').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b&&'QC'.includes(b.dataset.a))K2[b.dataset.a.toLowerCase()]=1});
addEventListener('pointerup',()=>{K2.q=K2.c=0});
addEventListener('keydown',e=>{if(e.code==='KeyM'&&run){e.preventDefault();modal==='gm'?shut():gm()}if(e.code==='KeyQ')K2.q=1;if(e.code==='KeyC')K2.c=1});
addEventListener('keyup',e=>{if(e.code==='KeyQ')K2.q=0;if(e.code==='KeyC')K2.c=0});
/* ---- GPS ---- */
const gp=$('#gps'),c=gp.getContext('2d');let gr=true;gp.onclick=()=>{gr=!gr};
function gps(){const h=112,s=h/46,co=gr?Math.cos(cy):1,si=gr?Math.sin(cy):0,p=(x,z)=>{const dx=x-P.position.x,dz=z-P.position.z;return[h+(dx*co-dz*si)*s,h+(dx*si+dz*co)*s]};
c.clearRect(0,0,224,224);c.save();c.beginPath();c.arc(h,h,h-2,0,6.283);c.clip();
let q=p(-10,-8);c.fillStyle='#4a7a9a99';c.beginPath();c.arc(q[0],q[1],4*s,0,6.283);c.fill();
q=p(HX,HZ);c.fillStyle='#d8c3a5';c.fillRect(q[0]-7,q[1]-7,14,14);
G.fl.forEach(f=>{q=p(f.x,f.z);c.fillStyle=FL[f.i].c;c.beginPath();c.arc(q[0],q[1],3.5,0,6.283);c.fill()});
if(pet){q=p(pet.position.x,pet.position.z);c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(q[0],q[1],4,0,6.283);c.stroke()}
c.restore();const dx=Math.sin(P.rotation.y),dz=Math.cos(P.rotation.y);c.save();c.translate(h,h);c.rotate(Math.atan2(dx*co-dz*si,-(dx*si+dz*co)*-1*-1));
c.fillStyle='#fff';c.beginPath();c.moveTo(0,-11);c.lineTo(7,8);c.lineTo(0,4);c.lineTo(-7,8);c.closePath();c.fill();c.restore();
c.fillStyle='#d8c3a5';c.font="600 18px 'DM Sans',sans-serif";c.textAlign='center';c.fillText('N',h+si*(h-16),h-co*(h-16)+6)}
/* ---- per-frame ---- */
let fr=0;const ex0=extra;extra=function(dt){ex0(dt);const s=SE[G.se];
const k=1-U.night.value;U.hor.value.lerp(tc,s[6]*k);U.top.value.lerp(tc,s[6]*.4*k);S.fog.color.copy(U.hor.value);R.toneMappingExposure=s[7];
if(G.ar&&!modal)cy+=dt*.25;cy+=(K2.c-K2.q)*1.5*dt;
pts.position.set(P.position.x,0,P.position.z);const a=pg.attributes.position;for(let i=0;i<N;i++){let y=a.array[i*3+1]-s[9]*dt*(.6+(i%5)*.2);if(y<0)y=9;a.array[i*3+1]=y;a.array[i*3]+=Math.sin(T+i)*dt*.5}a.needsUpdate=true;
if(modal==='w'){wa+=dt*.5;const pa2=wt==='a',tg=(pa2&&pet)?pet.position:P.position,px=tg.x,pz=tg.z,dd=pa2?2.4:3.6;cam.position.set(px+Math.sin(wa)*dd,pa2?1.1:1.5,pz+Math.cos(wa)*dd);cam.lookAt(px+Math.cos(wa)*(pa2?.8:1.1),pa2?.65:1.05,pz-Math.sin(wa)*(pa2?.8:1.1));sky.position.copy(cam.position)}
if(++fr%3===0)gps()};
setMp(G.mp);setSe(G.se,0);applyWD();if(G.pet>=0)setPet(G.pet);applyPet();
})();
