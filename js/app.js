import * as THREE from './three.module.min.js';
// ===== datas e contas (nada fixo: tudo calculado a partir do dia de hoje) =====
const MED='2008-06-01',DEV='2013-10-01',COD='2006-01-01';
const meses=(a,b=new Date())=>{a=new Date(a);b=new Date(b);return (b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth()-(b.getDate()<a.getDate()?1:0);};
const anos=a=>Math.floor(meses(a)/12);
const plural=(n,s,p)=>n+' '+(n===1?s:p);
const dur=(a,b)=>{const m=meses(a,b),y=Math.floor(m/12),r=m%12;return [y&&plural(y,'ano','anos'),r&&plural(r,'mês','meses')].filter(Boolean).join(' e ')||'menos de 1 mês';};
const MESES=['jan.','fev.','mar.','abr.','mai.','jun.','jul.','ago.','set.','out.','nov.','dez.'];
const mesAno=s=>{const d=new Date(s);return MESES[d.getMonth()]+' '+d.getFullYear();};
const rel=s=>{const d=Math.floor((Date.now()-new Date(s))/864e5);if(d<=0)return 'hoje';if(d===1)return 'ontem';if(d<30)return 'há '+d+' dias';if(d<365){const m=Math.floor(d/30);return 'há '+plural(m,'mês','meses');}return 'há '+plural(Math.floor(d/365),'ano','anos');};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=s=>document.querySelector(s);
const LC={'C#':'#9b4f96','JavaScript':'#f1e05a','Python':'#3572a5','TypeScript':'#3178c6','HTML':'#e34c26','C':'#8a8a8a','C++':'#f34b7d','PowerShell':'#5391fe','PHP':'#8892bf','VBScript':'#15dcdc','Visual Basic .NET':'#945db7','ABAP':'#e8274b','CSS':'#9b59d0','Shell':'#89e051','Assembly':'#6e4c13','Java':'#b07219','Kotlin':'#a97bff'};
let REPOS=[];const RS={q:''};
const repoStats=()=>{const l={};REPOS.forEach(r=>{if(r.l)l[r.l]=(l[r.l]||0)+1;});
 return {n:REPOS.length,pub:REPOS.filter(r=>!r.v).length,langs:Object.entries(l).sort((a,b)=>b[1]-a[1]),ativos:REPOS.filter(r=>Date.now()-new Date(r.p)<30*864e5).length,desde:REPOS.length?new Date(REPOS.reduce((m,r)=>r.c<m?r.c:m,'9')).getFullYear():null};};
const FACO=[['🔗','Integração SAP','Conexões bidirecionais entre o SAP e os sistemas de projeto e produção (Tekla, SDS, TecnoMetal) com RFC e SAPFEWSELib. ABAP: programas, relatórios e módulos de função.'],['🏗️','Modelagem paramétrica','Motores que lançam e calculam galpões, pórticos, terças e treliças, com desenho em DXF e exportação IFC.'],['⚙️','CAM e fabricação','Leitura e visualização 3D de arquivos CNC/NC1 de perfis, furos e contornos, para ligar o projeto ao chão de fábrica.'],['🖥️','Desktop','Plataformas de gestão em C#/.NET (WPF, WinForms): orçamento, planejamento de produção, propostas e notas fiscais.'],['🌐','Web e mobile','ASP.NET, JavaScript, React e React Native, APIs REST em .NET Core e editor de IFC na web.'],['🗄️','Dados','Modelagem e administração de MySQL e Oracle, SQLite, MongoDB e integrações com DBF.'],['🤖','IA e automação','Motor de IA com ponte MCP para modelos GPT e Gemini dentro dos sistemas, e automações de rotina.'],['🛠️','Infraestrutura','Servidores Windows com IIS e Linux com nginx, painel de controle próprio e serviços automatizados.']];
const STACK=[['Linguagens','C#,VB,C++,ABAP,JavaScript,TypeScript,Python,PHP,SQL,PowerShell,AutoLISP,Assembly (MASM)'],['Plataformas','.NET Framework / .NET 8+,WPF,WinForms,ASP.NET,React,React Native,Firebase,OpenCV,MCP / LLMs,REST APIs'],['SAP, CAD e CAM','SAP ABAP,RFC,SAP GUI Scripting,Navisworks,Tekla,AutoCAD,SDS,MBS,Siemens NX,IFC,NC1 / CAM,Helix Toolkit,Clipper2,DXF'],['Dados e infraestrutura','MySQL,Oracle,SQLite,MongoDB,IIS,Linux,nginx,Git']];
const nStack=()=>STACK.reduce((a,g)=>a+g[1].split(',').length,0);
const MODS=[
['Base comum .NET','Biblioteca base, acesso a dados (CRUD), codificação, extensões, componentes WPF e gráficos reutilizados por todos os sistemas.','DLM,DLM.core,DLM.DB,DLM.dbase,DLM.Dbases.Backup,DLM.encoder,DLM.Key,DLM.Extensions,DLM.DatagridExtensions,DLM.excel,DLM.Icones,DLM.LiveCharts,DLM.wpf,DLLS,_Raiz_Global,Excel'],
['Geometria, IFC e DXF','Bibliotecas próprias de IFC, DXF e operações geométricas (Clipper2), pré-visualizador universal e editor/visualizador de IFC na web.','DLM.IFCEngine,DLM.NetDxf,DLM.Geometrics,DLM.Clipper2Lib,DLM.Preview,DLM.Helix,IfcMerge,BIM.Engine,DLM.Web,DLM.viewer.web,DLM.WebAIP-SQLite'],
['Modelagem de galpões','Lançamento e modelagem paramétrica de estruturas metálicas: pórticos, terças, portões e placas de base, com cálculo e exportação IFC.','Input.Engine,DLM.Input,Frame.Engine,DLM.Frame,Purlin.Engine,DLM.Purlin,DLM.Portao,PlacaBase.Engine,DLM.PlacaBase'],
['Treliças Medajoist','Geometria 3D, cálculo, desenho DXF 2D/3D e exportação IFC das treliças Medajoist, do legado em C++ à versão atual.','DLM.Medajoist,DLM.MedajoistCalc,DLM.mdj.mdj56,Medajoist.Engine,Medajoist,Medajoist.Legacy,Medajoist_56,Medajoist_Grande,Medajoist_Renner,Medajoist_WPF_55,Medajoist_WPF_56'],
['CAM e fabricação','Leitura, edição e visualização 3D de arquivos CAM/NC1 de perfis, mais automações de CAD e rotinas Lisp.','DLM.CAM,DLM.CAM.Viewer,CamEngine,DLM.cad,Medabil.Lisps'],
['SAP e integrações','Conexão com o SAP (SAPFEWSELib, RFC), API do Tekla, bases do TecnoMetal e a integração MBS ⇄ SIE ⇄ SAP.','DLM.sap,DLM.sapgui,Medabil.API.SAP,DLM.TeklaAPI,DLM.TecnoMetal.DBF,DLM.TecnoMetalDecoder,Medabil.SIE,Medabil.SIE.LT,Medabil.SIE.MBS,Medabil.SIE.Terceiros'],
['Gestão e ERP desktop','Orçamento, custos de obra, DRE e margem, plano mestre de produção, propostas, notas fiscais, montagem e atualização dos sistemas.','DLM.pgo,Medabil.PGO,DLM.pmp,Medabil.PMP,DLM.PropostaComercial,DLM.NotaFiscal,Medabil.NotaFiscal,Medabil.DashBoard,Medabil.Terceiros,Medabil.Montagem.Importador,Medabil.ProjectBuilder,Medabil.Painel_Obras.Cadastro,Medabil.Updater'],
['Web, APIs e mobile','Aplicações ASP.NET, APIs REST, painel de obras, apontamento mobile e documentação.','Medabil.ASP.NET8,Medabil.Web,Medabil.Web.API8,API_backend,Painel-de-Obras-V2,PME_Mobile,Medabil.documentacao,PastasWEB,Api_NetCore,WEBAPI_MySQL'],
['IA e mapas','Motor de IA com ponte MCP para modelos GPT e Gemini e georreferenciamento de obras com mapas e rotas.','DLM.IA,DLM.Maps'],
['Servidor e presença','Painel do servidor, memória do Claude, site pessoal e perfil do GitHub.','painel-dm.dev.br,DLM.cerebro,daniel-app-br,xaotix,xaotix.github.io']];
const LAB='Laboratório e outros';
const pad=n=>String(n).padStart(2,'0');
// ===== paradas do passeio: cada uma tem um totem 3D temático e um card que sai dele =====
const SEC=[['Início','inicio'],['Sobre','sobre'],['O que faço','faco'],['Projetos','projetos'],['Trajetória','trajetoria'],['Stack','stack'],['Contato','contato']];
const FX=[['sap','ABAP,RFC,SAPFEWSELib,Tekla,SDS,TecnoMetal'],['truss','Pórticos,Terças,Treliças,DXF,IFC'],['gear','CNC,NC1,Perfis,Furos,Contornos'],['monitor','C#,WPF,WinForms,.NET'],['globe','ASP.NET,React,React Native,REST,IFC web'],['discs','MySQL,Oracle,SQLite,MongoDB,DBF'],['neural','MCP,GPT,Gemini,Automação'],['rack','IIS,nginx,Linux,Windows Server']];
const MX=['cubes','ibeam','shed','truss','gear','sap','bars','globe','neural','rack','flask'];
const LINKS=[['LinkedIn','https://br.linkedin.com/in/xaotix'],['GitHub','https://github.com/xaotix']];
function modules(){const used=new Set();
 const mods=MODS.map(m=>[m[0],m[1],m[2].split(',').map(n=>{const r=REPOS.find(x=>x.n.toLowerCase()===n.toLowerCase());if(r)used.add(r.n);return r;}).filter(Boolean)]);
 mods.push([LAB,'Estudos, exemplos de padrões de projeto, React Native, IoT, OpenCV, Assembly e projetos pessoais.',REPOS.filter(r=>!used.has(r.n))]);return mods;}
const STOPS=[];
STOPS.push({sec:0,t:'Daniel L.M. · DLM Software',sub:'engenharia + software',sc:['glyph','DLM'],b:()=>[{big:'Eu transformo processos de engenharia em software.'},{p:'Sou Daniel, desenvolvedor para a indústria da construção civil. Conecto o SAP aos sistemas de projeto, crio plugins para modelagem 3D e automatizo o que antes era manual.'},{stats:[[anos(MED)+'+','anos de Medabil'],[anos(COD)+'+','anos de código'],[REPOS.length||'100+','repositórios'],['ABAP · C#','SAP e .NET']]},{hint:'Role, use ← → ou arraste para caminhar pelo galpão'},{btns:LINKS.slice().reverse()}]});
STOPS.push({sec:1,t:'Sobre',sub:'Entusiasta da computação, de projetista de estruturas metálicas a desenvolvedor.',sc:['glyph','</>'],b:()=>[{p:'Sou apaixonado por computação desde cedo: comecei a programar aos 15 anos e já são mais de '+anos(COD)+' anos de experiência. Em 2008 entrei na Medabil modelando prédios em estrutura metálica e, em 2013, migrei para o desenvolvimento, levando comigo o conhecimento do processo real, da modelagem à fabricação.'},{p:'Hoje crio sistemas desktop, web e mobile, integro o ERP SAP a vários sistemas e desenvolvo motores de modelagem, cálculo e automação para a engenharia ficar mais rápida, padronizada e confiável.'},{stats:[[anos(MED)+'+','anos de Medabil'],[anos(COD)+'+','anos escrevendo código'],['ABAP','SAP certificado'],['C#','.NET desktop e web']]}]});
FACO.forEach((f,i)=>STOPS.push({sec:2,t:f[1],sub:'O que faço · '+(i+1)+' de '+FACO.length,sc:[FX[i][0]],b:()=>[{p:f[2]},{chips:FX[i][1].split(',').map(t=>({t}))}]}));
MODS.concat([[LAB]]).forEach((m,i)=>STOPS.push({sec:3,t:m[0],sub:()=>'Módulo '+(i+1)+' de '+(MODS.length+1)+(REPOS.length?' · '+modules()[i][2].length+' repositórios':''),sc:[MX[i]],
 b:()=>{const md=modules()[i];return [{p:md[1]},{chips:md[2].slice().sort((a,b)=>b.p.localeCompare(a.p)).map(r=>({t:r.n,url:r.v?null:'https://github.com/xaotix/'+encodeURIComponent(r.n)}))}];}}));
STOPS.push({sec:4,t:'Desenvolvedor de Software · Medabil',sub:()=>mesAno(DEV)+' – atual · '+dur(DEV),sc:['monitor'],b:()=>[{p:'Concebo, desenvolvo e implanto soluções para a indústria, trabalhando com todas as áreas da empresa e treinando os usuários.'},{ul:['Automação de projetos, cálculo estrutural e programas de CNC','Integração SAP e desenvolvimento ABAP','Sistemas desktop, web e mobile, APIs e bancos de dados','Estudos de viabilidade de softwares de mercado']}]});
STOPS.push({sec:4,t:'Projetista Estrutural · Medabil',sub:()=>mesAno(MED)+' – '+mesAno(DEV)+' · '+dur(MED,DEV),sc:['ibeam'],b:()=>[{p:'Modelagem de projetos de edifícios em estruturas metálicas. Foi aqui que aprendi o processo real, da modelagem à fabricação, base de tudo o que desenvolvo hoje.'}]});
STOPS.push({sec:4,t:'Entusiasta da computação',sub:()=>'desde os 15 anos · +'+anos(COD)+' anos',sc:['glyph',()=>anos(COD)+'+'],b:()=>[{p:'Comecei a programar cedo, por curiosidade e gosto por resolver problemas. De lá para cá são mais de '+anos(COD)+' anos escrevendo código, entre estudos, projetos pessoais e a vida profissional: de Assembly e C++ a C#/.NET, web, mobile, IoT e IA.'}]});
[['glyph','C#'],['atom'],['gear'],['discs']].forEach((s,i)=>STOPS.push({sec:5,t:STACK[i][0],sub:'Stack · '+(i+1)+' de '+STACK.length,sc:s,b:()=>[{chips:STACK[i][1].split(',').map(t=>({t}))}]}));
STOPS.push({sec:6,t:'Contato',sub:'Aberto a conversar sobre automação de engenharia, integração com SAP e desenvolvimento de sistemas.',sc:['beacon'],b:()=>[{p:'Se você tem um processo manual de engenharia que merece virar software, ou precisa ligar o SAP aos sistemas de projeto, me chame.'},{btns:LINKS}]});
const NS=STOPS.length,FIRST=SEC.map((_,s)=>STOPS.findIndex(x=>x.sec===s));
// ===== interface (índice flutuante, controles, repositórios) =====
const api={goto:()=>{},step:()=>{},repaint:()=>{},cur:0};
const idx=$('#idx');
idx.innerHTML='<h5>ÍNDICE</h5>'+SEC.map((s,k)=>{const l=STOPS.map((x,i)=>x.sec===k?i:-1).filter(i=>i>=0);
 return `<button class="ix" style="--k:${k}" data-s="${k}" title="${s[0]}"><span>${s[0]}</span><i>${pad(k+1)}</i></button>`+(l.length>1?`<div class="sub">${l.map(i=>`<button class="st" data-i="${i}">${esc(STOPS[i].t)}</button>`).join('')}</div>`:'');}).join('');
idx.onclick=e=>{const a=e.target.closest('.ix'),b=e.target.closest('.st');if(a)api.goto(FIRST[+a.dataset.s]);else if(b)api.goto(+b.dataset.i);};
$('#pv').onclick=()=>api.step(-1);$('#nx').onclick=()=>api.step(1);
function setCur(i){api.cur=i;const s=STOPS[i].sec;
 idx.querySelectorAll('.ix').forEach(b=>b.classList.toggle('on',+b.dataset.s===s));
 idx.querySelectorAll('.st').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
 idx.querySelectorAll('.ix.on+.sub').forEach(d=>{});
 idx.querySelectorAll('.sub').forEach(d=>d.classList.toggle('open',d.previousElementSibling&&+d.previousElementSibling.dataset.s===s));
 const o=idx.querySelector('.st.on');if(o&&o.scrollIntoView)o.parentElement.scrollTop=Math.max(0,o.offsetTop-60);
 $('#cn').textContent=pad(i+1)+' / '+pad(NS)+' · '+STOPS[i].t;$('#bar').style.width=(i/(NS-1)*100)+'%';
 const k=i-FIRST[s];history.replaceState(null,'',(i===0)?location.pathname:'#'+SEC[s][1]+(k?'-'+k:''));}
function startStop(){const m=location.hash.match(/^#(\w+?)(?:-(\d+))?$/);if(!m)return 0;const s=SEC.findIndex(x=>x[1]===m[1]);return s<0?0:Math.min(NS-1,FIRST[s]+(+m[2]||0));}
fetch('repos.json').then(r=>r.json()).then(j=>{REPOS=j;api.repaint();}).catch(()=>{}).then(live);
// atualização ao vivo dos repositórios públicos (novos e datas), sem republicar
function live(){fetch('https://api.github.com/users/xaotix/repos?per_page=100&sort=pushed').then(r=>r.ok?r.json():[]).then(a=>{let ch=false;
 a.forEach(g=>{if(g.fork)return;const o={n:g.name,d:g.description||'',l:g.language||'',c:g.created_at.slice(0,10),p:g.pushed_at.slice(0,10),v:0,f:0,s:g.stargazers_count},i=REPOS.findIndex(r=>r.n===g.name);
  if(i<0){REPOS.push(o);ch=true;}else if(REPOS[i].p<o.p||REPOS[i].v){Object.assign(REPOS[i],o);ch=true;}});if(ch)api.repaint();}).catch(()=>{});}
// sem WebGL: lê tudo como página comum
function flat(){document.body.classList.add('no3d');document.documentElement.classList.add('no3d');const d=document.createElement('main');d.className='flat';
 d.innerHTML=STOPS.map(s=>`<section><h2>${esc(s.t)}</h2><p class="sub">${esc(typeof s.sub==='function'?s.sub():s.sub)}</p>`+s.b().map(b=>b.big?`<h3>${esc(b.big)}</h3>`:b.p?`<p>${esc(b.p)}</p>`:b.ul?`<ul>${b.ul.map(u=>`<li>${esc(u)}</li>`).join('')}</ul>`:b.chips?`<p>${b.chips.map(c=>c.url?`<a href="${c.url}">${esc(c.t)}</a>`:esc(c.t)).join(' · ')}</p>`:b.btns?`<p>${b.btns.map(c=>`<a class="btn" href="${c[1]}">${c[0]}</a>`).join(' ')}</p>`:'').join('')+'</section>').join('');document.body.appendChild(d);}
// ===== 3D =====
const SRGB=t=>{if(THREE.SRGBColorSpace)t.colorSpace=THREE.SRGBColorSpace;return t;};
const host=$('#bg3d');let gl=null;
try{gl=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});}catch(e){}
if(!gl){$('#load').textContent='';flat();}
else{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const BG=0x05070a,mob=()=>innerWidth<820,AM=0xffb703,BLU=0x2f7bff,ICE=0xbcd9ff;
const r=gl;r.setClearColor(BG);host.appendChild(r.domElement);
const sc=new THREE.Scene();sc.fog=new THREE.Fog(BG,80,230);
const cam=new THREE.PerspectiveCamera(50,1,.1,400);
const root=new THREE.Group();sc.add(root);
sc.add(new THREE.HemisphereLight(0xb9d0ee,0x0a0f18,1.6));
const sun=new THREE.DirectionalLight(0xffffff,1.6);sun.position.set(40,70,30);sc.add(sun);
[-22,0,22].forEach(x=>{const p=new THREE.PointLight(0xdbe9ff,60,40,1.5);p.position.set(x,8,0);sc.add(p);});
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const M=(c,m,ro,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,metalness:m,roughness:ro,flatShading:true,side:THREE.DoubleSide},o));
const MAT={frame:M(0xf1f5fb,.5,.4),purlin:M(0x2f7bff,.55,.4),girt:M(0x6f9fe8,.55,.42),brace:M(0xdfe9f7,.6,.35),rod:M(0xbcd9ff,.7,.3,{emissive:0x4d9bff,emissiveIntensity:.5}),other:M(0x8fa3bf,.6,.4)};
// queda por peça: cada peça tem atraso, giro e deriva próprios (no vértice, 1 draw call por grupo)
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
Object.values(MAT).forEach(inject);
let ready=false,t0=0;
const floor=new THREE.Mesh(new THREE.PlaneGeometry(66,66),M(0x070b11,.25,.85));floor.rotation.x=-Math.PI/2;floor.position.y=.005;root.add(floor);
const grid=new THREE.GridHelper(400,200,0x2f7bff,0x101a28);grid.material.transparent=true;grid.material.opacity=.35;grid.position.y=-.02;sc.add(grid);
const roofM=new THREE.MeshStandardMaterial({color:0x9fb2c6,metalness:.6,roughness:.4,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false});
[-1,1].forEach(s=>{const len=Math.hypot(30,1),p=new THREE.Mesh(new THREE.PlaneGeometry(60.6,len),roofM),g=new THREE.Group();p.rotation.x=-Math.PI/2;g.add(p);g.position.set(0,10.85,s*15);g.rotation.x=s*Math.atan2(1,30);root.add(g);});
fetch(new URL('./galpao.json',import.meta.url)).then(x=>x.json()).then(j=>{
 j.groups.forEach(g=>{
  const n=g.p.length/3,P=g.p.map(v=>v/100),np=Math.max(...g.pc)+1;
  const mn=Array.from({length:np},()=>[1e9,1e9,1e9]),mx=Array.from({length:np},()=>[-1e9,-1e9,-1e9]);
  for(let v=0;v<n;v++){const q=g.pc[v];for(let a=0;a<3;a++){mn[q][a]=Math.min(mn[q][a],P[v*3+a]);mx[q][a]=Math.max(mx[q][a],P[v*3+a]);}}
  const rnd=Array.from({length:np},()=>[Math.random(),Math.random(),Math.random()]);
  const cen=mn.map((m,q)=>[(m[0]+mx[q][0])/2,(m[1]+mx[q][1])/2,(m[2]+mx[q][2])/2]);
  const ord={girt:0,purlin:.5,brace:.9,rod:1.2}[g.c]||0;
  const dl=cen.map((c,q)=>g.c==='frame'?Math.max(0,(c[0]+30)/10)*.75+c[1]/12*1.5+rnd[q][0]*.2:1.8+(c[0]+30)/60*3.2+ord+rnd[q][0]*.35);
  const aP=new Float32Array(n*4),aC=new Float32Array(n*3);
  for(let v=0;v<n;v++){const q=g.pc[v];aP.set([dl[q],1.3,rnd[q][1],rnd[q][2]],v*4);aC.set(cen[q],v*3);}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
  geo.setAttribute('aP',new THREE.BufferAttribute(aP,4));geo.setAttribute('aC',new THREE.BufferAttribute(aC,3));geo.setIndex(g.i);
  const ng=geo.toNonIndexed();ng.computeVertexNormals();
  const m=new THREE.Mesh(ng,MAT[g.c]||MAT.other);m.frustumCulled=false;root.add(m);});
 ready=true;t0=clk.getElapsedTime();document.body.classList.add('ok');});
// ---- pulsos de dados nas terças e glifos flutuantes ----
const roofY=z=>10.3+1.0*(1-Math.min(1,Math.abs(z)/30));
const lines=[];[-27,-21,-15,-9,-3,3,9,15,21,27].forEach(z=>lines.push([V(-30,roofY(z)-.25,z),V(30,roofY(z)-.25,z)]));
for(let i=0;i<7;i++){const x=-30+i*10;lines.push([V(x,9.5,-30),V(x,10.9,0)]);lines.push([V(x,10.9,0),V(x,9.5,30)]);}
const pg=new THREE.SphereGeometry(.14,8,8),pm=new THREE.MeshBasicMaterial({color:ICE}),pulses=[];
for(let i=0;i<70;i++){const p=new THREE.Mesh(pg,pm);p.userData={l:lines[Math.floor(Math.random()*lines.length)],t:Math.random(),sp:.05+Math.random()*.12};p.visible=false;root.add(p);pulses.push(p);}
function txtSprite(txt,col,w,h,font,op=1){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
 x.font=font;x.fillStyle=col;x.textAlign='center';x.textBaseline='middle';x.shadowColor='#000';x.shadowBlur=8;x.fillText(txt,w/2,h/2);
 return new THREE.Sprite(new THREE.SpriteMaterial({map:SRGB(new THREE.CanvasTexture(c)),transparent:true,opacity:op,depthWrite:false}));}
const GL=['</>','{ }','0x1F','=>','SAP','C#','IFC','()','&&','01','#','ABAP','RFC'],sprites=[];
for(let i=0;i<44;i++){const s=txtSprite(GL[i%GL.length],i%3?'#7db4ff':'#ffffff',128,64,'bold 34px ui-monospace,Consolas,monospace',.45);
 s.position.set((Math.random()-.5)*58,6+Math.random()*4,(Math.random()-.5)*58);s.scale.set(1.8,.9,1);
 s.userData={y0:s.position.y,ph:Math.random()*6.28,sp:.2+Math.random()*.5};root.add(s);sprites.push(s);}
// ---- cards 3D: desenhados em canvas, saem do totem e levam links clicáveis ----
const CARD=()=>port?{W:800,H:1060,w:4.3,h:5.7}:{W:1280,H:880,w:6.6,h:4.55};
let port=false;
function paintCard(slot,i){const S=STOPS[i],cv=slot.cv,x=cv.getContext('2d'),W=cv.width,H=cv.height;
 const lay=(fs,lim,draw,rects)=>{const m=46,iw=W-2*m,r=v=>Math.round(v*fs);let y=0,cnt=0,over=0;
  const F=(sz,w)=>(w||'')+' '+r(sz)+'px Inter,system-ui,sans-serif',MO=sz=>r(sz)+'px ui-monospace,Consolas,monospace',IN='Inter,system-ui,sans-serif';
  const Tx=(s,px,py,f,c,al)=>{if(!draw)return;x.font=f;x.fillStyle=c;x.textAlign=al||'left';x.fillText(s,px,py);};
  const wrap=(s,f,w)=>{x.font=f;const o=[];let ln='';String(s).split(' ').forEach(wd=>{const t=ln?ln+' '+wd:wd;if(x.measureText(t).width>w&&ln){o.push(ln);ln=wd;}else ln=t;});if(ln)o.push(ln);return o;};
  Tx('SETOR '+pad(S.sec+1)+' · '+pad(i+1)+'/'+pad(NS),m,66,'bold 24px ui-monospace,Consolas,monospace','#ffb703');
  let tf=port?58:66,tfn=()=>'800 '+tf+'px '+IN;x.font=tfn();while(x.measureText(S.t).width>iw&&tf>28){tf-=3;x.font=tfn();}
  Tx(S.t,m,66+tf+12,tfn(),'#fff');y=66+tf+12;
  const sub=typeof S.sub==='function'?S.sub():S.sub;if(sub)wrap(sub,'26px '+IN,iw).forEach(l=>{y+=35;Tx(l,m,y,'26px '+IN,'#9cc4ff');});
  y+=24;
  for(const b of S.b()){
   if(b.big){const f=F(44,'800');wrap(b.big,f,iw).forEach(l=>{y+=r(54);Tx(l,m,y,f,'#fff');});y+=r(14);}
   if(b.p){const f=F(29);wrap(b.p,f,iw).forEach(l=>{y+=r(41);Tx(l,m,y,f,'#c3d0e2');});y+=r(14);}
   if(b.hint){y+=r(12);Tx('▸ '+b.hint,m,y+r(22),MO(21),'#ffb703');y+=r(40);}
   if(b.ul){const f=F(27);b.ul.forEach(u=>{wrap(u,f,iw-34).forEach((l,k)=>{y+=r(38);if(!k)Tx('▸',m,y,f,'#ffb703');Tx(l,m+34,y,f,'#c3d0e2');});y+=r(4);});y+=r(10);}
   if(b.stats){const n=port?2:4,gap=12,bw=(iw-gap*(n-1))/n,bh=r(96);b.stats.forEach((s,k)=>{const bx=m+(k%n)*(bw+gap),by=y+Math.floor(k/n)*(bh+gap);
     if(draw){x.fillStyle='#0d1623';x.fillRect(bx,by,bw,bh);x.fillStyle='#ffb703';x.fillRect(bx,by,5,bh);}
     Tx(String(s[0]),bx+20,by+r(50),F(40,'800'),'#fff');Tx(s[1],bx+20,by+r(80),F(20),'#93a4bb');});y+=Math.ceil(b.stats.length/n)*(bh+gap)+r(6);}
   if(b.chips){const f=F(23),ch=r(44),px=16;let cx=m,cy=y;x.font=f;let n=0;
     for(const c of b.chips){if(cnt>=lim){over++;continue;}const lb=c.t+(c.url?' ↗':''),w=Math.ceil(x.measureText(lb).width)+px*2;
      if(cx+w>m+iw&&cx>m){cx=m;cy+=ch+10;}
      if(draw){const hv=c.url&&rects.length===slot.hov;x.fillStyle=hv?'#1d3358':'#0d1623';x.fillRect(cx,cy,w,ch);x.lineWidth=2;x.strokeStyle=c.url?'#ffb703':'#2a4166';x.strokeRect(cx+1,cy+1,w-2,ch-2);x.font=f;x.fillStyle=c.url?'#ffe08a':'#dbe7f8';x.textAlign='left';x.fillText(lb,cx+px,cy+ch*.68);}
      if(c.url)rects.push({x:cx,y:cy,w,h:ch,url:c.url});cx+=w+10;cnt++;n++;}
     if(over&&draw){x.font=F(22);x.fillStyle='#93a4bb';x.fillText('+'+over+' no GitHub',cx>m+iw-200?m:cx,cx>m+iw-200?cy+ch+r(34):cy+ch*.68);}
     y=cy+ch+r(over?44:14);}
   if(b.btns){let cx=m,cy=y;const f=F(30,'700'),bh=r(66);x.font=f;for(const [t,u] of b.btns){const w=Math.ceil(x.measureText(t).width)+r(74);
      if(cx+w>m+iw&&cx>m){cx=m;cy+=bh+16;}
      if(draw){const hv=rects.length===slot.hov;x.fillStyle=hv?'#6aa4ff':'#3b82f6';x.fillRect(cx,cy,w,bh);x.font=f;x.fillStyle='#fff';x.textAlign='center';x.fillText(t+' ↗',cx+w/2,cy+bh*.66);x.textAlign='left';}
      rects.push({x:cx,y:cy,w,h:bh,url:u});cx+=w+16;}y=cy+bh+r(14);}
  }
  return {y,cnt};};
 let fs=port?1.45:2,lim=1e9,res;
 for(let k=0;k<40;k++){res=lay(fs,lim,false,[]);if(res.y<=H-34)break;if(fs>.62)fs-=.06;else if(res.cnt>0)lim=Math.max(0,res.cnt-2);else break;}
 x.clearRect(0,0,W,H);const cc=26,g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#08111f');g.addColorStop(1,'#0b1d3a');
 x.beginPath();x.moveTo(cc,0);x.lineTo(W,0);x.lineTo(W,H-cc);x.lineTo(W-cc,H);x.lineTo(0,H);x.lineTo(0,cc);x.closePath();x.fillStyle=g;x.fill();x.lineWidth=6;x.strokeStyle='#3b82f6';x.stroke();
 x.fillStyle='rgba(120,170,255,.05)';for(let y=0;y<H;y+=6)x.fillRect(0,y,W,2);
 x.fillStyle='#ffb703';x.fillRect(0,0,W,14);x.fillStyle='#10151c';for(let k=0;k<W;k+=40){x.beginPath();x.moveTo(k+20,0);x.lineTo(k+34,0);x.lineTo(k+14,14);x.lineTo(k,14);x.fill();}
 slot.rects=[];lay(fs,lim,true,slot.rects);slot.tex.needsUpdate=true;slot.i=i;slot.hovDrawn=slot.hov;}
// ---- esculturas temáticas dos totens ----
const emi=(c,i=.8)=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i,metalness:.3,roughness:.35});
const ctex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=SRGB(new THREE.CanvasTexture(c));t.anisotropy=4;return t;};
const bx=new THREE.BoxGeometry(1,1,1);
const hz=ctex(256,32,(x,w,h)=>{x.fillStyle='#ffb703';x.fillRect(0,0,w,h);x.fillStyle='#10151c';for(let i=-32;i<w+32;i+=32){x.beginPath();x.moveTo(i,h);x.lineTo(i+16,h);x.lineTo(i+32,0);x.lineTo(i+16,0);x.fill();}});
const ibShape=()=>{const sh=new THREE.Shape(),d=.9,b=.62,tf=.1,tw=.08;[[-b/2,-d/2],[b/2,-d/2],[b/2,-d/2+tf],[tw/2,-d/2+tf],[tw/2,d/2-tf],[b/2,d/2-tf],[b/2,d/2],[-b/2,d/2],[-b/2,d/2-tf],[-tw/2,d/2-tf],[-tw/2,-d/2+tf],[-b/2,-d/2+tf]].forEach((p,i)=>i?sh.lineTo(...p):sh.moveTo(...p));return sh;};
const IBV=new THREE.ExtrudeGeometry(ibShape(),{depth:3.4,bevelEnabled:false});IBV.rotateX(-Math.PI/2);
const IBH=new THREE.ExtrudeGeometry(ibShape(),{depth:2.4,bevelEnabled:false});IBH.translate(0,0,-1.2);
const gearGeo=(()=>{const sh=new THREE.Shape(),n=12;for(let i=0;i<n*4;i++){const a=i/(n*4)*Math.PI*2,k=i%4,rr=(k===1||k===2)?1.15:.92;i?sh.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):sh.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);}
 const h=new THREE.Path();h.absarc(0,0,.38,0,Math.PI*2,true);sh.holes.push(h);const g=new THREE.ExtrudeGeometry(sh,{depth:.32,bevelEnabled:false});g.translate(0,0,-.16);return g;})();
const snip=['class Pedido : IPedido {','  var rfc = SAP.Conectar();','  rfc.Call("Z_PEDIDO");','  return Tekla.Enviar(lista);','}','SELECT * FROM obra','  WHERE status = 1;','if (peca.Peso > 0) {','  cnc.Gerar(peca);','}'];
function sculpt(type,arg){const g=new THREE.Group(),sp={};g.userData.sp=sp;
 const add=(geo,mat,x=0,y=0,z=0,p=g)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);p.add(m);return m;};
 const ML=(a,b,t=.07,mat)=>{const d=b.clone().sub(a),m=new THREE.Mesh(bx,mat||M(0xdfe9f7,.6,.35));m.scale.set(d.length(),t,t);m.position.copy(a).add(b).multiplyScalar(.5);m.rotation.z=Math.atan2(d.y,d.x);g.add(m);return m;};
 if(typeof arg==='function')arg=arg();
 switch(type){
 case 'glyph':{const tx=ctex(256,256,(x,w)=>{x.fillStyle='#08111f';x.fillRect(0,0,w,w);x.strokeStyle='#ffb703';x.lineWidth=10;x.strokeRect(10,10,w-20,w-20);x.fillStyle='#fff';x.font='800 '+(arg.length>2?86:116)+'px ui-monospace,Consolas,monospace';x.textAlign='center';x.textBaseline='middle';x.fillText(arg,w/2,w/2+6);});
  add(new THREE.PlaneGeometry(1.9,1.9),new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide,toneMapped:false}));sp.y=1;break;}
 case 'sap':{const tx=ctex(512,256,(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#00b8f1');gr.addColorStop(1,'#0a6ed1');x.fillStyle=gr;x.beginPath();x.moveTo(0,0);x.lineTo(w,0);x.lineTo(w/2,h);x.lineTo(0,h);x.fill();x.fillStyle='#fff';x.font='900 120px Arial Black,Arial,sans-serif';x.textBaseline='middle';x.fillText('SAP',16,h*.56);});
  add(new THREE.PlaneGeometry(2.6,1.3),new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide,toneMapped:false}));sp.sway=1;break;}
 case 'truss':{const L=3.2,n=6,a=[],t=M(0x2f7bff,.5,.4);for(let i=0;i<=n;i++){const x=-L/2+i*L/n;a.push(x);ML(V(x,-.55,0),V(x,.55,0),.06);if(i<n)ML(V(x,i%2?.55:-.55,0),V(x+L/n,i%2?-.55:.55,0),.06,t);}
  ML(V(-L/2,.55,0),V(L/2,.55,0),.12,t);ML(V(-L/2,-.55,0),V(L/2,-.55,0),.12,t);sp.y=.7;g.scale.setScalar(.8);break;}
 case 'gear':{const m=add(gearGeo,M(0xffb703,.6,.35));const m2=add(gearGeo,M(0x2f7bff,.6,.35),1.95,.55,0);m2.scale.setScalar(.7);m2.rotation.z=.13;sp.gear=[m,m2];g.scale.setScalar(.8);break;}
 case 'monitor':{const tx=ctex(512,320,(x,w,h)=>{x.fillStyle='#040a14';x.fillRect(0,0,w,h);x.font='20px ui-monospace,Consolas,monospace';for(let i=0;i<14;i++){x.fillStyle=i%3?(i%3==1?'#4d9bff':'#cfe3ff'):'#fff';x.fillText(snip[i%snip.length],14,28+i*21);}});
  add(bx,M(0x0e1520,.5,.5),0,0,0).scale.set(2.3,1.45,.14);add(new THREE.PlaneGeometry(2.15,1.3),new THREE.MeshBasicMaterial({map:tx,toneMapped:false}),0,0,.08);
  add(bx,M(0x8ea6c6,.7,.35),0,-.95,0).scale.set(.2,.5,.15);add(bx,M(0x0e1520,.5,.5),0,-1.2,0).scale.set(1,.08,.6);sp.sway=1;break;}
 case 'globe':add(new THREE.SphereGeometry(1,18,14),new THREE.MeshBasicMaterial({color:0x4d9bff,wireframe:true,transparent:true,opacity:.7}));add(new THREE.SphereGeometry(.94,18,14),M(0x07101e,.3,.6));
  {const rg=add(new THREE.TorusGeometry(1.45,.03,8,60),emi(0xbcd9ff,.9));rg.rotation.x=1.2;}break;
 case 'discs':for(let i=0;i<4;i++)add(new THREE.CylinderGeometry(.85,.85,.34,28),i%2?M(0xf1f5fb,.4,.4):M(0x2f7bff,.5,.4),0,(i-1.5)*.42,0);break;
 case 'neural':{const L=[3,4,4,2],cols=[];L.forEach((n,li)=>{const c=[];for(let k=0;k<n;k++){const nd=add(new THREE.SphereGeometry(.12,10,8),emi(li%2?0xbcd9ff:0x4d9bff,.9),(li-1.5)*.8,(k-(n-1)/2)*.5,0);c.push(nd);}cols.push(c);});
  const pts=[];for(let li=0;li<3;li++)cols[li].forEach(a=>cols[li+1].forEach(b=>pts.push(a.position,b.position)));g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x4d9bff,transparent:true,opacity:.5})));g.scale.setScalar(1.05);break;}
 case 'rack':for(let r=0;r<2;r++){add(bx,M(0x10161e,.6,.5),(r-.5)*1.25,0,0).scale.set(1.1,2.2,.9);for(let j=0;j<8;j++)add(bx,new THREE.MeshBasicMaterial({color:j%2?0x4d9bff:0xffffff}),(r-.5)*1.25,-.9+j*.26,.46).scale.set(.8,.06,.02);}sp.sway=1;g.scale.setScalar(.85);break;
 case 'cubes':{const P=[[0,0,0],[1,0,0],[-1,0,0],[0,1,0],[.5,2,0],[0,0,1],[0,0,-1]];P.forEach((p,i)=>{const m=add(bx,M(i%2?0xf1f5fb:0x2f7bff,.55,.35),p[0]*.75,p[1]*.7-.6,p[2]*.75);m.scale.setScalar(.7);const e=new THREE.LineSegments(new THREE.EdgesGeometry(bx),new THREE.LineBasicMaterial({color:0xffb703}));e.position.copy(m.position);e.scale.setScalar(.72);g.add(e);});break;}
 case 'ibeam':{add(IBH,M(0x2f7bff,.5,.4,{transparent:true,opacity:.55}));g.add(new THREE.LineSegments(new THREE.EdgesGeometry(IBH),new THREE.LineBasicMaterial({color:0xffffff})));g.rotation.x=.3;g.children.forEach(c=>c.rotation.y=Math.PI/2);g.scale.setScalar(1.1);break;}
 case 'shed':{for(let k=-1;k<=1;k++){const z=k*.9;[-1.2,1.2].forEach(x=>{const m=add(bx,M(0xf1f5fb,.5,.4),x,-.3,z);m.scale.set(.1,1.2,.1);});
   [[-1.2,.3,0,.75],[0,.75,1.2,.3]].forEach(([a,b,c,d])=>{const m=add(bx,M(0xf1f5fb,.5,.4),(a+c)/2,(b+d)/2,z);const dx=c-a,dy=d-b;m.scale.set(Math.hypot(dx,dy),.08,.08);m.rotation.z=Math.atan2(dy,dx);});}
  [-1.2,-.6,0,.6,1.2].forEach(x=>{const m=add(bx,M(0x2f7bff,.5,.4),x,x===0?.75:.3+(.45*(1-Math.abs(x)/1.2)),0);m.scale.set(.05,.05,2);});g.rotation.y=.5;break;}
 case 'bars':[.7,1.1,1.6,2.2].forEach((h,i)=>{add(bx,i%2?M(0xf1f5fb,.4,.4):M(0x2f7bff,.5,.4),(i-1.5)*.55,h/2-1,0).scale.set(.4,h,.4);});add(bx,M(0x0e1520,.5,.5),0,-1.05,0).scale.set(2.5,.08,.8);break;
 case 'flask':add(new THREE.ConeGeometry(.95,1.4,24,1,true),new THREE.MeshBasicMaterial({color:0x9cc4ff,wireframe:true,transparent:true,opacity:.7,side:THREE.DoubleSide}),0,-.2,0);add(new THREE.CylinderGeometry(.22,.22,.7,16,1,true),new THREE.MeshBasicMaterial({color:0x9cc4ff,wireframe:true}),0,.85,0);add(new THREE.ConeGeometry(.6,.7,20),emi(0xffb703,.8),0,-.55,0);break;
 case 'atom':add(new THREE.SphereGeometry(.24,16,12),emi(0xbcd9ff,1));for(let i=0;i<3;i++){const t=add(new THREE.TorusGeometry(1.1,.035,8,60),emi(0x4d9bff,.9));t.scale.y=.45;t.rotation.z=i*Math.PI/3;}break;
 case 'beacon':add(new THREE.CylinderGeometry(.06,.12,2,8),M(0x8ea6c6,.7,.35),0,-.2,0);add(new THREE.SphereGeometry(.2,12,10),emi(0xffb703,1.2),0,.9,0);sp.rings=[0,1,2].map(i=>{const t=add(new THREE.TorusGeometry(1,.025,6,48),emi(0xffb703,1),0,.9,0);t.rotation.x=Math.PI/2;return t;});break;
 }return g;}
// ---- totens ----
const stopRows=[];
// 5 fileiras em 3 vãos entre as colunas do galpão: totem e card ficam sempre entre colunas (x = 10k+2 / 10k+8), nada na frente
const ROWSZ=[[-20,1,1],[-20,-1,-1],[0,1,1],[0,-1,-1],[20,1,1]];
function stopPos(i){const r=Math.min(4,Math.floor(i/6)),c=i-r*6,R=ROWSZ[r],w=R[2];return {x:w>0?-28+10*c:28-10*c,z:R[0]+R[1]*7.4,w,f:R[1]};}
const tot=[],cards=[],click=[];
const hitM=new THREE.MeshBasicMaterial({visible:false});
const poolSlots=[];
const cardGeo=()=>{const c=CARD();return new THREE.PlaneGeometry(c.w,c.h);};
let cGeo=cardGeo(),eGeo=new THREE.EdgesGeometry(cGeo);
const beamPts=[V(),V()];
STOPS.forEach((S,i)=>{const P=stopPos(i),g=new THREE.Group();g.position.set(P.x,0,P.z);g.rotation.y=P.f>0?Math.PI:0;
 const base=new THREE.Mesh(bx,M(0x0e1520,.5,.5));base.scale.set(2.4,.26,2.4);base.position.y=.13;g.add(base);
 const hm=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.26),new THREE.MeshBasicMaterial({map:hz}));hm.position.set(0,.13,1.21);g.add(hm);
 const col=new THREE.Mesh(IBV,M(0x8ea6c6,.7,.35));col.scale.y=.56;col.position.y=.26;g.add(col);
 const pl=new THREE.Mesh(bx,M(0x0e1520,.5,.5));pl.scale.set(1.7,.12,1.7);pl.position.y=2.2;g.add(pl);
 const edge=new THREE.LineSegments(new THREE.EdgesGeometry(bx),new THREE.LineBasicMaterial({color:0xffb703}));edge.scale.set(1.7,.12,1.7);edge.position.y=2.2;g.add(edge);
 const ringM=emi(0x2f7bff,1.2),ring=new THREE.Mesh(new THREE.TorusGeometry(1.9,.045,8,48),ringM);ring.rotation.x=Math.PI/2;ring.position.y=.04;g.add(ring);
 const sc3=sculpt(S.sc[0],S.sc[1]);sc3.position.y=3.5;g.add(sc3);
 const lb=txtSprite(pad(i+1)+' · '+S.t.replace(/ · .*/,''),'#ffffff',640,96,'bold 40px ui-monospace,Consolas,monospace');lb.scale.set(3.6,.54,1);lb.position.y=5.4;g.add(lb);
 const hit=new THREE.Mesh(bx,hitM);hit.scale.set(2.6,5.4,2.6);hit.position.y=2.7;g.add(hit);
 g.userData={go:i,sc3,ringM,lb,P};g.scale.setScalar(.001);root.add(g);tot.push(g);click.push(g);
 const cm=new THREE.MeshBasicMaterial({transparent:true,toneMapped:false,depthWrite:false,opacity:0}),card=new THREE.Mesh(cGeo,cm);card.renderOrder=5;card.visible=false;
 const fr=new THREE.LineSegments(eGeo,new THREE.LineBasicMaterial({color:0xffb703,transparent:true}));card.add(fr);card.userData={i,fr,P,cm};
 const bm=new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(),V()]),new THREE.LineBasicMaterial({color:0xffb703,transparent:true,opacity:0}));bm.frustumCulled=false;
 root.add(card,bm);card.userData.beam=bm;cards.push(card);});
for(let k=0;k<4;k++)poolSlots.push({cv:document.createElement('canvas'),i:-1,hov:-1,rects:[],tex:null});
function setMode(){const c=CARD();poolSlots.forEach(s=>{s.cv.width=c.W;s.cv.height=c.H;if(s.tex)s.tex.dispose();s.tex=SRGB(new THREE.CanvasTexture(s.cv));s.tex.anisotropy=8;s.i=-1;});
 cGeo.dispose();cGeo=cardGeo();eGeo=new THREE.EdgesGeometry(cGeo);cards.forEach(cd=>{cd.geometry=cGeo;cd.userData.fr.geometry=eGeo;cd.userData.cm.map=null;cd.userData.cm.needsUpdate=true;});}
// ---- caminho da câmera (curva por todas as paradas) e setas no chão ----
let camC,camL,camQ=[];const chev=new THREE.InstancedMesh((()=>{const s=new THREE.Shape();[[0,-.4],[1,-.4],[1,-.85],[2.1,0],[1,.85],[1,.4],[0,.4]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));const gg=new THREE.ShapeGeometry(s);gg.translate(-1.05,0,0);gg.rotateX(-Math.PI/2);return gg;})(),new THREE.MeshBasicMaterial({color:AM,transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false}),NS*3);chev.frustumCulled=false;root.add(chev);
function buildPath(){const C=[],L=[],c=CARD(),a=cam.aspect,fv=Math.tan(cam.fov*Math.PI/360);
 const D=port?Math.max(8,(c.w+.8)/(2*fv*a)):Math.max(7.4,8.6/(2*fv*a));
 camQ=[];const mm=new THREE.Matrix4();
 STOPS.forEach((S,i)=>{const P=stopPos(i),kx=P.x+P.w*4,lx=port?kx:P.x+P.w*2.5,cc=V(lx,port?3.5:3.0,P.z-P.f*D),ll=V(lx,3.5,P.z);S.K=V(kx,3.5,P.z);L.push(ll);C.push(cc);mm.lookAt(cc,ll,V(0,1,0));camQ.push(new THREE.Quaternion().setFromRotationMatrix(mm));});
 camC=new THREE.CatmullRomCurve3(C,false,'centripetal');camL=new THREE.CatmullRomCurve3(L,false,'centripetal');
 const m=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(.55,1,.55),pt=V(),tg=V();let n=0;
 for(let i=0;i<NS-1;i++)[.25,.5,.75].forEach(f=>{const t=(i+f)/(NS-1);camC.getPoint(t,pt);camC.getTangent(t,tg);pt.y=.06;q.setFromAxisAngle(V(0,1,0),Math.atan2(-tg.z,tg.x));m.compose(pt,q,s);chev.setMatrixAt(n++,m);});
 chev.count=n;chev.instanceMatrix.needsUpdate=true;}
// ---- entrada: roda, teclas, toque ----
const clamp=v=>Math.max(0,Math.min(NS-1,v));
let pT=startStop(),p=pT,cur=Math.round(pT),drag=null,acc=0,lastStep=0,accT=0;
const goto=i=>{pT=clamp(Math.round(i));};
api.goto=goto;api.step=d=>goto(Math.round(pT)+d);api.repaint=()=>poolSlots.forEach(s=>s.i=-1);
addEventListener('wheel',e=>{e.preventDefault();const now=performance.now();if(now-accT>250)acc=0;accT=now;let d=e.deltaY||e.deltaX;if(e.deltaMode===1)d*=33;acc+=d;
 if(Math.abs(acc)>50&&now-lastStep>520){api.step(acc>0?1:-1);acc=0;lastStep=now;}},{passive:false});
addEventListener('keydown',e=>{const k=e.key;if(k==='ArrowRight'||k==='ArrowDown'||k==='PageDown'||k===' '){e.preventDefault();api.step(1);}else if(k==='ArrowLeft'||k==='ArrowUp'||k==='PageUp'){e.preventDefault();api.step(-1);}else if(k==='Home')goto(0);else if(k==='End')goto(NS-1);});
const ray=new THREE.Raycaster(),mp=new THREE.Vector2(9,9),tip=$('#tip');let hovLink=null;
function pickAt(e){mp.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mp,cam);
 const open=cards.filter(c=>c.visible&&c.userData.k>.7);const ic=ray.intersectObjects(open,false)[0],it=ray.intersectObjects(click,true)[0];
 if(ic&&(!it||ic.distance<it.distance)){const sl=poolSlots.find(s=>s.i===ic.object.userData.i);if(sl){const px=ic.uv.x*sl.cv.width,py=(1-ic.uv.y)*sl.cv.height,k=sl.rects.findIndex(r=>px>=r.x&&px<=r.x+r.w&&py>=r.y&&py<=r.y+r.h);return {slot:sl,k,url:k>=0?sl.rects[k].url:null,card:true};}return {card:true};}
 if(it){let o=it.object;while(o&&o.userData.go===undefined)o=o.parent;return o?{stop:o.userData.go}:null;}return null;}
host.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,p0:Math.round(pT),mv:false,pp:pT};});
addEventListener('pointermove',e=>{if(drag&&e.buttons!==0||drag&&e.pointerType==='touch'){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.mv&&Math.hypot(dx,dy)>9)drag.mv=true;if(drag.mv){const d=Math.abs(dx)>Math.abs(dy)?dx:dy;pT=clamp(drag.p0-d/300);host.style.cursor='grabbing';}return;}
 if(e.target!==host.querySelector('canvas'))return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(e.pointerType==='touch')return;
 const h=pickAt(e);let tx='',cur_='';if(h&&h.url){tx='abrir ↗ '+h.url.replace('https://','');cur_='pointer';}else if(h&&h.stop!==undefined&&h.stop!==cur){tx=pad(h.stop+1)+' · '+STOPS[h.stop].t+' — ir até lá';cur_='pointer';}
 host.style.cursor=cur_;tip.style.opacity=tx?1:0;if(tx)tip.textContent=tx;tip.style.left=(e.clientX+14)+'px';tip.style.top=(e.clientY+16)+'px';
 const sl=h&&h.slot;poolSlots.forEach(s=>{const nh=(s===sl)?h.k:-1;if(s.hov!==nh){s.hov=nh;if(s.i>=0)paintCard(s,s.i);}});});
addEventListener('pointerup',e=>{if(!drag)return;const d=drag;drag=null;host.style.cursor='';
 if(d.mv){const dl=pT-d.p0;goto(d.p0+(Math.abs(dl)>.12?Math.sign(dl):0));return;}
 if(e.target!==host.querySelector('canvas'))return;const h=pickAt(e);if(!h)return;if(h.url)window.open(h.url,'_blank','noopener');else if(h.stop!==undefined)goto(h.stop);});
// ---- laço ----
let mx=0,my=0,smx=0,smy=0;const ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,3),sm=t=>t<0?0:t>1?1:t*t*(3-2*t);
const clk=new THREE.Clock();let last=0,uiShown=false;
function size(){const w=innerWidth,h=innerHeight,np=w/h<.95;r.setPixelRatio(Math.min(devicePixelRatio,w<820?1.5:1.75));r.setSize(w,h);cam.aspect=w/h;cam.fov=np?58:50;cam.updateProjectionMatrix();
 if(np!==port||!camC){port=np;setMode();}buildPath();}
size();addEventListener('resize',size);setCur(cur);
const tmpP=V(),tmpL=V(),qa=new THREE.Quaternion();
(function tick(){requestAnimationFrame(tick);
 const t=clk.getElapsedTime(),dt=Math.min(.1,t-last);last=t;const ta=ready?(reduce?60:t-t0):-1;U.uT.value=ta;
 roofM.opacity=Math.min(.14,Math.max(0,(ta-6)*.08));
 if(ta>6.5)pulses.forEach(q=>{q.visible=true;const u=q.userData;u.t+=u.sp*dt;if(u.t>1){u.t=0;u.l=lines[Math.floor(Math.random()*lines.length)];}q.position.lerpVectors(u.l[0],u.l[1],u.t);});
 sprites.forEach(s=>{const u=s.userData;s.position.y=u.y0+Math.sin(t*u.sp+u.ph)*.8;});
 p+=(pT-p)*(1-Math.exp(-dt*(drag&&drag.mv?16:2.6)));if(reduce)p=pT;
 const ci=Math.round(p);if(ci!==cur){cur=ci;setCur(cur);}
 const gate=ready?sm((ta-4.2)/1):0;
 // pool de texturas: só os cards perto da câmera têm textura
 poolSlots.forEach(s=>{if(s.i>=0&&Math.abs(p-s.i)>.9){cards[s.i].userData.cm.map=null;cards[s.i].userData.cm.needsUpdate=true;s.i=-1;}});
 cards.forEach((cd,i)=>{const u=cd.userData,d=Math.abs(p-i),k=sm((.58-d)/.3)*gate;u.k=k;
  if(d<.75){let sl=poolSlots.find(s=>s.i===i);if(!sl){sl=poolSlots.find(s=>s.i<0);if(sl){sl.hov=-1;paintCard(sl,i);u.cm.map=sl.tex;u.cm.needsUpdate=true;}}}
  const sl=poolSlots.find(s=>s.i===i);cd.visible=k>.01&&!!sl;if(!cd.visible){u.beam.visible=false;return;}
  const S=STOPS[i],P=u.P,c=CARD(),top=V(P.x,3.5,P.z),sx=ease(k/.6),sy=ease((k-.25)/.75)+.03;
  cd.position.lerpVectors(top,S.K,ease(k));cd.rotation.y=P.f>0?Math.PI:0;cd.scale.set(Math.max(.02,sx),Math.max(.02,sy),1);u.cm.opacity=Math.min(1,k*1.4);u.fr.material.opacity=Math.min(1,k*1.4);
  u.beam.visible=true;const pa=u.beam.geometry.attributes.position;pa.setXYZ(0,P.x,3.5,P.z);pa.setXYZ(1,cd.position.x-P.w*c.w/2*sx,cd.position.y,cd.position.z);pa.needsUpdate=true;u.beam.material.opacity=.8*k;});
 tot.forEach((g,i)=>{const u=g.userData,k=ease((ta-3.6-i*.07)/.7),d=Math.abs(p-i),on=d<.5;g.scale.setScalar(Math.max(.001,k));g.visible=k>0;
  const q=u.sc3,sp=q.userData.sp;q.rotation.y=sp.sway?Math.sin(t*.6+i)*.5:t*.7+i;q.position.y=3.5+Math.sin(t*1.6+i)*.1+(sp.y?0:0);
  if(sp.gear){sp.gear[0].rotation.z=t*.6;sp.gear[1].rotation.z=-t*.6*1.7+.13;}
  if(sp.rings)sp.rings.forEach((m,j)=>{const f=((t*.5+j/3)%1);m.scale.setScalar(.4+f*1.6);m.material.opacity=1-f;m.material.transparent=true;});
  u.ringM.emissive.setHex(on?AM:0x2f7bff);u.ringM.color.setHex(on?AM:0x2f7bff);u.ringM.emissiveIntensity=1+Math.sin(t*3+i)*.3;
  u.lb.material.opacity=1-cards[i].userData.k*.9;});
 chev.material.opacity=.3+.25*Math.sin(t*3);
 smx+=(mx-smx)*.05;smy+=(my-smy)*.05;
 const pc=clamp(p),tn=pc/(NS-1),i0=Math.min(NS-2,Math.floor(pc));camC.getPoint(tn,tmpP);camL.getPoint(tn,tmpL);qa.slerpQuaternions(camQ[i0],camQ[i0+1],sm(pc-i0));
 const b=1-ease(ta/5.2);if(ta<0||!ready){tmpP.y+=40;tmpP.z-=30;}else{tmpP.y+=30*b;tmpP.z-=26*b;tmpP.x+=14*b;}
 const mv=Math.min(1,Math.abs(pT-p)*3);cam.position.set(tmpP.x+smx*.5,tmpP.y-smy*.3+Math.sin(t*5)*.03*mv,tmpP.z);if(b>.001||ta<0)cam.lookAt(tmpL);else cam.quaternion.copy(qa);
 r.render(sc,cam);})();
}
