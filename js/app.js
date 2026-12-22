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
// ===== tópicos =====
const FACO=[['🔗','Integração SAP','Conexões bidirecionais entre o SAP e os sistemas de projeto e produção (Tekla, SDS, TecnoMetal) com RFC e SAPFEWSELib. ABAP: programas, relatórios e módulos de função.'],['🏗️','Modelagem paramétrica','Motores que lançam e calculam galpões, pórticos, terças e treliças, com desenho em DXF e exportação IFC.'],['⚙️','CAM e fabricação','Leitura e visualização 3D de arquivos CNC/NC1 de perfis, furos e contornos, para ligar o projeto ao chão de fábrica.'],['🖥️','Desktop','Plataformas de gestão em C#/.NET (WPF, WinForms): orçamento, planejamento de produção, propostas e notas fiscais.'],['🌐','Web e mobile','ASP.NET, JavaScript, React e React Native, APIs REST em .NET Core e editor de IFC na web.'],['🗄️','Dados','Modelagem e administração de MySQL e Oracle, SQLite, MongoDB e integrações com DBF.'],['🤖','IA e automação','Motor de IA com ponte MCP para modelos GPT e Gemini dentro dos sistemas, e automações de rotina.'],['🛠️','Infraestrutura','Servidores Windows com IIS e Linux com nginx, painel de controle próprio e serviços automatizados.']];
const STACK=[['Linguagens','C#,VB,C++,ABAP,JavaScript,TypeScript,Python,PHP,SQL,PowerShell,AutoLISP,Assembly (MASM)'],['Plataformas','.NET Framework / .NET 8+,WPF,WinForms,ASP.NET,React,React Native,Firebase,OpenCV,MCP / LLMs,REST APIs'],['SAP, CAD e CAM','SAP ABAP,RFC,SAP GUI Scripting,Navisworks,Tekla,AutoCAD,SDS,MBS,Siemens NX,IFC,NC1 / CAM,Helix Toolkit,Clipper2,DXF'],['Dados e infraestrutura','MySQL,Oracle,SQLite,MongoDB,IIS,Linux,nginx,Git']];
const nStack=()=>STACK.reduce((a,g)=>a+g[1].split(',').length,0);
const T=[
{id:'sobre',t:'Sobre',s:()=>'+'+anos(COD)+' anos de código',sub:'Entusiasta da computação, de projetista de estruturas metálicas a desenvolvedor.',h:()=>`
<div class="sg"><div><b>${anos(MED)}+</b><small>anos de Medabil</small></div><div><b>${anos(COD)}+</b><small>anos escrevendo código</small></div><div><b>ABAP</b><small>SAP certificado</small></div><div><b>C#</b><small>.NET desktop e web</small></div></div>
<p>Sou apaixonado por computação desde cedo: comecei a programar aos 15 anos e já são mais de ${anos(COD)} anos de experiência. Em 2008 entrei na Medabil modelando prédios em estrutura metálica e, em 2013, migrei para o desenvolvimento, levando comigo o conhecimento do processo real, da modelagem à fabricação.</p>
<p>Hoje crio sistemas desktop, web e mobile, integro o ERP SAP a vários sistemas e desenvolvo motores de modelagem, cálculo e automação para a engenharia ficar mais rápida, padronizada e confiável.</p>
<div class="lg"><small>Onde construí minha trajetória</small><span><img src="img/medabil.png" alt="Medabil"></span><span><img src="img/atitus.svg" alt="Atitus"></span><span><img src="img/sap.svg" alt="SAP"></span></div>`},
{id:'faco',t:'O que faço',s:()=>FACO.length+' frentes de trabalho',sub:'Do chão de fábrica ao ERP.',h:()=>`<div class="fc">${FACO.map(f=>`<div><h3><i>${f[0]}</i>${f[1]}</h3><p>${f[2]}</p></div>`).join('')}</div>`},
{id:'projetos',t:'Projetos',s:()=>REPOS.length?REPOS.length+' repositórios no GitHub':'repositórios no GitHub',sub:'Tudo o que mantenho no GitHub, do motor de cálculo ao painel do servidor.',h:()=>{const s=repoStats();return `
<div class="sg"><div><b id="rn">${s.n}</b><small>repositórios${s.desde?' desde '+s.desde:''}</small></div><div><b>${s.langs.length}</b><small>linguagens</small></div><div><b>${s.ativos}</b><small>ativos nos últimos 30 dias</small></div><div><b>${s.pub}</b><small>públicos (os demais são privados)</small></div></div>
<p>Arquitetura geral, como é hoje: uma <b>base comum</b> .NET sustenta as bibliotecas de <b>geometria e IFC</b>; sobre elas rodam os motores de <b>modelagem</b> (galpões e treliças) e de <b>CAM</b>; as <b>integrações com o SAP</b> ligam projeto, fábrica e ERP; e no topo ficam os sistemas de <b>gestão</b>, <b>web e mobile</b>.</p>
<div class="fl mono"><span>BASE</span>›<span>GEOMETRIA / IFC</span>›<span>MODELAGEM · CAM</span>›<span>SAP</span>›<span>GESTÃO · WEB</span></div>
<input class="rs" id="rq" type="search" placeholder="Buscar projeto (ex.: SAP, Medajoist, IFC)…" autocomplete="off"><div id="rl"></div>`;},after:p=>reposUI(p)},
{id:'trajetoria',t:'Trajetória',s:()=>anos(MED)+' anos de Medabil',sub:'Da curiosidade aos 15 anos a uma carreira inteira na Medabil.',h:()=>`<div class="tl">
<div class="it"><div class="dt mono">${mesAno(DEV)} – atual · ${dur(DEV)}</div><h3>Desenvolvedor de Software · Medabil</h3><p>Concebo, desenvolvo e implanto soluções para a indústria, trabalhando com todas as áreas da empresa e treinando os usuários.</p><ul><li>Automação de projetos, cálculo estrutural e programas de CNC</li><li>Integração SAP e desenvolvimento ABAP</li><li>Sistemas desktop, web e mobile, APIs e bancos de dados</li><li>Estudos de viabilidade de softwares de mercado</li></ul></div>
<div class="it"><div class="dt mono">${mesAno(MED)} – ${mesAno(DEV)} · ${dur(MED,DEV)}</div><h3>Projetista Estrutural · Medabil</h3><p>Modelagem de projetos de edifícios em estruturas metálicas.</p></div>
<div class="it"><div class="dt mono">desde os 15 anos · +${anos(COD)} anos</div><h3>Entusiasta da computação</h3><p>Comecei a programar cedo, por curiosidade e gosto por resolver problemas. De Assembly e C++ a C#/.NET, web, mobile, IoT e IA.</p></div></div>`},
{id:'stack',t:'Stack',s:()=>nStack()+' tecnologias',sub:'O que uso no dia a dia.',h:()=>STACK.map(g=>`<div class="grp"><h4>${g[0]}</h4><div class="chips">${g[1].split(',').map(c=>`<span class="chip">${esc(c)}</span>`).join('')}</div></div>`).join('')},
{id:'contato',t:'Contato',s:()=>'vamos conversar?',sub:'Aberto a conversar sobre automação de engenharia, integração com SAP e desenvolvimento de sistemas.',h:()=>`<p>Se você tem um processo manual de engenharia que merece virar software, ou precisa ligar o SAP aos sistemas de projeto, me chame.</p><div class="btns"><a class="btn p" href="https://br.linkedin.com/in/xaotix" target="_blank" rel="noopener">LinkedIn</a><a class="btn" href="https://github.com/xaotix" target="_blank" rel="noopener">GitHub</a></div>`}];
const N=T.length,pad=n=>String(n).padStart(2,'0');
// ===== projetos: arquitetura por módulo (o que não está listado cai em "Laboratório e outros", sem precisar editar) =====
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
function reposUI(p){const q=p.querySelector('#rq'),box=p.querySelector('#rl');if(!q)return;
 const draw=()=>{const k=RS.q.toLowerCase(),used=new Set(),by={};
  const mods=MODS.map(m=>[m[0],m[1],m[2].split(',').map(n=>{const r=REPOS.find(x=>x.n.toLowerCase()===n.toLowerCase());if(r)used.add(r.n);return r;}).filter(Boolean)]);
  const rest=REPOS.filter(r=>!used.has(r.n));if(rest.length)mods.push([LAB,'Estudos, exemplos de padrões de projeto, React Native, IoT, OpenCV, Assembly e projetos pessoais.',rest]);
  box.innerHTML=mods.map(m=>{const list=m[2].filter(r=>!k||(r.n+' '+r.l+' '+m[0]).toLowerCase().includes(k));if(!list.length)return '';
   return `<div class="md"><h3>${esc(m[0])} <small class="mono">${m[2].length}</small></h3><p>${esc(m[1])}</p><div class="chips">${list.sort((a,b)=>b.p.localeCompare(a.p)).map(r=>{const c=LC[r.l]||'#6d84a3',t=esc((r.l||'—')+' · atualizado '+rel(r.p)),i=`<span class="dot" style="background:${c}"></span>${esc(r.n)}`;
    return r.v?`<span class="chip" title="${t}">${i}</span>`:`<a class="chip" title="${t}" href="https://github.com/xaotix/${encodeURIComponent(r.n)}" target="_blank" rel="noopener">${i} ↗</a>`;}).join('')}</div></div>`;}).join('')||'<p>Nenhum projeto encontrado.</p>';};
 q.value=RS.q;q.oninput=()=>{RS.q=q.value;draw();};draw();}
// ===== interface: painel, índice, introdução =====
let cur=-1,onGo=()=>{};
const panel=$('#panel'),idx=$('#idx');
idx.innerHTML='<h5>ÍNDICE</h5>'+[['Início',-1],...T.map((t,i)=>[t.t,i])].map((x,k)=>`<button class="ix" style="--k:${k}" data-i="${x[1]}" title="${x[0]}"><span>${x[0]}</span><i>${pad(x[1]+1)}</i></button>`).join('');
idx.onclick=e=>{const b=e.target.closest('.ix');if(b)go(+b.dataset.i);};
function stats(){$('#stats').innerHTML=`<div><b>${anos(MED)}+</b><small>anos de Medabil</small></div><div><b>${anos(COD)}+</b><small>anos de código</small></div><div><b>${REPOS.length||'100+'}</b><small>repositórios</small></div><div><b>ABAP · C#</b><small>SAP e .NET</small></div>`;}
function renderPanel(){if(cur<0){panel.hidden=true;return;}
 const t=T[cur],pv=T[(cur+N-1)%N],nx=T[(cur+1)%N];
 panel.hidden=false;panel.style.animation='none';panel.offsetWidth;panel.style.animation='';
 panel.innerHTML=`<div class="ph mono"><span>SETOR ${pad(cur+1)} / ${pad(N)}</span><button class="x" aria-label="Fechar" data-a="x">✕</button></div><div class="pt"><h2>${t.t}</h2><p>${t.sub}</p></div><div class="pb">${t.h()}</div>
 <div class="pf"><button data-a="p">◀ <b>${pv.t}</b></button><div class="dots">${T.map((x,i)=>`<button data-a="g" data-i="${i}" class="${i===cur?'on':''}">${i+1}</button>`).join('')}</div><button data-a="n"><b>${nx.t}</b> ▶</button></div>`;
 if(t.after)t.after(panel);}
panel.onclick=e=>{const b=e.target.closest('button[data-a]');if(!b)return;const a=b.dataset.a;if(a==='x')go(-1);else if(a==='p')go((cur+N-1)%N);else if(a==='n')go((cur+1)%N);else if(a==='g')go(+b.dataset.i);};
function go(i){cur=i;document.body.classList.toggle('open',i>=0);idx.querySelectorAll('.ix').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
 history.replaceState(null,'',i<0?location.pathname:'#'+T[i].id);renderPanel();onGo(i);}
$('#start').onclick=()=>go(0);
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
 if(e.key==='ArrowRight')go(cur<0?0:(cur+1)%N);else if(e.key==='ArrowLeft')go(cur<0?N-1:(cur+N-1)%N);else if(e.key==='Escape')go(-1);});
addEventListener('hashchange',()=>{const i=T.findIndex(t=>'#'+t.id===location.hash);if(i!==cur&&(i>=0||!location.hash))go(i);});
stats();
fetch('repos.json').then(r=>r.json()).then(j=>{REPOS=j;refresh();}).catch(()=>{}).then(live);
// atualização ao vivo dos repositórios públicos (novos repos e datas), sem precisar republicar
function live(){fetch('https://api.github.com/users/xaotix/repos?per_page=100&sort=pushed').then(r=>r.ok?r.json():[]).then(a=>{let ch=false;
 a.forEach(g=>{if(g.fork)return;const o={n:g.name,d:g.description||'',l:g.language||'',c:g.created_at.slice(0,10),p:g.pushed_at.slice(0,10),v:0,f:0,s:g.stargazers_count},i=REPOS.findIndex(r=>r.n===g.name);
  if(i<0){REPOS.push(o);ch=true;}else if(REPOS[i].p<o.p||REPOS[i].v){Object.assign(REPOS[i],o);ch=true;}});if(ch)refresh();}).catch(()=>{});}
function refresh(){stats();if(cur===2){const l=panel.querySelector('#rl');if(l)renderPanelKeep();}redrawPanels();}
function renderPanelKeep(){const sc=panel.querySelector('.pb').scrollTop;renderPanel();panel.querySelector('.pb').scrollTop=sc;}
let redrawPanels=()=>{};
// ===== 3D =====
const host=$('#bg3d');let gl=null;
try{gl=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});}catch(e){}
if(!gl){$('#load').textContent='WebGL indisponível: use o índice para ler os tópicos.';document.body.classList.add('no3d');}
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
 return new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,opacity:op,depthWrite:false}));}
const GL=['</>','{ }','0x1F','=>','SAP','C#','IFC','()','&&','01','#','ABAP','RFC'],sprites=[];
for(let i=0;i<44;i++){const s=txtSprite(GL[i%GL.length],i%3?'#7db4ff':'#ffffff',128,64,'bold 34px ui-monospace,Consolas,monospace',.45);
 s.position.set((Math.random()-.5)*58,6+Math.random()*4,(Math.random()-.5)*58);s.scale.set(1.8,.9,1);
 s.userData={y0:s.position.y,ph:Math.random()*6.28,sp:.2+Math.random()*.5};root.add(s);sprites.push(s);}
// ---- totens: um por tópico, em anel no piso do galpão ----
const R=15,tot=[],click=[];
const emi=(c,i=.8)=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i,metalness:.3,roughness:.35});
const ctex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;};
const hz=ctex(256,32,(x,w,h)=>{x.fillStyle='#ffb703';x.fillRect(0,0,w,h);x.fillStyle='#10151c';for(let i=-32;i<w+32;i+=32){x.beginPath();x.moveTo(i,h);x.lineTo(i+16,h);x.lineTo(i+32,0);x.lineTo(i+16,0);x.fill();}});
const ib=(()=>{const sh=new THREE.Shape(),d=.9,b=.62,tf=.1,tw=.08;[[-b/2,-d/2],[b/2,-d/2],[b/2,-d/2+tf],[tw/2,-d/2+tf],[tw/2,d/2-tf],[b/2,d/2-tf],[b/2,d/2],[-b/2,d/2],[-b/2,d/2-tf],[-tw/2,d/2-tf],[-tw/2,-d/2+tf],[-b/2,-d/2+tf]].forEach((p,i)=>i?sh.lineTo(...p):sh.moveTo(...p));
 const g=new THREE.ExtrudeGeometry(sh,{depth:3.4,bevelEnabled:false});g.rotateX(-Math.PI/2);return g;})();
const bx=new THREE.BoxGeometry(1,1,1),bolt=new THREE.CylinderGeometry(.09,.09,.08,6);
function drawPanel(o,i,hot){const x=o.ctx,w=640,h=400,cc=24;
 x.clearRect(0,0,w,h);const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#08111f');g.addColorStop(1,hot?'#14305e':'#0b1d3a');
 x.beginPath();x.moveTo(cc,0);x.lineTo(w,0);x.lineTo(w,h-cc);x.lineTo(w-cc,h);x.lineTo(0,h);x.lineTo(0,cc);x.closePath();x.fillStyle=g;x.fill();x.lineWidth=6;x.strokeStyle=hot?'#ffb703':'#3b82f6';x.stroke();
 x.fillStyle='rgba(120,170,255,.07)';for(let y=0;y<h;y+=6)x.fillRect(0,y,w,2);
 x.fillStyle='#ffb703';x.fillRect(0,0,w,14);x.fillStyle='#10151c';for(let k=0;k<w;k+=40){x.beginPath();x.moveTo(k+20,0);x.lineTo(k+34,0);x.lineTo(k+14,14);x.lineTo(k,14);x.fill();}
 x.textBaseline='alphabetic';x.fillStyle='#ffb703';x.font='bold 30px ui-monospace,Consolas,monospace';x.fillText('SETOR '+pad(i+1),34,70);
 x.fillStyle='#fff';let fs=96;const f=s=>'800 '+s+'px Inter,system-ui,sans-serif';x.font=f(fs);while(x.measureText(T[i].t).width>w-70&&fs>40){fs-=4;x.font=f(fs);}
 x.fillText(T[i].t,34,200);x.fillStyle='#9cc4ff';x.font='30px ui-monospace,Consolas,monospace';
 let s=T[i].s();while(x.measureText(s).width>w-70&&s.length>6)s=s.slice(0,-2);x.fillText('> '+s,34,262);
 x.fillStyle=hot?'#ffb703':'#3b82f6';x.font='bold 24px ui-monospace,Consolas,monospace';x.fillText('TOQUE PARA ABRIR  ▸',34,358);
 x.fillStyle='#fff';x.font='bold 120px ui-monospace,Consolas,monospace';x.globalAlpha=.08;x.textAlign='right';x.fillText(pad(i+1),w-24,h-26);x.textAlign='left';x.globalAlpha=1;
 o.tex.needsUpdate=true;}
function totem(i){const th=i/N*Math.PI*2,x=Math.sin(th)*R,z=Math.cos(th)*R,g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.atan2(-x,-z);
 const dk=M(0x0e1520,.5,.5);
 const base=new THREE.Mesh(bx,dk);base.scale.set(2.8,.28,2.8);base.position.y=.14;g.add(base);
 const hs=new THREE.MeshBasicMaterial({map:hz});const front=new THREE.Mesh(new THREE.PlaneGeometry(2.8,.28),hs);front.position.set(0,.14,1.41);g.add(front);
 [[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([a,b])=>{const bt=new THREE.Mesh(bolt,M(0xdfe9f7,.8,.3));bt.position.set(a*1.15,.3,b*1.15);g.add(bt);});
 const col=new THREE.Mesh(ib,M(0x8ea6c6,.7,.35));col.position.y=.28;g.add(col);
 [-.2,.2].forEach(s=>{const br=new THREE.Mesh(bx,M(0x2f7bff,.5,.4));br.scale.set(.06,1.5,.06);br.position.set(0,.9,s*3);br.rotation.x=s*-.6;g.add(br);br.visible=false;});
 const ar=new THREE.Mesh(bx,M(0x2f7bff,.5,.4));ar.scale.set(.2,.2,1.1);ar.position.set(0,3.4,.3);g.add(ar);
 const tex=ctex(640,400,()=>{});const o={ctx:tex.image.getContext('2d'),tex};
 const pm=new THREE.MeshBasicMaterial({map:tex,transparent:true,toneMapped:false,side:THREE.FrontSide});
 const pl=new THREE.Mesh(new THREE.PlaneGeometry(3.6,2.25),pm);pl.position.set(0,4.7,.86);g.add(pl);
 const pl2=pl.clone();pl2.rotation.y=Math.PI;pl2.position.z=.84;g.add(pl2);
 const fr=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.7,2.35,.12)),new THREE.LineBasicMaterial({color:AM}));fr.position.set(0,4.7,.85);g.add(fr);
 [-1.85,1.85].forEach(s=>{const a=new THREE.Mesh(bx,M(0x8ea6c6,.7,.35));a.scale.set(.1,2.4,.1);a.position.set(s,4.7,.85);g.add(a);});
 const ringM=emi(BLU,1.2),ring=new THREE.Mesh(new THREE.TorusGeometry(2.1,.05,8,48),ringM);ring.rotation.x=Math.PI/2;ring.position.y=.05;g.add(ring);
 const bc=new THREE.Mesh(new THREE.OctahedronGeometry(.28),emi(AM,1));bc.position.y=6.3;g.add(bc);
 const hit=new THREE.Mesh(bx,new THREE.MeshBasicMaterial({visible:false}));hit.scale.set(4,6.6,2.4);hit.position.set(0,3.3,.6);g.add(hit);
 g.userData={go:i,ringM,bc,o,x,z,th};g.scale.setScalar(.001);root.add(g);tot.push(g);click.push(g);drawPanel(o,i,false);return g;}
for(let i=0;i<N;i++)totem(i);
document.fonts&&document.fonts.ready.then(()=>tot.forEach((t,i)=>drawPanel(t.userData.o,i,false)));
redrawPanels=()=>tot.forEach((t,i)=>drawPanel(t.userData.o,i,hovI===i||cur===i));
// ---- trilhos no piso: anel + raios + emblema central ----
const path=new THREE.Mesh(new THREE.TorusGeometry(R,.07,6,160),emi(BLU,.9));path.rotation.x=Math.PI/2;path.position.y=.05;root.add(path);
const path2=new THREE.Mesh(new THREE.TorusGeometry(R,.5,2,160),new THREE.MeshBasicMaterial({map:hz,transparent:true,opacity:.18}));path2.rotation.x=Math.PI/2;path2.position.y=.03;root.add(path2);
const sp=[];tot.forEach(t=>sp.push(V(0,.05,0),V(t.userData.x*.8,.05,t.userData.z*.8)));
root.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(sp),new THREE.LineBasicMaterial({color:BLU,transparent:true,opacity:.35})));
const hub=new THREE.Mesh(new THREE.TorusGeometry(2.6,.08,8,60),emi(AM,.9));hub.rotation.x=Math.PI/2;hub.position.y=.08;root.add(hub);
const hubIm=new THREE.Mesh(new THREE.CircleGeometry(2.5,40),new THREE.MeshBasicMaterial({map:ctex(256,256,(x,w)=>{x.fillStyle='#08111f';x.fillRect(0,0,w,w);x.fillStyle='#fff';x.font='800 78px Inter,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('DLM',w/2,w/2-14);x.fillStyle='#ffb703';x.font='bold 24px ui-monospace,monospace';x.fillText('SOFTWARE',w/2,w/2+42);})}));hubIm.rotation.x=-Math.PI/2;hubIm.position.y=.07;root.add(hubIm);
// ---- setas de navegação entre totens (anterior / próximo) ----
const AS=new THREE.Shape();[[0,-.4],[1,-.4],[1,-.85],[2.1,0],[1,.85],[1,.4],[0,.4]].forEach((p,i)=>i?AS.lineTo(...p):AS.moveTo(...p));
const AG=new THREE.ExtrudeGeometry(AS,{depth:.3,bevelEnabled:false});AG.translate(-1.05,0,-.15);
const arrows=[];
function arrow(from,to,dir){const th=tot[from].userData.th+dir*.25,g=new THREE.Group(),x=Math.sin(th)*R,z=Math.cos(th)*R;
 g.position.set(x,1.7,z);g.rotation.y=Math.atan2(-x,-z);
 const m=new THREE.Mesh(AG,emi(AM,.85));m.scale.set(-dir*.8,.8,.8);g.add(m);
 const e=new THREE.LineSegments(new THREE.EdgesGeometry(AG),new THREE.LineBasicMaterial({color:0xffffff}));e.scale.copy(m.scale);g.add(e);
 const lb=txtSprite(dir>0?T[to].t+' ›':'‹ '+T[to].t,'#ffffff',320,64,'bold 34px ui-monospace,Consolas,monospace');lb.scale.set(3.2,.64,1);lb.position.y=.85;g.add(lb);
 const hit=new THREE.Mesh(bx,new THREE.MeshBasicMaterial({visible:false}));hit.scale.set(3.4,2.2,1.2);g.add(hit);
 g.userData={go:to,m,y0:1.7,ph:from*1.3+dir};root.add(g);arrows.push(g);click.push(g);}
for(let i=0;i<N;i++){arrow(i,(i+1)%N,1);arrow(i,(i+N-1)%N,-1);}
// ---- câmera ----
const cp=V(60,30,60),ct=V(0,3,0),tp=V(),tt=V();let sx=0,sy=0,mx=0,my=0,smx=0,smy=0;
function target(t){
 if(cur<0){const a=reduce?.7:t*.07+.7,Rr=mob()?66:44,h=mob()?32:22;tp.set(Math.sin(a)*Rr,h,Math.cos(a)*Rr);tt.set(0,3,0);return;}
 const T0=tot[cur].userData,d=V(-T0.x,0,-T0.z).normalize(),pp=V(-d.z,0,d.x),port=cam.aspect<.85,D=port?12.5:8.4;
 tp.set(T0.x,2.7,T0.z).addScaledVector(d,D).addScaledVector(pp,port?1.4:2.2);tt.set(T0.x,3.9,T0.z);}
// ---- interação (toque/clique/hover) ----
const ray=new THREE.Raycaster(),mp=new THREE.Vector2(9,9),tip=$('#tip');let hovI=-1,dn=null;
function pick(e){mp.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mp,cam);
 const it=ray.intersectObjects(click,true)[0];if(!it)return -1;let o=it.object;while(o&&o.userData.go===undefined)o=o.parent;return o?o.userData.go:-1;}
host.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY];});
host.addEventListener('pointerup',e=>{if(!dn)return;const m=Math.hypot(e.clientX-dn[0],e.clientY-dn[1]);dn=null;if(m>10)return;const i=pick(e);if(i>=0)go(i);});
host.addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(e.pointerType==='touch')return;
 const i=pick(e);if(i!==hovI){hovI=i;host.style.cursor=i>=0?'pointer':'';tip.style.opacity=i>=0?1:0;if(i>=0)tip.textContent=pad(i+1)+' · '+T[i].t+'  — clique para abrir';redrawPanels();}
 tip.style.left=(e.clientX+14)+'px';tip.style.top=(e.clientY+14)+'px';});
host.addEventListener('pointerleave',()=>{hovI=-1;tip.style.opacity=0;});
onGo=()=>redrawPanels();
// ---- laço ----
function size(){const w=innerWidth,h=innerHeight;r.setPixelRatio(Math.min(devicePixelRatio,mob()?1.5:1.75));r.setSize(w,h);cam.aspect=w/h;cam.fov=mob()?58:50;cam.updateProjectionMatrix();}
addEventListener('resize',size);size();
const ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,3);const clk=new THREE.Clock();let last=0;
(function tick(){requestAnimationFrame(tick);
 const t=clk.getElapsedTime(),dt=Math.min(.1,t-last);last=t;const ta=ready?(reduce?60:t-t0):-1;U.uT.value=ta;
 roofM.opacity=Math.min(.14,Math.max(0,(ta-6)*.08));
 if(ta>6.5)pulses.forEach(p=>{p.visible=true;const u=p.userData;u.t+=u.sp*dt;if(u.t>1){u.t=0;u.l=lines[Math.floor(Math.random()*lines.length)];}p.position.lerpVectors(u.l[0],u.l[1],u.t);});
 sprites.forEach(s=>{const u=s.userData;s.position.y=u.y0+Math.sin(t*u.sp+u.ph)*.8;});
 tot.forEach((g,i)=>{const u=g.userData,k=ease((ta-4.6-i*.35)/.7),on=cur===i||hovI===i;g.scale.setScalar(Math.max(.001,k*(on?1.04:1)));g.visible=k>0;
  u.bc.rotation.y=t*(on?3:1.2);u.bc.position.y=6.3+Math.sin(t*2+i)*.12;u.ringM.emissive.setHex(on?AM:BLU);u.ringM.color.setHex(on?AM:BLU);u.ringM.emissiveIntensity=1+Math.sin(t*3+i)*.3;});
 arrows.forEach(a=>{const u=a.userData,k=ease((ta-5.6)/.7);a.visible=k>0;a.scale.setScalar(Math.max(.001,k)*(hovI===u.go?1.12:1));a.position.y=u.y0+Math.sin(t*2+u.ph)*.14;});
 hub.rotation.z=t*.3;
 smx+=(mx-smx)*.05;smy+=(my-smy)*.05;
 target(t);const k=1-Math.exp(-dt*(reduce?30:2.4));cp.lerp(tp,k);ct.lerp(tt,k);
 cam.position.copy(cp).add(V(smx*1.4,-smy*1,0));cam.lookAt(ct);
 // desloca a cena para o lado livre da tela (painel à esquerda no desktop; folha inferior no celular)
 const m=mob(),vx=m?0:(document.body.classList.contains('open')?-.13:-.15),vy=m?(cur>=0?.25:.2):0;
 sx+=(vx-sx)*.08;sy+=(vy-sy)*.08;cam.setViewOffset(innerWidth,innerHeight,sx*innerWidth,sy*innerHeight,innerWidth,innerHeight);
 r.render(sc,cam);})();
}
// abre direto no tópico do endereço (#projetos etc.)
{const i=T.findIndex(t=>'#'+t.id===location.hash);if(i>=0)setTimeout(()=>go(i),50);}
