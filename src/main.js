import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';
import './simulation.css';
import './dashboard.css';

const canvas=document.querySelector('#scene'),wrap=document.querySelector('#canvas-wrap');
const scene=new THREE.Scene();scene.background=new THREE.Color('#182129');scene.fog=new THREE.Fog('#182129',18,42);
const camera=new THREE.PerspectiveCamera(38,1,.1,100);const home={position:new THREE.Vector3(10,8.3,12),target:new THREE.Vector3(0,1.4,0)};camera.position.copy(home.position);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
const controls=new OrbitControls(camera,canvas);controls.target.copy(home.target);controls.enableDamping=true;controls.dampingFactor=.06;controls.minDistance=5;controls.maxDistance=24;controls.maxPolarAngle=Math.PI*.49;
scene.add(new THREE.HemisphereLight(0xc7e4ff,0x252b30,2.1));const key=new THREE.DirectionalLight(0xffefda,3.1);key.position.set(-5,12,7);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.camera.left=-13;key.shadow.camera.right=13;key.shadow.camera.top=12;key.shadow.camera.bottom=-12;key.shadow.bias=-.0003;scene.add(key);const fill=new THREE.DirectionalLight(0x6ea9df,1.3);fill.position.set(7,7,-6);scene.add(fill);const rim=new THREE.PointLight(0x2379bd,45,15);rim.position.set(-3,4,-2);scene.add(rim);
const mat=(color,metalness=0,roughness=.5,extra={})=>new THREE.MeshStandardMaterial({color,metalness,roughness,...extra});const graphite=mat('#303a43',.78,.31),dark=mat('#11171c',.35,.48),silver=mat('#87939b',.86,.24),aluminum=mat('#aeb9bf',.82,.28),beltMat=mat('#222a2f',.17,.72),blue=mat('#1988d0',.65,.27),blueLight=mat('#53bcff',.4,.22,{emissive:'#1685d4',emissiveIntensity:1.4}),green=mat('#36d591',.15,.23,{emissive:'#1bbd79',emissiveIntensity:1.2}),yellow=mat('#e6b943',.32,.4),floorMat=mat('#29333a',.32,.74),guardMat=new THREE.MeshStandardMaterial({color:'#47788d',metalness:.2,roughness:.2,transparent:true,opacity:.17,side:THREE.DoubleSide});
const root=new THREE.Group();scene.add(root);const add=(geo,material,parent=root,pos=[0,0,0],rot=[0,0,0],cast=true,receive=true)=>{const m=new THREE.Mesh(geo,material);m.position.set(...pos);m.rotation.set(...rot);m.castShadow=cast;m.receiveShadow=receive;parent.add(m);return m};const box=(w,h,d,material,parent=root,pos=[0,0,0],rot=[0,0,0])=>add(new THREE.BoxGeometry(w,h,d),material,parent,pos,rot);const cyl=(r1,r2,len,material,parent=root,pos=[0,0,0],axis='y',segments=24)=>{const m=add(new THREE.CylinderGeometry(r1,r2,len,segments),material,parent,pos);if(axis==='x')m.rotation.z=Math.PI/2;if(axis==='z')m.rotation.x=Math.PI/2;return m};const sphere=(r,material,parent,pos)=>add(new THREE.SphereGeometry(r,16,12),material,parent,pos);
// Warehouse floor and architectural structure
box(30,.18,24,floorMat,root,[0,-.12,0]);const floorLines=mat('#465159',.1,.8);for(let x=-14;x<=14;x+=2)box(.012,.006,24,floorLines,root,[x,-.025,0]);for(let z=-10;z<=10;z+=2)box(30,.006,.012,floorLines,root,[0,-.025,z]);
const wall=mat('#202a31',.45,.65),beam=mat('#39454c',.7,.38);box(30,7,.22,wall,root,[0,3.35,-9]);for(let x=-13;x<=13;x+=4){box(.16,6.8,.18,beam,root,[x,3.25,-8.82]);box(30,.12,.17,beam,root,[0,6.3,-8.8]);}for(let x=-12;x<=12;x+=4){const lamp=box(2.2,.08,.32,mat('#d4e8eb',.1,.25,{emissive:'#b3e6ff',emissiveIntensity:.55}),root,[x,6.1,-7.5]);box(2.5,.1,.48,dark,root,[x,6.2,-7.5]);}
// Safety floor markings around the machinery
const stripe=mat('#b38d36',.2,.55);for(let x=-4.9;x<=4.9;x+=.32)box(.16,.014,.12,stripe,root,[x,-.022,2.75],[0,0,-.28]);
// Conveyor frame, extruded profile rails, feet and cross members
const beltY=1.42,beltLength=8.7,beltWidth=1.45;for(const z of [-.78,.78]){box(8.5,.17,.16,graphite,root,[0,1.05,z]);box(8.55,.11,.12,aluminum,root,[0,1.16,z]);box(8.38,.09,.06,blue,root,[0,1.245,z]);for(const x of [-3.65,3.65]){box(.18,1.05,.18,graphite,root,[x,.52,z]);box(.48,.1,.45,graphite,root,[x,.02,z]);box(.24,.15,.23,silver,root,[x,.08,z]);}for(const x of [-2.4,0,2.4])box(.12,.12,1.48,silver,root,[x,.98,0]);}for(const x of [-3.5,-1.75,0,1.75,3.5]){cyl(.065,.065,1.24,graphite,root,[x,1.31,0],'z');box(.1,.12,1.2,graphite,root,[x,1.3,0]);}
// Conveyor belt loop surfaces and rollers
box(8.18,.11,1.38,beltMat,root,[0,beltY,0]);box(8.12,.09,1.36,dark,root,[0,.96,0]);for(const x of [-4.03,4.03]){cyl(.14,.14,1.43,silver,root,[x,beltY,0],'z',32);for(const z of [-.7,.7]){cyl(.2,.2,.1,dark,root,[x,beltY,z],'z');cyl(.115,.115,.12,blue,root,[x,beltY,z*1.06],'z');}}for(let x=-3.5;x<=3.5;x+=.9)cyl(.065,.065,1.25,graphite,root,[x,1.31,0],'z');
const beltCleats=[];for(let x=-4;x<4;x+=.32)beltCleats.push(box(.018,.012,1.28,mat('#38434a',.35,.65),root,[x,beltY+.061,0]));
// Motor, reducer, coupling and end drive assembly on left side
const motor=box(.76,.56,.72,blue,root,[-4.62,.83,0]);cyl(.29,.29,.66,graphite,root,[-4.59,.83,.55],'z');for(let i=-2;i<=2;i++)box(.045,.58,.04,aluminum,root,[-4.62+i*.13,.83,.37]);cyl(.3,.34,.45,yellow,root,[-4.12,.83,0],'x');cyl(.14,.14,.35,silver,root,[-3.86,.83,0],'x');box(.34,.34,.5,graphite,root,[-4.12,.46,.48]);
// Electrical cabinet with door, vents, display, buttons and wiring
const cabinet=new THREE.Group();root.add(cabinet);box(1.05,1.72,.75,graphite,cabinet,[0,0,0]);box(.92,1.58,.09,mat('#3c4850',.68,.3),cabinet,[0,0,.42]);box(.38,.22,.035,mat('#0b1a20',.4,.2,{emissive:'#073a58',emissiveIntensity:.4}),cabinet,[-.18,.47,.49]);box(.28,.035,.016,blueLight,cabinet,[-.18,.47,.516]);for(let i=0;i<5;i++)box(.34,.025,.02,dark,cabinet,[-.17,.14-i*.085,.51]);for(let y of [.37,.16,-.05]){cyl(.045,.045,.03,green,cabinet,[.24,y,.52],'z');}cyl(.07,.07,.035,mat('#d33c32',.15,.22),cabinet,[.24,-.32,.52],'z');box(.07,.06,.035,silver,cabinet,[.42,.67,.5]);for(const [a,b] of [[-.48,-.8],[.45,-.8]])box(.1,.14,.1,graphite,cabinet,[a,b,0]);cabinet.position.set(-5.35,1.34,-2.15);cabinet.rotation.y=.28;
// Sensors over the belt: optical, inductive and capacitive with anchored portal frames
const sensorFixtures=[];const sensorZones={};
for(const fixture of [{key:'optical',x:-2.05},{key:'inductive',x:0},{key:'capacitive',x:1.83},{key:'optical',x:3.05}]){
  const {key:kind,x}=fixture;
  for(const z of [-.52,.52]){box(.075,.8,.075,aluminum,root,[x,1.94,z]);box(.1,.08,.1,blue,root,[x,1.56,z]);}
  box(.14,.09,1.14,graphite,root,[x,2.34,0]);
  box(.23,.19,.24,kind==='optical'?blue:graphite,root,[x,2.2,0]);
  box(.12,.07,.035,blueLight,root,[x,2.19,.13]);
  const ledMat=mat('#28414e',.1,.26,{emissive:'#123247',emissiveIntensity:.2});
  const led=sphere(.048,ledMat,root,[x,2.34,.58]);
  const zoneMat=new THREE.MeshBasicMaterial({color:'#46b5ff',transparent:true,opacity:.09,depthWrite:false});
  const zone=box(.025,.34,1.2,zoneMat,root,[x,1.68,0]);
  sensorFixtures.push({kind,led,ledMat,zone,zoneMat,x});
  if(!sensorZones[kind])sensorZones[kind]=[];sensorZones[kind].push(zone);
}
// Pusher sorting station: pneumatic cylinder, guide rails and sliding pusher
const pusher=new THREE.Group();root.add(pusher);cyl(.09,.09,.72,silver,pusher,[0,0,-.25],'z');cyl(.16,.16,.25,blue,pusher,[0,0,.18],'z');box(.76,.09,.09,aluminum,pusher,[0,-.24,-.3]);box(.76,.45,.14,blue,pusher,[0,-.18,-.63]);for(const x of [-.3,.3])cyl(.035,.035,.74,graphite,pusher,[x,-.02,-.3],'z');pusher.position.set(3.42,1.7,.95);pusher.userData.homeZ=.95;
// Guard panels and posts, safety mesh around actuation zone
for(const x of [-2.55,2.55])for(const z of [-1.28,1.28]){box(.11,.82,.11,yellow,root,[x,1.74,z]);box(.18,.08,.18,dark,root,[x,1.3,z]);}for(const x of [-2.55,2.55])box(.06,.62,2.45,guardMat,root,[x,1.8,0]);for(const z of [-1.28,1.28])box(5.1,.62,.06,guardMat,root,[0,1.8,z]);
// Cable conduits, sensor wiring and control cabinet connection
const tube=(pts,r,material,parent=root)=>{const curve=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));const mesh=add(new THREE.TubeGeometry(curve,32,r,8,false),material,parent);return mesh;};const cable=mat('#161b1e',.08,.85);tube([[-4.7,1.08,.48],[-4,1.35,1.05],[-2.7,2.55,.55],[-2.05,2.52,.1],[0,2.52,.1],[1.83,2.52,.1],[3.05,2.52,.1]],.035,cable);tube([[-4.82,.61,.45],[-5,.65,.7],[-5.3,.7,.75],[-5.35,.74,.7]],.045,cable);for(let x of [-2.05,0,1.83,3.05])tube([[x,2.3,.18],[x,2.52,.25],[x,2.48,.45]],.018,blue,root);
// Emergency stop mounted at operator-side corner with clear red mushroom cap
const estopBase=box(.42,.14,.42,dark,root,[4.6,.54,1.14]);cyl(.12,.12,.11,mat('#d7dce0',.5,.25),root,[4.6,.67,1.14]);cyl(.105,.105,.12,mat('#dd342d',.1,.2,{emissive:'#7a0a08',emissiveIntensity:.3}),root,[4.6,.78,1.14]);
// Three collection bins on discharge side; chassis, lips, inner dark cavity, labels
const bins=[];const binColors=[mat('#617a89',.68,.33),mat('#6f7196',.52,.34),mat('#9a7846',.58,.38)];const binNames=['FERROSO','NÃO FERROSO','NÃO METÁLICO'];
for(let i=0;i<3;i++){
  const x=5.15,z=-1.45+i*1.48;
  box(1.18,.1,1.12,graphite,root,[x,.13,z]);
  for(const xx of [x-.55,x+.55])box(.08,.75,1.1,binColors[i],root,[xx,.49,z]);
  for(const zz of [z-.52,z+.52])box(1.15,.75,.08,binColors[i],root,[x,.49,zz]);
  box(1,.05,.94,dark,root,[x,.205,z]);
  for(let xx of [x-.4,x+.4])cyl(.11,.11,.08,silver,root,[xx,.12,z-.4],'z');
  box(.72,.26,.035,dark,root,[x,.7,z+.575]);box(.58,.035,.015,binColors[i],root,[x,.74,z+.6]);
  bins.push({index:i,x,z,count:0,capacity:6,pieces:[]});
}
const chutes=[];
for(let i=0;i<3;i++){
  const startX=3.42,endX=4.86,targetZ=bins[i].z,dx=endX-startX,dz=targetZ,length=Math.hypot(dx,dz);
  const yaw=-Math.atan2(dz,dx),pitch=-Math.atan2(.55,length),midZ=dz/2;
  const surface=box(length,.07,.62,binColors[i],root,[(startX+endX)/2,1.2,midZ],[0,yaw,pitch]);
  for(const side of [-.29,.29])box(length,.16,.055,aluminum,root,[(startX+endX)/2+side*Math.sin(yaw),1.3,midZ+side*Math.cos(yaw)],[0,yaw,pitch]);
  chutes.push({surface,index:i});
}
// Procedural workpieces carry private material data used by the conceptual sensor model.
const objectMats={ferrous:mat('#89969d',.9,.24),nonferrous:mat('#bd8749',.82,.27),plastic:mat('#286a88',.14,.32),brass:mat('#c7a34e',.84,.22),rubber:mat('#252a2d',.04,.8),whitePolymer:mat('#c7d0d3',.08,.4)};
const materialProfiles={ferrous:{conductivity:.9,permeability:.94,dielectric:.18,opticalTone:.18,reflectance:.86,roughness:.72},nonferrous:{conductivity:.78,permeability:.08,dielectric:.32,opticalTone:.84,reflectance:.68,roughness:.48},plastic:{conductivity:.04,permeability:.02,dielectric:.88,opticalTone:.38,reflectance:.25,roughness:.76}};
const items=[];let nextItemId=0,feedSequence=0,priorMode='auto';
const feedPattern=['ferrous','nonferrous','plastic','ferrous','plastic','nonferrous'];
const sim={running:true,emergency:false,mode:'auto',speed:.8,feedRate:12,scenario:'normal',time:0,nextFeedAt:.35,pendingManual:[],total:0,correct:0,incorrect:0,ferrous:0,nonferrous:0,plastic:0,modeCounts:{auto:0,manual:0},modeSeconds:{auto:0,manual:0},servoCycles:0,sensorReadings:{optical:0,inductive:0,capacitive:0},recoveryCount:0,productionHistory:[{time:0,total:0}],eventLog:[],nextEventId:0,activeAlert:null,misclassificationUsed:false,sensorHealth:{optical:true,inductive:true,capacitive:true},sensorPulseUntil:{optical:0,inductive:0,capacitive:0},sensorValues:{optical:'pronto',inductive:'pronto',capacitive:'pronto'},servoTarget:0,servoExtendedUntil:0,obstructionActive:false};
const validationKeys={responses:'sorttech.validation.responses.v1',experiments:'sorttech.validation.experiments.v1'};
function readLocalList(key){try{const value=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(value)?value:[];}catch{return[];}}
const evidence={responses:readLocalList(validationKeys.responses),experiments:readLocalList(validationKeys.experiments)};
const validationExperiment={active:false,mode:null,sequence:[],sequenceIndex:0,completed:0,results:[],currentItem:null,pendingReview:false,startedAt:0,startedISO:'',runId:null};
let presentation={active:false,step:0,startedAt:0,remaining:120};
let validationProfileFilter='all';
const dom={count:document.querySelector('#count-total'),accuracy:document.querySelector('#accuracy-value'),runState:document.querySelector('#run-state'),statusText:document.querySelector('#status-text'),statusPill:document.querySelector('#status-pill'),simClock:document.querySelector('#session-clock'),alertCard:document.querySelector('#fault-card'),alertTitle:document.querySelector('#fault-title'),alertMessage:document.querySelector('#fault-message'),sceneAlert:document.querySelector('#simulation-alert'),sceneAlertText:document.querySelector('#simulation-alert-text')};
const obstruction=new THREE.Group();root.add(obstruction);obstruction.visible=false;box(.42,.3,.5,yellow,obstruction,[0,0,0]);for(let i=-1;i<=1;i++)box(.075,.305,.51,dark,obstruction,[i*.14,0,0],[0,0,-.45]);obstruction.position.set(2.6,1.65,0);
function makeItem(type,{x=-3.88,lane=(validationExperiment.active?0:(Math.random()-.5)*.2),sourceMode=sim.mode}={}){
  const id=nextItemId++,group=new THREE.Group();root.add(group);
  const size=[.88,1,1.12,1.2][id%4],choice=id%3;let geometry,material,shape;
  if(type==='ferrous'){material=objectMats.ferrous;if(choice===0){geometry=new THREE.CylinderGeometry(.145*size,.145*size,.24*size,24);shape='Bucha de aço';}else if(choice===1){geometry=new THREE.BoxGeometry(.34*size,.21*size,.25*size);shape='Bloco de aço';}else{geometry=new THREE.TorusGeometry(.135*size,.05*size,10,24);shape='Anel de aço';}}
  else if(type==='nonferrous'){material=choice===1?objectMats.brass:objectMats.nonferrous;if(choice===0){geometry=new THREE.CylinderGeometry(.12*size,.12*size,.27*size,20);shape='Tarugo de alumínio';}else if(choice===1){geometry=new THREE.CylinderGeometry(.14*size,.14*size,.23*size,6);shape='Porca de latão';}else{geometry=new THREE.BoxGeometry(.3*size,.19*size,.24*size);shape='Retalho de cobre';}}
  else{material=choice===1?objectMats.rubber:choice===2?objectMats.whitePolymer:objectMats.plastic;if(choice===0){geometry=new THREE.BoxGeometry(.31*size,.2*size,.29*size);shape='Bloco polimérico';}else if(choice===1){geometry=new THREE.SphereGeometry(.15*size,16,12);shape='Componente de borracha';}else{geometry=new THREE.ConeGeometry(.15*size,.26*size,6);shape='Peça plástica moldada';}}
  const rotation=type==='ferrous'&&choice===2?[Math.PI/2,0,id*.47]:[0,id*.71,0];
  add(geometry,material,group,[0,.13,0],rotation);
  if(type==='ferrous'&&choice===0)cyl(.075*size,.075*size,.035,silver,group,[0,.255*size,0],'y');
  if(type==='nonferrous'&&choice===1)cyl(.055*size,.055*size,.012,dark,group,[0,.25*size,0],'y');
  group.position.set(x,1.48,lane);
  const item={id,type,category:type,profile:{...materialProfiles[type]},shape,size,group,lane,sourceMode,phase:'belt',sensors:{optical:null,inductive:null,capacitive:null},predicted:null,binIndex:null,classificationReady:false,misclassified:false,previousX:x,fallVelocity:0,counted:false};
  items.push(item);return item;
}
function disposeItem(item){root.remove(item.group);item.group.traverse(child=>{if(child.isMesh)child.geometry.dispose();});const at=items.indexOf(item);if(at>=0)items.splice(at,1);}
function clearStoredBin(bin){for(const piece of [...bin.pieces])disposeItem(piece);bin.pieces.length=0;bin.count=0;}
function prefillBin(bin,materialType,targetCount){
  while(bin.pieces.length<targetCount){
    const item=makeItem(materialType,{x:bin.x,lane:bin.z}),index=bin.pieces.length,row=Math.floor(index/3),column=index%3;
    item.phase='stored';item.binIndex=bin.index;item.predicted=materialType;item.group.position.set(bin.x+(column-1)*.31,.24+row*.3,bin.z+(row%2===0?-.15:.15));
    bin.pieces.push(item);
  }
  bin.count=bin.pieces.length;
}
function sessionTimeLabel(seconds=sim.time){
  const minutes=Math.floor(seconds/60),remaining=Math.floor(seconds%60);
  return String(minutes).padStart(2,'0')+':'+String(remaining).padStart(2,'0');
}
function recordEvent(category,message,severity='info'){
  const event={id:sim.nextEventId++,time:sim.time,category,message,severity};
  sim.eventLog.push(event);if(sim.eventLog.length>80)sim.eventLog.shift();
  renderEventLog();renderCharts();renderValidation();
}
function renderEventLog(){
  const target=document.querySelector('#event-list');
  if(!target)return;
  const limit=eventDisplayLimit||4,events=sim.eventLog.slice(-limit).reverse();
  if(!events.length){target.innerHTML='<div class="empty-events">Aguardando eventos da simulação</div>';return;}
  target.innerHTML=events.map(event=>'<div class="event-row '+event.severity+'"><time>'+sessionTimeLabel(event.time)+'</time><i></i><span>'+event.message+'</span></div>').join('');
}
function renderValidation(){
  const checks=[
    ['Leitura óptica observada',sim.sensorReadings.optical>0,sim.sensorReadings.optical+' leituras'],
    ['Resposta indutiva observada',sim.sensorReadings.inductive>0,sim.sensorReadings.inductive+' leituras'],
    ['Resposta capacitiva observada',sim.sensorReadings.capacitive>0,sim.sensorReadings.capacitive+' leituras'],
    ['Peça entregue a um destino',sim.total>0,sim.total+' depósitos'],
    ['Contagem de saída consistente',sim.total===sim.correct+sim.incorrect,sim.correct+' corretas + '+sim.incorrect+' incorretas'],
    ['Recuperação de falha observada',sim.recoveryCount>0,sim.recoveryCount+' recuperações'],
  ];
  const passed=checks.filter(row=>row[1]).length;
  document.querySelector('#validation-summary').textContent=passed+' de '+checks.length+' critérios observados';
  document.querySelector('#validation-list').innerHTML=checks.map(row=>'<div class="validation-row '+(row[1]?'pass':'pending')+'"><i></i><span>'+row[0]+'</span><b>'+row[2]+'</b></div>').join('');
  renderValidationEvidence();
}
function persistEvidence(kind){
  try{localStorage.setItem(validationKeys[kind],JSON.stringify(evidence[kind]));return true;}
  catch(error){console.warn('Não foi possível salvar as evidências localmente.',error);return false;}
}
function approvalStats(test){
  const cohort=evidence.responses.filter(response=>validationProfileFilter==='all'||response.profile===validationProfileFilter),yes=cohort.filter(test).length;
  return{yes,total:cohort.length,pct:cohort.length?Math.round(yes/cohort.length*100):null};
}
function updateBmcCard(key,stats,target){
  const pct=document.querySelector('#bmc-'+key+'-pct'),bar=document.querySelector('#bmc-'+key+'-bar'),count=document.querySelector('#bmc-'+key+'-count'),state=document.querySelector('#bmc-'+key+'-state');
  pct.textContent=stats.pct===null?'—':stats.pct+'%';bar.style.width=(stats.pct??0)+'%';
  count.textContent=stats.pct===null?'Aguardando respostas':stats.yes+' de '+stats.total+' respostas positivas';
  state.textContent=stats.pct===null?'Sem dados':stats.pct>=target?'Meta atingida':'Abaixo da meta';state.classList.toggle('met',stats.pct!==null&&stats.pct>=target);
}
function renderExperimentComparison(){
  const host=document.querySelector('#experiment-results');
  const manual=evidence.experiments.find(run=>run.mode==='manual'&&run.sequenceKey==='sequencia-sorttech-v1-6');
  const automatic=evidence.experiments.find(run=>run.mode==='auto'&&run.sequenceKey==='sequencia-sorttech-v1-6');
  if(!manual||!automatic){host.innerHTML='<div class="experiment-empty">Conclua um teste manual e um automatizado para comparar as condições equivalentes.</div>';return;}
  const percent=(value,total)=>total?Math.round(value/total*100):0;
  const delta=manual.productivity>0?((automatic.productivity-manual.productivity)/manual.productivity*100):null;
  host.innerHTML='<div class="comparison-caption"><b>RESULTADOS DE SIMULAÇÃO</b><span>Sequência igual de '+manual.total+' peças · '+new Date(automatic.completedISO).toLocaleDateString('pt-BR')+' / '+new Date(manual.completedISO).toLocaleDateString('pt-BR')+'</span></div><div class="comparison-table-wrap"><table class="comparison-table"><thead><tr><th>Indicador</th><th>Manual</th><th>Automatizado</th></tr></thead><tbody><tr><th>Tempo total</th><td>'+formatExperimentTime(manual.durationMs)+'</td><td>'+formatExperimentTime(automatic.durationMs)+'</td></tr><tr><th>Peças processadas</th><td>'+manual.total+'</td><td>'+automatic.total+'</td></tr><tr><th>Classificações corretas</th><td>'+manual.correct+'</td><td>'+automatic.correct+'</td></tr><tr><th>Erros de classificação</th><td>'+manual.incorrect+'</td><td>'+automatic.incorrect+'</td></tr><tr><th>Taxa de precisão</th><td>'+percent(manual.correct,manual.total)+'%</td><td>'+percent(automatic.correct,automatic.total)+'%</td></tr><tr><th>Produtividade</th><td>'+manual.productivity.toFixed(1).replace('.',',')+' peças/min</td><td>'+automatic.productivity.toFixed(1).replace('.',',')+' peças/min</td></tr><tr><th>Variação automatizada x manual</th><td colspan="2">'+(delta===null?'Indisponível':(delta>=0?'+':'')+delta.toFixed(1).replace('.',',')+'%')+'</td></tr></tbody></table></div>';
}
function formatExperimentTime(milliseconds){const seconds=Math.max(0,Math.floor(milliseconds/1000));return String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');}
function renderExperimentHistory(){
  const host=document.querySelector('#experiment-history-list'),count=document.querySelector('#experiment-history-count');
  count.textContent=evidence.experiments.length+' teste'+(evidence.experiments.length===1?'':'s');
  if(!evidence.experiments.length){host.innerHTML='<span class="empty-events">Nenhum teste concluído neste navegador.</span>';return;}
  host.innerHTML=evidence.experiments.slice(0,100).map(run=>'<div class="history-row"><span>'+new Date(run.completedISO).toLocaleString('pt-BR')+'</span><b>'+(run.mode==='manual'?'Manual':'Automatizado')+'</b><span>'+run.total+' peças · '+run.correct+' acertos · '+formatExperimentTime(run.durationMs)+'</span></div>').join('');
}
function renderResponseHistory(){
  const host=document.querySelector('#response-history');document.querySelector('#response-count').textContent=evidence.responses.length+' resposta'+(evidence.responses.length===1?'':'s');
  if(!evidence.responses.length){host.innerHTML='<span class="empty-events">Nenhuma resposta registrada.</span>';return;}
  host.innerHTML=evidence.responses.slice(-5).reverse().map(response=>'<div class="history-row"><span>'+new Date(response.createdISO).toLocaleString('pt-BR')+'</span><b>'+response.id+'</b><span>'+(response.profile==='real'?'Potencial cliente real':'Público-alvo simulado')+'</span></div>').join('');
}
function renderValidationEvidence(){
  const value=approvalStats(response=>response.q2>=4),segment=approvalStats(response=>response.q1>=4),revenue=approvalStats(response=>response.q6==='yes'||response.q6==='maybe');
  updateBmcCard('value',value,80);updateBmcCard('segment',segment,70);updateBmcCard('revenue',revenue,60);
  document.querySelector('#validation-summary').textContent=evidence.responses.length+' respostas · '+evidence.experiments.length+' testes concluídos';
  renderResponseHistory();renderExperimentHistory();renderExperimentComparison();
}
function submitValidationResponse(event){
  event.preventDefault();const form=event.currentTarget,values=new FormData(form),profile=values.get('profile');
  const record={id:'ANON-'+Math.random().toString(36).slice(2,8).toUpperCase(),profile,q1:Number(values.get('q1')),q2:Number(values.get('q2')),q3:Number(values.get('q3')),q4:Number(values.get('q4')),q5:Number(values.get('q5')),q6:values.get('q6'),suggestion:String(values.get('suggestion')||'').trim(),createdISO:new Date().toISOString()};
  evidence.responses.push(record);if(evidence.responses.length>500)evidence.responses.shift();
  const saved=persistEvidence('responses');document.querySelector('#form-feedback').textContent=saved?'Resposta anônima registrada. Obrigado por contribuir com a validação.':'Resposta contabilizada nesta sessão; o navegador não permitiu salvá-la para visitas futuras.';
  form.reset();renderValidationEvidence();
}
function setExperimentLock(locked){
  for(const id of ['mode-auto','mode-manual','speed-control','feed-rate','material-select','insert-piece','scenario-select','sim-start','sim-pause','sim-reset','reset-validation'])document.querySelector('#'+id).disabled=locked;
  document.querySelector('#emergency-stop').disabled=false;
  document.querySelector('#experiment-cancel').disabled=!locked;
  document.querySelector('#experiment-manual-start').disabled=locked;document.querySelector('#experiment-auto-start').disabled=locked;
}
function updateExperimentProgress(){
  const progress=document.querySelector('#experiment-progress-bar'),text=document.querySelector('#experiment-progress-text'),clock=document.querySelector('#experiment-elapsed');
  const done=validationExperiment.completed,target=validationExperiment.sequence.length||feedPattern.length;
  text.textContent=done+' de '+target+' peças concluídas';progress.style.width=(done/target*100)+'%';
  clock.textContent=validationExperiment.active?formatExperimentTime(performance.now()-validationExperiment.startedAt):'00:00';
}
function showManualReview(item){
  validationExperiment.currentItem=item;validationExperiment.pendingReview=true;
  document.querySelector('#manual-piece-label').textContent='Peça '+validationExperiment.sequenceIndex+' de '+validationExperiment.sequence.length+' · observe a aparência na esteira';
  document.querySelector('#manual-review').classList.remove('hidden');document.querySelector('#experiment-status').textContent='Aguardando sua classificação';
  document.querySelector('#manual-destination').value='ferrous';document.querySelector('#manual-submit').focus({preventScroll:true});
}
function submitManualClassification(){
  const item=validationExperiment.currentItem;if(!validationExperiment.active||!validationExperiment.pendingReview||!item)return;
  if(sim.emergency)return;
  const destination=document.querySelector('#manual-destination').value;
  item.predicted=destination;item.binIndex=destination==='ferrous'?0:destination==='nonferrous'?1:2;item.classificationReady=true;item.phase='belt';
  validationExperiment.pendingReview=false;validationExperiment.currentItem=null;document.querySelector('#manual-review').classList.add('hidden');
  updateControllerHud('operador selecionou '+binNames[item.binIndex].toLowerCase());recordEvent('validação','Destino manual confirmado para peça '+validationExperiment.sequenceIndex);
  sim.running=true;setRunState();
}
function beginExperiment(mode){
  if(sim.emergency){document.querySelector('#experiment-status').textContent='Rearme a parada de emergência antes do teste';return;}
  resetSimulation();validationExperiment.active=true;validationExperiment.mode=mode;validationExperiment.sequence=feedPattern.slice();validationExperiment.sequenceIndex=0;validationExperiment.completed=0;validationExperiment.results=[];validationExperiment.currentItem=null;validationExperiment.pendingReview=false;validationExperiment.startedAt=performance.now();validationExperiment.startedISO=new Date().toISOString();validationExperiment.runId='EXP-'+Date.now().toString(36).toUpperCase();
  sim.scenario='normal';sim.speed=1.2;sim.feedRate=24;document.querySelector('#speed-control').value='1.2';document.querySelector('#feed-rate').value='24';setMode(mode==='manual'?'manual':'auto');sim.nextFeedAt=.35;syncRangeLabels();
  document.querySelector('#manual-review').classList.add('hidden');document.querySelector('#experiment-status').textContent=mode==='manual'?'Teste manual em andamento':'Sensores classificando as peças';
  document.querySelector('#experiment-results').innerHTML='<div class="experiment-empty">Teste em andamento · resultados serão exibidos ao concluir as seis peças.</div>';
  setExperimentLock(true);document.querySelector('#presentation-action').disabled=true;selectSection('validation');recordEvent('validação','Iniciado experimento '+(mode==='manual'?'manual':'automatizado'));
  sim.running=true;setRunState();updateExperimentProgress();
}
function cancelExperiment(){
  if(!validationExperiment.active)return;validationExperiment.active=false;validationExperiment.pendingReview=false;validationExperiment.currentItem=null;sim.running=false;
  document.querySelector('#manual-review').classList.add('hidden');document.querySelector('#experiment-status').textContent='Teste encerrado antes da conclusão';setExperimentLock(false);document.querySelector('#presentation-action').disabled=false;recordEvent('validação','Experimento encerrado sem salvar resultados');setRunState();
}
function finishExperiment(){
  const durationMs=Math.max(1,performance.now()-validationExperiment.startedAt),total=validationExperiment.results.length,correct=validationExperiment.results.filter(result=>result.correct).length;
  const run={id:validationExperiment.runId,mode:validationExperiment.mode,sequenceKey:'sequencia-sorttech-v1-6',sequence:validationExperiment.sequence.slice(),total,correct,incorrect:total-correct,durationMs,productivity:total/(durationMs/60000),results:validationExperiment.results.slice(),startedISO:validationExperiment.startedISO,completedISO:new Date().toISOString()};
  evidence.experiments.unshift(run);if(evidence.experiments.length>100)evidence.experiments.length=100;const saved=persistEvidence('experiments');
  validationExperiment.active=false;validationExperiment.pendingReview=false;validationExperiment.currentItem=null;sim.running=false;
  document.querySelector('#manual-review').classList.add('hidden');document.querySelector('#experiment-status').textContent='Teste concluído · '+(run.mode==='manual'?'manual':'automatizado')+(saved?'':' · armazenamento local indisponível');setExperimentLock(false);document.querySelector('#presentation-action').disabled=false;recordEvent('validação','Experimento concluído · '+total+' peças','success');setRunState();updateExperimentProgress();renderValidationEvidence();
}
function recordExperimentPiece(item){
  if(!validationExperiment.active||!item.validationRunId||item.validationRunId!==validationExperiment.runId)return;
  validationExperiment.results.push({material:item.type,destination:item.predicted,correct:item.type===item.predicted});validationExperiment.completed=validationExperiment.results.length;
  updateExperimentProgress();document.querySelector('#experiment-status').textContent='Peça '+validationExperiment.completed+' concluída';
  if(validationExperiment.completed>=validationExperiment.sequence.length)finishExperiment();
}
function renderPrintReport(){
  const target=document.querySelector('#validation-print-report');
  const responses=evidence.responses.length,manual=evidence.experiments.find(run=>run.mode==='manual'&&run.sequenceKey==='sequencia-sorttech-v1-6'),automatic=evidence.experiments.find(run=>run.mode==='auto'&&run.sequenceKey==='sequencia-sorttech-v1-6');
  const metric=(label,test,targetPct)=>{const stats=approvalStats(test);return'<tr><th>'+label+'</th><td>'+(stats.pct===null?'Sem respostas':stats.pct+'% ('+stats.yes+'/'+stats.total+')')+'</td><td>Meta ≥ '+targetPct+'%</td></tr>';};
  const delta=manual&&automatic&&manual.productivity?((automatic.productivity-manual.productivity)/manual.productivity*100):null;
  const filterLabel=validationProfileFilter==='real'?'Potenciais clientes reais':validationProfileFilter==='simulated'?'Público-alvo simulado':'Todos os participantes';
  const history=evidence.experiments.map(run=>'<tr><td>'+new Date(run.completedISO).toLocaleString('pt-BR')+'</td><td>'+(run.mode==='manual'?'Manual':'Automatizado')+'</td><td>'+run.total+'</td><td>'+run.correct+'</td><td>'+run.incorrect+'</td><td>'+formatExperimentTime(run.durationMs)+'</td></tr>').join('');
  const responseRows=evidence.responses.map(row=>'<tr><td>'+row.id+'</td><td>'+(row.profile==='real'?'Cliente real':'Público simulado')+'</td><td>'+new Date(row.createdISO).toLocaleString('pt-BR')+'</td><td>'+row.q1+'</td><td>'+row.q2+'</td><td>'+row.q3+'</td><td>'+row.q4+'</td><td>'+row.q5+'</td><td>'+({'yes':'Sim','maybe':'Talvez','no':'Não'}[row.q6]||'')+'</td><td>'+escapeHtml(row.suggestion)+'</td></tr>').join('');
  target.innerHTML='<header><p>SENAI · PROJETO DE INOVAÇÃO</p><h1>SortTech — Relatório de validação do MVP</h1><p>Gerado em '+new Date().toLocaleString('pt-BR')+' · Dados locais deste navegador</p><strong>Resultados de simulação; não representam desempenho industrial verificado.</strong></header><h2>Experimento manual x automatizado</h2>'+(manual&&automatic?'<table><tr><th>Indicador</th><th>Manual</th><th>Automatizado</th></tr><tr><th>Tempo total</th><td>'+formatExperimentTime(manual.durationMs)+'</td><td>'+formatExperimentTime(automatic.durationMs)+'</td></tr><tr><th>Peças</th><td>'+manual.total+'</td><td>'+automatic.total+'</td></tr><tr><th>Corretas / erros</th><td>'+manual.correct+' / '+manual.incorrect+'</td><td>'+automatic.correct+' / '+automatic.incorrect+'</td></tr><tr><th>Precisão</th><td>'+Math.round(manual.correct/manual.total*100)+'%</td><td>'+Math.round(automatic.correct/automatic.total*100)+'%</td></tr><tr><th>Produtividade</th><td>'+manual.productivity.toFixed(1)+' peças/min</td><td>'+automatic.productivity.toFixed(1)+' peças/min</td></tr><tr><th>Variação percentual automatizado x manual</th><td colspan="2">'+(delta===null?'Indisponível':(delta>=0?'+':'')+delta.toFixed(1).replace('.',',')+'%')+'</td></tr></table>':'<p>Conclua os dois modos do experimento para gerar o comparativo.</p>')+'<h2>Histórico dos experimentos</h2><table><tr><th>Data e hora</th><th>Modo</th><th>Peças</th><th>Acertos</th><th>Erros</th><th>Tempo</th></tr>'+history+'</table><h2>Business Model Canvas · '+responses+' respostas · perfil: '+filterLabel+'</h2><table><tr><th>Bloco</th><th>Aprovação</th><th>Critério</th></tr>'+metric('Proposta de valor',response=>response.q2>=4,80)+metric('Segmento de clientes',response=>response.q1>=4,70)+metric('Fontes de receita',response=>response.q6==='yes'||response.q6==='maybe',60)+'</table><h2>Perfil das respostas</h2><p>Potenciais clientes reais: '+evidence.responses.filter(response=>response.profile==='real').length+' · Público-alvo simulado: '+evidence.responses.filter(response=>response.profile==='simulated').length+'</p><h2>Sugestões recebidas</h2><ul>'+evidence.responses.filter(response=>response.suggestion).map(response=>'<li>'+escapeHtml(response.suggestion)+'</li>').join('')+'</ul><h2>Respostas individuais anônimas</h2><table><tr><th>ID</th><th>Perfil</th><th>Data</th><th>Problema</th><th>Utilidade</th><th>Erros</th><th>Uso</th><th>PME</th><th>Compra</th><th>Sugestão</th></tr>'+responseRows+'</table><footer>SortTech · Sistema Inteligente de Separação de Materiais · SENAI</footer>';
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function printValidationReport(){renderPrintReport();document.body.classList.add('print-report-mode');window.print();setTimeout(()=>document.body.classList.remove('print-report-mode'),1000);}
function csvCell(value){let text=String(value??'');if(/^[=+@\-]/.test(text))text="'"+text;return'"'+text.replace(/"/g,'""')+'"';}
function downloadCsv(name,rows){const content='\uFEFF'+rows.map(row=>row.map(csvCell).join(';')).join('\r\n'),blob=new Blob([content],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function exportExperimentCsv(){downloadCsv('sorttech-experimentos.csv',[['ID','Modo','Iniciado em','Concluído em','Tempo (ms)','Peças','Corretas','Erros','Precisão (%)','Produtividade (peças/min)','Sequência'],...evidence.experiments.map(run=>[run.id,run.mode,run.startedISO,run.completedISO,Math.round(run.durationMs),run.total,run.correct,run.incorrect,run.total?Math.round(run.correct/run.total*100):0,run.productivity.toFixed(2),run.sequence.join('|')])]);}
function exportResponsesCsv(){downloadCsv('sorttech-questionario.csv',[['ID anônimo','Perfil','Data','Problema','Utilidade','Redução de erros','Facilidade','Benefício PME','Compra a R$ 6.600','Sugestão'],...evidence.responses.map(row=>[row.id,row.profile,row.createdISO,row.q1,row.q2,row.q3,row.q4,row.q5,row.q6,row.suggestion])]);}
function captureSimulation(){
  const ratio=Math.max(.1,canvas.clientWidth/Math.max(1,canvas.clientHeight)),width=Math.max(1,Math.min(1600,Math.round(canvas.clientWidth||800))),height=Math.max(1,Math.round(width/ratio));
  const target=new THREE.WebGLRenderTarget(width,height,{format:THREE.RGBAFormat,type:THREE.UnsignedByteType,depthBuffer:true});target.texture.colorSpace=THREE.SRGBColorSpace;
  const previous=renderer.getRenderTarget(),pixels=new Uint8Array(width*height*4),image=document.createElement('canvas');image.width=width;image.height=height;
  try{
    renderer.setRenderTarget(target);renderer.render(scene,camera);renderer.readRenderTargetPixels(target,0,0,width,height,pixels);renderer.setRenderTarget(previous);target.dispose();
    const context=image.getContext('2d'),frame=context.createImageData(width,height),rowBytes=width*4;
    for(let y=0;y<height;y++)frame.data.set(pixels.subarray((height-y-1)*rowBytes,(height-y)*rowBytes),y*rowBytes);
    context.putImageData(frame,0,0);image.toBlob(blob=>{if(!blob){document.querySelector('#experiment-status').textContent='Captura indisponível neste navegador';return;}const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='sorttech-captura-3d-'+new Date().toISOString().slice(0,10)+'.png';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},'image/png');
  }catch(error){renderer.setRenderTarget(previous);target.dispose();console.error('Falha ao capturar o viewport 3D.',error);document.querySelector('#experiment-status').textContent='Não foi possível gerar a captura neste navegador.';}
}
let eventDisplayLimit=4;
const chartColors={blue:'#51b7ff',green:'#4bd99a',amber:'#e8b45e',red:'#ff6d63',violet:'#ad99ff',grid:'#293740',text:'#82929c'};
function chartEmpty(ctx,w,h,message){
  ctx.fillStyle=chartColors.text;ctx.font='9px Manrope, sans-serif';ctx.textAlign='center';ctx.fillText(message,w/2,h/2);
}
function chartFrame(canvas){
  const rect=canvas.getBoundingClientRect(),w=Math.max(180,Math.floor(rect.width||canvas.clientWidth||300)),h=Math.max(100,Math.floor(rect.height||canvas.clientHeight||140)),dpr=Math.min(window.devicePixelRatio||1,2);
  if(canvas.width!==Math.floor(w*dpr)||canvas.height!==Math.floor(h*dpr)){canvas.width=Math.floor(w*dpr);canvas.height=Math.floor(h*dpr);}
  const ctx=canvas.getContext('2d');if(!ctx)return null;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);canvas._chartHits=[];
  return{ctx,w,h};
}
function drawLineChart(canvas){
  const frame=chartFrame(canvas);if(!frame)return;const{ctx,w,h}=frame,pad={l:31,r:9,t:9,b:21};
  const values=sim.productionHistory.slice(-32),max=Math.max(1,...values.map(p=>p.total));
  ctx.strokeStyle=chartColors.grid;ctx.lineWidth=1;ctx.fillStyle=chartColors.text;ctx.font='7px "DM Mono", monospace';ctx.textAlign='right';
  for(let i=0;i<4;i++){const y=pad.t+(h-pad.t-pad.b)*i/3;ctx.beginPath();ctx.moveTo(pad.l,y);ctx.lineTo(w-pad.r,y);ctx.stroke();ctx.fillText(String(Math.round(max*(1-i/3))),pad.l-5,y+2);}
  if(sim.total===0){chartEmpty(ctx,w,h,'Aguardando peças para formar a série');return;}
  const range=Math.max(1,(values.at(-1)?.time||sim.time)-(values[0]?.time||0));
  const pts=values.map((point,index)=>({x:pad.l+(w-pad.l-pad.r)*(values.length<2?1:index/(values.length-1)),y:h-pad.b-(h-pad.t-pad.b)*point.total/max,point}));
  ctx.beginPath();pts.forEach((pt,index)=>index?ctx.lineTo(pt.x,pt.y):ctx.moveTo(pt.x,pt.y));ctx.lineTo(pts.at(-1).x,h-pad.b);ctx.lineTo(pts[0].x,h-pad.b);ctx.closePath();ctx.fillStyle='#51b7ff1c';ctx.fill();
  ctx.beginPath();pts.forEach((pt,index)=>index?ctx.lineTo(pt.x,pt.y):ctx.moveTo(pt.x,pt.y));ctx.strokeStyle=chartColors.blue;ctx.lineWidth=2;ctx.stroke();
  pts.forEach(pt=>{ctx.beginPath();ctx.arc(pt.x,pt.y,2.4,0,Math.PI*2);ctx.fillStyle=chartColors.blue;ctx.fill();canvas._chartHits.push({x:pt.x,y:pt.y,r:9,text:sessionTimeLabel(pt.point.time)+' · '+pt.point.total+' peças'});});
  ctx.textAlign='left';ctx.fillStyle=chartColors.text;ctx.fillText(sessionTimeLabel(values[0]?.time||0),pad.l,h-5);ctx.textAlign='right';ctx.fillText(sessionTimeLabel(values.at(-1)?.time||sim.time),w-pad.r,h-5);
}
function drawDonut(canvas,values,colors,labels,emptyMessage){
  const frame=chartFrame(canvas);if(!frame)return;const{ctx,w,h}=frame,total=values.reduce((a,b)=>a+b,0);
  if(!total){ctx.beginPath();ctx.arc(w*.34,h*.52,Math.min(h*.3,42),0,Math.PI*2);ctx.arc(w*.34,h*.52,Math.min(h*.18,25),0,Math.PI*2,true);ctx.fillStyle='#293740';ctx.fill();chartEmpty(ctx,w*.55,h,emptyMessage);return;}
  const cx=w*.31,cy=h*.52,r=Math.min(h*.38,48),inner=r*.62;let angle=-Math.PI/2;
  values.forEach((value,index)=>{if(!value)return;const span=value/total*Math.PI*2;ctx.beginPath();ctx.arc(cx,cy,r,angle,angle+span);ctx.arc(cx,cy,inner,angle+span,angle,true);ctx.closePath();ctx.fillStyle=colors[index];ctx.fill();const mid=angle+span/2;canvas._chartHits.push({x:cx+Math.cos(mid)*(r+inner)/2,y:cy+Math.sin(mid)*(r+inner)/2,r:r-inner,text:labels[index]+': '+value+' ('+Math.round(value/total*100)+'%)'});angle+=span;});
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#e6edf1';ctx.font='700 14px Manrope, sans-serif';ctx.fillText(String(total),cx,cy-3);ctx.fillStyle=chartColors.text;ctx.font='7px Manrope, sans-serif';ctx.fillText('peças',cx,cy+11);ctx.textBaseline='alphabetic';
  labels.forEach((label,index)=>{const y=cy-(labels.length-1)*12/2+index*12;ctx.fillStyle=colors[index];ctx.fillRect(w*.58,y-5,6,6);ctx.fillStyle='#aebbc3';ctx.font='7px Manrope, sans-serif';ctx.textAlign='left';ctx.fillText(label,w*.58+10,y);ctx.textAlign='right';ctx.fillStyle='#d3dde2';ctx.fillText(String(values[index]),w-5,y);});
}
function drawAccuracy(canvas){
  const frame=chartFrame(canvas);if(!frame)return;const{ctx,w,h}=frame,total=sim.correct+sim.incorrect;
  if(!total){chartEmpty(ctx,w,h,'Sem classificações concluídas');return;}
  const x=12,y=h*.38,barWidth=w-24,barHeight=18,correctWidth=barWidth*sim.correct/total;
  ctx.fillStyle='#28353d';ctx.fillRect(x,y,barWidth,barHeight);ctx.fillStyle=chartColors.green;ctx.fillRect(x,y,correctWidth,barHeight);
  ctx.fillStyle=chartColors.green;ctx.fillRect(x,y+35,7,7);ctx.fillStyle='#cbd5da';ctx.font='8px Manrope, sans-serif';ctx.textAlign='left';ctx.fillText('Separadas corretamente',x+12,y+42);ctx.textAlign='right';ctx.fillText(String(sim.correct),w-12,y+42);
  ctx.fillStyle=chartColors.red;ctx.fillRect(x,y+53,7,7);ctx.textAlign='left';ctx.fillStyle='#cbd5da';ctx.fillText('Classificadas incorretamente',x+12,y+60);ctx.textAlign='right';ctx.fillText(String(sim.incorrect),w-12,y+60);
  canvas._chartHits.push({x:x+correctWidth/2,y:y+barHeight/2,r:Math.max(8,barHeight),text:'Corretas: '+sim.correct+' · Incorretas: '+sim.incorrect});
}
function drawComparison(canvas){
  const frame=chartFrame(canvas);if(!frame)return;const{ctx,w,h}=frame;
  const rows=[['Automático','auto',chartColors.blue],['Manual','manual',chartColors.violet]];
  const rates=rows.map(([,key])=>sim.modeSeconds[key]>0?sim.modeCounts[key]/(sim.modeSeconds[key]/60):0),max=Math.max(1,...rates),left=62,right=44,usable=w-left-right;
  rows.forEach(([label,key,color],index)=>{const y=32+index*57;ctx.fillStyle='#aebbc3';ctx.font='8px Manrope, sans-serif';ctx.textAlign='left';ctx.fillText(label,left-8,y+5);ctx.fillStyle='#25333c';ctx.fillRect(left,y-8,usable,18);const width=usable*rates[index]/max;ctx.fillStyle=color;ctx.fillRect(left,y-8,width,18);ctx.fillStyle='#d2dce1';ctx.textAlign='right';ctx.fillText(rates[index].toLocaleString('pt-BR',{maximumFractionDigits:1})+' p/min',w-3,y+5);canvas._chartHits.push({x:left+Math.max(width/2,4),y,r:13,text:label+': '+sim.modeCounts[key]+' peças em '+sessionTimeLabel(sim.modeSeconds[key])});});
  ctx.fillStyle=chartColors.text;ctx.textAlign='left';ctx.font='7px Manrope, sans-serif';ctx.fillText('Ritmo calculado sobre o tempo ativo em cada modo',left,h-8);
}
function drawEvents(canvas){
  const frame=chartFrame(canvas);if(!frame)return;const{ctx,w,h}=frame,pad=18;
  if(!sim.eventLog.length){chartEmpty(ctx,w,h,'Nenhum evento operacional registrado');return;}
  const buckets=Array.from({length:6},()=>({events:0,faults:0})),span=Math.max(1,sim.time),maxTime=sim.time||1;
  sim.eventLog.forEach(event=>{const index=Math.min(5,Math.floor(event.time/maxTime*6));buckets[index].events++;if(event.severity==='error'||event.severity==='warning')buckets[index].faults++;});
  const max=Math.max(1,...buckets.map(item=>item.events)),slot=(w-pad*2)/6,base=h-22,usable=h-40;
  buckets.forEach((bucket,index)=>{const x=pad+index*slot+slot*.2,bw=slot*.32,eventH=usable*bucket.events/max,faultH=usable*bucket.faults/max;ctx.fillStyle=chartColors.blue;ctx.fillRect(x,base-eventH,bw,eventH);ctx.fillStyle=chartColors.red;ctx.fillRect(x+bw+3,base-faultH,bw,faultH);ctx.fillStyle=chartColors.text;ctx.font='6px "DM Mono", monospace';ctx.textAlign='center';ctx.fillText(String(Math.floor(span*index/6))+'s',x+slot*.38,h-7);canvas._chartHits.push({x:x+bw,y:base-Math.max(eventH,faultH)/2,r:12,text:'Faixa '+(index+1)+': '+bucket.events+' eventos · '+bucket.faults+' alertas'});});
}
function renderCharts(){
  document.querySelectorAll('[data-chart-type]').forEach(canvas=>{
    const type=canvas.dataset.chartType;
    if(type==='production')drawLineChart(canvas);
    if(type==='distribution')drawDonut(canvas,[sim.ferrous,sim.nonferrous,sim.plastic],[chartColors.blue,chartColors.violet,chartColors.amber],['Ferrosos','Não ferrosos','Não metálicos'],'Sem peças depositadas');
    if(type==='accuracy')drawAccuracy(canvas);
    if(type==='comparison')drawComparison(canvas);
    if(type==='events')drawEvents(canvas);
  });
}
function setupChartInteraction(){
  document.querySelectorAll('[data-chart-type]').forEach(canvas=>{
    canvas.addEventListener('pointermove',event=>{
      const rect=canvas.getBoundingClientRect(),x=event.clientX-rect.left,y=event.clientY-rect.top;
      const hit=(canvas._chartHits||[]).find(point=>Math.hypot(point.x-x,point.y-y)<=point.r);
      const tooltip=document.querySelector('#chart-hover');
      if(!hit){tooltip.classList.remove('visible');return;}
      tooltip.textContent=hit.text;tooltip.style.left=(event.clientX+12)+'px';tooltip.style.top=(event.clientY+12)+'px';tooltip.classList.add('visible');
    });
    canvas.addEventListener('pointerleave',()=>document.querySelector('#chart-hover').classList.remove('visible'));
  });
}
function updateBinCounters(){
  for(let i=0;i<bins.length;i++)bins[i].count=bins[i].pieces.length;
  const rows=[['ferrous','ferrous-count','ferrous-pct','.ferrous-bar'],['nonferrous','nonferrous-count','nonferrous-pct','.nonferrous-bar'],['plastic','nonmetal-count','nonmetal-pct','.nonmetal-bar']];
  dom.count.textContent=sim.total.toLocaleString('pt-BR');
  document.querySelector('#right-total').textContent=sim.total.toLocaleString('pt-BR');
  for(const [key,countId,pctId,bar] of rows){document.getElementById(countId).textContent=sim[key].toLocaleString('pt-BR');const percent=sim.total?Math.round(sim[key]/sim.total*100):0;document.getElementById(pctId).textContent=percent+'%';document.querySelector(bar).style.width=percent+'%';}
  document.querySelector('#count-correct').textContent=sim.correct.toLocaleString('pt-BR');
  document.querySelector('#count-incorrect').textContent=sim.incorrect.toLocaleString('pt-BR');
  const accuracy=sim.total?Math.round(sim.correct/sim.total*100):null;
  document.querySelector('#accuracy-value').textContent=accuracy===null?'—':accuracy+'%';
  document.querySelector('#accuracy-bar').style.width=(accuracy??0)+'%';
  document.querySelector('#accuracy-label').textContent=sim.total?'Acertos / peças processadas':'Sem amostras';
  document.querySelector('#count-ppm').textContent=(sim.time>0?sim.total/(sim.time/60):0).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
  const binText=bins.map((bin,index)=>binNames[index]+' '+bin.count+'/'+bin.capacity).join(' · ');
  document.querySelector('#bin-capacity-status').textContent=binText;document.querySelector('#bin-capacity-overlay').textContent=binText;
  document.querySelector('#sensor-reading-count').textContent=Object.values(sim.sensorReadings).reduce((a,b)=>a+b,0)+' leituras nesta sessão';
  renderEventLog();renderValidation();renderCharts();updateOperationalIndicators();
}
function setSensorState(name,value){
  const prior=sim.sensorValues[name];sim.sensorValues[name]=value;
  if(value==='detectando'&&prior!=='detectando')sim.sensorPulseUntil[name]=sim.time+.48;
  const statusText=!sim.sensorHealth[name]?'Falha':value==='detectando'?'Detectando':'Pronto';
  for(const suffix of ['', '-right']){
    const status=document.querySelector('#'+name+'-status'+suffix),indicator=document.querySelector('#'+name+'-indicator'+suffix);
    if(status)status.textContent=statusText;
    if(indicator){indicator.classList.toggle('fault',!sim.sensorHealth[name]);indicator.classList.toggle('active',value==='detectando');}
  }
  const hud=document.querySelector('#hud-'+name);
  if(hud){hud.classList.toggle('active',value==='detectando');hud.classList.toggle('fault',!sim.sensorHealth[name]);}
}
function updateSensorFixtures(){
  for(const name of ['optical','inductive','capacitive']){
    if(sim.sensorPulseUntil[name]<=sim.time&&sim.sensorValues[name]==='detectando')sim.sensorValues[name]='pronto';
    const active=sim.time<sim.sensorPulseUntil[name],failed=!sim.sensorHealth[name];
    for(const fixture of sensorFixtures.filter(sensor=>sensor.kind===name)){
      fixture.ledMat.color.set(failed?'#ff4f46':active?'#46e39b':'#28414e');
      fixture.ledMat.emissive.set(failed?'#b51f19':active?'#14aa63':'#123247');
      fixture.ledMat.emissiveIntensity=failed?1.7:active?1.5:.2;
      fixture.zoneMat.color.set(failed?'#ff3f36':active?'#43e394':'#46b5ff');
      fixture.zoneMat.opacity=failed ? .3 : active ? .28 : .08;
    }
    setSensorState(name,sim.sensorValues[name]);
  }
}
function updateControllerHud(text){document.querySelector('#controller-hud').innerHTML='<i></i> Controlador: '+text;}
function updateOperationalIndicators(){
  const blocked=sim.emergency||sim.activeAlert?.critical,running=sim.running&&!blocked;
  const label=sim.emergency?'Parada de emergência':blocked?'Falha na linha':running?'Produzindo':'Pausada';
  const top=document.querySelector('.top-status');top.classList.toggle('stopped',!running);
  document.querySelector('#top-status-light').classList.toggle('paused',!running&&!blocked);
  document.querySelector('#top-status-light').classList.toggle('fault',!!blocked);
  document.querySelector('#top-status-text').textContent=sim.emergency?'PARADA DE EMERGÊNCIA':blocked?'FALHA NA LINHA':running?'EM OPERAÇÃO':'PAUSADA';
  document.querySelector('#bottom-equipment').textContent=label;
  const light=document.querySelector('#bottom-equipment-light');light.classList.toggle('paused',!running&&!blocked);light.classList.toggle('fault',!!blocked);
  document.querySelector('#bottom-runtime').textContent=sessionTimeLabel();
  const speed=running?sim.speed:0,rate=sim.time>0?sim.total/(sim.time/60):0;
  const speedText=speed.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})+' m/s';
  const rateText=rate.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})+' peças/min';
  document.querySelector('#bottom-speed').textContent=speedText;document.querySelector('#bottom-rate').textContent=rateText;
  document.querySelector('#operation-speed').textContent=sim.speed.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})+' m/s';
  document.querySelector('#operation-feed').textContent=sim.feedRate+' peças/min';
  document.querySelector('#operation-mode').textContent=sim.mode==='auto'?'Automático':'Manual';
  document.querySelector('#operation-queue').textContent=String(sim.pendingManual.length);
  document.querySelector('#operation-state').textContent=sim.emergency?'PARADA DE EMERGÊNCIA':blocked?'FALHA CRÍTICA':running?'LINHA ATIVA':'LINHA PAUSADA';
  document.querySelector('#current-mode-label').textContent=sim.mode==='auto'?'MODO AUTOMÁTICO':'MODO MANUAL';
  const safetyTitle=document.querySelector('#safety-title'),safetyDetail=document.querySelector('#safety-detail'),safetyCheck=document.querySelector('#safety-check');
  safetyTitle.textContent=blocked?'Atenção operacional':running?'Intertravamentos ativos':'Linha pausada';
  safetyDetail.textContent=sim.activeAlert?.message|| (running?'Sistema pronto para operação':'Movimentação suspensa');
  safetyCheck.textContent=blocked?'!':running?'✓':'Ⅱ';
  document.querySelector('#sim-start').disabled=!!blocked||running||(validationExperiment.active&&validationExperiment.pendingReview);
  document.querySelector('#sim-pause').disabled=!sim.running||validationExperiment.active;
  document.querySelector('#sim-reset').disabled=validationExperiment.active;
}
function setRunState(){
  const running=sim.running&&!sim.emergency&&!sim.activeAlert?.critical;
  const label=sim.emergency?'Parada de emergência':sim.activeAlert?.critical?'Falha na linha':running?'Produzindo':'Pausada';
  dom.runState.textContent=label;dom.statusText.textContent=sim.emergency?'EMERGÊNCIA':sim.activeAlert?.critical?'FALHA':running?'EM OPERAÇÃO':'PAUSADA';
  dom.statusPill.classList.toggle('stopped',!running);document.querySelector('#sim-pause').textContent=running?'Ⅱ Pausar':'▶ Retomar';
  document.querySelector('#sim-pause').setAttribute('aria-label',running?'Pausar linha':'Retomar linha');
  const actual=running?sim.speed:0,formatted=actual.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
  document.querySelector('#speed-value').innerHTML=formatted+' <em>m/s</em>';
  document.querySelector('#belt-status-value').innerHTML=formatted+' m/s <i></i>';
  document.querySelector('#belt-status-value').classList.toggle('paused',!running);
  document.querySelector('#servo-status-value').textContent=sim.servoCycles.toLocaleString('pt-BR')+' ciclos';
  const onlineCount=(sim.sensorHealth.optical?2:0)+(sim.sensorHealth.inductive?1:0)+(sim.sensorHealth.capacitive?1:0);
  document.querySelector('#sensor-count-value').textContent=onlineCount+' / 4 ativos';document.querySelector('#sensor-count-inline').innerHTML=onlineCount+' / 4 ativos <i></i>';
  document.querySelector('#emergency-stop').classList.toggle('activated',sim.emergency);
  document.querySelector('#emergency-stop').textContent=sim.emergency?'REARMAR EMERGÊNCIA':'■ PARADA DE EMERGÊNCIA';
  updateOperationalIndicators();
}
function showAlert(code,title,message,{critical=false,resolveLabel='Resolver falha',binIndex=null}={}){
  sim.activeAlert={code,title,message,critical,binIndex};dom.alertCard.classList.remove('hidden');
  dom.alertTitle.textContent=title;dom.alertMessage.textContent=message;document.querySelector('#resolve-fault').textContent=resolveLabel;
  dom.sceneAlert.classList.remove('hidden');dom.sceneAlertText.textContent=title;
  recordEvent(critical?'falha':'classificação',title,critical?'error':code==='misclassification'?'warning':'info');setRunState();
}
function clearAlert(){sim.activeAlert=null;dom.alertCard.classList.add('hidden');dom.sceneAlert.classList.add('hidden');setRunState();}
function stopForFault(code,title,message,resolveLabel,binIndex=null){
  sim.running=false;showAlert(code,title,message,{critical:true,resolveLabel,binIndex});updateControllerHud(title);
}
function classifyItem(item){
  const optical=item.sensors.optical||{tone:.5,reflectance:.5,roughness:.5};
  const inductive=item.sensors.inductive??0,capacitive=item.sensors.capacitive??.5;
  const metalDetected=inductive>=.42;
  // Conceptual calibrated fusion uses measured responses; the inductive sensor only votes for metal presence.
  const scores={
    ferrous:.3*metalDetected+.28*(1-capacitive)+.24*(1-optical.tone)+.18*optical.reflectance,
    nonferrous:.3*metalDetected+.28*(1-capacitive)+.26*optical.tone+.16*optical.reflectance,
    plastic:.38*(1-metalDetected)+.34*capacitive+.16*(1-optical.roughness)+.12*(1-optical.reflectance),
  };
  let predicted=Object.entries(scores).sort((a,b)=>b[1]-a[1])[0][0];
  if(sim.scenario==='misclassification'&&!sim.misclassificationUsed){
    predicted=item.type==='ferrous'?'nonferrous':'ferrous';sim.misclassificationUsed=true;item.misclassified=true;
    showAlert('misclassification','Classificação divergente','Peça '+(item.id+1)+': classe atribuída diferente do material real. Recalibre o modelo combinado.',{resolveLabel:'Recalibrar sensores'});
  }
  item.predicted=predicted;item.binIndex=predicted==='ferrous'?0:predicted==='nonferrous'?1:2;item.classificationReady=true;
  const confidence=Math.round(scores[predicted]*100);
  updateControllerHud('destino '+binNames[item.binIndex].toLowerCase()+' · confiança '+confidence+'%');
  recordEvent('classificação','Peça '+(item.id+1)+' classificada como '+binNames[item.binIndex].toLowerCase(),item.misclassified?'warning':'info');
}
function pulseSensor(name){setSensorState(name,'detectando');sim.sensorReadings[name]++;recordEvent('sensor','Sensor '+name+' registrou uma peça');}
function registerCrossings(item,fromX,toX){
  if(!item.sensors.optical&&fromX<-2.05&&toX>=-2.05){item.sensors.optical={tone:item.profile.opticalTone,reflectance:item.profile.reflectance,roughness:item.profile.roughness};pulseSensor('optical');updateControllerHud('presença e perfil óptico confirmados');}
  if(item.sensors.inductive===null&&fromX<0&&toX>=0){
    if(!sim.sensorHealth.inductive)return;
    item.sensors.inductive=THREE.MathUtils.clamp(item.profile.conductivity*(.82+item.profile.permeability*.18)+((item.id*19)%7-3)*.008,0,1);
    pulseSensor('inductive');updateControllerHud(item.sensors.inductive>=.42?'resposta metálica detectada':'sem resposta metálica');
  }
  if(item.sensors.capacitive===null&&fromX<1.83&&toX>=1.83){
    if(!sim.sensorHealth.capacitive)return;
    item.sensors.capacitive=THREE.MathUtils.clamp(item.profile.dielectric+((item.id*13)%9-4)*.009,0,1);
    pulseSensor('capacitive');
    if(validationExperiment.active&&validationExperiment.mode==='manual'){item.phase='manualReview';showManualReview(item);sim.running=false;updateControllerHud('aguardando classificação do operador');setRunState();}
    else classifyItem(item);
  }
  if(fromX<3.05&&toX>=3.05){pulseSensor('optical');updateControllerHud('peça liberada para o desviador servo');}
}
function spawnItem(type,sourceMode=sim.mode){
  const entryOccupied=items.some(item=>item.phase==='belt'&&item.group.position.x<-3.05);
  const moving=items.filter(item=>item.phase!=='stored').length;
  if(entryOccupied||moving>=16)return false;
  const item=makeItem(type,{x:-3.88,lane:(validationExperiment.active?0:(Math.random()-.5)*.2),sourceMode});sim.nextFeedAt=sim.time+60/sim.feedRate;
  recordEvent('operação',(sourceMode==='manual'?'Inserção manual':'Alimentação automática')+' · '+item.shape.toLowerCase());return true;
}
function processFeeder(){
  if(!sim.running||sim.emergency||sim.activeAlert?.critical)return;
  if(validationExperiment.active){
    if((validationExperiment.mode==='manual'&&validationExperiment.currentItem)||validationExperiment.sequenceIndex>=validationExperiment.sequence.length)return;
    if(sim.time>=sim.nextFeedAt){const type=validationExperiment.sequence[validationExperiment.sequenceIndex];if(spawnItem(type,validationExperiment.mode)){const item=items.at(-1);item.validationRunId=validationExperiment.runId;if(validationExperiment.mode==='manual')validationExperiment.currentItem=item;validationExperiment.sequenceIndex++;updateExperimentProgress();}}
    return;
  }
  if(sim.pendingManual.length&&sim.time>=sim.nextFeedAt){const request=sim.pendingManual[0];if(spawnItem(request.type,'manual')){sim.pendingManual.shift();if(sim.activeAlert?.code==='queue-full')clearAlert();}return;}
  if(sim.mode==='auto'&&sim.time>=sim.nextFeedAt)spawnItem(feedPattern[feedSequence++%feedPattern.length],'auto');
}
function placeStoredItem(item,bin){
  if(item.counted)return;
  const index=bin.pieces.length,row=Math.floor(index/3),column=index%3;
  item.group.position.set(bin.x+(column-1)*.31,.24+row*.3,bin.z+(row%2===0?-.15:.15));
  item.group.rotation.set(0,item.id*.51,0);item.phase='stored';item.counted=true;bin.pieces.push(item);bin.count=bin.pieces.length;
  sim.total++;if(bin.index===0)sim.ferrous++;else if(bin.index===1)sim.nonferrous++;else sim.plastic++;
  if(item.predicted===item.type)sim.correct++;else sim.incorrect++;
  sim.modeCounts[item.sourceMode]++;
  sim.productionHistory.push({time:sim.time,total:sim.total});if(sim.productionHistory.length>120)sim.productionHistory.shift();
  recordEvent('produção','Peça '+(item.id+1)+' depositada em '+binNames[bin.index].toLowerCase(),item.predicted===item.type?'success':'warning');updateBinCounters();recordExperimentPiece(item);
  if(bin.count>=bin.capacity)stopForFault('bin-full','Contentor cheio','Contentor de '+binNames[bin.index].toLowerCase()+' atingiu '+bin.capacity+' peça(s). Esvazie-o para retomar.','Esvaziar contentor e retomar',bin.index);
}
function startChute(item){
  if(!item.classificationReady)classifyItem(item);
  const bin=bins[item.binIndex];
  if(bin.count>=bin.capacity){stopForFault('bin-full','Contentor cheio','A peça foi retida antes do desviador porque o contentor de '+binNames[bin.index].toLowerCase()+' está cheio.','Esvaziar contentor e retomar',bin.index);return false;}
  item.phase='chute';item.chuteStartX=item.group.position.x;item.chuteStartZ=item.group.position.z;item.routeTargetZ=bin.z;
  sim.servoCycles++;sim.servoTarget=(item.binIndex-1)*.42;sim.servoExtendedUntil=sim.time+.7;updateControllerHud('servo direcionando para '+binNames[item.binIndex].toLowerCase());setRunState();return true;
}
function updateBelt(dt){
  const beltItems=items.filter(item=>item.phase==='belt').sort((a,b)=>b.group.position.x-a.group.position.x);
  for(let i=0;i<beltItems.length;i++){
    const item=beltItems[i],oldX=item.group.position.x;
    let nextX=oldX+sim.speed*dt;
    if(i>0)nextX=Math.min(nextX,beltItems[i-1].group.position.x-.72);
    if(sim.obstructionActive&&oldX<2.08&&nextX>=2.08){
      item.group.position.x=Math.min(oldX,2.07);
      stopForFault('obstruction','Obstrução na esteira','A peça foi retida antes do bloqueio físico. Remova a obstrução para continuar.','Remover obstrução e retomar');
      return;
    }
    item.previousX=oldX;item.group.position.x=nextX;
    item.group.position.z=item.lane+Math.sin(sim.time*1.3+item.id)*.018;item.group.rotation.y+=dt*.12;
    registerCrossings(item,oldX,nextX);if(!sim.running)return;
    if(nextX>=3.42&&item.phase==='belt'&&!startChute(item))return;
  }
}
function updateChutes(dt){
  const routing=items.filter(item=>item.phase==='chute').sort((a,b)=>b.group.position.x-a.group.position.x);
  for(let i=0;i<routing.length;i++){
    const item=routing[i],front=routing[i-1];let nextX=Math.min(item.group.position.x+sim.speed*dt,4.84);
    if(front&&front.phase==='chute'&&Math.abs(front.binIndex-item.binIndex)<.01)nextX=Math.min(nextX,front.group.position.x-.66);
    const progress=THREE.MathUtils.clamp((nextX-item.chuteStartX)/(4.84-item.chuteStartX),0,1),smooth=progress*progress*(3-2*progress);
    item.group.position.x=nextX;item.group.position.z=THREE.MathUtils.lerp(item.chuteStartZ,item.routeTargetZ,smooth);item.group.position.y=THREE.MathUtils.lerp(1.48,.93,smooth);
    item.group.rotation.y=THREE.MathUtils.lerp(0,item.id*.51,smooth);
    if(progress>=1){item.phase='fall';item.fallVelocity=0;}
  }
  for(const item of items.filter(piece=>piece.phase==='fall')){
    item.fallVelocity+=9.8*dt;item.group.position.y-=item.fallVelocity*dt;
    if(item.group.position.y<=.24){item.group.position.y=.24;placeStoredItem(item,bins[item.binIndex]);if(!sim.running)return;}
  }
}
function setMode(mode){
  sim.mode=mode;document.querySelector('#mode-auto').classList.toggle('selected',mode==='auto');document.querySelector('#mode-manual').classList.toggle('selected',mode==='manual');
  document.querySelector('#current-mode-label').textContent=mode==='auto'?'MODO AUTOMÁTICO':'MODO MANUAL';
  if(mode==='auto')sim.nextFeedAt=Math.min(sim.nextFeedAt,sim.time+.2);
  if(mode!==priorMode){recordEvent('operação','Modo de alimentação alterado para '+(mode==='auto'?'automático':'manual'));priorMode=mode;}
  updateOperationalIndicators();
}
function updateClock(){dom.simClock.textContent=sessionTimeLabel();}
function resetSimulation(){
  if(validationExperiment.active){validationExperiment.active=false;validationExperiment.pendingReview=false;validationExperiment.currentItem=null;document.querySelector('#manual-review').classList.add('hidden');setExperimentLock(false);}
  const keepEmergency=sim.emergency;
  for(const item of [...items])disposeItem(item);for(const bin of bins){bin.pieces.length=0;bin.count=0;bin.capacity=6;}
  sim.running=!keepEmergency;sim.emergency=keepEmergency;sim.time=0;sim.nextFeedAt=.35;sim.pendingManual.length=0;sim.total=0;sim.correct=0;sim.incorrect=0;sim.ferrous=0;sim.nonferrous=0;sim.plastic=0;
  sim.modeCounts={auto:0,manual:0};sim.modeSeconds={auto:0,manual:0};sim.servoCycles=0;sim.sensorReadings={optical:0,inductive:0,capacitive:0};sim.recoveryCount=0;sim.productionHistory=[{time:0,total:0}];sim.eventLog=[];sim.nextEventId=0;priorMode='auto';
  sim.scenario='normal';sim.misclassificationUsed=false;sim.obstructionActive=false;sim.sensorHealth={optical:true,inductive:true,capacitive:true};sim.sensorPulseUntil={optical:0,inductive:0,capacitive:0};sim.sensorValues={optical:'pronto',inductive:'pronto',capacitive:'pronto'};sim.activeAlert=null;sim.preEmergencyAlert=null;sim.servoTarget=0;sim.servoExtendedUntil=0;obstruction.visible=false;feedSequence=0;nextItemId=0;
  document.querySelector('#scenario-select').value='normal';setMode('auto');document.querySelector('#emergency-stop').classList.remove('activated');
  ['optical','inductive','capacitive'].forEach(name=>setSensorState(name,'pronto'));updateControllerHud('aguardando peças');updateBinCounters();updateClock();clearAlert();
  if(keepEmergency)showAlert('emergency','Parada de emergência acionada','Rearme a parada de emergência antes de iniciar a linha.',{critical:true,resolveLabel:'Rearmar a linha'});
  setRunState();
}
function selectScenario(scenario){
  sim.scenario=scenario;sim.misclassificationUsed=false;sim.obstructionActive=false;obstruction.visible=false;bins.forEach(bin=>bin.capacity=6);
  if(sim.activeAlert?.critical){sim.activeAlert=null;dom.alertCard.classList.add('hidden');dom.sceneAlert.classList.add('hidden');}
  sim.sensorHealth={optical:true,inductive:true,capacitive:true};['optical','inductive','capacitive'].forEach(name=>setSensorState(name,'pronto'));
  if(scenario==='normal'){clearAlert();sim.running=true;updateControllerHud('modo normal ativo');}
  if(scenario==='misclassification'){clearAlert();sim.running=true;updateControllerHud('desvio de classificação armado');}
  if(scenario==='obstruction'){clearAlert();sim.running=true;sim.obstructionActive=true;obstruction.visible=true;updateControllerHud('obstrução posicionada na esteira');}
  if(scenario==='sensor-failure'){sim.sensorHealth.capacitive=false;setSensorState('capacitive','falha');sim.running=false;showAlert('sensor-failure','Falha no sensor capacitivo','O sensor não responde. Repare o componente para retomar a leitura.',{critical:true,resolveLabel:'Reparar sensor e retomar'});}
  if(scenario==='bin-full'){clearAlert();sim.running=true;bins[0].capacity=6;prefillBin(bins[0],'ferrous',5);updateBinCounters();updateControllerHud('contentor ferroso pré-carregado · 5/6 peças');}
  recordEvent('operação','Cenário selecionado: '+document.querySelector('#scenario-select').selectedOptions[0].textContent,'info');
  setRunState();
}
function resolveFault(){
  const alert=sim.activeAlert,code=alert?.code;
  if(code==='emergency'){
    sim.emergency=false;sim.running=false;const underlying=sim.preEmergencyAlert;sim.preEmergencyAlert=null;clearAlert();
    if(underlying)showAlert(underlying.code,underlying.title,underlying.message,{critical:underlying.critical,resolveLabel:underlying.resolveLabel,binIndex:underlying.binIndex});
    setRunState();return;
  }
  else if(code==='obstruction'){sim.obstructionActive=false;obstruction.visible=false;sim.scenario='normal';document.querySelector('#scenario-select').value='normal';sim.running=true;}
  else if(code==='sensor-failure'){sim.sensorHealth.capacitive=true;setSensorState('capacitive','pronto');sim.scenario='normal';document.querySelector('#scenario-select').value='normal';sim.running=true;}
  else if(code==='bin-full'){const bin=bins[alert.binIndex??0];clearStoredBin(bin);bin.capacity=6;sim.scenario='normal';document.querySelector('#scenario-select').value='normal';sim.running=true;}
  else if(code==='misclassification'){sim.scenario='normal';document.querySelector('#scenario-select').value='normal';sim.running=true;updateControllerHud('calibração revisada');}
  else sim.running=true;
  sim.recoveryCount++;recordEvent('operação','Falha resolvida · '+(alert?.title||'linha liberada'),'success');
  clearAlert();updateBinCounters();setRunState();
}
function toggleEmergency(){
  if(sim.emergency){
    sim.emergency=false;sim.running=false;
    const underlying=sim.preEmergencyAlert;sim.preEmergencyAlert=null;
    clearAlert();
    if(underlying)showAlert(underlying.code,underlying.title,underlying.message,{critical:underlying.critical,resolveLabel:underlying.resolveLabel,binIndex:underlying.binIndex});
    setRunState();return;
  }
  sim.preEmergencyAlert=sim.activeAlert?{...sim.activeAlert}:null;
  sim.emergency=true;sim.running=false;showAlert('emergency','Parada de emergência acionada','Esteira, alimentação e atuador foram interrompidos imediatamente.',{critical:true,resolveLabel:'Rearmar a linha'});updateControllerHud('parada de emergência');
}
function syncRangeLabels(){
  const value=sim.speed.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
  document.querySelector('#speed-control-value').textContent=value+' m/s';document.querySelector('#feed-rate-value').textContent=sim.feedRate+' peças/min';
}

// Camera presets and viewport handling.
function resize(){const w=Math.max(1,wrap.clientWidth),h=Math.max(1,wrap.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
new ResizeObserver(resize).observe(wrap);resize();
const views={perspective:{p:[10,8.3,12],t:[0,1.4,0]},front:{p:[0,5.5,14],t:[0,1.25,0]},side:{p:[14,5.5,0],t:[0,1.3,0]},top:{p:[.2,15,.01],t:[0,0,0]}};
function setView(name){const view=views[name]||views.perspective;camera.position.set(...view.p);controls.target.set(...view.t);controls.update();document.querySelector('#view-menu').classList.add('hidden');}
document.querySelector('#view-menu-toggle').onclick=()=>document.querySelector('#view-menu').classList.toggle('hidden');
document.querySelectorAll('[data-view]').forEach(button=>button.onclick=()=>setView(button.dataset.view));document.querySelector('#reset-camera').onclick=()=>setView('perspective');
document.querySelector('#fullscreen').onclick=()=>document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();document.querySelector('#expand-scene').onclick=()=>document.fullscreenElement?document.exitFullscreen?.():wrap.requestFullscreen?.();document.addEventListener('fullscreenchange',()=>{setTimeout(resize,80);if(presentation.active&&!document.fullscreenElement)stopPresentation();});

// Operating controls and recoverable scenarios.
document.querySelector('#sim-start').onclick=()=>{if(sim.emergency||sim.activeAlert?.critical)return;if(!sim.running){sim.running=true;recordEvent('operação','Linha iniciada','success');setRunState();}};
document.querySelector('#sim-pause').onclick=()=>{if(sim.running){sim.running=false;recordEvent('operação','Linha pausada');setRunState();}else if(!sim.emergency&&!sim.activeAlert?.critical){sim.running=true;recordEvent('operação','Linha retomada','success');setRunState();}};
document.querySelector('#sim-reset').onclick=resetSimulation;
document.querySelector('#emergency-stop').onclick=toggleEmergency;
document.querySelector('#mode-auto').onclick=()=>setMode('auto');document.querySelector('#mode-manual').onclick=()=>setMode('manual');
document.querySelector('#speed-control').oninput=event=>{sim.speed=Number(event.target.value);syncRangeLabels();setRunState();};
document.querySelector('#feed-rate').oninput=event=>{sim.feedRate=Number(event.target.value);sim.nextFeedAt=sim.time+60/sim.feedRate;syncRangeLabels();};
document.querySelector('#insert-piece').onclick=()=>{
  if(sim.pendingManual.length>=12){showAlert('queue-full','Fila manual cheia','Aguarde uma peça sair da entrada antes de inserir outras.');return;}
  sim.pendingManual.push({type:document.querySelector('#material-select').value,mode:'manual'});
  sim.nextFeedAt=Math.min(sim.nextFeedAt,sim.time+.1);
  if(!sim.running&&!sim.activeAlert?.critical){sim.running=true;setRunState();}
  recordEvent('operação','Peça manual adicionada à fila','info');
  updateControllerHud('peça manual aguardando alimentação');
};
document.querySelector('#scenario-select').onchange=event=>selectScenario(event.target.value);document.querySelector('#resolve-fault').onclick=resolveFault;
document.querySelector('#experiment-manual-start').onclick=()=>beginExperiment('manual');document.querySelector('#experiment-auto-start').onclick=()=>beginExperiment('auto');
document.querySelector('#experiment-cancel').onclick=cancelExperiment;document.querySelector('#manual-submit').onclick=submitManualClassification;
document.querySelector('#validation-form').addEventListener('submit',submitValidationResponse);
document.querySelector('#validation-profile-filter').onchange=event=>{validationProfileFilter=event.target.value;renderValidationEvidence();};
document.querySelector('#export-experiments').onclick=exportExperimentCsv;document.querySelector('#export-responses').onclick=exportResponsesCsv;
document.querySelector('#print-validation').onclick=printValidationReport;document.querySelector('#capture-scene').onclick=captureSimulation;
document.querySelector('#reset-validation').onclick=()=>{if(!window.confirm('Apagar todas as respostas e todos os experimentos salvos neste navegador? Esta ação não pode ser desfeita.'))return;evidence.responses=[];evidence.experiments=[];const clearedResponses=persistEvidence('responses'),clearedExperiments=persistEvidence('experiments');document.querySelector('#validation-form').reset();renderValidationEvidence();document.querySelector('#form-feedback').textContent=clearedResponses&&clearedExperiments?'Os dados locais de validação foram apagados.':'Dados removidos desta sessão; o navegador não confirmou a limpeza persistente.';};

const dashboard=document.querySelector('#dashboard');
const sectionTitles={overview:'Visão geral',simulation:'Simulação 3D',operations:'Controle operacional',sensors:'Monitoramento de sensores',productivity:'Produtividade',comparison:'Comparativo manual x automatizado',validation:'Validação do MVP',about:'Sobre a SortTech'};
function selectSection(section){
  if(!sectionTitles[section])return;
  document.querySelectorAll('[data-section]').forEach(button=>button.classList.toggle('active',button.dataset.section===section));
  document.querySelector('#section-title').textContent=sectionTitles[section];
  dashboard.classList.toggle('simulation-focus',section==='simulation');
  document.querySelectorAll('[data-insight-panel]').forEach(panel=>panel.classList.toggle('active',panel.dataset.insightPanel===section));
  renderCharts();
  const target=section==='overview'?document.querySelector('.content-heading'):section==='simulation'?document.querySelector('#scene-panel'):document.querySelector('#insight-shell');
  target?.scrollIntoView({behavior:'smooth',block:'start'});
}
document.querySelectorAll('[data-section]').forEach(button=>button.onclick=()=>selectSection(button.dataset.section));
document.querySelector('#brand-home').onclick=event=>{event.preventDefault();selectSection('overview');};
document.querySelector('#clear-event-view').onclick=event=>{eventDisplayLimit=eventDisplayLimit===4?80:4;event.currentTarget.innerHTML=eventDisplayLimit===4?'Recentes <b>⌄</b>':'Todos <b>⌃</b>';renderEventLog();};
setupChartInteraction();window.addEventListener('resize',renderCharts);

const presentationSteps=[
  {title:'O desafio industrial',section:'overview',copy:'A separação manual de materiais consome tempo e pode gerar erros na indústria metalmecânica. Apresente o problema e os indicadores atuais da linha.'},
  {title:'A solução SortTech',section:'simulation',copy:'Este gêmeo digital demonstra uma esteira com sensores ópticos, indutivos e capacitivos, controlador virtual, desviador servoacionado e três recipientes.'},
  {title:'Separação manual',section:'validation',copy:'Inicie o teste manual. Observe cada peça na esteira, identifique o material e selecione o destino correto quando a linha solicitar.'},
  {title:'Automação e sensores',section:'sensors',copy:'Inicie o teste automatizado para acompanhar a sequência equivalente e observar a leitura dos sensores e o desvio automático das peças.'},
  {title:'Resultados do experimento',section:'validation',copy:'Compare tempo, precisão, erros e produtividade dos dois modos. Os valores são resultados desta simulação, não medições de uma planta industrial.'},
  {title:'Validação do modelo de negócio',section:'validation',copy:'Convide o participante a responder o questionário. Os três blocos do Business Model Canvas são calculados apenas com respostas reais registradas.'},
];
function updatePresentation(){
  const step=presentationSteps[presentation.step];document.querySelector('#presentation-title').textContent=step.title;document.querySelector('#presentation-copy').textContent=step.copy;
  document.querySelector('#presentation-step-count').textContent='ETAPA '+(presentation.step+1)+' DE '+presentationSteps.length;document.querySelector('#presentation-progress-bar').style.width=((presentation.step+1)/presentationSteps.length*100)+'%';
  document.querySelector('#presentation-prev').disabled=presentation.step===0;document.querySelector('#presentation-next').textContent=presentation.step===presentationSteps.length-1?'Concluir':'Próxima etapa';
  const action=document.querySelector('#presentation-action'),showAction=presentation.step===2||presentation.step===3;action.classList.toggle('hidden',!showAction);action.disabled=validationExperiment.active;action.textContent=presentation.step===2?'Iniciar teste manual':'Iniciar teste automatizado';
  selectSection(step.section);
}
function startPresentation(){
  presentation={active:true,step:0,startedAt:performance.now(),remaining:120};document.querySelector('#presentation-overlay').classList.remove('hidden');updatePresentation();
  const fullscreen=dashboard.requestFullscreen?.();fullscreen?.catch(()=>{});
}
function stopPresentation(){presentation.active=false;document.querySelector('#presentation-overlay').classList.add('hidden');if(document.fullscreenElement)document.exitFullscreen?.();}
document.querySelector('#presentation-start').onclick=startPresentation;document.querySelector('#presentation-exit').onclick=stopPresentation;
document.querySelector('#presentation-prev').onclick=()=>{if(presentation.step>0){presentation.step--;updatePresentation();}};
document.querySelector('#presentation-next').onclick=()=>{if(presentation.step===presentationSteps.length-1){stopPresentation();return;}presentation.step++;updatePresentation();};
document.querySelector('#presentation-action').onclick=()=>{if(presentation.step===2)beginExperiment('manual');if(presentation.step===3)beginExperiment('auto');};
document.addEventListener('afterprint',()=>document.body.classList.remove('print-report-mode'));

function refreshWallClock(){document.querySelector('#clock').textContent=new Intl.DateTimeFormat('pt-BR',{hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(new Date());}
refreshWallClock();setInterval(refreshWallClock,1000);setInterval(()=>{if(validationExperiment.active)updateExperimentProgress();if(presentation.active){const elapsed=(performance.now()-presentation.startedAt)/1000;presentation.remaining=Math.max(0,120-Math.floor(elapsed));document.querySelector('#presentation-timer').textContent=String(Math.floor(presentation.remaining/60)).padStart(2,'0')+':'+String(presentation.remaining%60).padStart(2,'0');if(presentation.remaining===0)stopPresentation();}},200);updateBinCounters();setMode('auto');syncRangeLabels();setRunState();renderValidationEvidence();

// A single simulation clock drives feeding, sensor dwell, servo travel and frame-independent motion.
let lastFrame=performance.now(),beltPhase=0,indicatorRefresh=0;
function animate(now){
  requestAnimationFrame(animate);const dt=Math.min(Math.max((now-lastFrame)/1000,0),.05);lastFrame=now;controls.update();
  if(sim.running&&!sim.emergency&&!sim.activeAlert?.critical){
    sim.time+=dt;sim.modeSeconds[sim.mode]+=dt;indicatorRefresh+=dt;
    if(indicatorRefresh>=.25){updateClock();updateOperationalIndicators();document.querySelector('#count-ppm').textContent=(sim.total/(sim.time/60||1)).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});indicatorRefresh=0;}
    processFeeder();beltPhase+=sim.speed*dt;
    for(let i=0;i<beltCleats.length;i++)beltCleats[i].position.x=((i*.32+beltPhase+4)%8)-4;
    updateBelt(dt);if(sim.running)updateChutes(dt);
    const servoZ=sim.time<sim.servoExtendedUntil ? .48 : .95;
    pusher.position.z=THREE.MathUtils.damp(pusher.position.z,servoZ,7,dt);
    pusher.rotation.y=THREE.MathUtils.damp(pusher.rotation.y,sim.time<sim.servoExtendedUntil?sim.servoTarget:0,6,dt);
  }
  updateSensorFixtures();renderer.render(scene,camera);
}
requestAnimationFrame(animate);setTimeout(()=>document.querySelector('#loading').classList.add('done'),700);
