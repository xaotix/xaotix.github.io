const pad=n=>String(n).padStart(2,'0');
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
// ===== soluções: o que foi construído de ponta a ponta e quais repositórios compõem cada uma =====
const SOL=[
['Fundação .NET','Núcleo compartilhado por todos os sistemas: acesso a bancos (MySQL, Oracle, SQLite, DBF), CRUD genérico, codificação, registro de logs, extensões e componentes WPF (grades, ícones e gráficos).','Cada aplicação referencia estas bibliotecas em vez de copiar código. Uma correção no núcleo chega a todo o ecossistema de uma vez.','DLM,DLM.core,DLM.DB,DLM.dbase,DLM.Dbases.Backup,DLM.encoder,DLM.Key,DLM.Extensions,DLM.DatagridExtensions,DLM.excel,DLM.Icones,DLM.LiveCharts,DLM.wpf,DLLS,_Raiz_Global,Excel'],
['Geometria, IFC e DXF','Bibliotecas que geram e leem os formatos da engenharia: motor IFC2X3 centralizado, desenho DXF 2D e 3D, operações geométricas com Clipper2 e um controle único de pré-visualização para modelos 3D, PDF e outros arquivos.','O visualizador e editor BIM (IFC e DWG) e a camada web em .NET 8 reaproveitam o mesmo código, então um modelo abre igual no desktop e no navegador.','DLM.IFCEngine,DLM.NetDxf,DLM.Geometrics,DLM.Clipper2Lib,DLM.Preview,DLM.Helix,IfcMerge,BIM.Engine,DLM.Web,DLM.viewer.web,DLM.WebAIP-SQLite'],
['Modelagem de galpões','Sistema paramétrico para lançar plantas de galpões metálicos: malha de eixos, contorno do edifício (Building Line), cobertura em águas e etapas de montagem.','O lançamento conversa nos dois sentidos com o motor de terças, que calcula e distribui terças, correntes e tirantes nas fachadas. Pórticos, portões e placas de base têm motores próprios, e o resultado sai em 3D, DXF e IFC.','Input.Engine,DLM.Input,Frame.Engine,DLM.Frame,Purlin.Engine,DLM.Purlin,DLM.Portao,PlacaBase.Engine,DLM.PlacaBase'],
['Treliças Medajoist','Do cadastro ao desenho: geometria 3D paramétrica da treliça Medajoist, cálculo, controles de visualização, desenho DXF 2D e 3D e exportação IFC2X3.','A solução nasceu em C++ e hoje roda em C# com WPF; as versões anteriores seguem preservadas para consulta e comparação de resultados.','DLM.Medajoist,DLM.MedajoistCalc,DLM.mdj.mdj56,Medajoist.Engine,Medajoist,Medajoist.Legacy,Medajoist_56,Medajoist_Grande,Medajoist_Renner,Medajoist_WPF_55,Medajoist_WPF_56'],
['CAM e fabricação','Leitura, edição e visualização 3D de arquivos CAM/NC1 de perfis metálicos: perfis, furos, contornos e operações de recorte.','A biblioteca de CAM alimenta o visualizador 3D, o sistema integrado de engenharia, o PGO e os plugins de fabricação, ligando o projeto ao chão de fábrica. Automações de CAD e rotinas Lisp completam o ciclo.','DLM.CAM,DLM.CAM.Viewer,CamEngine,DLM.cad,Medabil.Lisps'],
['Integração SAP e engenharia','Plataforma integrada de engenharia (SIE): conecta AutoCAD, TecnoMetal, SDS, Tekla, MBS e SAP, gera listas técnicas, padroniza peças e organiza o conhecimento técnico.','A conexão com o SAP usa SAPFEWSELib e RFC; uma API em .NET expõe o ERP para outros sistemas e conversores levam os dados do MBS e de relatórios de engenharia para o SIE e o SAP.','DLM.sap,DLM.sapgui,Medabil.API.SAP,DLM.TeklaAPI,DLM.TecnoMetal.DBF,DLM.TecnoMetalDecoder,Medabil.SIE,Medabil.SIE.LT,Medabil.SIE.MBS,Medabil.SIE.Terceiros'],
['Gestão e ERP desktop','PGO (orçamento, custos de obra, DRE e margem), PMP (plano mestre de produção), proposta técnica e comercial gerada em Word a partir dos modelos oficiais, notas fiscais, painel de indicadores e gestão de cargas de montagem.','Os sistemas compartilham a mesma base e o mesmo cadastro de obras, e um atualizador por servidor de arquivos garante que cada usuário abra sempre a versão correta.','DLM.pgo,Medabil.PGO,DLM.pmp,Medabil.PMP,DLM.PropostaComercial,DLM.NotaFiscal,Medabil.NotaFiscal,Medabil.DashBoard,Medabil.Terceiros,Medabil.Montagem.Importador,Medabil.ProjectBuilder,Medabil.Painel_Obras.Cadastro,Medabil.Updater'],
['Web, APIs e mobile','Cadastro e apontamento de obras no navegador, APIs REST em .NET Core, painel de obras e o PME, aplicativo para programação e apontamento de projetos de engenharia.','Os front-ends em JavaScript e React falam com APIs .NET e usam os mesmos bancos do desktop; a documentação técnica fica publicada para a equipe.','Medabil.ASP.NET8,Medabil.Web,Medabil.Web.API8,API_backend,Painel-de-Obras-V2,PME_Mobile,Medabil.documentacao,PastasWEB,Api_NetCore,WEBAPI_MySQL'],
['IA e mapas','Motor de IA com ponte MCP que conecta modelos GPT, Gemini, Claude e Ollama aos sistemas, usando visões pré-agregadas e compactas para gastar poucos tokens. Inclui mapas, georreferenciamento de obras e cálculo de rotas.','Qualquer aplicação do ecossistema referencia a biblioteca e ganha um assistente que consulta os dados reais do sistema.','DLM.IA,DLM.Maps'],
['Servidor e presença','Painel de controle do servidor em Python (monitoramento e automações), memória do assistente de código, este site 3D e o perfil do GitHub.','Tudo fica versionado no GitHub, com cópias de segurança diárias e publicação automatizada.','painel-dm.dev.br,DLM.cerebro,daniel-app-br,xaotix,xaotix.github.io'],
['Laboratório e estudos','Provas de conceito e estudos: React Native com Firebase, IoT com Edge, Fog e Nuvem, visão computacional com OpenCV, Assembly MASM, padrões de projeto, paralelismo e APIs com MySQL e MongoDB.','É onde testo ideias novas antes de levá-las para as soluções em produção.',null]];
const FACX=['Na prática, a lista técnica gerada no sistema de projeto vai para o SAP e os dados do ERP voltam para o projeto, sem digitação manual.','Na prática, o engenheiro define malha e contorno e o sistema lança pórticos, terças e tirantes, calcula e gera DXF e IFC.','Na prática, o arquivo NC1 de uma peça abre em 3D para conferir furos e contornos antes de ir para a máquina.','Na prática, orçamento, plano de produção e propostas vivem num só ecossistema que compartilha cadastros e regras.','Na prática, apontamentos e cadastros de obra são feitos pelo navegador ou pelo celular, e o editor de IFC abre modelos sem instalar nada.','Na prática, modelo e administro os bancos que alimentam os sistemas, incluindo integrações legadas em DBF.','Na prática, o assistente consulta dados compactos do próprio sistema e responde ou executa rotinas gastando poucos tokens.','Na prática, mantenho servidores Windows com IIS e Linux com nginx, painel próprio, backups e serviços agendados.'];
const STX=['C# e VB para os sistemas desktop e web, ABAP para o SAP, C++ e Assembly para baixo nível e estudos, JavaScript e TypeScript no front-end, Python e PowerShell na automação e SQL nos dados.','.NET Framework e .NET 8+ com WPF, WinForms e ASP.NET; React e React Native para web e mobile; Firebase, OpenCV e modelos de IA conectados por MCP.','O elo entre engenharia e fábrica: scripts e RFC no SAP, APIs do Tekla, SDS, AutoCAD e Navisworks e os formatos IFC, DXF e NC1.','MySQL, Oracle, SQLite e MongoDB para guardar os dados; IIS, Linux e nginx para publicar; Git para versionar tudo.'];
// ===== paradas do passeio: cada uma tem um totem 3D temático e um card que nasce dele =====
const SEC=[['Início','inicio'],['Sobre','sobre'],['O que faço','faco'],['Soluções','solucoes'],['Trajetória','trajetoria'],['Stack','stack'],['Contato','contato']];
const FX=[['sap','ABAP,RFC,SAPFEWSELib,Tekla,SDS,TecnoMetal'],['truss','Pórticos,Terças,Treliças,DXF,IFC'],['gear','CNC,NC1,Perfis,Furos,Contornos'],['monitor','C#,WPF,WinForms,.NET'],['globe','ASP.NET,React,React Native,REST,IFC web'],['discs','MySQL,Oracle,SQLite,MongoDB,DBF'],['neural','MCP,GPT,Gemini,Automação'],['rack','IIS,nginx,Linux,Windows Server']];
const MX=['cubes','ibeam','shed','truss','gear','sap','bars','globe','neural','rack','flask'];
const LINKS=[['LinkedIn','https://br.linkedin.com/in/xaotix'],['GitHub','https://github.com/xaotix']];
function modules(){const used=new Set();
 const mods=SOL.map(m=>[m[0],m[1],m[3]?m[3].split(',').map(n=>{const r=REPOS.find(x=>x.n.toLowerCase()===n.toLowerCase());if(r)used.add(r.n);return r;}).filter(Boolean):null,m[2]]);
 const rest=REPOS.filter(r=>!used.has(r.n));mods.forEach(m=>{if(!m[2])m[2]=rest;});return mods;}
const STOPS=[];
STOPS.push({sec:0,t:'Daniel Lins Maciel',sub:'DLM Software · engenharia + software',sc:['dlm'],b:()=>[{big:'Eu transformo processos de engenharia em software.'},{p:'Sou desenvolvedor para a indústria da construção civil. Conecto o SAP aos sistemas de projeto, crio plugins para modelagem 3D e automatizo o que antes era manual.'},{stats:[[anos(MED)+'+','anos de Medabil'],[anos(COD)+'+','anos de código'],[REPOS.length||'100+','repositórios'],['ABAP · C#','SAP e .NET']]},{hint:'Use ← → ou arraste para caminhar pelo galpão'}]});
STOPS.push({sec:1,t:'Sobre',sub:'Entusiasta da computação, de projetista de estruturas metálicas a desenvolvedor.',sc:['code'],b:()=>[{p:'Sou apaixonado por computação desde cedo: comecei a programar aos 15 anos e já são mais de '+anos(COD)+' anos de experiência. Em 2008 entrei na Medabil modelando prédios em estrutura metálica e, em 2013, migrei para o desenvolvimento, levando comigo o conhecimento do processo real, da modelagem à fabricação.'},{p:'Hoje crio sistemas desktop, web e mobile, integro o ERP SAP a vários sistemas e desenvolvo motores de modelagem, cálculo e automação para a engenharia ficar mais rápida, padronizada e confiável.'},{stats:[[anos(MED)+'+','anos de Medabil'],[anos(COD)+'+','anos escrevendo código'],['ABAP','SAP certificado'],['C#','.NET desktop e web']]}]});
FACO.forEach((f,i)=>STOPS.push({sec:2,t:f[1],sub:'O que faço · '+(i+1)+' de '+FACO.length,sc:[FX[i][0]],b:()=>[{p:f[2]},{p:FACX[i]},{h:'Tecnologias'},{chips:FX[i][1].split(',').map(t=>({t}))}]}));
SOL.forEach((m,i)=>STOPS.push({sec:3,t:'Solução: '+m[0],sub:()=>'Solução '+(i+1)+' de '+SOL.length+(REPOS.length?' · '+modules()[i][2].length+' repositórios':''),sc:[MX[i]],
 b:()=>{const md=modules()[i];return [{p:md[1]},{p:md[3]},{h:'Repositórios que compõem esta solução'},{chips:md[2].slice().sort((a,b)=>b.p.localeCompare(a.p)).map(r=>({t:r.n}))}];}}));
STOPS.push({sec:4,t:'Desenvolvedor de Software · Medabil',sub:()=>mesAno(DEV)+' – atual · '+dur(DEV),sc:['monitor'],b:()=>[{p:'Concebo, desenvolvo e implanto soluções para a indústria, trabalhando com todas as áreas da empresa e treinando os usuários.'},{ul:['Automação de projetos, cálculo estrutural e programas de CNC','Integração SAP e desenvolvimento ABAP','Sistemas desktop, web e mobile, APIs e bancos de dados','Estudos de viabilidade de softwares de mercado']}]});
STOPS.push({sec:4,t:'Projetista Estrutural · Medabil',sub:()=>mesAno(MED)+' – '+mesAno(DEV)+' · '+dur(MED,DEV),sc:['ibeam'],b:()=>[{p:'Modelagem de projetos de edifícios em estruturas metálicas.'},{p:'Foi aqui que aprendi o processo real, da modelagem à fabricação, e esse conhecimento é a base de tudo o que desenvolvo hoje.'}]});
STOPS.push({sec:4,t:'Entusiasta da computação',sub:()=>'desde os 15 anos · +'+anos(COD)+' anos',sc:['terminal'],b:()=>[{p:'Comecei a programar cedo, por curiosidade e gosto por resolver problemas.'},{p:'De lá para cá são mais de '+anos(COD)+' anos escrevendo código, entre estudos, projetos pessoais e a vida profissional: de Assembly e C++ a C#/.NET, web, mobile, IoT e IA.'}]});
[['hex'],['atom'],['gear'],['discs']].forEach((s,i)=>STOPS.push({sec:5,t:STACK[i][0],sub:'Stack · '+(i+1)+' de '+STACK.length,sc:s,b:()=>[{p:STX[i]},{chips:STACK[i][1].split(',').map(t=>({t}))}]}));
STOPS.push({sec:6,t:'Contato',sub:'Aberto a conversar sobre automação de engenharia, integração com SAP e desenvolvimento de sistemas.',sc:['beacon'],b:()=>[{p:'Se você tem um processo manual de engenharia que merece virar software, ou precisa ligar o SAP aos sistemas de projeto, me chame.'},{btns:LINKS}]});
const NS=STOPS.length,FIRST=SEC.map((_,s)=>STOPS.findIndex(x=>x.sec===s));
// ===== interface (índice flutuante, controles, repositórios) =====
const api={goto:()=>{},step:()=>{},repaint:()=>{},cur:0};
const idx=$('#idx');
idx.innerHTML='<h5>ÍNDICE</h5>'+SEC.map((s,k)=>{const l=STOPS.map((x,i)=>x.sec===k?i:-1).filter(i=>i>=0);
 return `<button class="ix" style="--k:${k}" data-s="${k}" title="${s[0]}"><span>${s[0]}</span><i>${pad(k+1)}</i></button>`+(l.length>1?`<div class="sub">${l.map(i=>`<button class="st" data-i="${i}">${esc(STOPS[i].t.replace('Solução: ',''))}</button>`).join('')}</div>`:'');}).join('');
idx.onclick=e=>{const a=e.target.closest('.ix'),b=e.target.closest('.st');if(a)api.goto(FIRST[+a.dataset.s]);else if(b)api.goto(+b.dataset.i);};
$('#pv').onclick=()=>api.step(1);$('#nx').onclick=()=>api.step(-1);$('#ct3d').onclick=()=>api.goto(NS-1);
function setCur(i){api.cur=i;const s=STOPS[i].sec;
 idx.querySelectorAll('.ix').forEach(b=>b.classList.toggle('on',+b.dataset.s===s));
 idx.querySelectorAll('.st').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
 idx.querySelectorAll('.ix.on+.sub').forEach(d=>{});
 idx.querySelectorAll('.sub').forEach(d=>d.classList.toggle('open',d.previousElementSibling&&+d.previousElementSibling.dataset.s===s));
 const o=idx.querySelector('.st.on');if(o&&o.scrollIntoView)o.parentElement.scrollTop=Math.max(0,o.offsetTop-60);
 $('#cn').textContent=pad(i+1)+' / '+pad(NS)+' · '+STOPS[i].t;$('#bar').style.width=(i/(NS-1)*100)+'%';
 const k=i-FIRST[s];history.replaceState(null,'',(i===0)?location.pathname:'#'+SEC[s][1]+(k?'-'+k:''));}
function startStop(){const m=location.hash.match(/^#(\w+?)(?:-(\d+))?$/);if(!m)return 0;const s=SEC.findIndex(x=>x[1]===(m[1]==='projetos'?'solucoes':m[1]));return s<0?0:Math.min(NS-1,FIRST[s]+(+m[2]||0));}
fetch('repos.json?'+Math.floor(Date.now()/36e5)).then(r=>r.json()).then(j=>{REPOS=j;api.repaint();}).catch(()=>{}).then(live);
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
const BG=0x05070a,mob=()=>innerWidth<820,AM=0x8fc4ff,BLU=0x2f7bff,ICE=0xbcd9ff;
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
 float k=clamp((uT-aP.x)/aP.y,0.,1.);float e=1.-pow(1.-k,3.);float h=1.-e;
 float low=step(aC.y,4.5);
 vec3 off=low>.5?vec3(0.,-h*13.,0.):vec3((aP.z-.5)*h*6.,h*(11.+aP.z*6.),(aP.w-.5)*h*3.);
 float an=h*(aP.z-.5)*.5;float cs=cos(an),sn=sin(an);vec3 rel=transformed-aC;rel.xz=mat2(cs,-sn,sn,cs)*rel.xz;
 transformed=aC+rel+off;
 if(uT<aP.x)transformed=vec3(0.,-900.,0.);`);};
 mat.customProgramCacheKey=()=>'drop';}
Object.values(MAT).forEach(inject);
let ready=false,t0=0;
const floor=new THREE.Mesh(new THREE.PlaneGeometry(66,66),M(0x070b11,.25,.85));floor.rotation.x=-Math.PI/2;floor.position.y=.005;root.add(floor);
const grid=new THREE.GridHelper(400,200,0x2f7bff,0x101a28);grid.material.transparent=true;grid.material.opacity=.35;grid.position.y=-.02;sc.add(grid);
const roofM=new THREE.MeshStandardMaterial({color:0x9fb2c6,metalness:.6,roughness:.4,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false});
[-1,1].forEach(s=>{const len=Math.hypot(30,1),p=new THREE.Mesh(new THREE.PlaneGeometry(60.6,len),roofM),g=new THREE.Group();p.rotation.x=-Math.PI/2;g.add(p);g.position.set(0,10.85,s*15);g.rotation.x=s*Math.atan2(1,30);root.add(g);});
fetch(new URL('./galpao.json',import.meta.url)+'?2').then(x=>x.json()).then(j=>{
 j.groups.forEach(g=>{
  const n=g.p.length/3,P=g.p.map(v=>v/100),np=Math.max(...g.pc)+1;
  const mn=Array.from({length:np},()=>[1e9,1e9,1e9]),mx=Array.from({length:np},()=>[-1e9,-1e9,-1e9]);
  for(let v=0;v<n;v++){const q=g.pc[v];for(let a=0;a<3;a++){mn[q][a]=Math.min(mn[q][a],P[v*3+a]);mx[q][a]=Math.max(mx[q][a],P[v*3+a]);}}
  const rnd=Array.from({length:np},()=>[Math.random(),Math.random(),Math.random()]);
  const cen=mn.map((m,q)=>[(m[0]+mx[q][0])/2,(m[1]+mx[q][1])/2,(m[2]+mx[q][2])/2]);
  const ord={girt:0,purlin:.5,brace:.9,rod:1.2}[g.c]||0;
  const dl=cen.map((c,q)=>g.c==='frame'?Math.max(0,(c[0]+30)/10)*.75+c[1]/12*1.5+rnd[q][0]*.2:1.8+(c[0]+30)/60*3.2+ord+rnd[q][0]*.35);
  const aP=new Float32Array(n*4),aC=new Float32Array(n*3);
  for(let v=0;v<n;v++){const q=g.pc[v];aP.set([dl[q],1.6,rnd[q][1],rnd[q][2]],v*4);aC.set(cen[q],v*3);}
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
// ---- cards 3D: desenhados em canvas; altura se ajusta ao conteúdo; botões de contato clicáveis ----
const CARD=()=>port?{W:640,H:830,w:4.3}:{W:1280,H:760,w:7.8};
let port=false;
function paintCard(slot,i){const S=STOPS[i],cv=slot.cv,x=cv.getContext('2d'),W=cv.width,H=cv.height;
 const lay=(fs,lim,draw,rects,HH)=>{const m=port?38:46,iw=W-2*m,r=v=>Math.round(v*fs);let y=0,cnt=0,over=0;
  const F=(sz,w)=>(w||'')+' '+r(sz)+'px Inter,system-ui,sans-serif',MO=sz=>r(sz)+'px ui-monospace,Consolas,monospace',IN='Inter,system-ui,sans-serif';
  const Tx=(s,px,py,f,c,al)=>{if(!draw)return;x.font=f;x.fillStyle=c;x.textAlign=al||'left';x.fillText(s,px,py);};
  const wrap=(s,f,w)=>{x.font=f;const o=[];let ln='';String(s).split(' ').forEach(wd=>{const t=ln?ln+' '+wd:wd;if(x.measureText(t).width>w&&ln){o.push(ln);ln=wd;}else ln=t;});if(ln)o.push(ln);return o;};
  Tx('SETOR '+pad(S.sec+1)+' · '+pad(i+1)+'/'+pad(NS),m,64,'bold 22px ui-monospace,Consolas,monospace','#8fc4ff');
  let tf=port?46:62,tfn=()=>'800 '+tf+'px '+IN;x.font=tfn();while(x.measureText(S.t).width>iw&&tf>26){tf-=2;x.font=tfn();}
  let ty=64+tf+10,tl=[S.t];if(x.measureText(S.t).width>iw){tl=wrap(S.t,tfn(),iw);}
  tl.forEach((l,k)=>Tx(l,m,ty+k*(tf+6),tfn(),'#fff'));y=ty+(tl.length-1)*(tf+6);
  const sub=typeof S.sub==='function'?S.sub():S.sub,sf=(port?22:26)+'px '+IN;if(sub)wrap(sub,sf,iw).forEach(l=>{y+=port?30:35;Tx(l,m,y,sf,'#9cc4ff');});
  y+=22;
  for(const b of S.b()){
   if(b.big){const f=F(42,'800');wrap(b.big,f,iw).forEach(l=>{y+=r(52);Tx(l,m,y,f,'#fff');});y+=r(12);}
   if(b.p){const f=F(28);wrap(b.p,f,iw).forEach(l=>{y+=r(39);Tx(l,m,y,f,'#c3d0e2');});y+=r(14);}
   if(b.h){y+=r(6);Tx(b.h.toUpperCase(),m,y+r(20),MO(18),'#8fc4ff');y+=r(34);}
   if(b.hint){y+=r(8);Tx('▸ '+b.hint,m,y+r(22),MO(20),'#8fc4ff');y+=r(36);}
   if(b.ul){const f=F(26);b.ul.forEach(u=>{wrap(u,f,iw-32).forEach((l,k)=>{y+=r(36);if(!k)Tx('▸',m,y,f,'#8fc4ff');Tx(l,m+32,y,f,'#c3d0e2');});y+=r(4);});y+=r(10);}
   if(b.stats){const n=port?2:4,gap=10,bw=(iw-gap*(n-1))/n,bh=r(88);b.stats.forEach((s,k)=>{const bx2=m+(k%n)*(bw+gap),by=y+Math.floor(k/n)*(bh+gap);
     if(draw){x.fillStyle='#0d1623';x.fillRect(bx2,by,bw,bh);x.fillStyle='#8fc4ff';x.fillRect(bx2,by,5,bh);}
     Tx(String(s[0]),bx2+18,by+r(46),F(38,'800'),'#fff');Tx(s[1],bx2+18,by+r(74),F(19),'#93a4bb');});y+=Math.ceil(b.stats.length/n)*(bh+gap)+r(6);}
   if(b.chips){const f=F(16),ch=r(29),px=9;let cx=m,cy=y;x.font=f;
     for(const c of b.chips){if(cnt>=lim){over++;continue;}const w=Math.ceil(x.measureText(c.t).width)+px*2;
      if(cx+w>m+iw&&cx>m){cx=m;cy+=ch+6;}
      if(draw){x.fillStyle='#0d1623';x.fillRect(cx,cy,w,ch);x.lineWidth=1.5;x.strokeStyle='#2a4166';x.strokeRect(cx+.75,cy+.75,w-1.5,ch-1.5);x.font=f;x.fillStyle='#cfe0f7';x.textAlign='left';x.fillText(c.t,cx+px,cy+ch*.7);}
      cx+=w+6;cnt++;}
     if(over&&draw){x.font=F(16);x.fillStyle='#93a4bb';x.fillText('+'+over+' repositórios',cx+4>m+iw-160?m:cx+4,cx+4>m+iw-160?cy+ch+r(22):cy+ch*.7);}
     y=cy+ch+r(over?30:12);}
   if(b.btns){let cx=m,cy=y;const f=F(30,'700'),bh=r(62);x.font=f;for(const [t,u] of b.btns){const w=Math.ceil(x.measureText(t).width)+r(70);
      if(cx+w>m+iw&&cx>m){cx=m;cy+=bh+14;}
      if(draw){const hv=rects.length===slot.hov;x.fillStyle=hv?'#6aa4ff':'#3b82f6';x.fillRect(cx,cy,w,bh);x.font=f;x.fillStyle='#fff';x.textAlign='center';x.fillText(t+' ↗',cx+w/2,cy+bh*.66);x.textAlign='left';}
      rects.push({x:cx,y:cy,w,h:bh,url:u});cx+=w+14;}y=cy+bh+r(12);}
  }
  return {y,cnt};};
 let fs=port?1.3:1.55,lim=1e9,res;
 for(let k=0;k<40;k++){res=lay(fs,lim,false,[]);if(res.y<=H-30)break;if(fs>.6)fs-=.05;else if(res.cnt>0)lim=Math.max(0,res.cnt-3);else break;}
 const Hc=Math.max(port?300:280,Math.min(H,Math.ceil(res.y+28)));
 x.clearRect(0,0,W,H);const cc=24,g=x.createLinearGradient(0,0,W,Hc);g.addColorStop(0,'#08111f');g.addColorStop(1,'#0b1d3a');
 x.beginPath();x.moveTo(cc,0);x.lineTo(W,0);x.lineTo(W,Hc-cc);x.lineTo(W-cc,Hc);x.lineTo(0,Hc);x.lineTo(0,cc);x.closePath();x.fillStyle=g;x.fill();x.lineWidth=5;x.strokeStyle='#3b82f6';x.stroke();
 x.fillStyle='rgba(120,170,255,.05)';for(let y=0;y<Hc;y+=6)x.fillRect(0,y,W,2);
 x.fillStyle='#8fc4ff';x.fillRect(0,0,W,12);x.fillStyle='#0b1220';for(let k=0;k<W;k+=36){x.beginPath();x.moveTo(k+18,0);x.lineTo(k+30,0);x.lineTo(k+12,12);x.lineTo(k,12);x.fill();}
 slot.rects=[];lay(fs,lim,true,slot.rects);slot.hc=Hc;slot.tex.repeat.set(1,Hc/H);slot.tex.offset.set(0,1-Hc/H);slot.tex.needsUpdate=true;slot.i=i;slot.hovDrawn=slot.hov;}
// ---- esculturas temáticas dos totens ----
const emi=(c,i=.8)=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i,metalness:.3,roughness:.35});
const ctex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=SRGB(new THREE.CanvasTexture(c));t.anisotropy=4;return t;};
const bx=new THREE.BoxGeometry(1,1,1);
const hz=ctex(256,32,(x,w,h)=>{x.fillStyle='#8fc4ff';x.fillRect(0,0,w,h);x.fillStyle='#10151c';for(let i=-32;i<w+32;i+=32){x.beginPath();x.moveTo(i,h);x.lineTo(i+16,h);x.lineTo(i+32,0);x.lineTo(i+16,0);x.fill();}});
const ibShape=()=>{const sh=new THREE.Shape(),d=.9,b=.62,tf=.1,tw=.08;[[-b/2,-d/2],[b/2,-d/2],[b/2,-d/2+tf],[tw/2,-d/2+tf],[tw/2,d/2-tf],[b/2,d/2-tf],[b/2,d/2],[-b/2,d/2],[-b/2,d/2-tf],[-tw/2,d/2-tf],[-tw/2,-d/2+tf],[-b/2,-d/2+tf]].forEach((p,i)=>i?sh.lineTo(...p):sh.moveTo(...p));return sh;};
const IBV=new THREE.ExtrudeGeometry(ibShape(),{depth:3.4,bevelEnabled:false});IBV.rotateX(-Math.PI/2);
const IBH=new THREE.ExtrudeGeometry(ibShape(),{depth:2.4,bevelEnabled:false});IBH.translate(0,0,-1.2);
const gearGeo=(()=>{const sh=new THREE.Shape(),n=12;for(let i=0;i<n*4;i++){const a=i/(n*4)*Math.PI*2,k=i%4,rr=(k===1||k===2)?1.15:.92;i?sh.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):sh.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);}
 const h=new THREE.Path();h.absarc(0,0,.38,0,Math.PI*2,true);sh.holes.push(h);const g=new THREE.ExtrudeGeometry(sh,{depth:.32,bevelEnabled:false});g.translate(0,0,-.16);return g;})();
const snip=['class Pedido : IPedido {','  var rfc = SAP.Conectar();','  rfc.Call("Z_PEDIDO");','  return Tekla.Enviar(lista);','}','SELECT * FROM obra','  WHERE status = 1;','if (peca.Peso > 0) {','  cnc.Gerar(peca);','}'];
const PM=(c,i=.9)=>emi(c,i);
function poly(pts,depth,mat,bev=.03){const sh=new THREE.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));const g=new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:1});g.translate(0,0,-depth/2);return new THREE.Mesh(g,mat);}
const CHV=[[.5,1],[.85,1],[.3,0],[.85,-1],[.5,-1],[0,0]];
const chev=(dir,mat,sc=1)=>{const m=poly(CHV.map(p=>[p[0]*dir*sc,p[1]*sc]),.3,mat);return m;};
function sculpt(type,arg){const g=new THREE.Group(),sp={};g.userData.sp=sp;
 const add=(geo,mat,x=0,y=0,z=0,p=g)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);p.add(m);return m;};
 const ML=(a,b,t=.07,mat)=>{const d=b.clone().sub(a),m=new THREE.Mesh(bx,mat||M(0xdfe9f7,.6,.35));m.scale.set(d.length(),t,t);m.position.copy(a).add(b).multiplyScalar(.5);m.rotation.z=Math.atan2(d.y,d.x);g.add(m);return m;};
 if(typeof arg==='function')arg=arg();
 switch(type){
 case 'dlm':{const bm=M(0xe9f1ff,.7,.3),bl=PM(0x4d9bff,1);const ib=new THREE.Mesh(new THREE.ExtrudeGeometry(ibShape(),{depth:.5,bevelEnabled:false}),bm);ib.geometry.translate(0,0,-.25);ib.scale.set(1.5,1.5,1);g.add(ib);
  const a=chev(1,bl,.95);a.position.x=-1.6;g.add(a);const b=chev(-1,bl,.95);b.position.x=1.6;g.add(b);sp.sway=0;break;}
 case 'code':{const bl=PM(0x4d9bff,1),bm=M(0xe9f1ff,.7,.3);const a=chev(1,bl,.9);a.position.x=-1.4;g.add(a);const b=chev(-1,bl,.9);b.position.x=1.4;g.add(b);
  const sl=poly([[-.12,-.95],[.12,-.95],[.36,.95],[.12,.95]],.3,bm);g.add(sl);break;}
 case 'hex':{const h=add(new THREE.CylinderGeometry(1.1,1.1,.4,6),M(0x2f7bff,.6,.35),0,0,0);h.rotation.x=Math.PI/2;h.rotation.y=Math.PI/6;
  const bm=PM(0xffffff,.7);const c=add(new THREE.TorusGeometry(.42,.09,8,24,4.4),bm,-.4,0,.28);c.rotation.z=.9;
  [[.45,.18],[.78,.18]].forEach(([x])=>add(bx,bm,x,0,.26).scale.set(.07,.62,.07));[.12,-.12].forEach(y=>add(bx,bm,.62,y,.26).scale.set(.7,.07,.07));g.children[g.children.length-1].rotation.z=0;break;}
 case 'terminal':{add(bx,M(0x0a1220,.6,.5),0,0,0).scale.set(2.2,1.5,.2);const fr=new THREE.LineSegments(new THREE.EdgesGeometry(bx),new THREE.LineBasicMaterial({color:0x8fc4ff}));fr.scale.set(2.2,1.5,.2);g.add(fr);
  const a=chev(-1,PM(0x4d9bff,1.2),.42);a.position.set(-.35,0,.2);g.add(a);add(bx,PM(0xffffff,.9),.25,-.28,.2).scale.set(.6,.09,.08);break;}
 case 'sap':{const ban=poly([[-1.35,.7],[1.35,.7],[.3,-.7],[-1.35,-.7]],.25,PM(0x1479d8,.8),.04);g.add(ban);const W=PM(0xffffff,.8),L=(x,y,sx,sy,rz=0)=>{const m=add(bx,W,x,y,.2);m.scale.set(sx,sy,.1);m.rotation.z=rz;};
  // S
  L(-.95,.32,.38,.09);L(-.95,0,.38,.09);L(-.95,-.32,.38,.09);L(-1.1,.16,.09,.3);L(-.8,-.16,.09,.3);
  // A
  L(-.38,0,.09,.8,-.28);L(-.12,0,.09,.8,.28);L(-.25,-.08,.3,.08);
  // P
  L(.45,0,.09,.8);L(.67,.32,.4,.09);L(.67,0,.4,.09);L(.85,.16,.09,.3);sp.sway=1;break;}
 case 'monitor':{add(bx,M(0x0a1220,.6,.5),0,0,0).scale.set(2.4,1.5,.16);const scr=add(new THREE.PlaneGeometry(2.2,1.3),new THREE.MeshBasicMaterial({color:0x0c2f66,toneMapped:false}),0,0,.09);
  [[-.7,.4,.7],[-.3,.1,1.4],[-.55,-.2,.9]].forEach(([x,y,w])=>add(bx,PM(0x6fb0ff,.9),x,y,.11).scale.set(w,.1,.02));add(bx,PM(0xffffff,.8),.55,.25,.11).scale.set(.8,.6,.02);
  add(bx,M(0x8ea6c6,.7,.35),0,-.95,0).scale.set(.2,.5,.15);add(bx,M(0x0e1520,.5,.5),0,-1.2,0).scale.set(1,.08,.6);sp.sway=1;break;}
 case 'glyph':{const tx=ctex(256,256,(x,w)=>{x.fillStyle='#08111f';x.fillRect(0,0,w,w);x.strokeStyle='#8fc4ff';x.lineWidth=10;x.strokeRect(10,10,w-20,w-20);x.fillStyle='#fff';x.font='800 '+(arg.length>2?86:116)+'px ui-monospace,Consolas,monospace';x.textAlign='center';x.textBaseline='middle';x.fillText(arg,w/2,w/2+6);});
  add(new THREE.PlaneGeometry(1.9,1.9),new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide,toneMapped:false}));sp.y=1;break;}
  case 'truss':{const L=3.2,n=6,a=[],t=M(0x2f7bff,.5,.4);for(let i=0;i<=n;i++){const x=-L/2+i*L/n;a.push(x);ML(V(x,-.55,0),V(x,.55,0),.06);if(i<n)ML(V(x,i%2?.55:-.55,0),V(x+L/n,i%2?-.55:.55,0),.06,t);}
  ML(V(-L/2,.55,0),V(L/2,.55,0),.12,t);ML(V(-L/2,-.55,0),V(L/2,-.55,0),.12,t);sp.y=.7;g.scale.setScalar(.8);break;}
 case 'gear':{const m=add(gearGeo,M(0xe9f1ff,.7,.3));const m2=add(gearGeo,M(0x2f7bff,.6,.35),1.95,.55,0);m2.scale.setScalar(.7);m2.rotation.z=.13;sp.gear=[m,m2];g.scale.setScalar(.8);break;}
  case 'globe':add(new THREE.SphereGeometry(1,18,14),new THREE.MeshBasicMaterial({color:0x4d9bff,wireframe:true,transparent:true,opacity:.7}));add(new THREE.SphereGeometry(.94,18,14),M(0x07101e,.3,.6));
  {const rg=add(new THREE.TorusGeometry(1.45,.03,8,60),emi(0xbcd9ff,.9));rg.rotation.x=1.2;}break;
 case 'discs':for(let i=0;i<4;i++)add(new THREE.CylinderGeometry(.85,.85,.34,28),i%2?M(0xf1f5fb,.4,.4):M(0x2f7bff,.5,.4),0,(i-1.5)*.42,0);break;
 case 'neural':{const L=[3,4,4,2],cols=[];L.forEach((n,li)=>{const c=[];for(let k=0;k<n;k++){const nd=add(new THREE.SphereGeometry(.12,10,8),emi(li%2?0xbcd9ff:0x4d9bff,.9),(li-1.5)*.8,(k-(n-1)/2)*.5,0);c.push(nd);}cols.push(c);});
  const pts=[];for(let li=0;li<3;li++)cols[li].forEach(a=>cols[li+1].forEach(b=>pts.push(a.position,b.position)));g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x4d9bff,transparent:true,opacity:.5})));g.scale.setScalar(1.05);break;}
 case 'rack':for(let r=0;r<2;r++){add(bx,M(0x10161e,.6,.5),(r-.5)*1.25,0,0).scale.set(1.1,2.2,.9);for(let j=0;j<8;j++)add(bx,new THREE.MeshBasicMaterial({color:j%2?0x4d9bff:0xffffff}),(r-.5)*1.25,-.9+j*.26,.46).scale.set(.8,.06,.02);}sp.sway=1;g.scale.setScalar(.85);break;
 case 'cubes':{const P=[[0,0,0],[1,0,0],[-1,0,0],[0,1,0],[.5,2,0],[0,0,1],[0,0,-1]];P.forEach((p,i)=>{const m=add(bx,M(i%2?0xf1f5fb:0x2f7bff,.55,.35),p[0]*.75,p[1]*.7-.6,p[2]*.75);m.scale.setScalar(.7);const e=new THREE.LineSegments(new THREE.EdgesGeometry(bx),new THREE.LineBasicMaterial({color:0x8fc4ff}));e.position.copy(m.position);e.scale.setScalar(.72);g.add(e);});break;}
 case 'ibeam':{add(IBH,M(0x2f7bff,.5,.4,{transparent:true,opacity:.55}));g.add(new THREE.LineSegments(new THREE.EdgesGeometry(IBH),new THREE.LineBasicMaterial({color:0xffffff})));g.rotation.x=.3;g.children.forEach(c=>c.rotation.y=Math.PI/2);g.scale.setScalar(1.1);break;}
 case 'shed':{for(let k=-1;k<=1;k++){const z=k*.9;[-1.2,1.2].forEach(x=>{const m=add(bx,M(0xf1f5fb,.5,.4),x,-.3,z);m.scale.set(.1,1.2,.1);});
   [[-1.2,.3,0,.75],[0,.75,1.2,.3]].forEach(([a,b,c,d])=>{const m=add(bx,M(0xf1f5fb,.5,.4),(a+c)/2,(b+d)/2,z);const dx=c-a,dy=d-b;m.scale.set(Math.hypot(dx,dy),.08,.08);m.rotation.z=Math.atan2(dy,dx);});}
  [-1.2,-.6,0,.6,1.2].forEach(x=>{const m=add(bx,M(0x2f7bff,.5,.4),x,x===0?.75:.3+(.45*(1-Math.abs(x)/1.2)),0);m.scale.set(.05,.05,2);});g.rotation.y=.5;break;}
 case 'bars':[.7,1.1,1.6,2.2].forEach((h,i)=>{add(bx,i%2?M(0xf1f5fb,.4,.4):M(0x2f7bff,.5,.4),(i-1.5)*.55,h/2-1,0).scale.set(.4,h,.4);});add(bx,M(0x0e1520,.5,.5),0,-1.05,0).scale.set(2.5,.08,.8);break;
 case 'flask':add(new THREE.ConeGeometry(.95,1.4,24,1,true),new THREE.MeshBasicMaterial({color:0x9cc4ff,wireframe:true,transparent:true,opacity:.7,side:THREE.DoubleSide}),0,-.2,0);add(new THREE.CylinderGeometry(.22,.22,.7,16,1,true),new THREE.MeshBasicMaterial({color:0x9cc4ff,wireframe:true}),0,.85,0);add(new THREE.ConeGeometry(.6,.7,20),emi(0x8fc4ff,.8),0,-.55,0);break;
 case 'atom':add(new THREE.SphereGeometry(.24,16,12),emi(0xbcd9ff,1));for(let i=0;i<3;i++){const t=add(new THREE.TorusGeometry(1.1,.035,8,60),emi(0x4d9bff,.9));t.scale.y=.45;t.rotation.z=i*Math.PI/3;}break;
 case 'beacon':add(new THREE.CylinderGeometry(.06,.12,2,8),M(0x8ea6c6,.7,.35),0,-.2,0);add(new THREE.SphereGeometry(.2,12,10),emi(0x8fc4ff,1.2),0,.9,0);sp.rings=[0,1,2].map(i=>{const t=add(new THREE.TorusGeometry(1,.025,6,48),emi(0x8fc4ff,1),0,.9,0);t.rotation.x=Math.PI/2;return t;});break;
 }return g;}
// ---- totens ----
const sprites=[];
const ROWSZ=[[-20,1,1],[-20,-1,-1],[0,1,1],[0,-1,-1],[20,1,1]];
function stopPos(i){const r=Math.min(4,Math.floor(i/6)),c=i-r*6,R=ROWSZ[r],w=R[2];return {x:w>0?-28+10*c:28-10*c,z:R[0]+R[1]*7.4,w,f:R[1],row:r};}
const tot=[],cd=[],click=[],btns=[];
const hitM=new THREE.MeshBasicMaterial({visible:false});
const poolSlots=[];
const glowTex=ctex(64,64,(x)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(235,245,255,1)');g.addColorStop(.35,'rgba(120,180,255,.7)');g.addColorStop(1,'rgba(80,150,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);});
function labelSprite(txt){const c=document.createElement('canvas');c.width=1024;c.height=128;const x=c.getContext('2d');x.font='bold 62px Inter,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=10;x.strokeStyle='#05070a';x.strokeText(txt,512,66);x.fillStyle='#ffffff';x.fillText(txt,512,66);
 const t=SRGB(new THREE.CanvasTexture(c));t.anisotropy=8;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false}));s.renderOrder=7;return s;}
STOPS.forEach((S,i)=>{const P=stopPos(i),g=new THREE.Group();g.position.set(P.x,0,P.z);g.rotation.y=P.f>0?Math.PI:0;
 const base=new THREE.Mesh(bx,M(0x0e1520,.5,.5));base.scale.set(2.4,.26,2.4);base.position.y=.13;g.add(base);
 const hm=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.26),new THREE.MeshBasicMaterial({map:hz}));hm.position.set(0,.13,1.21);g.add(hm);
 const col=new THREE.Mesh(IBV,M(0x8ea6c6,.7,.35));col.scale.y=.56;col.position.y=.26;g.add(col);
 const bt=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.08,20),emi(0x4d9bff,.8));bt.rotation.x=Math.PI/2;bt.position.set(0,1.45,.5);g.add(bt);
 const br=new THREE.Mesh(new THREE.TorusGeometry(.2,.02,6,24),emi(0xffffff,.6));br.position.set(0,1.45,.54);g.add(br);
 const pl=new THREE.Mesh(bx,M(0x0e1520,.5,.5));pl.scale.set(1.7,.12,1.7);pl.position.y=2.2;g.add(pl);
 const edge=new THREE.LineSegments(new THREE.EdgesGeometry(bx),new THREE.LineBasicMaterial({color:0x8fc4ff}));edge.scale.set(1.7,.12,1.7);edge.position.y=2.2;g.add(edge);
 const ringM=emi(0x2f7bff,1.2),ring=new THREE.Mesh(new THREE.TorusGeometry(1.9,.045,8,48),ringM);ring.rotation.x=Math.PI/2;ring.position.y=.04;g.add(ring);
 const sc3=sculpt(S.sc[0],S.sc[1]);sc3.position.y=3.5;g.add(sc3);
 const lb=labelSprite(pad(i+1)+' · '+S.t.replace(/ · .*/,'').replace('Solução: ',''));lb.scale.set(4.6,.575,1);lb.position.y=5.5;g.add(lb);
 const hit=new THREE.Mesh(bx,hitM);hit.scale.set(2.6,5.4,2.6);hit.position.y=2.7;g.add(hit);
 g.userData={go:i,sc3,ringM,lb,P,bt};g.scale.setScalar(.001);root.add(g);tot.push(g);click.push(g);btns.push(bt);
 // card: quadro com moldura de aço, fundo e vidro rebaixado
 const cm=new THREE.MeshBasicMaterial({transparent:true,toneMapped:false,depthWrite:false,opacity:0}),grp=new THREE.Group();
 const plane=new THREE.Mesh(new THREE.PlaneGeometry(1,1),cm);plane.position.z=.01;plane.renderOrder=6;
 const slab=new THREE.Mesh(bx,M(0x0a1220,.6,.5)),fm=M(0x8ea6c6,.85,.28),tr=emi(0x6fb0ff,1),
  fr={t:new THREE.Mesh(bx,fm),b:new THREE.Mesh(bx,fm),l:new THREE.Mesh(bx,fm),r:new THREE.Mesh(bx,fm),it:new THREE.Mesh(bx,tr),ib:new THREE.Mesh(bx,tr),il:new THREE.Mesh(bx,tr),ir:new THREE.Mesh(bx,tr),bolts:[0,1,2,3].map(()=>new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.06,6),M(0xdfe9f7,.8,.3)))};
 Object.values(fr).forEach(o=>{if(o.length)o.forEach(q=>{q.rotation.x=Math.PI/2;grp.add(q);});else grp.add(o);});
 const edges=new THREE.LineSegments(new THREE.EdgesGeometry(bx),new THREE.LineBasicMaterial({color:0x8fc4ff,transparent:true}));
 const orb=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));orb.visible=false;
 grp.add(slab,edges,plane);grp.visible=false;
 const bm=new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(),V()]),new THREE.LineBasicMaterial({color:0x8fc4ff,transparent:true,opacity:0}));bm.frustumCulled=false;
 root.add(grp,orb,bm);cd.push({i,P,grp,plane,slab,edges,fr,orb,bm,cm,origin:V(P.x,1.45,P.z-P.f*.6),k:0});});
for(let k=0;k<4;k++)poolSlots.push({cv:document.createElement('canvas'),i:-1,hov:-1,rects:[],tex:null,hc:300});
function setMode(){const c=CARD();poolSlots.forEach(s=>{s.cv.width=c.W;s.cv.height=c.H;if(s.tex)s.tex.dispose();s.tex=SRGB(new THREE.CanvasTexture(s.cv));s.tex.anisotropy=r.capabilities.getMaxAnisotropy();s.i=-1;});cd.forEach(d=>{d.cm.map=null;d.cm.needsUpdate=true;});}
const cardK=(P,hh)=>port?V(P.x,4.7+hh/2,P.z-P.f*1.4):V(P.x+P.w*1.8,3.4,P.z-P.f*1.6);
// ---- percurso: anda pelo corredor olhando para frente, vira a cabeça para o totem ao parar e vira o corpo nas pontas ----
let CP=[],VQ=[],HY=[],SEGL=[],ROW=[];
const yawOf=(dx,dz)=>Math.atan2(-dx,-dz),qy=(a)=>new THREE.Quaternion().setFromAxisAngle(V(0,1,0),a);
const angDiff=(a,b)=>{let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<=-Math.PI)d+=2*Math.PI;return d;};
function buildPath(){const a=cam.aspect,fv=Math.tan(cam.fov*Math.PI/360),c=CARD(),mm=new THREE.Matrix4();
 const D=port?Math.max(8.4,(c.w+.5)/(2*fv*a)+1.4):Math.max(7.9,(c.w/.8)/(2*fv*a)+1.6);CP=[];VQ=[];HY=[];ROW=[];
 STOPS.forEach((S,i)=>{const P=stopPos(i),K=cardK(P,0),lx=K.x,cc=V(lx,1.7,P.z-P.f*D),ll=V(lx,port?5.2:3.4,K.z);CP.push(cc);ROW.push(P.row);HY.push(yawOf(P.w,0));
  mm.lookAt(cc,ll,V(0,1,0));VQ.push(new THREE.Quaternion().setFromRotationMatrix(mm));});
 SEGL=[];for(let i=0;i<NS-1;i++){const d=CP[i].distanceTo(CP[i+1]);SEGL.push(ROW[i]===ROW[i+1]?Math.max(4,d):Math.max(8,d+6));}}
const qh=new THREE.Quaternion(),qv=new THREE.Quaternion();
function poseAt(pc,outP,outQ){pc=Math.max(0,Math.min(NS-1,pc));const i=Math.min(NS-2,Math.floor(pc)),u=pc-i,A=CP[i],B=CP[i+1],same=ROW[i]===ROW[i+1];
 let yaw,k;
 if(same){outP.lerpVectors(A,B,u);yaw=HY[i];}
 else{const d=A.distanceTo(B);
  if(d<2.5){outP.lerpVectors(A,B,sm(u));yaw=HY[i]+Math.PI*sm(u);}
  else{k=c01((u-.16)/.68);outP.lerpVectors(A,B,k);const tr=yawOf(B.x-A.x,B.z-A.z);
   yaw=u<.16?HY[i]+angDiff(HY[i],tr)*sm(u/.16):(u>.84?tr+angDiff(tr,HY[i+1])*sm((u-.84)/.16):tr);}}
 qh.copy(qy(yaw));
 const a0=1-sm(u/.24),a1=1-sm((1-u)/.24);
 outQ.copy(qh);if(a0>0)outQ.slerp(VQ[i],a0);if(a1>0)outQ.slerp(VQ[i+1],a1);}
// ---- boneco em 1ª pessoa: braço blindado, luva e ferramenta de laser ----
sc.add(cam);
const GM=M(0x0b1626,.85,.32),WH=M(0xe9f1ff,.6,.3),BL=M(0x2f7bff,.6,.35),GLOW=emi(0x6fb0ff,1.4);
function mkArm(){const a=new THREE.Group();const add=(geo,mat,x,y,z,sx=1,sy=1,sz=1)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);a.add(m);return m;};
 const cyl=new THREE.CylinderGeometry(1,1,1,14);
 const fa=add(cyl,GM,0,0,.42,.062,.62,.062);fa.rotation.x=Math.PI/2;fa.scale.set(.062,.62,.062);
 const fb=add(cyl,BL,0,0,.2,.07,.14,.07);fb.rotation.x=Math.PI/2;
 add(bx,WH,0,.058,.36,.05,.012,.3);add(bx,GLOW,.064,0,.34,.01,.02,.22);add(bx,GLOW,-.064,0,.34,.01,.02,.22);
 add(bx,GM,0,0,.07,.11,.085,.16);                               // punho / luva
 for(let k=0;k<4;k++){add(bx,WH,-.036+k*.024,.02,-.045,.02,.034,.06);add(bx,GM,-.036+k*.024,-.004,-.075,.019,.03,.04);} // dedos fechados
 add(bx,WH,.062,-.01,.02,.025,.03,.09).rotation.y=.35;           // polegar
 return a;}
function mkTool(){const t=new THREE.Group();const add=(geo,mat,x,y,z,sx=1,sy=1,sz=1)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);t.add(m);return m;};
 const cyl=new THREE.CylinderGeometry(1,1,1,16);
 add(bx,GM,0,.03,-.12,.07,.085,.3);add(bx,WH,0,.078,-.1,.05,.012,.2);
 const bar=add(cyl,WH,0,.03,-.34,.022,.2,.022);bar.rotation.x=Math.PI/2;
 const ring=add(new THREE.TorusGeometry(.03,.007,6,16),GLOW,0,.03,-.3);const r2=add(new THREE.TorusGeometry(.03,.007,6,16),GLOW,0,.03,-.4);
 add(bx,GLOW,.038,.03,-.14,.006,.03,.16);add(bx,GLOW,-.038,.03,-.14,.006,.03,.16);
 add(new THREE.SphereGeometry(.016,10,8),GLOW,0,.03,-.455);
 add(bx,GM,0,-.05,-.03,.05,.1,.06).rotation.x=.25;                // empunhadura
 return t;}
const handR=new THREE.Group(),armR=mkArm(),tool=mkTool();handR.add(armR);tool.position.set(0,-.01,-.02);handR.add(tool);
const handL=new THREE.Group(),armL=mkArm();armL.scale.x=-1;handL.add(armL);
{const pad=new THREE.Mesh(bx,GM);pad.scale.set(.12,.01,.09);pad.position.set(0,.065,.22);handL.add(pad);const sc2=new THREE.Mesh(bx,GLOW);sc2.scale.set(.1,.004,.07);sc2.position.set(0,.072,.22);handL.add(sc2);}
handR.scale.setScalar(.7);handL.scale.setScalar(.7);cam.add(handR);cam.add(handL);
const laser=new THREE.Mesh(bx,new THREE.MeshBasicMaterial({color:0xbfe0ff,transparent:true,opacity:.9,fog:false}));laser.visible=false;laser.frustumCulled=false;sc.add(laser);
const rip=new THREE.Mesh(new THREE.TorusGeometry(.25,.025,6,32),new THREE.MeshBasicMaterial({color:0x9ccaff,transparent:true,opacity:0,fog:false}));rip.visible=false;sc.add(rip);
// ---- entrada: ← esquerda / → direita; índice e botão Contato VOAM, setas/roda/dedo CAMINHAM ----
const clamp=v=>Math.max(0,Math.min(NS-1,v));
const sm=t=>t<0?0:t>1?1:t*t*(3-2*t),c01=t=>Math.max(0,Math.min(1,t)),ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,3),backO=t=>{t=c01(t);const c1=1.4,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2);};
let pT=startStop(),p=pT,cur=Math.round(pT),drag=null,acc=0,lastStep=0,accT=0,fly=null;
const goto=i=>{i=clamp(Math.round(i));if(i===pT&&!fly)return;if(Math.abs(i-Math.round(p))>1&&!drag)startFly(i);else{fly=null;pT=i;}};
function startFly(i){const A=V(),B=V(),qA=new THREE.Quaternion(),qB=new THREE.Quaternion();poseAt(p,A,qA);poseAt(i,B,qB);const dist=A.distanceTo(B);
 fly={A,B,qA,qB,t0:clk.getElapsedTime(),dur:Math.min(2.2,.9+dist*.02),h:Math.min(14,3+dist*.18),i};pT=i;setCur(i);}
api.goto=goto;api.step=d=>{fly=null;pT=clamp(Math.round(pT)+d);};api.repaint=()=>poolSlots.forEach(s=>s.i=-1);
addEventListener('wheel',e=>{e.preventDefault();const now=performance.now();if(now-accT>250)acc=0;accT=now;let d=e.deltaY||e.deltaX;if(e.deltaMode===1)d*=33;acc+=d;
 if(Math.abs(acc)>50&&now-lastStep>420){api.step(acc>0?1:-1);acc=0;lastStep=now;}},{passive:false});
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='arrowleft'||k==='a'||k==='arrowup'||k==='w'||k==='pageup'){e.preventDefault();api.step(1);}else if(k==='arrowright'||k==='d'||k==='arrowdown'||k==='s'||k==='pagedown'||k===' '){e.preventDefault();api.step(-1);}else if(k==='home')goto(0);else if(k==='end')goto(NS-1);});
const ray=new THREE.Raycaster(),mp=new THREE.Vector2(9,9),tip=$('#tip');
function pickAt(e){mp.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mp,cam);
 const open=cd.filter(d=>d.k>.7).map(d=>d.plane);const ic=ray.intersectObjects(open,false)[0],it=ray.intersectObjects(click,true)[0];
 if(ic&&(!it||ic.distance<it.distance)){const idx=cd.findIndex(d=>d.plane===ic.object),sl=poolSlots.find(s=>s.i===idx);if(sl){const px=ic.uv.x*sl.cv.width,py=(1-ic.uv.y)*sl.hc,k=sl.rects.findIndex(r=>px>=r.x&&px<=r.x+r.w&&py>=r.y&&py<=r.y+r.h);return {slot:sl,k,url:k>=0?sl.rects[k].url:null,card:true};}return {card:true};}
 if(it){let o=it.object;while(o&&o.userData.go===undefined)o=o.parent;return o?{stop:o.userData.go}:null;}return null;}
host.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,p0:Math.round(pT),mv:false};});
let mx=0,my=0,smx=0,smy=0;
addEventListener('pointermove',e=>{if(drag&&(e.buttons!==0||e.pointerType==='touch')){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.mv&&Math.hypot(dx,dy)>9){drag.mv=true;fly=null;}if(drag.mv){const d=Math.abs(dx)>Math.abs(dy)?dx:dy;pT=clamp(drag.p0-d/300);host.style.cursor='grabbing';}return;}
 if(e.target!==host.querySelector('canvas'))return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(e.pointerType==='touch')return;
 const h=pickAt(e);let tx='',cr='';if(h&&h.url){tx='abrir ↗ '+h.url.replace('https://','');cr='pointer';}else if(h&&h.stop!==undefined&&h.stop!==cur){tx=pad(h.stop+1)+' · '+STOPS[h.stop].t+' — ir até lá';cr='pointer';}
 host.style.cursor=cr;tip.style.opacity=tx?1:0;if(tx)tip.textContent=tx;tip.style.left=(e.clientX+14)+'px';tip.style.top=(e.clientY+16)+'px';
 const sl=h&&h.slot;poolSlots.forEach(s=>{const nh=(s===sl)?h.k:-1;if(s.hov!==nh){s.hov=nh;if(s.i>=0)paintCard(s,s.i);}});});
addEventListener('pointerup',e=>{if(!drag)return;const d=drag;drag=null;host.style.cursor='';
 if(d.mv){const dl=pT-d.p0;pT=clamp(d.p0+(Math.abs(dl)>.12?Math.sign(dl):0));return;}
 if(e.target!==host.querySelector('canvas'))return;const h=pickAt(e);if(!h)return;if(h.url)window.open(h.url,'_blank','noopener');else if(h.stop!==undefined)goto(h.stop);});
// ---- laço ----
const clk=new THREE.Clock();let last=0;
const skipIntro=()=>{if(ready&&clk.getElapsedTime()-t0<9.6)t0=clk.getElapsedTime()-9.7;};['pointerdown','keydown','wheel'].forEach(ev=>addEventListener(ev,skipIntro,{passive:true}));
function size(){const w=innerWidth,h=innerHeight,np=w/h<.95;r.setPixelRatio(Math.min(devicePixelRatio,w<820?1.5:1.75));r.setSize(w,h);cam.aspect=w/h;cam.fov=np?58:50;cam.updateProjectionMatrix();
 if(np!==port||!CP.length){port=np;setMode();}buildPath();}
size();addEventListener('resize',size);setCur(cur);
const tmpP=V(),qa=new THREE.Quaternion(),bw=V(),tipW=V(),eul=new THREE.Euler(),lv=V(),oriR=V(.27,-.25,-.55),ptR=V(.2,-.19,-.5),oriL=V(-.28,-.26,-.52);
let spd=0,phase=0,armed=false,tArr=0,tClick=-9,clicked=false,ha=0,ext=0;
(function tick(){requestAnimationFrame(tick);
 const t=clk.getElapsedTime(),dt=Math.min(.1,t-last);last=t;const ta=ready?(reduce?60:t-t0):-1;U.uT.value=ta;
 roofM.opacity=Math.min(.14,Math.max(0,(ta-6)*.08));
 if(ta>6.5)pulses.forEach(q=>{q.visible=true;const u=q.userData;u.t+=u.sp*dt;if(u.t>1){u.t=0;u.l=lines[Math.floor(Math.random()*lines.length)];}q.position.lerpVectors(u.l[0],u.l[1],u.t);});
 // ----- movimento: voo (índice) ou caminhada (setas) -----
 const dragging=drag&&drag.mv;let flying=false,fu=0;
 if(fly){fu=(t-fly.t0)/fly.dur;if(fu>=1){p=fly.i;pT=p;fly=null;spd=0;}else flying=true;}
 if(!flying){
  if(dragging){p+=(pT-p)*(1-Math.exp(-dt*16));spd=Math.abs(pT-p)*18;}
  else{const d=pT-p;if(Math.abs(d)>1e-3){const sl=SEGL[Math.min(NS-2,Math.max(0,Math.floor(p-(d<0?1e-6:0))))]||10,rem=Math.abs(d)*sl,tv=Math.min(17,Math.max(5,rem*2.6));spd+=(tv-spd)*Math.min(1,dt*6);const st=spd*dt/sl;p=Math.abs(d)<=st?pT:p+Math.sign(d)*st;}else{p=pT;spd=0;}}
  if(reduce){p=pT;spd=0;}}
 const walking=flying||dragging||Math.abs(pT-p)>.004,arm=!walking&&ready&&ta>9.6;
 if(arm&&!armed){armed=true;tArr=t;clicked=false;}else if(!arm)armed=false;
 const since=armed?t-tArr:0,openI=(armed&&since>.55)?Math.round(pT):-1;
 if(armed&&!clicked&&since>.55){clicked=true;tClick=t;}
 const ci=flying?fly.i:Math.round(p);if(ci!==cur){cur=ci;setCur(cur);}
 poolSlots.forEach(s=>{if(s.i>=0&&Math.abs(p-s.i)>.9&&cd[s.i].k<=0){cd[s.i].cm.map=null;cd[s.i].cm.needsUpdate=true;s.i=-1;}});
 // ----- cards (quadros 3D) -----
 cd.forEach((d,i)=>{d.k=c01(d.k+(i===openI?dt/1.0:-dt/.4));
  const near=flying?Math.abs(fly.i-i)<.75:Math.abs(p-i)<.75;
  if(near||d.k>0){let sl=poolSlots.find(s=>s.i===i);if(!sl&&near){sl=poolSlots.find(s=>s.i<0);if(sl){sl.hov=-1;paintCard(sl,i);d.cm.map=sl.tex;d.cm.needsUpdate=true;}}}
  const sl=poolSlots.find(s=>s.i===i),k=d.k;
  if(!sl||k<=.002){d.grp.visible=false;d.orb.visible=false;d.bm.visible=false;return;}
  const c=CARD(),hh=sl.hc*c.w/c.W,P=d.P,K=cardK(P,hh);
  const ob=ease(k/.28)*(1-ease((k-.3)/.25));d.orb.visible=ob>.01;d.orb.position.copy(d.origin);d.orb.scale.setScalar(.2+1.3*ob);
  const pk=sm((k-.18)/.82),pe=backO(pk),sx=ease(pk/.5),sy=backO((pk-.2)/.8);
  d.grp.visible=pk>.01;d.grp.position.lerpVectors(d.origin,K,Math.min(1.04,pe));d.grp.position.y+=Math.sin(t*1.3+i)*.05*pk;
  d.grp.rotation.y=(P.f>0?Math.PI:0)+(1-ease(pk))*1.4*P.w+Math.sin(t*.9+i)*.03*pk;d.grp.scale.set(Math.max(.001,sx),Math.max(.001,sy),1);
  const W2=c.w,bd=.24,F=d.fr;d.plane.scale.set(W2,hh,1);d.slab.scale.set(W2+bd*2,hh+bd*2,.1);d.slab.position.z=-.1;d.edges.scale.set(W2+bd*2,hh+bd*2,.38);d.edges.position.z=.02;
  F.t.scale.set(W2+bd*2,bd,.38);F.t.position.set(0,(hh+bd)/2,.02);F.b.scale.copy(F.t.scale);F.b.position.set(0,-(hh+bd)/2,.02);
  F.l.scale.set(bd,hh,.38);F.l.position.set(-(W2+bd)/2,0,.02);F.r.scale.copy(F.l.scale);F.r.position.set((W2+bd)/2,0,.02);
  F.it.scale.set(W2,.05,.05);F.it.position.set(0,hh/2,.19);F.ib.scale.copy(F.it.scale);F.ib.position.set(0,-hh/2,.19);
  F.il.scale.set(.05,hh,.05);F.il.position.set(-W2/2,0,.19);F.ir.scale.copy(F.il.scale);F.ir.position.set(W2/2,0,.19);
  F.bolts.forEach((q,j)=>q.position.set((j%2?1:-1)*(W2/2+bd/2),(j<2?1:-1)*(hh/2+bd/2),.22));
  d.cm.opacity=c01(pk*2);d.edges.material.opacity=c01(pk*2);
  d.bm.visible=true;const pa=d.bm.geometry.attributes.position;pa.setXYZ(0,d.origin.x,d.origin.y,d.origin.z);pa.setXYZ(1,d.grp.position.x,d.grp.position.y,d.grp.position.z);pa.needsUpdate=true;d.bm.material.opacity=.7*Math.min(1,k*3)*(1-pe*.7);});
 // ----- totens: encolhem quando o quadro cresce -----
 tot.forEach((g,i)=>{const u=g.userData,rk=ease((ta-5.4-i*.1)/.7),on=Math.abs(p-i)<.5,ek=ease(cd[i].k);g.scale.setScalar(Math.max(.001,rk*(1-.72*ek)));g.visible=rk>0;
  const q=u.sc3,sp=q.userData.sp;q.rotation.y=sp.sway?Math.sin(t*.6+i)*.5:t*.7+i;q.position.y=3.5+Math.sin(t*1.6+i)*.1;
  if(sp.gear){sp.gear[0].rotation.z=t*.6;sp.gear[1].rotation.z=-t*.6*1.7+.13;}
  if(sp.rings)sp.rings.forEach((m,j)=>{const f=((t*.5+j/3)%1);m.scale.setScalar(.4+f*1.6);m.material.opacity=1-f;m.material.transparent=true;});
  u.ringM.emissive.setHex(on?0xffffff:0x2f7bff);u.ringM.color.setHex(on?0xbfe0ff:0x2f7bff);u.ringM.emissiveIntensity=1+Math.sin(t*3+i)*.3;
  const flash=(i===cur&&clicked)?c01(1-(t-tClick)/.5):0;u.bt.material.emissiveIntensity=.7+(on&&armed?.5+Math.sin(t*8)*.3:0)+flash*3;
  u.lb.material.opacity=1-ek;});
 smx+=(mx-smx)*.05;smy+=(my-smy)*.05;
 // ----- câmera -----
 const b=ready?1-sm(ta/9.4):1,ang=.9+Math.max(0,ta)*.2;
 if(flying){const e=sm(fu);tmpP.lerpVectors(fly.A,fly.B,e);tmpP.y+=Math.sin(Math.PI*e)*fly.h;qa.slerpQuaternions(fly.qA,fly.qB,sm(c01(fu*1.15)));}
 else poseAt(p,tmpP,qa);
 const mv=flying?0:Math.min(1,spd/7);phase+=spd*dt*.9;
 const lookT=V(0,3,0);
 if(b>.002){tmpP.lerp(V(Math.sin(ang)*50,24,Math.cos(ang)*50),b);}
 cam.position.set(tmpP.x+smx*1.1+Math.sin(phase)*.05*mv,tmpP.y-smy*.2+Math.abs(Math.sin(phase))*.11*mv+(flying?0:0),tmpP.z);
 if(b>.002){const L=V(0,0,-1).applyQuaternion(qa).multiplyScalar(30).add(tmpP);L.lerp(lookT,b);cam.lookAt(L);}else cam.quaternion.copy(qa);
 cam.rotateZ(Math.sin(phase)*.012*mv+(flying?Math.sin(Math.PI*fu)*.05:0));
 const fvk=(port?58:50)+3.5*mv+(flying?9*Math.sin(Math.PI*fu):0);if(Math.abs(cam.fov-fvk)>.05){cam.fov+=(fvk-cam.fov)*Math.min(1,dt*8);cam.updateProjectionMatrix();}
 // ----- braços, ferramenta e laser -----
 ha+=((armed?1:0)-ha)*Math.min(1,dt*9);ext+=((armed&&since>.2)?(1-ext):(0-ext))*Math.min(1,dt*(armed?12:16));
 cam.updateMatrixWorld(true);btns[Math.min(NS-1,cur)].getWorldPosition(bw);
 const bob=Math.sin(phase*2)*.014*mv,sway=Math.sin(phase)*.012*mv;
 const hx=Math.max(.4,Math.min(1,cam.aspect/1.3));handR.position.lerpVectors(oriR,ptR,ha);handR.position.x*=hx;handR.position.y+=bob*(1-ha)+(flying?-.05*Math.sin(Math.PI*fu):0);handR.position.x+=sway*(1-ha);
 const tp=clicked?c01(1-(t-tClick)/.2):0;handR.position.z+=Math.sin(tp*Math.PI)*.07;
 if(ha>.02){lv.copy(bw);cam.worldToLocal(lv);lv.sub(handR.position).normalize();eul.set(Math.asin(lv.y)*ha*.5+.02*(1-ha),Math.atan2(-lv.x,-lv.z)*ha*.45+.05*(1-ha),0,'YXZ');handR.rotation.copy(eul);handR.rotation.x+=tp*.05;}
 else{handR.rotation.set(.02+Math.sin(phase)*.03*mv,.05,0);}
 handL.position.set(oriL.x*hx-sway,oriL.y+Math.sin(phase*2+1.2)*.014*mv+(flying?-.05*Math.sin(Math.PI*fu):0),oriL.z);handL.rotation.set(.1+Math.sin(phase+1)*.04*mv,-.05,0);
 handR.updateMatrixWorld(true);tipW.set(0,.03,-.46);tool.localToWorld(tipW);
 if(ext>.02&&ha>.5){lv.copy(bw).sub(tipW);const L=lv.length();laser.visible=true;laser.position.copy(tipW).addScaledVector(lv,.5*ext);laser.scale.set(.012*(1+tp*2),.012*(1+tp*2),L*ext);laser.lookAt(bw);laser.material.opacity=.6+.35*Math.sin(t*30);}else laser.visible=false;
 const rs=(t-tClick)/.8;if(clicked&&rs<1&&rs>=0){rip.visible=true;rip.position.copy(bw);rip.rotation.y=tot[cur].rotation.y;rip.scale.setScalar(1+rs*5);rip.material.opacity=1-rs;}else rip.visible=false;
 r.render(sc,cam);})();
}
