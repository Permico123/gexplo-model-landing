if(!document.body.classList.contains('no3d')){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],M=GEO,cv=$('#gl'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LG=['en','es','pt'];let lang=document.documentElement.lang,oil=0;const tr=(...x)=>x[LG.indexOf(lang)]??x[0];
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
const phone=()=>innerWidth<861;const cam=new THREE.PerspectiveCamera(32,1,.5,200);
/* th azimuth, ph elevation, r distance, t target, sx/sy screen shift, u visibility of units, ex explode */
const D={th:.72,ph:.42,r:44,t:[0,-2.4,0],u:[1,1,1,1,1,1],topo:0,ex:0,ore:1,blk:0,hol:1,wat:0,cx:1,cz:0,alt:0,cut:.35,go:1,sc:0,grow:1,fr:1,hal:1};
const off=[0,0,0,0,0,0],S={
 hero:{...D,topo:1,r:47,ph:.34,th:.66},
 data:[{...D,u:off,ore:0,hal:0,go:0,sc:1,hol:.02,th:1.5,ph:.22,r:45,cx:12,cz:9},{...D,u:off,ore:0,hal:0,go:0,sc:0,hol:1,th:1.05,ph:.2,r:41,cx:12,cz:9}],
 build:[{...D,ex:2.3,ore:0,hal:0,go:0,th:.5,ph:.2,r:58,cx:12,cz:9,t:[0,-1.4,0]},{...D,ore:0,hal:0,go:0,th:.95,ph:.36,r:45,cx:12,cz:9}],
 ore:[{...D,th:.62,ph:.22,r:37,t:[.5,-2.9,.5],cx:-1.2,cz:-.8},{...D,th:.4,ph:.26,r:33,t:[.6,-3.2,.8],u:off,frac:1}],
 water:{...D,u:[0,0,0,1,1,1],ore:0,hal:0,go:0,wat:1,hol:1,th:-.55,ph:.5,r:43,cx:4,cz:2},
 gis:{...D,topo:1,th:0,ph:1.42,r:43,cx:12,cz:9,t:[0,0,0],ore:0,go:0,hal:0},
 review:{...D,th:.06,ph:.1,r:38,cx:12,cz:1.5,alt:1,go:0,ore:0,hal:0,hol:0,t:[0,-2.6,0]},
 lab:{...D,r:42,ph:.36,t:[0,-2.8,0]}};
const OIL={hero:{cx:.4,cz:-.4,th:.6},ore:{cx:.4,cz:-.4,r:40}};
const K=Object.keys(D).filter(k=>!['t','u','frac'].includes(k)),copy=o=>({...o,t:[...o.t],u:[...o.u]});
const mix=(p,q,t)=>{const o=copy(p);for(const k of K)o[k]=p[k]+(q[k]-p[k])*t;o.t=p.t.map((v,i)=>v+(q.t[i]-v)*t);o.u=p.u.map((v,i)=>v+(q.u[i]-v)*t);return o};let C=copy(still?S.hero:S.data[0]),A=copy(S.hero),key='hero',labS=copy(S.lab),uth=0,uph=0,uz=1,vth=0,vph=0,drag=null,time=0,last=0,auto=1,needCut=-1;
M.setCut(.35);M.layHoles(1);
const chapters=$$('[data-k]'),chs=$$('.ch');
function pick(){const mid=innerHeight*.55;let k='hero';for(const c of chapters){const r=c.getBoundingClientRect();if(r.top<mid)k=c.dataset.k}
 if(k!==key){key=k;vth=vph=0;if(k!=='lab'){uth=uph=0;uz=1}$$('#rail a').forEach(a=>a.toggleAttribute('aria-current',a.dataset.to===k))}
 for(const c of chs){const b=c.getBoundingClientRect().bottom/innerHeight;c.firstElementChild.style.opacity=b>1?1:Math.max(0,(b-.66)/.34)}document.body.classList.toggle('inlab',key==='lab');document.body.classList.toggle('inhero',key==='hero');A=target()}
function target(){if(key==='lab')return labS;let s=S[key];if(Array.isArray(s)){const c=$(`[data-k=${key}]`).getBoundingClientRect(),p=Math.min(1,Math.max(0,((innerHeight*.55-c.top)/c.height-.3)/.4));s=mix(s[0],s[1],p)}else s=copy(s);if(oil){if(OIL[key])Object.assign(s,OIL[key]);if(s.ore>0){s.ore=0}s.cut=.5;if(key==='ore'&&s.u[0]<.02)s.go=0}return s}
const ease=(dt,s)=>1-Math.exp(-dt*s);
function frame(now){requestAnimationFrame(frame);const raw=Math.min(200,now-last),dt=Math.min(.05,raw/1000);last=now;if(document.hidden||$('#rest').getBoundingClientRect().top<0)return;if(now>1800)tune(raw,now);step(dt)}
function step(dt){time+=dt;pick();const f=still?1:ease(dt,5.2),fs=still?1:ease(dt,key==='lab'?14:7.5);
 for(const k of K)C[k]+=(A[k]-C[k])*(k==='th'||k==='ph'||k==='r'?f:fs);for(let i=0;i<3;i++)C.t[i]+=(A.t[i]-C.t[i])*f;for(let i=0;i<6;i++)C.u[i]+=(A.u[i]-C.u[i])*fs;
 if(!drag){uth+=vth*dt;uph+=vph*dt;vth*=Math.exp(-dt*3.2);vph*=Math.exp(-dt*3.2);if(!still&&key==='hero')uth+=dt*.05;else if(!still&&key!=='lab'&&key!=='gis'&&key!=='review')uth+=Math.cos(time*.35)*dt*.035}
 const U=M.U;U.uCx.value=C.cx;U.uCz.value=C.cz;U.uAlt.value=C.alt;U.uWT.value=C.wat;U.uGradeOn.value=C.go;U.uTime.value=time;
 const al=v=>v>.995?1:v<.005?0:v;const uni=C.u.every(v=>Math.abs(v-C.u[0])<.004),one=C.ex<.004&&uni;M.solidB.al.value=al(C.u[0]);M.solidB.g.visible=one&&M.solidB.al.value>0;M.solidB.t.visible=C.topo<.995;M.shadow.position.y=M.BY-.5-C.ex*2.75;M.floor.position.y=M.BY-.6-C.ex*2.75;M.frame.position.y=-C.ex*2.75;M.shadow.material.uniforms.a.value=Math.max(...C.u,.25);M.units.forEach((u,i)=>{u.al.value=al(C.u[i]);u.g.visible=!one&&u.al.value>0;u.off.value=C.ex*(2.4-i)*1.02});
 M.topo.al.value=al(C.topo);M.topo.m.visible=M.topo.al.value>0;M.topo.off.value=C.ex*2.4*1.02+C.ex*.9;
 M.oreU.uAlpha.value=al(C.ore);M.ore.visible=C.ore>.005;M.halo.material.uniforms.uAlpha=M.hA||(M.hA={value:1});M.hA.value=C.hal;M.halo.visible=C.hal>.01;M.oreU.uGrow.value=.4+.6*Math.min(1,C.ore+C.hal);
 M.blocks.visible=C.blk>.02;const bs=al(C.blk);M.blocks.scale.setScalar(1);M.blocks.position.set(.6*(1-bs),-3.1*(1-bs),.8*(1-bs));M.blocks.scale.setScalar(Math.max(.001,bs));
 if(oil){const y=C.ex*.41;M.halo.position.y=y;M.holes.position.y=y;M.blocks.position.y+=y}else M.halo.position.y=M.holes.position.y=0;
 M.water.al.value=C.wat;M.water.m.visible=M.flow.visible=C.wat>.02;M.flow.material.opacity=C.wat*.95;if(C.wat>.02&&!still)M.stepFlow(dt);
 M.layHoles(Math.round(C.hol*250)/250);M.holes.visible=M.collars.visible=M.hg.visible=C.hol>.03;M.collars.material.opacity=Math.min(1,C.hol*2);
 M.scat.visible=C.sc>.01;M.scat.material.opacity=Math.min(1,C.sc*1.6);if(M.scat.visible)M.mess(C.sc,time);
 if(Math.abs(C.cut-U.uCut.value)>.004)M.setCut(C.cut);
 const ph=Math.max(-.25,Math.min(1.5,C.ph+uph)),th=C.th+uth,w=cv.clientWidth,h=cv.clientHeight,r=C.r*uz*(phone()?(key==='lab'?1.8:1.5):Math.max(1,2.06/(w/h)));
 cam.position.set(C.t[0]+r*Math.cos(ph)*Math.sin(th),C.t[1]+r*Math.sin(ph),C.t[2]+r*Math.cos(ph)*Math.cos(th));cam.lookAt(...C.t);U.uCam.value.copy(cam.position);M.scene.fog.near=r+6;M.scene.fog.far=r+52;
 if(phone())cam.setViewOffset(w,h,0,h*(key==='hero'?-.25:key==='lab'?.235:.2),w,h);else cam.setViewOffset(w,h,(key==='lab'?.12:-.205)*w,key==='hero'?-.04*h:0,w,h);
 $('#needle').style.transform=`rotate(${th*180/Math.PI}deg)`;R.render(M.scene,cam)}
let q=2,ema=0,hold=0,top=2;const dp=()=>Math.max(1,devicePixelRatio||1),lim=()=>phone()?Math.min(dp(),2.25):Math.max(2,Math.min(dp(),2));
function tune(ms,now){ema=ema?ema*.94+ms*.06:ms;if(now<hold)return;if(ema>25&&q>Math.max(1,Math.min(dp(),1.5))){top=q=Math.max(Math.max(1,Math.min(dp(),1.5)),q-.25);hold=now+1400;ema=0;size()}}
function size(){const w=innerWidth,h=phone()?Math.max(document.documentElement.clientHeight,1):innerHeight;q=Math.min(q,lim());R.setPixelRatio(q);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();$$('#rail a').forEach(a=>a.onclick=e=>{e.preventDefault();$(`[data-k=${a.dataset.to}]`).scrollIntoView({behavior:still?'auto':'smooth'})});
/* ---- pointer: drag, pinch, hover ---- */
const pts=new Map;let pinch=0,moved=0;
cv.addEventListener('pointerdown',e=>{pts.set(e.pointerId,e);moved=0;cv.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY};vth=vph=0;pinch=0;$('#hint').classList.add('off')});
cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)){if(e.pointerType==='mouse')probe(e);return}pts.set(e.pointerId,e);
 if(pts.size>1){const[a,b]=[...pts.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pinch)zoom(pinch/d);pinch=d;return}
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y,k=4.6/Math.max(500,cv.clientHeight);moved+=Math.abs(dx)+Math.abs(dy);drag={x:e.clientX,y:e.clientY};uth-=dx*k;vth=Math.max(-1.5,Math.min(1.5,-dx*k*14));if(e.pointerType==='mouse'||key==='lab'){uph+=dy*k;vph=Math.max(-.8,Math.min(.8,dy*k*14));const p=C.ph+uph;if(p>1.5)uph=1.5-C.ph;if(p<-.25)uph=-.25-C.ph}tip.hidden=true});
const end=e=>{if(pts.has(e.pointerId)&&moved<7&&e.type==='pointerup')probe(e);pts.delete(e.pointerId);if(!pts.size)drag=null;else{const p=[...pts.values()][0];drag={x:p.clientX,y:p.clientY}}pinch=0};
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);cv.addEventListener('pointerleave',()=>tip.hidden=true);
const zoom=f=>{uz=Math.max(.42,Math.min(1.7,uz*f))};
cv.addEventListener('wheel',e=>{if(key==='lab'&&(e.ctrlKey||e.metaKey||labFocus)){e.preventDefault();zoom(Math.exp(e.deltaY*.0012))}},{passive:false});
let labFocus=false;cv.addEventListener('pointerdown',()=>{if(key==='lab')labFocus=true});addEventListener('scroll',()=>{if(key!=='lab')labFocus=false;tip.hidden=true},{passive:true});cv.addEventListener('mouseleave',()=>labFocus=false);
cv.addEventListener('keydown',e=>{const k={ArrowLeft:[.14,0],ArrowRight:[-.14,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(k){e.preventDefault();uth+=k[0];uph+=k[1]}else if(e.key==='+'||e.key==='=')zoom(.88);else if(e.key==='-')zoom(1.14)});
const ray=new THREE.Raycaster,mp=new THREE.Vector2,tip=$('#tip');let lastProbe=0;
const names=()=>oil?tr(['Cover','Mudstone','Source rock','Limestone','Sandstone','Basement'],['Cobertura','Fangolita','Roca madre','Caliza','Arenisca','Basamento'],['Cobertura','Argilito','Rocha geradora','Calcário','Arenito','Embasamento']):tr(['Cover','Siltstone','Shale','Limestone','Sandstone','Basement'],['Cobertura','Limolita','Lutita','Caliza','Arenisca','Basamento'],['Cobertura','Siltito','Folhelho','Calcário','Arenito','Embasamento']);
const unit=()=>oil?tr('% TOC','% COT','% COT'):'% Cu',fac=()=>oil?6:1;
function nearest(e){mp.set(e.clientX/cv.clientWidth*2-1,1-e.clientY/cv.clientHeight*2);let best=null,bd=14;const v=new THREE.Vector3;for(const o of M.iv){v.set(...o.m).project(cam);const d=Math.hypot((v.x-mp.x)*cv.clientWidth/2,(v.y-mp.y)*cv.clientHeight/2);if(d<bd){bd=d;best=o}}if(!best)return;
 if(M.units.some((u,i)=>u.al.value>.5)&&key!=='data'){const[x,y,z]=best.m;if(!(x>C.cx&&z>C.cz))return}return best}
function probe(e){const n=performance.now();if(e.pointerType==='mouse'&&n-lastProbe<40)return;lastProbe=n;const o=C.hol>.5&&nearest(e);if(!o){tip.hidden=true;cv.style.cursor='grab';return}cv.style.cursor='pointer';
 const q=M.SC[oil],a=Math.round(o.s*q),b=Math.round((o.s+(o.L||.34))*q);tip.innerHTML=`<b>${oil?tr('Well ','Pozo ','Poço '):'DH-'}${String(o.h+1).padStart(2,'0')}</b> ${nf(a,0)}–${nf(b,0)} m${o.st?'<br>'+tr('Frac stage','Etapa de fractura','Estágio de fraturamento'):''}<br>${names()[o.u]}, ${nf(o.g*fac(),oil?1:2)} ${unit()}`;tip.hidden=false;tip.style.left=Math.min(innerWidth-190,e.clientX+16)+'px';tip.style.top=Math.max(8,e.clientY-58)+'px'}
/* ---- explorer ---- */
const lay={topo:v=>labS.topo=v,rock:v=>labS.u=labS.u.map(()=>v),ore:v=>{labS.go=v;labOre()},hol:v=>labS.hol=v?1:0,wat:v=>labS.wat=v,alt:v=>labS.alt=v};let repr='shell';
const on=k=>$(`[data-l=${k}]`).getAttribute('aria-pressed')==='true';
function labOre(){const v=on('ore')?1:0;labS.ore=repr==='shell'&&!oil?v:0;labS.blk=repr==='block'?v:0;labS.hal=v*(repr==='shell'?1:oil?0:.35)}
$$('[data-l]').forEach(b=>b.onclick=()=>{const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);lay[b.dataset.l](v?1:0)});
$$('[data-r]').forEach(b=>b.onclick=()=>{repr=b.dataset.r;$$('[data-r]').forEach(x=>x.setAttribute('aria-pressed',x===b));labOre()});
const nf=(n,d)=>n.toLocaleString({es:'es-AR',pt:'pt-BR',en:'en-US'}[lang],{minimumFractionDigits:d,maximumFractionDigits:d});
function read(){const c=+$('#s-cut').value,ew=+$('#s-ew').value,ns=+$('#s-ns').value,ex=+$('#s-ex').value;labS.cx=ew;labS.cz=ns;labS.ex=ex;labS.cut=c;$('#o-cut').textContent=nf(c*fac(),oil?1:2)+' '+unit();$('#o-ew').textContent=nf((ew+12)*M.SC[oil],0)+' m';$('#o-ns').textContent=nf((ns+9)*M.SC[oil],0)+' m';$('#o-ex').textContent=Math.round(ex/2.4*100)+' %';
 const z=M.calc(c);$('#vol').textContent=nf(oil?z.v/1e3:z.v,1);$('#vu').textContent=oil?'km³':'Mm³';$('#au').textContent=unit();$('#avg').textContent=nf(z.g*fac(),oil?1:2)}
$$('#panel input').forEach(i=>i.oninput=read);
const V={iso:[.72,.36],top:[0,1.48],south:[0,.04],east:[Math.PI/2,.04]};const goV=k=>{const t=V[k],two=Math.PI*2;uth=((uth%two)+two)%two;if(uth>Math.PI)uth-=two;C.th+=uth;C.ph+=uph;uth=uph=0;uz=1;labS.th=t[0];labS.ph=t[1]};
$$('[data-v]').forEach(b=>b.onclick=()=>goV(b.dataset.v));$('#zin').onclick=()=>zoom(.82);$('#zout').onclick=()=>zoom(1.22);
$('#reset').onclick=()=>{const i=oil?{cut:.5,ew:.4,ns:-.4,ex:0}:{cut:.35,ew:1,ns:0,ex:0};for(const k in i)$('#s-'+k).value=i[k];repr='shell';$$('[data-r]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.r==='shell'));for(const[k,v]of Object.entries({topo:0,rock:1,ore:1,hol:1,wat:0,alt:0})){$(`[data-l=${k}]`).setAttribute('aria-pressed',!!v);lay[k](v)}goV('iso');read()};
/* ---- sector ---- */
function setSec(k){oil=k;document.body.classList.toggle('oil',!!k);$$('[data-sec]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.sec===k));M.setSector(k);M.setCut(k?.5:.35);C.hol=.02;C.hal=C.ore=C.blk=0;C.cut=k?.5:.35;tip.hidden=true;$('#reset').onclick()}
$$('[data-sec]').forEach(b=>b.onclick=()=>setSec(+b.dataset.sec));
/* ---- language ---- */
const ml=$$('[data-es]');ml.forEach(e=>e.dataset.en=e.innerHTML);
function setLang(l){lang=l;document.documentElement.lang=l;ml.forEach(e=>e.innerHTML=e.dataset[l]);$$('button[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));read();try{localStorage.setItem('gx-lang',l)}catch{}}
if($('button[data-lang]')){$$('button[data-lang]').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));let sv;try{sv=localStorage.getItem('gx-lang')}catch{}const nl=(navigator.language||'en').slice(0,2);setLang(LG.includes(sv)?sv:LG.includes(nl)?nl:'en')}else read();
if(location.hash==='#oil'||/[?&]oil/.test(location.search))setSec(1);
const bf=$('#brief');document.body.classList.add('live');
window.APP={step,S,get C(){return C},set(k){key=k;uth=uph=0;A=target();C=copy(A)},setSec,setLang,render:()=>R.render(M.scene,cam),labS};
if(!/[#&]shot/.test(location.hash))requestAnimationFrame(t=>{last=t;frame(t)});
}
