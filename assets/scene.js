
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

function rrShape(w,h,r){const s=new THREE.Shape(),x=-w/2,y=-h/2;r=Math.min(r,w/2,h/2);
 s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
 s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
/* yuvarlak köşeli, kenarı pahlı levha; kalınlık z ekseninde, ortalanmış */
function plate(w,h,r,t,b){const g=new THREE.ExtrudeGeometry(rrShape(w-2*b,h-2*b,Math.max(.002,r-b)),{depth:Math.max(.0005,t-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:5,curveSegments:18});g.center();return g}
const flat=(w,h,r,t,b)=>plate(w,h,r,t,b).rotateX(-Math.PI/2);
const rplane=(w,h,r)=>new THREE.ShapeGeometry(rrShape(w,h,r),18);

function shadowTex(a){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const g=x.createRadialGradient(128,128,4,128,128,128);
 g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.45,`rgba(0,0,0,${a*.45})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,256,256);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}

/* ekran: iki katman arasında yumuşak geçiş + üstte cam yansıması */
let ANI=8,TS=1.6,TP=1.5;
function screen(w,h,cw,ch,draw){
 const mk=()=>{const c=document.createElement('canvas');c.width=cw;c.height=ch;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANI;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;return {c,t}};
 const A=mk(),B=mk();
 const mA=new THREE.MeshBasicMaterial({map:A.t,toneMapped:false});
 const mB=new THREE.MeshBasicMaterial({map:B.t,toneMapped:false,transparent:true,opacity:0,depthWrite:false});
 const geo=new THREE.PlaneGeometry(w,h);
 const g=new THREE.Group(),pa=new THREE.Mesh(geo,mA),pb=new THREE.Mesh(geo,mB);pb.position.z=.0006;pb.renderOrder=2;
 const gl=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0x000000,roughness:.12,metalness:0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,envMapIntensity:.12}));gl.position.z=.0012;gl.renderOrder=3;
 g.add(pa,pb,gl);
 let cur=null,fade=null;
 return {g,
  set(k,now){if(k===cur)return;if(cur===null||now==null){draw(A.c,k);A.t.needsUpdate=true;cur=k;fade=null;mB.opacity=0;return}draw(B.c,k);B.t.needsUpdate=true;fade={t0:now,k};cur=k},
  tick(now){if(!fade)return false;const s=Math.min(1,(now-fade.t0)/560);mB.opacity=s*s*(3-2*s);if(s>=1){draw(A.c,fade.k);A.t.needsUpdate=true;mB.opacity=0;fade=null}return true},
  redraw(){if(cur!==null){draw(A.c,cur);A.t.needsUpdate=true}}};
}

export function makeWorld(SC){
 const scene=new THREE.Scene();
 const alu=new THREE.MeshPhysicalMaterial({color:0xa4a8af,metalness:1,roughness:.36});
 const tit=new THREE.MeshPhysicalMaterial({color:0x4a4e55,metalness:1,roughness:.26});
 const wellM=new THREE.MeshStandardMaterial({color:0x17181b,roughness:.75});
 const keyM=new THREE.MeshStandardMaterial({color:0x0b0c0e,roughness:.42,metalness:.05});
 const glassM=new THREE.MeshPhysicalMaterial({color:0x010102,roughness:.22,metalness:0,clearcoat:.6,clearcoatRoughness:.1,envMapIntensity:.35});
 const padM=new THREE.MeshPhysicalMaterial({color:0x9aa0a8,metalness:.85,roughness:.18});
 const W=3.04,D=2.12,T=.072,H=2.06;
 /* ---- laptop ---- */
 const lap=new THREE.Group();scene.add(lap);
 const base=new THREE.Mesh(flat(W,D,.17,T,.026),alu);base.position.y=T/2;base.castShadow=true;base.receiveShadow=true;lap.add(base);
 const well=new THREE.Mesh(flat(2.76,1.13,.05,.012,.004),wellM);well.position.set(0,T-.0045,-.33);lap.add(well);
 const ROWS=[Array(14).fill(1),[...Array(13).fill(1),1.5],[1.5,...Array(13).fill(1)],[1.8,...Array(11).fill(1),1.8],[2.3,...Array(10).fill(1),2.3],[1,1,1,1.25,5.3,1.25,1,1,1]];
 const KW=2.62,gap=.024,kn=ROWS.flat().length;
 const keys=new THREE.InstancedMesh(new RoundedBoxGeometry(1,.02,1,2,.008),keyM,kn);keys.receiveShadow=true;
 {const m=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new THREE.Vector3(),s=new THREE.Vector3();let n=0,z=-.33-1.13/2+.058;
  ROWS.forEach((row,ri)=>{const sum=row.reduce((a,b)=>a+b,0),u=(KW-gap*(row.length-1))/sum,dep=ri?.155:.085;let x=-KW/2;
   row.forEach(wu=>{const w=wu*u;v.set(x+w/2,T+.006,z+dep/2);s.set(w,1,dep);m.compose(v,q,s);keys.setMatrixAt(n++,m);x+=w+gap});z+=dep+gap})}
 lap.add(keys);
 const pad=new THREE.Mesh(flat(1.32,.84,.07,.006,.002),padM);pad.position.set(0,T+.0005,.56);lap.add(pad);
 const notch=new THREE.Mesh(new THREE.BoxGeometry(.42,.03,.02),alu);notch.position.set(0,T-.02,D/2-.004);
 const lid=new THREE.Group();lid.position.set(0,T,-D/2+.04);lap.add(lid);
 const lidB=new THREE.Mesh(plate(W,H,.17,.045,.018),alu);lidB.position.set(0,H/2,-.0225);lidB.castShadow=true;lid.add(lidB);
 const bez=new THREE.Mesh(rplane(W-.05,H-.05,.14),glassM);bez.position.set(0,H/2,.0008);lid.add(bez);
 const sw=2.86,sh=sw/1.6;
 const scrL=screen(sw,sh,Math.round(1600*TS),Math.round(1000*TS),(c,k)=>SC.drawTo(c,k));scrL.g.position.set(0,H/2+.04,.0016);lid.add(scrL.g);
 const aA=new THREE.Object3D();aA.position.set(W/2-.1,H-.1,.03);lid.add(aA);
 const camDot=new THREE.Mesh(new THREE.CircleGeometry(.012,20),new THREE.MeshStandardMaterial({color:0x1b2430,roughness:.2}));camDot.position.set(0,H-.05,.0012);lid.add(camDot);
 const hinge=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,2.4,24),new THREE.MeshStandardMaterial({color:0x1d1f23,roughness:.5,metalness:.6}));hinge.rotation.z=Math.PI/2;hinge.position.set(0,T,-D/2+.04);lap.add(hinge);
 /* ---- telefon ---- */
 const ph=new THREE.Group();scene.add(ph);
 const PW=.74,PL=1.52,PT=.082;
 const body=new THREE.Mesh(flat(PW,PL,.13,PT,.03),tit);body.position.y=PT/2;body.castShadow=true;ph.add(body);
 const front=new THREE.Mesh(rplane(PW-.024,PL-.024,.115),glassM);front.rotation.x=-Math.PI/2;front.position.y=PT+.0004;ph.add(front);
 const tmp=document.createElement('canvas');tmp.width=Math.round(600*TP);tmp.height=Math.round(1260*TP);
 const phoneDraw=(c,k)=>{const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);SC.drawTo(tmp,k);
  const t=tmp.getContext('2d');t.setTransform(1,0,0,1,0,0);x.save();x.beginPath();if(x.roundRect)x.roundRect(0,0,c.width,c.height,78*c.width/600);else x.rect(0,0,c.width,c.height);x.clip();x.drawImage(tmp,0,0);x.restore();
  x.fillStyle='#000';x.beginPath();if(x.roundRect){const q=c.width/600;x.roundRect(c.width*.36,22*q,c.width*.28,46*q,23*q)}else x.rect(c.width*.36,22,c.width*.28,46);x.fill()};
 const pw=.68,phh=pw*2.1;
 const scrP=screen(pw,phh,Math.round(600*TP),Math.round(1260*TP),phoneDraw);scrP.g.rotation.x=-Math.PI/2;scrP.g.position.y=PT+.0008;ph.add(scrP.g);
 const aB=new THREE.Object3D();aB.position.set(0,PT,-PL/2);ph.add(aB);
 ph.scale.setScalar(1.3);ph.position.set(2.38,0,.66);ph.rotation.y=-.34;
 /* ---- gölgeler ---- */
 const sm=(w,d,a)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:shadowTex(a),transparent:true,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.position.y=.002;return m};
 const cs1=sm(4.3,3.3,.8);lap.add(cs1);const cs0=sm(6,4.6,.22);lap.add(cs0);
 const cs2=sm(1.15,1.95,.75);cs2.rotation.z=0;ph.add(cs2);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:.13}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 const key=new THREE.DirectionalLight(0xffffff,1.5);key.position.set(1.2,9,6.5);key.target.position.set(.3,0,-.4);key.castShadow=true;
 key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:20});key.shadow.bias=-.0004;key.shadow.normalBias=.02;key.shadow.radius=6;
 scene.add(key,key.target);
 scene.add(new THREE.HemisphereLight(0xffffff,0xdfe5ec,.18));const rim=new THREE.DirectionalLight(0xdfefff,.9);rim.position.set(-6,4,-5);scene.add(rim);
 /* ---- çerçeveleme ---- */
 const OPEN=-.3;
 lid.rotation.x=OPEN;scene.updateMatrixWorld(true);
 const box=new THREE.Box3(),corners=[];
 for(const o of [base,lidB,body]){const b=new THREE.Box3().setFromObject(o);box.union(b);for(let i=0;i<8;i++)corners.push(new THREE.Vector3(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z))}
 const center=box.getCenter(new THREE.Vector3());
 const v=new THREE.Vector3();
 function place(cam,az,el,d){cam.position.set(center.x+d*Math.cos(el)*Math.sin(az),center.y+d*Math.sin(el),center.z+d*Math.cos(el)*Math.cos(az));cam.lookAt(center);cam.updateMatrixWorld();cam.updateProjectionMatrix()}
 function measure(cam,az,el,d){place(cam,az,el,d);let x0=9,x1=-9,y0=9,y1=-9;for(const c of corners){v.copy(c).project(cam);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}return {x0,x1,y0,y1}}
 function fit(cam,k){let d=9;for(let i=0;i<5;i++){const b=measure(cam,k.az,k.el,d);d*=Math.max((b.x1-b.x0)/k.w,(b.y1-b.y0)/k.h)}const b=measure(cam,k.az,k.el,d);return {az:k.az,el:k.el,d,ox:k.cx-(b.x0+b.x1)/2,oy:k.cy-(b.y0+b.y1)/2}}
 function apply(cam,p){place(cam,p.az,p.el,p.d);const e=cam.projectionMatrix.elements;e[8]=-p.ox;e[9]=-p.oy;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}
 lid.rotation.x=Math.PI/2-.02;
 return {corners,scene,lap,lid,ph,scrL,scrP,fit,apply,measure,aA,aB,OPEN,CLOSED:Math.PI/2-.02,box,alu,tit,padM};
}

/* anahtar kareler: hero ve dört sektör adımı; cx/cy ekran merkezinin nereye geleceği, w/h kaplayacağı alan */
export function keysFor(aspect,ft){
 const narrow=aspect<1.05;
 const AZ=[-.22,.24,-.06,.3],EL=[.34,.3,.6,.4];
 const top=.84,bot=ft?Math.max(.1,1-2*(ft-.03)):.1,hh=Math.max(.16,top-bot),hc=top-hh/2;
 const hero=narrow?{az:.36,el:.28,cx:0,cy:hc,w:1.84,h:hh}:{az:.46,el:.22,cx:0,cy:Math.max(.42,hc),w:1.3,h:Math.min(.98,hh)};
 const st=AZ.map((a,i)=>narrow?{az:a,el:EL[i],cx:0,cy:.08,w:1.94,h:1.0}:{az:a,el:EL[i],cx:0,cy:.15,w:1.42,h:1.4});
 const outro=narrow?{az:0,el:.5,cx:0,cy:.1,w:1.9,h:.95}:{az:0,el:.46,cx:0,cy:.17,w:1.1,h:1.22};
 return [hero,...st,outro];
}

export function start(SC){
 const cv=document.getElementById('g3d'),stage=document.getElementById('stage');
 const nogl=()=>{if(stage)stage.dataset.nogl='1'};
 let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){nogl();return}
 if(!R.getContext()){nogl();return}
 const small=Math.min(innerWidth,innerHeight)<700;
 /* dokunmatik cihazlarda (iPhone vb.) açılış sade: kapak açık başlar, keskin HTML katmanı yok, tuval ilk kare çizildikten sonra tek seferde belirir */
 const touch=small||matchMedia('(pointer:coarse)').matches;
 let dead=false,shown=false;
 cv.addEventListener('webglcontextlost',e=>{dead=true;run=false;stage.classList.remove('gl');nogl()},false);
 R.setPixelRatio(Math.min(devicePixelRatio||1,2));
 ANI=Math.min(16,R.capabilities.getMaxAnisotropy()||8);TS=small?1.28:1.6;TP=small?1.25:1.5;
 R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.08;
 R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
 const Wd=makeWorld(SC);
 const col=(a,b)=>{Wd.alu.color.setHex(a);Wd.padM.color.setHex(a).multiplyScalar(.9);Wd.tit.color.setHex(b)};
 if(window.__devC)col(window.__devC[0],window.__devC[1]);
 window.__dev3d=(a,b)=>{col(a,b);kick()};
 const pm=new THREE.PMREMGenerator(R);Wd.scene.environment=pm.fromScene(new RoomEnvironment(R),.04).texture;
 const cam=new THREE.PerspectiveCamera(28,1,.1,80);
 let poses=[],cur=null,last=performance.now(),run=false,mx=0,my=0,tmx=0,tmy=0;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const t0=performance.now()+250;
 function size(){if(dead)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;const hx=stage&&stage.querySelector('.htx');const ft=hx&&stage.clientHeight?hx.offsetTop/stage.clientHeight:0;poses=keysFor(cam.aspect,ft).map(k=>Wd.fit(cam,k));if(!cur||(performance.now()<t0+2600&&!((SC.p||0)>.002)))cur={...target()};if(cur&&shown){Wd.apply(cam,{...cur,az:cur.az+mx*.07,el:cur.el+my*.035});R.render(Wd.scene,cam)}kick()}
 const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
 function target(){const p=SC.p||0,s=SC.step||0;if(!poses.length)return null;
  if(p<SC.heroEnd){const t=sm(SC.heroEnd*.15,SC.heroEnd,p),A=poses[0],B=poses[1];const o={};for(const k in A)o[k]=A[k]+(B[k]-A[k])*t;return o}
  if(SC.outro&&p>SC.outro&&poses[5]){const t=sm(SC.outro,SC.outro+(1-SC.outro)*.75,p),A=poses[4],B=poses[5];const o={};for(const k in A)o[k]=A[k]+(B[k]-A[k])*t;return o}
  return poses[1+s]}
 function frame(now){
  if(dead)return false;
  const dt=Math.min(.05,(now-last)/1000);last=now;let busy=false;
  const tg=target();if(!tg)return false;
  const f=reduce?1:1-Math.exp(-dt*4.2);
  for(const k in tg){const d=tg[k]-cur[k];cur[k]+=d*f;if(Math.abs(d)>.0004)busy=true}
  mx+=(tmx-mx)*(reduce?1:1-Math.exp(-dt*3));my+=(tmy-my)*(reduce?1:1-Math.exp(-dt*3));if(Math.abs(tmx-mx)+Math.abs(tmy-my)>.001)busy=true;
  Wd.apply(cam,{...cur,az:cur.az+mx*.07,el:cur.el+my*.035});
  const lt=(reduce||touch)?1:Math.min(1,Math.max(0,(now-t0)/1900)),e=lt<.5?4*lt*lt*lt:1-Math.pow(-2*lt+2,3)/2;
  Wd.lid.rotation.x=Wd.CLOSED+(Wd.OPEN-Wd.CLOSED)*e;if(lt<1)busy=true;
  if(Wd.scrL.tick(now))busy=true;if(Wd.scrP.tick(now))busy=true;
  R.render(Wd.scene,cam);if(!shown){shown=true;requestAnimationFrame(()=>stage.classList.add('gl'))}placeChips();if(OL){oplace(OL,lt>=.985);oplace(OP,true)}return busy}
 const chA=document.getElementById('chipA'),chB=document.getElementById('chipB'),pv=new THREE.Vector3();
 function px(o){o.getWorldPosition(pv).project(cam);return [(pv.x+1)/2*cv.clientWidth,(1-pv.y)/2*cv.clientHeight]}
 function placeChips(){if(!chA)return;const W=cv.clientWidth,H=cv.clientHeight,m=12,top=72;
  if(chA.offsetWidth){const [x,y]=px(Wd.aA),w=chA.offsetWidth;const X=Math.min(W-w-m,Math.max(m,x-w-6)),Y=Math.min(H-chA.offsetHeight-m,Math.max(top,y+8));chA.style.transform=`translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0)`}
  if(chB.offsetWidth){const [x,y]=px(Wd.aB),w=chB.offsetWidth,h=chB.offsetHeight;const X=Math.min(W-w-m,Math.max(m,x-w/2)),Y=Math.min(H-h-m,Math.max(top,y-h-14));chB.style.transform=`translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0)`}}

 /* ---- keskin ekran katmanı: içerik tarayıcının kendi çizdiği tuvallerde; 3B ekranın dört köşesine perspektif dönüşümle birebir oturur ---- */
 let ovl=null;if(!touch){ovl=document.createElement('div');ovl.className='sov';ovl.setAttribute('aria-hidden','true');cv.after(ovl)}
 const DPR=()=>Math.min(window.devicePixelRatio||1,3);
 function mkO(scr,cw,ch,isPh){const w=document.createElement('div');w.className='sq'+(isPh?' sqp':'');w.style.width=cw+'px';w.style.height=ch+'px';
  const a=document.createElement('canvas'),b=document.createElement('canvas');b.className='sb';const sh=document.createElement('i');w.append(a,b,sh);ovl.appendChild(w);
  const pr=scr.g.children[0].geometry.parameters;return {g:scr.g,w,a,b,cw,ch,isPh,hw:pr.width/2,hh:pr.height/2,s:0,k:null,nk:null,tm:0,vis:null,m:''}}
 function odraw(o,c,k){const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);
  if(!o.isPh){SC.drawTo(c,k);return}
  const q=c.width/600;x.save();x.beginPath();if(x.roundRect)x.roundRect(0,0,c.width,c.height,78*q);else x.rect(0,0,c.width,c.height);x.clip();SC.drawTo(c,k);x.restore();
  x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.beginPath();if(x.roundRect)x.roundRect(c.width*.36,22*q,c.width*.28,46*q,23*q);else x.rect(c.width*.36,22*q,c.width*.28,46*q);x.fill()}
 function osize(o,s){o.s=s;for(const c of [o.a,o.b]){c.width=Math.round(o.cw*s);c.height=Math.round(o.ch*s)}if(o.k)odraw(o,o.a,o.k);if(o.nk)odraw(o,o.b,o.nk)}
 function oset(o,k,anim){clearTimeout(o.tm);
  if(!anim||!o.k||!o.s){o.k=k;o.nk=null;if(o.s)odraw(o,o.a,k);o.b.style.transition='none';o.b.style.opacity=0;return}
  if(k===o.k&&!o.nk)return;
  o.nk=k;odraw(o,o.b,k);o.b.style.transition='opacity .56s';o.b.style.opacity=1;
  o.tm=setTimeout(()=>{o.k=o.nk;o.nk=null;odraw(o,o.a,o.k);o.b.style.transition='none';o.b.style.opacity=0},640)}
 const OL=ovl?mkO(Wd.scrL,640,400,false):null,OP=ovl?mkO(Wd.scrP,200,420,true):null;
 const CN=[[-1,1],[1,1],[1,-1],[-1,-1]],tv=new THREE.Vector3();
 function oplace(o,show){const W=cv.clientWidth,H=cv.clientHeight;o.g.updateMatrixWorld();const P=[];
  for(const [sx,sy] of CN){tv.set(sx*o.hw,sy*o.hh,0).applyMatrix4(o.g.matrixWorld).project(cam);if(!(tv.z>-1&&tv.z<1))show=false;P.push((tv.x+1)/2*W,(1-tv.y)/2*H)}
  let ar=0;for(let i=0;i<4;i++){const j=(i+1)%4;ar+=P[2*i]*P[2*j+1]-P[2*j]*P[2*i+1]}
  if(!(ar>40))show=false;
  if(show){
   const [x0,y0,x1,y1,x2,y2,x3,y3]=P,dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,den=dx1*dy2-dx2*dy1;
   if(Math.abs(den)<1e-9)show=false;else{
    const g=(dx3*dy2-dx2*dy3)/den,h=(dx1*dy3-dx3*dy1)/den,a=x1-x0+g*x1,b=x3-x0+h*x3,d=y1-y0+g*y1,e=y3-y0+h*y3,W2=o.cw,H2=o.ch;
    const m=`matrix3d(${[a/W2,d/W2,0,g/W2,b/H2,e/H2,0,h/H2,0,0,1,0,x0,y0,0,1].map(v=>+v.toFixed(9)).join(',')})`;
    if(m!==o.m){o.w.style.transform=m;o.m=m}
    const L=(i,j)=>Math.hypot(P[2*i]-P[2*j],P[2*i+1]-P[2*j+1]);
    let need=Math.max(Math.max(L(0,1),L(3,2))/o.cw,Math.max(L(0,3),L(1,2))/o.ch)*DPR();
    need=Math.min(o.isPh?7:4.5,Math.max(.75,Math.ceil(need*4)/4));
    if(!o.s||need>o.s||need<o.s*.72)osize(o,need)}}
  if(show!==o.vis){o.vis=show;o.w.classList.toggle('on',show)}}
 function loop(now){if(frame(now))requestAnimationFrame(loop);else run=false}
 function kick(){if(run)return;run=true;last=performance.now();requestAnimationFrame(loop)}
 SC.kick=kick;
 SC.setStep=(i,inst)=>{const s=SC.STEPS[i];const n=inst?null:performance.now();Wd.scrL.set(s[0],n);Wd.scrP.set(s[1],n);if(OL){oset(OL,s[0],!inst);oset(OP,s[1],!inst)}kick()};
 SC.setStep(SC.step||0,true);
 new ResizeObserver(size).observe(cv);size();
 stage.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||reduce)return;const b=stage.getBoundingClientRect();tmx=(e.clientX-b.left)/b.width-.5;tmy=(e.clientY-b.top)/b.height-.5;kick()},{passive:true});
 stage.addEventListener('pointerleave',()=>{tmx=0;tmy=0;kick()});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{size();Wd.scrL.redraw();Wd.scrP.redraw();if(OL&&OL.s)osize(OL,OL.s);if(OP&&OP.s)osize(OP,OP.s);kick()});
}

if(window.SC&&!document.documentElement.classList.contains('vt-on'))start(window.SC);
