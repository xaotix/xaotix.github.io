import * as THREE from './three.module.min.js';
// Galpão real: geometria extraída do IFC do MBS (porticos_purlins.ifc, Input.Engine) — 7 pórticos de alma cheia, 60 x 60 m.
const host=document.getElementById('bg3d');
if(host){
const BG=0x05070a;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const r=new THREE.WebGLRenderer({antialias:true});
r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.setClearColor(BG);host.appendChild(r.domElement);
const sc=new THREE.Scene();sc.fog=new THREE.Fog(BG,70,200);
const cam=new THREE.PerspectiveCamera(50,1,.1,400);
const root=new THREE.Group();sc.add(root);
sc.add(new THREE.HemisphereLight(0xb9d0ee,0x0a0f18,1.5));
const sun=new THREE.DirectionalLight(0xffffff,1.7);sun.position.set(40,70,30);sc.add(sun);
[-22,0,22].forEach(x=>{const p=new THREE.PointLight(0xdbe9ff,60,40,1.5);p.position.set(x,8,0);sc.add(p);});
const pb=new THREE.PointLight(0x4d9bff,40,22,1.5);pb.position.set(-24,4,-25);sc.add(pb);
const M=(c,m,ro,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,metalness:m,roughness:ro,flatShading:true,side:THREE.DoubleSide},o));
const MAT={frame:M(0xf1f5fb,.5,.4),purlin:M(0x2f7bff,.55,.4),girt:M(0x6f9fe8,.55,.42),brace:M(0xdfe9f7,.6,.35),rod:M(0xbcd9ff,.7,.3,{emissive:0x4d9bff,emissiveIntensity:.5}),other:M(0x8fa3bf,.6,.4)};
const hi=M(0x6fb0ff,.2,.3,{emissive:0x4d9bff,emissiveIntensity:1.2});
// queda por peça: cada peça tem atraso, giro e deriva próprios (calculado no vértice, 1 draw call por grupo)
const U={uT:{value:-1}};
function inject(mat){mat.onBeforeCompile=sh=>{sh.uniforms.uT=U.uT;
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aP;attribute vec3 aC;uniform float uT;')
 .replace('#include <begin_vertex>',`#include <begin_vertex>
 float k=clamp((uT-aP.x)/aP.y,0.,1.);float h;
 if(k<.78){float u=k/.78;h=1.-u*u;}else{float u=(k-.78)/.22;h=.05*sin(u*3.14159)*(1.-u);}
 vec3 rel=transformed-aC;float an=h*(aP.z-.5)*2.4;float cs=cos(an),sn=sin(an);
 rel.xz=mat2(cs,-sn,sn,cs)*rel.xz;
 transformed=aC+rel+vec3((aP.z-.5)*h*7.,h*(24.+aP.z*10.),(aP.w-.5)*h*7.);
 if(uT<aP.x)transformed=vec3(0.,-900.,0.);`);};
 mat.customProgramCacheKey=()=>'drop';}
Object.values(MAT).forEach(inject);inject(hi);
const dark=M(0x0e1520,.5,.55),white=M(0xe6eef9,.6,.4),blue=M(0x2f7bff,.6,.35);
const box=new THREE.BoxGeometry(1,1,1),V=(x,y,z)=>new THREE.Vector3(x,y,z);
const struct=[];let ready=false,t0=0;
const roofY=z=>10.3+1.0*(1-Math.min(1,Math.abs(z)/30));
// piso e chão
const floor=new THREE.Mesh(new THREE.PlaneGeometry(66,66),M(0x070b11,.25,.85));floor.rotation.x=-Math.PI/2;floor.position.y=.005;root.add(floor);
const grid=new THREE.GridHelper(400,200,0x2f7bff,0x101a28);grid.material.transparent=true;grid.material.opacity=.35;grid.position.y=-.02;sc.add(grid);
// telhado translúcido (2 águas)
const roofM=new THREE.MeshStandardMaterial({color:0x9fb2c6,metalness:.6,roughness:.4,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false});
[-1,1].forEach(s=>{const len=Math.hypot(30,1.0),p=new THREE.Mesh(new THREE.PlaneGeometry(60.6,len),roofM);const g=new THREE.Group();p.rotation.x=-Math.PI/2;g.add(p);
 g.position.set(0,10.8+.05,s*15);g.rotation.x=s*Math.atan2(1.0,30);root.add(g);});
// carrega o modelo real
const NAVDEST={frame:'trajetoria',purlin:'stack',girt:'sobre',brace:'faco',rod:'faco'};
fetch(new URL('./galpao.json',import.meta.url)).then(x=>x.json()).then(j=>{
 j.groups.forEach(g=>{
  const n=g.p.length/3,P=g.p.map(v=>v/100),np=Math.max(...g.pc)+1;
  const mn=Array.from({length:np},()=>[1e9,1e9,1e9]),mxx=Array.from({length:np},()=>[-1e9,-1e9,-1e9]);
  for(let v=0;v<n;v++){const q=g.pc[v];for(let a=0;a<3;a++){mn[q][a]=Math.min(mn[q][a],P[v*3+a]);mxx[q][a]=Math.max(mxx[q][a],P[v*3+a]);}}
  const rnd=Array.from({length:np},()=>[Math.random(),Math.random(),Math.random()]);
  const cen=mn.map((m,q)=>[(m[0]+mxx[q][0])/2,(m[1]+mxx[q][1])/2,(m[2]+mxx[q][2])/2]);
  const ord={girt:0,purlin:.5,brace:.9,rod:1.2}[g.c]||0;
  const dl=cen.map((c,q)=>g.c==='frame'?Math.max(0,(c[0]+30)/10)*.75+c[1]/12*1.5+rnd[q][0]*.2:1.8+(c[0]+30)/60*3.2+ord+rnd[q][0]*.35);
  const aP=new Float32Array(n*4),aC=new Float32Array(n*3);
  for(let v=0;v<n;v++){const q=g.pc[v];aP.set([dl[q],1.3,rnd[q][1],rnd[q][2]],v*4);aC.set(cen[q],v*3);}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
  geo.setAttribute('aP',new THREE.BufferAttribute(aP,4));geo.setAttribute('aC',new THREE.BufferAttribute(aC,3));geo.setIndex(g.i);
  const ng=geo.toNonIndexed();ng.computeVertexNormals();ng.computeBoundingBox();
  const m=new THREE.Mesh(ng,MAT[g.c]||MAT.other);m.frustumCulled=false;const c=new THREE.Vector3();ng.boundingBox.getCenter(c);
  m.userData={g,c,mat:m.material,dest:NAVDEST[g.c]||'sobre'};
  root.add(m);struct.push(m);});
 ready=true;t0=clk.getElapsedTime();document.documentElement.classList.add('galpao-ok');
});
// ---------- mezanino + telas de código ----------
const MX0=-28.5,MX1=-23,MZ0=-29,MZ1=-21,MY=3.1;const mez=[];
function mb(g,m,x,y,z,sx,sy,sz){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.visible=false;root.add(o);mez.push(o);return o;}
mb(box,dark,(MX0+MX1)/2,MY,(MZ0+MZ1)/2,MX1-MX0,.15,MZ1-MZ0);
[[MX0,MZ0],[MX1,MZ0],[MX0,MZ1],[MX1,MZ1]].forEach(([x,z])=>mb(box,white,x,MY/2,z,.2,MY,.2));
[MZ0,MZ1].forEach(z=>mb(box,blue,(MX0+MX1)/2,MY-.12,z,MX1-MX0,.2,.12));
[MX0,MX1].forEach(x=>mb(box,blue,x,MY-.12,(MZ0+MZ1)/2,.12,.2,MZ1-MZ0));
mb(box,white,MX1,MY+.95,(MZ0+MZ1)/2,.05,.05,MZ1-MZ0);
const screens=[];
const snip=['class Pedido : IPedido {','  var rfc = SAP.Conectar();','  rfc.Call("Z_PEDIDO");','  return Tekla.Enviar(lista);','}','SELECT * FROM obra WHERE','  status = \'FABRICACAO\';','if (peca.Peso > 0) {','  cnc.Gerar(peca);','}','git push origin main','dotnet publish -c Release','REPORT zrel_estrutura.','LOOP AT lt_item INTO ls.','  WRITE: / ls-matnr.','ENDLOOP.','fetch("/api/pecas")','  .then(r => r.json())'];
function mkScreen(seed){const c=document.createElement('canvas');c.width=512;c.height=320;const x=c.getContext('2d'),t=new THREE.CanvasTexture(c);
 const draw=tt=>{x.fillStyle='#040a14';x.fillRect(0,0,512,320);x.font='17px ui-monospace,Consolas,monospace';
  const off=Math.floor(tt*2+seed*5);for(let i=0;i<14;i++){x.fillStyle=i%3==0?'#ffffff':(i%3==1?'#4d9bff':'#cfe3ff');x.fillText(snip[(i+off)%snip.length],14,26+i*21);}
  x.fillStyle='rgba(77,155,255,.18)';x.fillRect(0,(tt*60)%320,512,6);t.needsUpdate=true;};
 draw(0);const m=new THREE.Mesh(new THREE.PlaneGeometry(1.9,1.2),new THREE.MeshBasicMaterial({map:t}));return {m,draw};}
for(let i=0;i<3;i++){const s=mkScreen(i);const z=MZ0+1.4+i*2.3;s.m.position.set(MX1-.35,MY+1.4,z);s.m.rotation.y=Math.PI/2;s.m.visible=false;root.add(s.m);screens.push(s);
 mb(box,dark,MX1-.4,MY+.55,z,.1,.9,.1);}
// racks de servidor, leds, caixotes
const racks=[];for(let i=0;i<4;i++){const rk=new THREE.Mesh(box,M(0x10161e,.6,.5));rk.scale.set(1,2.6,1.1);rk.position.set(-19+i*1.2,1.3,-29);rk.visible=false;root.add(rk);racks.push(rk);
 for(let j=0;j<9;j++){const led=new THREE.Mesh(box,new THREE.MeshBasicMaterial({color:j%2?0x4d9bff:0xffffff}));led.scale.set(.5,.05,.02);led.position.set(rk.position.x,.4+j*.26,rk.position.z+.56);led.visible=false;led.userData={ph:Math.random()*9,sp:2+Math.random()*6};root.add(led);racks.push(led);}}
for(let i=0;i<12;i++){const b=new THREE.Mesh(box,i%3?M(0xaebdd3,.6,.4):M(0x2f7bff,.5,.4));b.scale.set(.8+Math.random()*.8,.5+Math.random()*.6,.8+Math.random()*1.2);
 b.position.set(-16+Math.random()*30,b.scale.y/2,-18+Math.random()*36);b.rotation.y=Math.random();b.visible=false;root.add(b);racks.push(b);}
// ---------- pulsos de dados (correm pelas terças e tesouras) e glifos ----------
const lines=[];[-27,-21,-15,-9,-3,3,9,15,21,27].forEach(z=>lines.push([V(-30,roofY(z)-.25,z),V(30,roofY(z)-.25,z)]));
for(let i=0;i<7;i++){const x=-30+i*10;lines.push([V(x,9.5,-30),V(x,10.9,0)]);lines.push([V(x,10.9,0),V(x,9.5,30)]);}
const pg=new THREE.SphereGeometry(.14,8,8),pm=new THREE.MeshBasicMaterial({color:0xbcd9ff}),pulses=[];
for(let i=0;i<80;i++){const p=new THREE.Mesh(pg,pm);p.userData={l:lines[Math.floor(Math.random()*lines.length)],t:Math.random(),sp:.05+Math.random()*.12};p.visible=false;root.add(p);pulses.push(p);}
function glyph(txt,col){const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');
 x.font='bold 34px ui-monospace,Consolas,monospace';x.fillStyle=col;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,64,32);
 return new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,opacity:.7,depthWrite:false}));}
const gl=['</>','{ }','0x1F','=>','SAP','C#','IFC','()','&&','01','#','ABAP','RFC'],sprites=[];
for(let i=0;i<70;i++){const s=glyph(gl[i%gl.length],i%3?'#7db4ff':'#ffffff');
 s.position.set((Math.random()-.5)*56,1.5+Math.random()*7,(Math.random()-.5)*56);s.scale.set(1.8,.9,1);
 s.userData={y0:s.position.y,ph:Math.random()*6.28,sp:.2+Math.random()*.5};root.add(s);sprites.push(s);}

// ---------- estações de tecnologia dentro do galpão ----------
const props=[];const BLU=0x2f7bff,ICE=0xbcd9ff;
const emi=(c,i=.6)=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i,metalness:.3,roughness:.35});
const wire=c=>new THREE.MeshBasicMaterial({color:c,wireframe:true,transparent:true,opacity:.7});
function label(txt,y,w=3.2){const s=glyph(txt,'#ffffff');s.material.opacity=.95;s.scale.set(w,w/2,1);s.position.y=y;return s;}
function station(x,z,name,dest,obj,top=2.6){
 const g=new THREE.Group();g.position.set(x,0,z);g.visible=false;
 const ped=new THREE.Mesh(new THREE.CylinderGeometry(.75,.9,.9,24),M(0x0e1520,.5,.5));ped.position.y=.45;g.add(ped);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.78,.035,8,40),emi(BLU,1.2));ring.rotation.x=Math.PI/2;ring.position.y=.92;g.add(ring);
 obj.position.y=top;g.add(obj);g.add(label(name,top+1.9));
 g.userData={dest,name,obj,spin:true,base:g.scale.clone(),born:0};g.traverse(o=>{o.userData.prop=g;});root.add(g);props.push(g);return g;}
function canvasTex(draw,w=256,h=256){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c);}
// SAP: placa com o logo
{const tex=canvasTex((x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#00b8f1');gr.addColorStop(1,'#0a6ed1');x.fillStyle=gr;x.beginPath();x.moveTo(0,0);x.lineTo(w,0);x.lineTo(w/2,h);x.lineTo(0,h);x.fill();x.fillStyle='#fff';x.font='900 120px Arial Black,Arial,sans-serif';x.textBaseline='middle';x.fillText('SAP',16,h*.56);},512,256);
 const o=new THREE.Group();const pl=new THREE.Mesh(new THREE.PlaneGeometry(3.4,1.7),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide}));o.add(pl);
 station(24,7,'SAP / ABAP','faco',o,3.2);}
// banco de dados: discos empilhados
{const o=new THREE.Group();for(let i=0;i<4;i++){const d=new THREE.Mesh(new THREE.CylinderGeometry(.85,.85,.38,28),i%2?M(0xf1f5fb,.4,.4):M(BLU,.5,.4));d.position.y=(i-1.5)*.46;o.add(d);}
 station(-16,8,'MySQL · Oracle','stack',o);}
// React: átomo
{const o=new THREE.Group();o.add(new THREE.Mesh(new THREE.SphereGeometry(.26,16,12),emi(ICE,1)));
 for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(1.15,.035,8,60),emi(0x4d9bff,.9));t.scale.y=.45;t.rotation.z=i*Math.PI/3;o.add(t);}
 station(-8,-8,'React · Web','stack',o);}
// C#: hexágono
{const tex=canvasTex((x,w,h)=>{x.fillStyle='#0b1a33';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='bold 150px ui-monospace,Consolas,monospace';x.textAlign='center';x.textBaseline='middle';x.fillText('C#',w/2,h/2+8);});
 const o=new THREE.Group();const hx=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,.3,6),M(BLU,.5,.35));hx.rotation.x=Math.PI/2;o.add(hx);
 const f=new THREE.Mesh(new THREE.CircleGeometry(.95,6),new THREE.MeshBasicMaterial({map:tex}));f.position.z=.16;f.rotation.z=Math.PI/6;o.add(f);
 const b=f.clone();b.position.z=-.16;b.rotation.y=Math.PI;o.add(b);station(0,8,'C# · .NET','projetos',o);}
// IA: rede neural
{const o=new THREE.Group(),L=[3,4,4,2],nodes=[];
 L.forEach((n,li)=>{const col=[];for(let k=0;k<n;k++){const nd=new THREE.Mesh(new THREE.SphereGeometry(.13,12,10),emi(li%2?ICE:0x4d9bff,.9));nd.position.set((li-1.5)*.85,(k-(n-1)/2)*.55,0);o.add(nd);col.push(nd);nodes.push(nd);}L[li]=col;});
 const pts=[];for(let li=0;li<3;li++)L[li].forEach(a=>L[li+1].forEach(b=>pts.push(a.position,b.position)));
 o.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x4d9bff,transparent:true,opacity:.45})));
 o.userData.nodes=nodes;station(8,-8,'IA · MCP','projetos',o);}
// Web/API: globo
{const o=new THREE.Group();o.add(new THREE.Mesh(new THREE.SphereGeometry(1.05,18,14),wire(0x4d9bff)));o.add(new THREE.Mesh(new THREE.SphereGeometry(.98,18,14),M(0x07101e,.3,.6)));
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1.5,.03,8,60),emi(ICE,.9));ring.rotation.x=1.2;o.add(ring);station(16,8,'Web · APIs REST','faco',o);}
// Git: grafo de commits
{const o=new THREE.Group(),pts=[],mk=(x,y)=>{const n=new THREE.Mesh(new THREE.SphereGeometry(.15,12,10),emi(y?0x4d9bff:0xffffff,.9));n.position.set(x,y,0);o.add(n);return n.position;};
 const m=[-1.2,-.4,.4,1.2].map(x=>mk(x,0)),b=[mk(-.4,.7),mk(.4,.7)];for(let i=0;i<3;i++)pts.push(m[i],m[i+1]);pts.push(m[0],b[0],b[0],b[1],b[1],m[3]);
 o.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xffffff})));station(24,-8,'Git','projetos',o);}
// CAD / IFC: perfil I girando em wireframe
{const sh=new THREE.Shape(),d=.9,b=.6,tf=.1,tw=.07;[[-b/2,-d/2],[b/2,-d/2],[b/2,-d/2+tf],[tw/2,-d/2+tf],[tw/2,d/2-tf],[b/2,d/2-tf],[b/2,d/2],[-b/2,d/2],[-b/2,d/2-tf],[-tw/2,d/2-tf],[-tw/2,-d/2+tf],[-b/2,-d/2+tf]].forEach((p,i)=>i?sh.lineTo(...p):sh.moveTo(...p));
 const g=new THREE.ExtrudeGeometry(sh,{depth:2.2,bevelEnabled:false});g.translate(0,0,-1.1);const o=new THREE.Group();o.add(new THREE.Mesh(g,M(0x2f7bff,.5,.4,{transparent:true,opacity:.55})));o.add(new THREE.LineSegments(new THREE.EdgesGeometry(g),new THREE.LineBasicMaterial({color:0xffffff})));
 station(-20,-6,'IFC · CAD · CAM','projetos',o);}
// mezanino/telas e racks também navegam
mez.concat(screens.map(s=>s.m)).forEach(o=>{o.userData.prop={userData:{dest:'stack',name:'Estação de código'}};});
racks.forEach(o=>{o.userData.prop={userData:{dest:'contato',name:'Servidores'}};});

// ---------- câmera guiada pelo scroll ----------
const KEYS=[ // [id, pos, alvo, deslocamento horizontal da cena]
 ['topo',V(78,34,98),V(0,3,0),-.22],
 ['sobre',V(40,6,42),V(0,7,0),-.2],
 ['faco',V(-28,3,12),V(8,3.8,-2),.18],
 ['projetos',V(28,3,-4),V(0,4,8),-.2],
 ['trajetoria',V(10,2.4,22),V(-10,7.5,-6),.2],
 ['stack',V(-12,3.6,-14),V(-26,3.6,-25),-.2],
 ['contato',V(-62,24,-72),V(0,4,0),0]];
const mob=()=>innerWidth<820;
let anchors=[];
function measure(){anchors=KEYS.map(k=>{const e=document.getElementById(k[0]);if(!e)return 0;const b=e.getBoundingClientRect();return b.top+scrollY+b.height/2-(mob()?innerHeight*.72:innerHeight/2);});anchors[0]=0;}
const sm=t=>t*t*(3-2*t);
const cp=V(0,0,0),ct=V(0,0,0);let cshift=0,prog=0;
function camAt(y,mx,my,tm){
 const DBG=(location.hash.match(/^#cam=([-\d.,]+)/)||[])[1];
 if(DBG){const v=DBG.split(',').map(Number);cp.set(v[0],v[1],v[2]);ct.set(v[3],v[4],v[5]);cshift=0;return;}
 let i=0;while(i<KEYS.length-2&&y>anchors[i+1])i++;
 const a0=anchors[i],a1=anchors[i+1],f=a1>a0?Math.min(1,Math.max(0,(y-a0)/(a1-a0))):0,e=sm(f);
 const A=KEYS[i],B=KEYS[i+1];
 cp.lerpVectors(A[1],B[1],e);ct.lerpVectors(A[2],B[2],e);cshift=A[3]+(B[3]-A[3])*e;
 if(i===0&&!reduce){const a=Math.sin(tm*.12)*.35*(1-e);const dx=cp.x,dz=cp.z-ct.z;cp.x=ct.x+dx*Math.cos(a)+dz*Math.sin(a);cp.z=ct.z-dx*Math.sin(a)+dz*Math.cos(a);}
 cp.x+=mx*1.6;cp.y+=-my*1.2;
 if(mob()){cshift=0;const d=cp.distanceTo(ct);if(d>45)cp.sub(ct).multiplyScalar(.68).add(ct);}
}
// ---------- interação ----------
const ray=new THREE.Raycaster(),mp=new THREE.Vector2(9,9);let mx=0,my=0,smx=0,smy=0,hov=null,hovProp=null,moved=false,over=false;
const tip=document.getElementById('tip');
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;mp.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);
 over=!!e.target.closest('main>section,.hero>div,.stats,nav,footer,form');moved=true;tip.style.left=(e.clientX+14)+'px';tip.style.top=(e.clientY+12)+'px';});
let wave=null;
const LBL={sobre:'Sobre',faco:'O que faço',projetos:'Projetos',trajetoria:'Trajetória',stack:'Stack',contato:'Contato'};
function go(id){const e=document.getElementById(id);if(e)e.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});}
function pickDest(e){mp.set(e.clientX/innerWidth*2-1,-(e.clientY/(mob()?Math.round(innerHeight*.44):innerHeight))*2+1);
 if(mob()&&e.clientY>innerHeight*.44)return null;
 ray.setFromCamera(mp,cam);const it=ray.intersectObjects(struct.concat(props,mez,screens.map(q=>q.m),racks),true)[0];if(!it)return null;
 if(it.object.userData.g)return it.object.userData.dest;let o=it.object;while(o&&!(o.userData&&o.userData.prop))o=o.parent;return o?o.userData.prop.userData.dest:null;}
addEventListener('pointerdown',e=>{if(e.target.closest('a,button,input,textarea,form,nav,main>section,.hero>div'))return;
 const d=pickDest(e);
 if(hov){wave={p:hov.userData.c.clone(),t:clk.getElapsedTime()};}
 else{ray.setFromCamera(mp,cam);const pt=new THREE.Vector3();ray.ray.at(40,pt);wave={p:root.worldToLocal(pt),t:clk.getElapsedTime()};}
 if(d)go(d);});
// ---- cards "saindo" das peças: linha de ligação entre a peça 3D e o card da seção ativa ----
const NS='http://www.w3.org/2000/svg',lk=document.createElementNS(NS,'svg');lk.id='lk';
lk.innerHTML='<defs><linearGradient id="lkg" x1="0" x2="1"><stop offset="0" stop-color="#9cc4ff"/><stop offset="1" stop-color="#3b82f6"/></linearGradient></defs><line id="lkl" stroke="url(#lkg)" stroke-width="2" stroke-dasharray="6 5"/><circle id="lkc" r="5" fill="#fff"/><circle id="lkr" r="10" fill="none" stroke="#9cc4ff" stroke-width="1.5"/>';
document.body.appendChild(lk);
const ANCH={sobre:V(30,2.4,10),faco:V(24,5.6,7),projetos:V(0,4.6,8),trajetoria:V(0,10.9,0),stack:V(-16,4.6,8),contato:V(-19,1.6,-29)};
const secs=[...document.querySelectorAll('main>section')];
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{threshold:.12});
secs.forEach(x=>io.observe(x));
const _lkl=lk.querySelector('#lkl'),_lkc=lk.querySelector('#lkc'),_lkr=lk.querySelector('#lkr'),_v=new THREE.Vector3();
function updateLink(t){
 if(mob()||!ready){lk.style.opacity=0;return;}
 let best=null,bd=1e9;secs.forEach(x=>{const b=x.getBoundingClientRect();if(b.bottom<innerHeight*.25||b.top>innerHeight*.75)return;const d=Math.abs((b.top+b.bottom)/2-innerHeight/2);if(d<bd){bd=d;best=x;}});
 if(!best||!ANCH[best.id]){lk.style.opacity=0;return;}
 _v.copy(ANCH[best.id]);root.localToWorld(_v);_v.project(cam);
 if(_v.z>1){lk.style.opacity=0;return;}
 const ax=(_v.x*.5+.5)*innerWidth,ay=(-_v.y*.5+.5)*innerHeight,b=best.getBoundingClientRect();
 const px=Math.min(Math.max(ax,b.left),b.right),py=Math.min(Math.max(ay,b.top),b.bottom);
 if(ax>b.left&&ax<b.right&&ay>b.top&&ay<b.bottom||ax<-50||ax>innerWidth+50||ay<-50||ay>innerHeight+50){lk.style.opacity=0;return;}
 best.style.transformOrigin=(px-b.left)+'px '+(py-b.top)+'px';
 _lkl.setAttribute('x1',ax);_lkl.setAttribute('y1',ay);_lkl.setAttribute('x2',px);_lkl.setAttribute('y2',py);_lkl.style.strokeDashoffset=-t*30;
 _lkc.setAttribute('cx',ax);_lkc.setAttribute('cy',ay);_lkr.setAttribute('cx',ax);_lkr.setAttribute('cy',ay);_lkr.setAttribute('r',8+((t*1.5)%1)*14);_lkr.style.opacity=1-((t*1.5)%1);
 lk.style.opacity=best.classList.contains('on')?1:0;}
function size(){const w=innerWidth,m=mob(),h=m?Math.round(innerHeight*.44):innerHeight;host.style.height=m?h+'px':'';r.setSize(w,h);cam.aspect=w/h;cam.fov=m?56:50;cam.updateProjectionMatrix();measure();}
addEventListener('resize',size);addEventListener('load',measure);size();setTimeout(measure,1500);
const ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,3);
const clk=new THREE.Clock();let lastScr=0;
function tick(){requestAnimationFrame(tick);
 const t=reduce?60:clk.getElapsedTime(),ta=ready?(reduce?60:t-t0):-1;
 U.uT.value=ta;
 for(const m of struct){let dy=0;
  if(wave&&t-wave.t<4){const ph=(t-wave.t)*14-m.userData.c.distanceTo(wave.p);if(Math.abs(ph)<6)dy=.5*Math.pow(Math.cos(ph*Math.PI/12),2);}
  m.position.y=dy;}
 if(wave&&t-wave.t>=4)wave=null;
 const done=ta>6.5;
 roofM.opacity=Math.min(.16,Math.max(0,(ta-6)*.08));
 props.forEach((p,i)=>{const k=Math.min(1,Math.max(0,(ta-6-i*.35)/.6));p.visible=k>0;const sc2=ease(k)*1.75*(p===hovProp?1.1:1);p.scale.setScalar(Math.max(.001,sc2));p.userData.obj.rotation.y=p.userData.name==='SAP / ABAP'?Math.PI/2+Math.sin(t*.5)*.45:t*.6+i;});
 if(done){mez.forEach(o=>o.visible=true);screens.forEach(s=>s.m.visible=true);racks.forEach(o=>o.visible=true);pulses.forEach(p=>p.visible=true);}
 if(Math.floor(t*4)!==lastScr){lastScr=Math.floor(t*4);screens.forEach((s,i)=>s.draw(t+i));}
 racks.forEach(l=>{if(l.userData&&l.userData.ph!==undefined)l.visible=Math.sin(t*l.userData.sp+l.userData.ph)>-.6&&done;});
 pulses.forEach(p=>{const u=p.userData;u.t+=u.sp*.016;if(u.t>1){u.t=0;u.l=lines[Math.floor(Math.random()*lines.length)];}p.position.lerpVectors(u.l[0],u.l[1],u.t);});
 sprites.forEach(s=>{const u=s.userData;s.position.y=u.y0+Math.sin(t*u.sp+u.ph)*.8;});
 if(moved){moved=false;let h=null,hp=null;if(!over&&ready){ray.setFromCamera(mp,cam);const it=ray.intersectObjects(struct.concat(props,mez,screens.map(q=>q.m),racks),true)[0];
   if(it){if(it.object.userData.g)h=it.object;else{let o=it.object;while(o&&!(o.userData&&o.userData.prop))o=o.parent;hp=o?o.userData.prop:null;}}}
  if(h!==hov||hp!==hovProp){if(hov)hov.material=hov.userData.mat;hov=h;hovProp=hp;
   if(hov){hov.material=hi;const g=hov.userData.g;tip.textContent=g.n+(/[A-Za-z0-9]/.test(g.sz)&&g.c!=='frame'?' · '+g.sz:'')+' · '+g.cnt+(g.cnt>1?' peças':' peça')+'  →  '+LBL[hov.userData.dest];}
   else if(hovProp)tip.textContent=hovProp.userData.name+'  →  '+LBL[hovProp.userData.dest];
   const on=!!(hov||hovProp);tip.style.opacity=on?1:0;document.body.style.cursor=on?'pointer':'';}}
 smx+=(mx-smx)*.05;smy+=(my-smy)*.05;prog+=(scrollY-prog)*(reduce?1:.07);
 camAt(prog,smx,smy,t);cam.position.copy(cp);cam.lookAt(ct);
 {const vw=innerWidth,vh=mob()?Math.round(innerHeight*.44):innerHeight;cam.setViewOffset(vw,vh,cshift*vw,0,vw,vh);}
 r.render(sc,cam);updateLink(t);}
tick();
}
