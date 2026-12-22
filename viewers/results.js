// Matched 76-step PI-RBF and FEM histories from Gaussian085/Figure2/data/histories.csv.
// The accumulated errors use the same duration weights as Figure 4,
// evaluate.py (N108, free_history_L2 and bound_history_L2). The 3D illustration uses the
// original flow textures with particle counts driven by the matched histories.
// The phase-map conducting share supplies the non-conducting tissue layer.
(async function(){
'use strict';
const $=id=>document.getElementById(id);
const META={"L":80.0,"n_c":96,"n_v":48,"volume_um3":512000.0,"face_area_um2":6400.0,"amount_per_particle":4.864422129024929,"carriers_per_cref_um3":62.60617534096,"c_log":[5e-07,0.5],"b_log":[0.001,100.0],"models":{"healthy":{"steps":{"t_h":[0.0,0.25,0.5,0.75,1.0,1.25,1.5,1.75,2.0,2.25,2.5,2.75,3.0,3.25,3.5,3.75,4.0,4.25,4.5,4.75,5.0,5.25,5.5,5.75,6.0,6.25,6.5,6.75,7.0,7.25,7.5,7.75,8.0,8.25,8.5,8.75,9.0,9.25,9.5,9.75,10.0,10.25,10.5,10.75,11.0,11.25,11.5,11.75,12.0,12.25,12.5,12.75,13.0,13.25,13.5,13.75,14.0,14.5,15.0,15.5,16.0,16.5,17.0,17.5,18.0,18.5,19.0,19.5,20.0,20.5,21.0,21.5,22.0,22.5,23.0,23.5,24.0],"tissue":[0.0,3633.1210365859874,10326.54899207239,16113.101417696642,20770.937858545596,24476.8698449112,27419.51774761234,29755.271906734022,31609.185183538764,33080.640448711696,34248.53572706313,35175.49488759358,35911.22286971539,36495.17055733255,36958.65014431137,37326.5141363024,37618.48798023964,34217.106747672595,27707.610765708745,22067.044949562638,17525.078715942534,13911.112731944955,11041.458232375502,8763.639025723067,6955.708759489925,5520.750235268673,4381.82243960008,3477.854785340244,2760.375173842805,2190.911227589554,1738.9273937495961,1380.1875870710041,1095.4556138155092,869.463696877679,690.0937935359017,547.7278069078111,434.7318484388489,345.0468967679508,273.86390345390566,217.36592421942444,172.52344838397573,136.93195172695283,108.68296210971222,86.26172419198787,68.46597586347632,54.34148105485608,43.13086209599385,34.23298793173816,27.17074052742802,21.565431047996967,17.11649396586908,13.58537026371401,10.782715523998462,8.558246982934552,6.792685131857014,5.3913577619992425,4.27912349146727,3.022495001366952,1.9258328290259619,1.2148049983616207,0.7653986762759546,0.4821798464859031,0.3037549314066563,0.1913536653446884,0.12054525914156787,0.075938755002009,0.04783841798526441,0.030136314908166782,0.018984688759642772,0.011959604496996694,0.007534078727092347,0.004746172189914479,0.0029899011242494537,0.0018835196817731125,0.0011865430474786226,0.0007474752810623632,0.00047087992044327753],"bound":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},"frames_h":[0.0,0.5,1.0,1.5,2.0,2.5,3.0,3.5,4.0,4.5,5.0,5.5,6.0,6.5,7.0,7.5,8.0,8.5,9.0,9.5,10.0,10.5,11.0,11.5,12.0,12.5,13.0,13.5,14.0,14.5,15.0,15.5,16.0,16.5,17.0,17.5,18.0,18.5,19.0,19.5,20.0,20.5,21.0,21.5,22.0,22.5,23.0,23.5,24.0],"has_bound":false,"shift_um":74.16666666666667,"historyError":0.012991712614759704,"volumeError":0.19809184762738863},"calcified":{"steps":{"t_h":[0.0,0.25,0.5,0.75,1.0,1.25,1.5,1.75,2.0,2.25,2.5,2.75,3.0,3.25,3.5,3.75,4.0,4.25,4.5,4.75,5.0,5.25,5.5,5.75,6.0,6.25,6.5,6.75,7.0,7.25,7.5,7.75,8.0,8.25,8.5,8.75,9.0,9.25,9.5,9.75,10.0,10.25,10.5,10.75,11.0,11.25,11.5,11.75,12.0,12.25,12.5,12.75,13.0,13.25,13.5,13.75,14.0,14.5,15.0,15.5,16.0,16.5,17.0,17.5,18.0,18.5,19.0,19.5,20.0,20.5,21.0,21.5,22.0,22.5,23.0,23.5,24.0],"tissue":[0.0,2278.195144466056,6614.699315476383,10872.894845682596,14848.91579600399,18418.98831301327,21495.995199549692,24058.238147170636,26140.390618114525,27806.815350621328,29129.095142613285,30173.732570109896,30997.484586913186,31646.74629521216,32158.616255538764,32562.42380453263,32881.2369509798,30115.671063423644,24671.36649228061,19866.77192159788,15972.83502984941,12868.1446553016,10400.725027189106,8440.327095740198,6881.727040159278,5641.034044649456,4651.661435143027,3860.8911902267846,3227.066248920441,2717.3209068242786,2305.7562124463075,1971.9795048244596,1699.9399709810955,1477.0041120352373,1293.2239965180006,1140.760114365354,1013.4272770166601,906.3381886685801,815.6240139225224,738.21561037924,671.6723429482837,614.0481156271504,563.7865523540949,519.6388996200883,480.5996877514025,445.8562539796168,414.74908194471794,386.74060098449905,361.39059721938474,338.33680257525447,317.27954226008933,297.9695684491563,280.198398273411,263.79062408587237,248.59777831580126,234.4934267979736,221.36923456222084,198.52700607599584,178.15017814071913,160.16384584327196,144.2260576407483,130.04982421635,117.40108024880969,106.08632626107085,95.94334035297844,86.83449732603707,78.6418840640739,71.26365290471611,64.61124071062495,58.60720786080832,53.18352460504624,48.280195287315884,43.84413194783149,39.82822413487709,36.190561776655244,32.89377952230506,29.90449907502286],"bound":[0.0,7855.556183529586,27240.760611320096,50317.52258754166,72352.40533673791,91383.20480901048,106998.85775655521,119471.88687683572,129299.95924873538,136998.13032643308,143019.8117964502,147736.71227153938,151442.8122846341,154366.32576145796,156682.815951982,158526.8808629168,160001.72292417762,159950.69552101265,158126.3849083392,155383.7000676305,151970.13547461646,148034.40499645312,143689.47893352152,139028.6120277218,134132.16618536963,129071.02540847065,123908.24551270076,118699.77154553353,113494.72265935292,108335.54070472791,103258.16309903203,98292.29131319102,93461.77168107085,88785.07429076212,84275.8411069669,79943.47071946552,75793.70962272005,71829.22531774071,68050.14310494522,64454.534808735836,61038.853135897545,57798.30961797238,54727.197386707965,51819.16204912964,49067.42531096552,46464.96661198044,44004.66820188732,41679.42895969135,39482.25187054681,37406.30962802889,35444.99229655417,33591.94045001133,31841.066688589228,30186.567992087483,28622.93093656313,27144.931449146454,25747.630462523437,23241.232746771373,20991.07068020477,18969.367694002263,17151.521442975416,15515.71015266246,14042.587628527355,12715.00149915462,11517.736307357682,10437.283202358372,9461.635810618081,8580.110589659918,7783.189395329972,7062.38183785263,6410.105029858823,5819.578546788193,5284.732587025219,4800.127589511124,4360.88377904462,3962.6193082320815,3601.3958574558574]},"frames_h":[0.0,0.5,1.0,1.5,2.0,2.5,3.0,3.5,4.0,4.5,5.0,5.5,6.0,6.5,7.0,7.5,8.0,8.5,9.0,9.5,10.0,10.5,11.0,11.5,12.0,12.5,13.0,13.5,14.0,14.5,15.0,15.5,16.0,16.5,17.0,17.5,18.0,18.5,19.0,19.5,20.0,20.5,21.0,21.5,22.0,22.5,23.0,23.5,24.0],"has_bound":true,"shift_um":32.01388888888889,"historyError":0.056540166795779105,"volumeError":0.23947815567012054}},"fem":{"healthy":{"t_h":[0.0,0.25,0.5,0.75,1.0,1.25,1.5,1.75,2.0,2.25,2.5,2.75,3.0,3.25,3.5,3.75,4.0,4.25,4.5,4.75,5.0,5.25,5.5,5.75,6.0,6.25,6.5,6.75,7.0,7.25,7.5,7.75,8.0,8.25,8.5,8.75,9.0,9.25,9.5,9.75,10.0,10.25,10.5,10.75,11.0,11.25,11.5,11.75,12.0,12.25,12.5,12.75,13.0,13.25,13.5,13.75,14.0,14.5,15.0,15.5,16.0,16.5,17.0,17.5,18.0,18.5,19.0,19.5,20.0,20.5,21.0,21.5,22.0,22.5,23.0,23.5,24.0],"tissue":[0.0,3632.668003804806,10326.174320436807,16113.681036280042,20772.423513241756,24479.055161742777,27422.272684287604,29758.501849553726,31612.76711621725,33084.54484538362,34252.592001682046,35179.75652587437,35915.584749918096,36499.71537572274,36963.24359152416,37331.21081755014,37623.25916167148,34222.31588047147,27712.78244148723,22071.29120886067,17528.48182802208,13913.816846011861,11043.59857623964,8765.344232932312,6957.058768460878,5521.823829094705,4382.663995502505,3478.525728864019,2760.9074000097194,2191.3326299298765,1739.2658488212196,1380.4559087757805,1095.66825411179,869.6318798384813,690.2268776853772,547.8338628279846,434.8155328544257,345.11345269820885,273.9164756655946,217.40766324167134,172.5571271511795,136.95854504247663,108.70388980490601,86.27840326333587,68.47925435645737,54.35199318452034,43.13923263334346,34.239607558349476,27.17599059946191,21.569610058538398,17.11982214389682,13.588019813553235,10.784797905193551,8.559894580732905,6.793994489015521,5.392409954715161,4.279958054390699,3.0230475705910953,1.9262176569892384,1.215050982412093,0.7655541447051032,0.48227789037602437,0.303815966026214,0.1913926190081773,0.12056944233493506,0.07595413384480094,0.047848067678413084,0.030142362353396377,0.018988483567933853,0.011962029039055414,0.007535595889461528,0.0047471352997824024,0.0029905042536392534,0.0018839035626381942,0.0011867814948228299,0.0007476271103321129,0.0004709759048653826]},"calcified":{"t_h":[0.0,0.25,0.5,0.75,1.0,1.25,1.5,1.75,2.0,2.25,2.5,2.75,3.0,3.25,3.5,3.75,4.0,4.25,4.5,4.75,5.0,5.25,5.5,5.75,6.0,6.25,6.5,6.75,7.0,7.25,7.5,7.75,8.0,8.25,8.5,8.75,9.0,9.25,9.5,9.75,10.0,10.25,10.5,10.75,11.0,11.25,11.5,11.75,12.0,12.25,12.5,12.75,13.0,13.25,13.5,13.75,14.0,14.5,15.0,15.5,16.0,16.5,17.0,17.5,18.0,18.5,19.0,19.5,20.0,20.5,21.0,21.5,22.0,22.5,23.0,23.5,24.0],"tissue":[0.0,2279.6681516860344,6615.694207886659,10866.708715061322,14835.284999792773,18402.90209661216,21483.372573621516,24052.74386077028,26142.84353587769,27816.14963571751,29143.519874725414,30191.421274946744,31017.03227702623,31667.03017874852,32178.998358042772,32582.535572845925,32900.799521004,30132.759101049473,24684.271762872835,19876.354687968786,15980.141021563279,12873.873650676562,10405.353245734117,8444.226231858187,6885.177420266631,5644.179762431547,4654.616662688181,3863.7135275308415,3229.795075482311,2719.977932910518,2308.337908612256,1974.4923102173373,1702.378954983106,1479.3633371482215,1295.5019900465963,1142.9524353802897,1015.5304843465909,908.3536598308051,817.5510493320244,740.0542330770024,673.4245842682192,615.7164624757689,565.3724194743504,521.1461810114646,482.03097965281444,447.21377015769355,416.035472706226,387.9595913801291,362.54462448639197,339.4293202340436,318.31286708038175,298.9466983391133,281.12154633252385,264.6625597268619,249.42104016551679,235.2704835804503,222.10170717169453,199.17928910656914,178.73037044496346,160.67862938919146,144.68180596853185,130.45207773873713,117.7556245736632,106.39741759096577,96.21587452180196,87.07221635844188,78.84861163752102,71.44253895588456,64.7653465557206,58.73937428509619,53.29613460619091,48.375555121090194,43.92422694348157,39.894807665292674,36.24539268332553,32.93825940389303,29.939895509730523],"bound":[0.0,7854.553429701561,27294.45567796697,50554.0462942916,72841.73696250521,92116.67462806468,107923.41297915662,120524.11566072969,130424.63273549094,138154.22349252505,144179.87678138594,148883.9848974425,152568.10879142382,155465.42504279985,157754.65771530208,159572.2391814678,161022.34281004654,160943.27659409432,159088.65148780035,156318.53885567567,152880.09546755714,148920.70793842312,144552.18598932424,139867.0426857217,134945.27166635497,129857.63564336083,124667.29814594529,119430.42274840912,114196.41804817689,109008.03320254179,103901.47953731807,98906.72458726946,94047.82571803527,89343.42074131496,84807.28432199392,80448.90652147551,76274.09257891268,72285.54990164074,68483.41691586241,64865.76366844966,61429.03098119146,58168.41029477132,55078.16473870061,52151.91133830537,49382.83709636377,46763.88476828061,44287.900234636676,41947.74887580023,39736.39737652282,37646.9858986803,35672.87059606038,33807.660947196775,32045.237847813165,30379.770227323515,28805.716619085386,27317.827231616484,25911.135823698114,23387.770472629792,21122.28950858008,19086.76363334626,17256.452917312537,15609.408455309711,14126.171927669247,12789.483281475748,11584.034625909422,10496.22861826691,9513.980825983841,8626.53462699171,7824.306724938462,7098.747843520961,6442.220267290691,5847.894911667992,5309.656974662547,4822.026042372206,4380.086427436528,3979.4225719500437,3616.0656568273544]}}};
const MODELS=['healthy','calcified'];
const LABEL={healthy:'Healthy',calcified:'10 % calcified'};
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const L=META.L,NC=META.n_c,NV=META.n_v,SC=NC*NC*NC,SV=NV*NV*NV*3;
const VOL=META.volume_um3,AREA=META.face_area_um2,UNIT=META.amount_per_particle,CPA=META.carriers_per_cref_um3;
// ---------------------------------------------------------------- time series helpers
const S={};
for(const m of MODELS){const s=META.models[m].steps;S[m]=s;}
function bsearch(a,x){let lo=0,hi=a.length-1;if(x<=a[0])return 0;if(x>=a[hi])return hi;while(hi-lo>1){const mid=(lo+hi)>>1;if(a[mid]<=x)lo=mid;else hi=mid;}return lo;}
function interp(t,ts,ys){const i=bsearch(ts,t);if(i>=ts.length-1)return ys[ts.length-1];const w=(t-ts[i])/(ts[i+1]-ts[i]||1);return ys[i]+(ys[i+1]-ys[i])*Math.max(0,Math.min(1,w));}
// Original binding viewer: camera on −y, z up, lumen on the left.
const defaultCamera={az:-Math.PI/2,el:0};
const state={t:0,playing:false,vol:true,flow:true,scale:'log',density:1.2,ycut:0,fspeed:1,...defaultCamera};
const canvas=$('gl'),stage=$('stage'),resetButton=$('reset');
if(resetButton)resetButton.hidden=true;
// Without WebGL, preserve the full time series and use the nearest captured
// field. The two halves are framed separately to match the live camera layout.
function recordings(){
  canvas.hidden=true;
  if(resetButton)resetButton.hidden=true;
  stage.classList.add('sampled');
  stage.setAttribute('aria-label','Recorded simulation of healthy and 10% calcified tissue. White particles are unbound. Turquoise particles are bound to mineral.');
  const hours=[0,.25,.5,.75,1,1.5,2,2.4,2.5,3,3.5,4,4.5,5,5.5,6,7,8,8.5,9,10,11,12,13,14,15,16,17,18,20,22,24];
  const layers=[0,1].map(()=>{
    const row=document.createElement('div');
    for(let i=0;i<2;i++){
      const img=new Image();img.alt='';img.draggable=false;row.appendChild(img);
    }
    stage.appendChild(row);
    return row;
  });
  const path=i=>'fallback/transport-'+hours[i]+'.webp';
  let current=-1,requested=-1,active=0;
  function draw(){
    let i=bsearch(hours,state.t);
    if(i+1<hours.length&&state.t-hours[i]>hours[i+1]-state.t)i++;
    if(i===requested)return;
    requested=i;
    if(current===i)return;
    const next=1-active,row=layers[next];
    const first=row.firstElementChild;
    first.onload=()=>{
      if(requested!==i)return;
      row.classList.add('active');
      layers[active].classList.remove('active');
      stage.setAttribute('aria-description','Recorded field at '+hours[i]+' hours.');
      current=i;active=next;$('loading').hidden=true;
      const neighbor=new Image();
      neighbor.src=path((i+1)%hours.length);
    };
    for(const img of row.children)img.src=path(i);
  }
  function layout(){
    stage.style.setProperty('--side',Math.min(stage.clientWidth/2,stage.clientHeight)+'px');
  }
  return {layout,draw,reset(){}};
}
async function loadScript(src){
  return new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.onload=resolve;script.onerror=reject;script.src=src;
    document.head.appendChild(script);
  });
}
async function simulation(){
  if(typeof DecompressionStream==='undefined')return null;
  const context=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
  if(!context)return null;
  window.carrierData={};
  await Promise.all(['lib/three-r160.min.js','binding/healthy.js','binding/calcified.js'].map(loadScript));
  const T=window.THREE;

// ---------------------------------------------------------------- embedded data
function decodeBytes(txt){
  const s=atob(txt), u=new Uint8Array(s.length);
  for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
  return u;
}
async function blob(name){
  const txt=window.carrierData[name];
  if(!txt)throw new Error('Missing model data: '+name);
  delete window.carrierData[name];
  const bytes=Uint8Array.fromBase64 ? Uint8Array.fromBase64(txt) : decodeBytes(txt);
  return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
function undelta(a,size){for(let o=size;o<a.length;o+=size){for(let i=0;i<size;i++)a[o+i]+=a[o-size+i];}return a;}   // Uint8 wraps mod 256
const logTable=(lo,hi)=>{const t=new Float64Array(256),l0=Math.log10(lo),l1=Math.log10(hi);for(let q=1;q<256;q++)t[q]=Math.pow(10,l0+(q-1)/254*(l1-l0));return t;};
const CLUT=logTable(...META.c_log),BLUT=logTable(...META.b_log);
const F={};   // per model: c frames, v frames, bound frames, conducting share
let GEO;
  GEO=JSON.parse(new TextDecoder().decode(await blob('geometry')));
  for(const m of MODELS){
    const c=undelta(await blob('c_'+m),SC),v=undelta(await blob('v_'+m),SV),cond=await blob('cond_'+m);
    F[m]={c,v:new Int8Array(v.buffer,v.byteOffset,v.length),cond,b:META.models[m].has_bound?undelta(await blob('b_'+m),SC):null,
          frames:META.models[m].frames_h,nf:META.models[m].frames_h.length};
  }
function frameAt(m,t){const fr=F[m].frames;let i=bsearch(fr,t);if(i>=fr.length-1)i=fr.length-2;const w=Math.max(0,Math.min(1,(t-fr[i])/(fr[i+1]-fr[i])));return [i,i+1,w];}
const PL=GEO.plates.map(p=>({cx:p.c[0],cy:p.c[1],cz:p.c[2],ax:p.a[0],ay:p.a[1],az:p.a[2]}));
function shiftsFor(x0,x1,z0,z1){const sx=[0],sz=[0];if(x0<0)sx.push(L);if(x1>L)sx.push(-L);if(z0<0)sz.push(L);if(z1>L)sz.push(-L);const out=[];for(const a of sx)for(const b of sz)out.push([a,b]);return out;}
class Buf{constructor(xs=0){this.p=[];this.i=[];this.xs=xs;}
  add(V,C,F,shiftY=false){
    const xs=this.xs;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;
    for(const v of V){v[0]-=xs;x0=Math.min(x0,v[0]);x1=Math.max(x1,v[0]);y0=Math.min(y0,v[1]);y1=Math.max(y1,v[1]);z0=Math.min(z0,v[2]);z1=Math.max(z1,v[2]);}
    const sy=[0];if(shiftY){if(y0<0)sy.push(L);if(y1>L)sy.push(-L);}
    const keep=C?F.filter(f=>!(C[f[0]]&&C[f[1]]&&C[f[2]])):F;
    for(const [dx,dz] of shiftsFor(x0,x1,z0,z1))for(const dy of sy){const base=this.p.length/3;for(const v of V)this.p.push(v[0]+dx,v[1]+dy,v[2]+dz);for(const f of keep)this.i.push(base+f[0],base+f[1],base+f[2]);}
  }
  flat(ring,ax){const base=this.p.length/3;for(const v of ring)this.p.push(v[0],v[1],v[2]);for(const f of T.ShapeUtils.triangulateShape(ring.map(v=>new T.Vector2(v[ax[0]],v[ax[1]])),[]))this.i.push(base+f[0],base+f[1],base+f[2]);}
  geometry(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setIndex(this.i);g.computeVertexNormals();return g;}
}
function tube(rings,n,F){for(let r=0;r<rings-1;r++)for(let k=0;k<n;k++){const a=r*n+k,b=r*n+(k+1)%n;F.push([a,b,a+n],[b,b+n,a+n]);}}
function plateMesh(xs){   // plates are not wavy: shift their centres, then build as in the case-11 viewer
  const b=new Buf(0),NU=36,NT=32,E=.01;
  for(const p0 of PL){const p={...p0,cx:((p0.cx-xs)%L+L)%L};
    const V=[],F=[];
    for(let i=0;i<=NU;i++){const u=-Math.cos(Math.PI*i/NU),s=1-u*u,y=p.cy+p.ay*u;for(let k=0;k<NT;k++){const th=2*Math.PI*k/NT;V.push([p.cx+p.ax*s*Math.cos(th),y,p.cz+p.az*s*Math.sin(th)]);}}
    tube(NU+1,NT,F);b.add(V,null,F,true);
    for(const dx of [-L,0,L])for(const dy of [-L,0,L])for(const dz of [-L,0,L]){
      const cx=p.cx+dx,cy=p.cy+dy,cz=p.cz+dz;
      for(const Y of [E,L-E]){const u=(Y-cy)/p.ay;if(Math.abs(u)>=1)continue;const s=1-u*u;b.flat([...Array(NT)].map((_,k)=>[cx+s*p.ax*Math.cos(2*Math.PI*k/NT),Y,cz+s*p.az*Math.sin(2*Math.PI*k/NT)]),[0,2]);}
      for(const X of [E,L-E]){const xi=Math.abs((X-cx)/p.ax);if(xi>=1)continue;const um=Math.sqrt(1-xi),up=[],lo=[];
        for(let i=0;i<=60;i++){const u=-um*Math.cos(Math.PI*i/60),s=1-u*u,h=p.az*Math.sqrt(Math.max(0,s*s-xi*xi));up.push([X,cy+p.ay*u,cz+h]);lo.push([X,cy+p.ay*u,cz-h]);}
        b.flat([...up,...lo.reverse().slice(1,-1)],[1,2]);}
      for(const Z of [E,L-E]){const ze=Math.abs((Z-cz)/p.az);if(ze>=1)continue;const um=Math.sqrt(1-ze),up=[],lo=[];
        for(let i=0;i<=60;i++){const u=-um*Math.cos(Math.PI*i/60),s=1-u*u,h=p.ax*Math.sqrt(Math.max(0,s*s-ze*ze));up.push([cx+h,cy+p.ay*u,Z]);lo.push([cx-h,cy+p.ay*u,Z]);}
        b.flat([...up,...lo.reverse().slice(1,-1)],[0,1]);}
    }}
  return b.geometry();}

// ---------------------------------------------------------------- renderer, views
const renderer=new T.WebGLRenderer({canvas,context,antialias:true,alpha:false,powerPreference:"high-performance"});
renderer.autoClear=false;renderer.localClippingEnabled=true;
const BG=new T.Color(css('--bg'));
const cam=new T.PerspectiveCamera(26,1,1,4000);cam.up.set(0,0,1);
const CLIP={x0:new T.Plane(new T.Vector3(1,0,0),.005),x1:new T.Plane(new T.Vector3(-1,0,0),L+.005),y0:new T.Plane(new T.Vector3(0,1,0),.005),
  y1:new T.Plane(new T.Vector3(0,-1,0),L+.005),z0:new T.Plane(new T.Vector3(0,0,1),.005),z1:new T.Plane(new T.Vector3(0,0,-1),L+.005)};
renderer.clippingPlanes=Object.values(CLIP);
const magmaHex='00000401000501010601010802010902020b02020d03030f03031204041405041606051806051a07061c08071e0907200a08220b09240c09260d0a290e0b2b100b2d110c2f120d31130d34140e36150e38160f3b180f3d19103f1a10421c10441d11471e114920114b21114e22115024125325125527125829115a2a115c2c115f2d11612f116331116533106734106936106b38106c390f6e3b0f703d0f713f0f72400f74420f75440f764510774710784910784a10794c117a4e117b4f127b51127c52137c54137d56147d57157e59157e5a167e5c167f5d177f5f187f601880621980641a80651a80671b80681c816a1c816b1d816d1d816e1e81701f81721f817320817521817621817822817922827b23827c23827e24828025828125818326818426818627818827818928818b29818c29818e2a81902a81912b81932b80942c80962c80982d80992d809b2e7f9c2e7f9e2f7fa02f7fa1307ea3307ea5317ea6317da8327daa337dab337cad347cae347bb0357bb2357bb3367ab5367ab73779b83779ba3878bc3978bd3977bf3a77c03a76c23b75c43c75c53c74c73d73c83e73ca3e72cc3f71cd4071cf4070d0416fd2426fd3436ed5446dd6456cd8456cd9466bdb476adc4869de4968df4a68e04c67e24d66e34e65e44f64e55064e75263e85362e95462ea5661eb5760ec5860ed5a5fee5b5eef5d5ef05f5ef1605df2625df2645cf3655cf4675cf4695cf56b5cf66c5cf66e5cf7705cf7725cf8745cf8765cf9785df9795df97b5dfa7d5efa7f5efa815ffb835ffb8560fb8761fc8961fc8a62fc8c63fc8e64fc9065fd9266fd9467fd9668fd9869fd9a6afd9b6bfe9d6cfe9f6dfea16efea36ffea571fea772fea973feaa74feac76feae77feb078feb27afeb47bfeb67cfeb77efeb97ffebb81febd82febf84fec185fec287fec488fec68afec88cfeca8dfecc8ffecd90fecf92fed194fed395fed597fed799fed89afdda9cfddc9efddea0fde0a1fde2a3fde3a5fde5a7fde7a9fde9aafdebacfcecaefceeb0fcf0b2fcf2b4fcf4b6fcf6b8fcf7b9fcf9bbfcfbbdfcfdbf';
const MAG=new Uint8Array(256*4);for(let i=0;i<256;i++){for(let k=0;k<3;k++)MAG[4*i+k]=parseInt(magmaHex.substr(6*i+2*k,2),16);MAG[4*i+3]=255;}
const lutTex=new T.DataTexture(MAG,256,1,T.RGBAFormat,T.UnsignedByteType);lutTex.magFilter=lutTex.minFilter=T.LinearFilter;lutTex.needsUpdate=true;
function makeRT(w,h){const d=new T.DepthTexture(w,h);d.type=T.UnsignedIntType;return new T.WebGLRenderTarget(w,h,{type:T.UnsignedByteType,depthBuffer:true,depthTexture:d});}
function vol3D(){const t=new T.Data3DTexture(new Uint8Array(SC),NC,NC,NC);t.format=T.RedFormat;t.type=T.UnsignedByteType;t.minFilter=t.magFilter=T.LinearFilter;t.unpackAlignment=1;t.wrapS=t.wrapT=t.wrapR=T.ClampToEdgeWrapping;t.needsUpdate=true;return t;}

const VSH=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}`;
const FSH=`precision highp float;precision highp sampler3D;
uniform sampler2D tScene;uniform sampler2D tDepth;uniform sampler3D tPhase;uniform sampler3D tA;uniform sampler3D tB;uniform sampler2D tLut;
uniform float uMix,uL,uY0,uDensity,uLo,uHi,uDLo,uDHi;uniform int uLog,uOn;
uniform mat4 uInvProj,uCamWorld;uniform vec3 uCamPos;varying vec2 vUv;
vec3 s2l(vec3 c){return mix(c/12.92,pow((c+0.055)/1.055,vec3(2.4)),step(0.04045,c));}
float dec(float s){float q=s*255.0;if(q<0.5)return 0.0;return pow(10.0,uLo+(q-1.0)/254.0*(uHi-uLo));}
float disp(float c){if(c<=0.0)return 0.0;if(uLog==1)return clamp((log(c)*0.4342944819-uDLo)/(uDHi-uDLo),0.0,1.0);return clamp(c/uDHi,0.0,1.0);}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec4 sc=texture2D(tScene,vUv);vec3 col=texture2D(tDepth,vUv).x==1.?s2l(vec3(16.,16.,20.)/255.):sc.rgb;
  if(uOn==1){
    vec2 ndc=vUv*2.0-1.0;vec4 pf=uInvProj*vec4(ndc,1.0,1.0);pf/=pf.w;vec3 dv=normalize(pf.xyz);
    vec3 dir=normalize((uCamWorld*vec4(dv,0.0)).xyz),ro=uCamPos;
    vec3 bmin=vec3(0.0,uY0,0.0),bmax=vec3(uL);vec3 inv=1.0/dir;vec3 t0=(bmin-ro)*inv,t1=(bmax-ro)*inv;
    vec3 tn3=min(t0,t1),tf3=max(t0,t1);float tn=max(max(max(tn3.x,tn3.y),tn3.z),0.0),tf=min(min(tf3.x,tf3.y),tf3.z);
    float d=texture2D(tDepth,vUv).x;
    if(d<1.0){vec4 sp=uInvProj*vec4(ndc,d*2.0-1.0,1.0);sp/=sp.w;tf=min(tf,length(sp.xyz));}
    if(tf>tn){
      float ds=1.16;float t=tn+ds*hash(gl_FragCoord.xy);vec3 acc=vec3(0.0);float a=0.0;
      for(int i=0;i<122;i++){
        if(t>tf||a>0.985)break;
        vec3 p=(ro+dir*t)/uL;
        float c=mix(dec(texture(tA,p).r),dec(texture(tB,p).r),uMix);
        float v=disp(c);
        float occupied=1.-texture(tPhase,p).r;
        float soft=occupied*.010*ds;
        acc+=(1.-a)*soft*vec3(.108,.217,.392); a+=(1.-a)*soft;
        if(v>0.0){float al=1.0-exp(-uDensity*0.048*pow(v,1.25)*ds);vec3 k=s2l(texture2D(tLut,vec2(v*0.996+0.002,0.5)).rgb);acc+=(1.0-a)*al*k;a+=(1.0-a)*al;}
        t+=ds;
      }
      col=acc+(1.0-a)*col;
    }
  }
  gl_FragColor=vec4(col,1.0);
  #include <colorspace_fragment>
}`;
const quadScene=new T.Scene(),quadCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
const volMat=new T.ShaderMaterial({vertexShader:VSH,fragmentShader:FSH,depthTest:false,depthWrite:false,uniforms:{
  tPhase:{value:null},tScene:{value:null},tDepth:{value:null},tA:{value:null},tB:{value:null},tLut:{value:lutTex},uMix:{value:0},uL:{value:L},uY0:{value:0},
  uDensity:{value:state.density},uLo:{value:Math.log10(META.c_log[0])},uHi:{value:Math.log10(META.c_log[1])},uDLo:{value:-4},uDHi:{value:Math.log10(0.5)},
  uLog:{value:1},uOn:{value:1},uInvProj:{value:new T.Matrix4()},uCamWorld:{value:new T.Matrix4()},uCamPos:{value:new T.Vector3()}}});
quadScene.add(new T.Mesh(new T.PlaneGeometry(2,2),volMat));

const PVS=`attribute float aSeed;uniform float uSize,uScale,uY0;varying float vCut;
void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*mv;gl_PointSize=max(1.5,uSize*uScale/-mv.z);vCut=position.y<uY0?1.0:0.0;}`;
const PFS=`uniform vec3 uColor;varying float vCut;void main(){if(vCut>0.5)discard;vec2 p=gl_PointCoord*2.0-1.0;float r2=dot(p,p);if(r2>1.0)discard;gl_FragColor=vec4(uColor*(0.62+0.38*sqrt(1.0-r2)),1.0);}`;
function pointsMaterial(color,size){return new T.ShaderMaterial({vertexShader:PVS,fragmentShader:PFS,uniforms:{uColor:{value:new T.Color(color)},uSize:{value:size},uScale:{value:500},uY0:{value:0}}});}

// pools sized from the run with most particles (same amount per particle in both blocks)
const countAt=(m,key,t)=>interp(t,S[m].t_h,S[m][key])/UNIT;
const NFREE=Math.ceil(Math.max(...MODELS.map(m=>Math.max(...S[m].tissue)))/UNIT)+8;
const NBOUND=Math.ceil(Math.max(...MODELS.map(m=>Math.max(...S[m].bound)))/UNIT)+8;

const views=MODELS.map((m,vi)=>{
  const scene=new T.Scene();
  scene.add(new T.HemisphereLight(0xffffff,0x4a4f57,2.1));const dl=new T.DirectionalLight(0xffffff,1.7);dl.position.set(-60,-140,180);scene.add(dl);
  const box=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(L,L,L)),new T.LineBasicMaterial({color:new T.Color('#5b6673')}));box.position.set(L/2,L/2,L/2);scene.add(box);
  const rt=makeRT(4,4);
  const mk=(n,color,size)=>{const g=new T.BufferGeometry();const pos=new Float32Array(n*3);g.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));
    g.setDrawRange(0,0);const pts=new T.Points(g,pointsMaterial(color,size));pts.frustumCulled=false;scene.add(pts);return {g,pos,pts,life:new Float32Array(n),n,act:0};};
  const free=mk(NFREE,css('--free'),0.55);
  const bound=META.models[m].has_bound?mk(NBOUND,css('--bound'),0.62):null;
  return {m,vi,scene,rt,box,free,bound,texA:vol3D(),texB:vol3D(),fa:-1,fb:-1,mesh:null,x:0,w:1,h:1};
});

// ---------------------------------------------------------------- fields at time t
function setFields(){
  for(const v of views){const [a,b,w]=frameAt(v.m,state.t);
    if(v.fa!==a){v.texA.image.data=F[v.m].c.subarray(a*SC,(a+1)*SC);v.texA.needsUpdate=true;v.fa=a;}
    if(v.fb!==b){v.texB.image.data=F[v.m].c.subarray(b*SC,(b+1)*SC);v.texB.needsUpdate=true;v.fb=b;}
    v.mix=w;}
}

// ---------------------------------------------------------------- particles
const CDF=new Map();
function cdfOf(m,kind,f){
  const key=m+kind+f;if(CDF.has(key)){const v=CDF.get(key);CDF.delete(key);CDF.set(key,v);return v;}
  const src=kind==='c'?F[m].c:F[m].b,lut=kind==='c'?CLUT:BLUT,o=f*SC,cdf=new Float64Array(SC);let s=0;
  for(let i=0;i<SC;i++){s+=lut[src[o+i]];cdf[i]=s;}
  CDF.set(key,cdf);if(CDF.size>6)CDF.delete(CDF.keys().next().value);return cdf;
}
const HV=L/NC;
function sample(m,kind,out,o){
  const [a,b,w]=frameAt(m,state.t);const cdf=cdfOf(m,kind,Math.random()<w?b:a),tot=cdf[SC-1];if(!(tot>0))return false;
  const r=Math.random()*tot;let lo=0,hi=SC-1;while(lo<hi){const mid=(lo+hi)>>1;if(cdf[mid]<r)lo=mid+1;else hi=mid;}
  const i=lo%NC,j=((lo/NC)|0)%NC,k=(lo/(NC*NC))|0;
  out[o]=(i+Math.random())*HV;out[o+1]=(j+Math.random())*HV;out[o+2]=(k+Math.random())*HV;return true;
}
const condAt=(cond,x,y,z)=>{const i=Math.floor(x/HV),j=((Math.floor(y/HV)%NC)+NC)%NC,k=((Math.floor(z/HV)%NC)+NC)%NC;if(i<0||i>=NC)return 0;return cond[i+NC*(j+NC*k)];};
const HVV=L/NV;
function stepFree(v,dt){
  const P=v.free,m=v.m,n=Math.min(P.n,Math.round(countAt(m,'tissue',state.t)));
  for(let i=P.act;i<n;i++)P.life[i]=0;
  P.act=n;P.g.setDrawRange(0,n);
  if(n===0)return;
  const pos=P.pos,vel=F[m].v,cond=F[m].cond,[fa,fb,w]=frameAt(m,state.t),oa=fa*SV,ob=fb*SV;
  const k=state.flow?state.fspeed*14*dt:0;   // display speed: 14 um per second of wall time at |v| = v_ref
  let moved=false;
  for(let i=0;i<n;i++){
    const o=3*i;
    if(P.life[i]<=0){if(sample(m,'c',pos,o))P.life[i]=1.2+2.8*Math.random();else P.life[i]=0.05;moved=true;continue;}
    P.life[i]-=dt;
    if(k===0)continue;
    const x=pos[o],y=pos[o+1],z=pos[o+2];
    const ii=Math.min(NV-1,Math.max(0,Math.floor(x/HVV))),jj=((Math.floor(y/HVV)%NV)+NV)%NV,kk=((Math.floor(z/HVV)%NV)+NV)%NV,q=3*(ii+NV*(jj+NV*kk));
    const dx=((1-w)*vel[oa+q]+w*vel[ob+q])/127*k,dy=((1-w)*vel[oa+q+1]+w*vel[ob+q+1])/127*k,dz=((1-w)*vel[oa+q+2]+w*vel[ob+q+2])/127*k;
    let nx=x+dx,ny=y+dy,nz=z+dz;
    if(nx<0||nx>=L){P.life[i]=0;continue;}
    if(condAt(cond,nx,ny,nz)<70){   // into a cell or mineral: keep the components that stay in the open tissue
      nx=x;ny=y;nz=z;
      if(condAt(cond,x+dx,y,z)>=70)nx=x+dx;
      if(condAt(cond,nx,y+dy,z)>=70)ny=y+dy;
      if(condAt(cond,nx,ny,z+dz)>=70)nz=z+dz;
      if(nx<0||nx>=L){P.life[i]=0;continue;}
    }
    pos[o]=nx;pos[o+1]=(ny%L+L)%L;pos[o+2]=(nz%L+L)%L;moved=true;
  }
  if(moved)P.g.attributes.position.needsUpdate=true;
}
function stepBound(v,dt){
  const P=v.bound;if(!P)return;const m=v.m,n=Math.min(P.n,Math.round(countAt(m,'bound',state.t)));
  for(let i=P.act;i<n;i++)P.life[i]=0;
  P.act=n;P.g.setDrawRange(0,n);let moved=false;
  for(let i=0;i<n;i++){if(P.life[i]<=0){if(sample(m,'b',P.pos,3*i))P.life[i]=3+6*Math.random();else P.life[i]=0.05;moved=true;}else P.life[i]-=dt;}
  if(moved)P.g.attributes.position.needsUpdate=true;
}
function resetParticles(){for(const v of views){v.free.life.fill(0);if(v.bound)v.bound.life.fill(0);}}
function render(){
  placeCamera();
  for(const v of views){
    const pm=[v.free.pts.material,v.bound?.pts.material].filter(Boolean);
    for(const m of pm){m.uniforms.uScale.value=v.h/2*cam.projectionMatrix.elements[5];m.uniforms.uY0.value=state.ycut;}
    renderer.setRenderTarget(v.rt);renderer.setClearColor(BG,1);renderer.clear(true,true,true);renderer.render(v.scene,cam);
    renderer.setRenderTarget(null);
    renderer.setViewport(v.x,0,v.w,v.h);renderer.setScissor(v.x,0,v.w,v.h);renderer.setScissorTest(true);
    const u=volMat.uniforms;u.tPhase.value=v.phase;u.tScene.value=v.rt.texture;u.tDepth.value=v.rt.depthTexture;u.tA.value=v.texA;u.tB.value=v.texB;u.uMix.value=v.mix;
    u.uInvProj.value.copy(cam.projectionMatrixInverse);u.uCamWorld.value.copy(cam.matrixWorld);u.uCamPos.value.copy(cam.position);
    u.uY0.value=state.ycut;u.uOn.value=state.vol?1:0;u.uLog.value=state.scale==='log'?1:0;u.uDHi.value=Math.log10(0.5);
    renderer.render(quadScene,quadCam);
  }
  renderer.setScissorTest(false);
}
// The original 96³ conducting share is registered to each concentration field.
for(const v of views){
  v.phase=vol3D();
  v.phase.image.data=F[v.m].cond;
  if(v.m==='calcified'){
    const mineral=new T.MeshStandardMaterial({color:new T.Color(css('--mineral')),roughness:.55,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
    v.scene.add(new T.Mesh(plateMesh(META.models[v.m].shift_um),mineral));
  }
}
function layout(){
  const w=stage.clientWidth,h=stage.clientHeight;
  if(!w||!h)return;
  // Equal integer drawing buffers prevent a one-pixel gap at fractional DPR.
  const pr=Math.min(2,Math.max(1.1,devicePixelRatio),1250/w);
  const a=Math.round(w*pr/2),b=Math.round(h*pr);
  renderer.setSize(a*2,b,false);
  for(const v of views){
    v.x=v.vi*a;
    v.w=a;
    v.h=b;
    if(a!==v.rt.width||b!==v.rt.height){
      v.rt.dispose();v.rt=makeRT(a,b);
    }
  }
}
// Fit the full projected box during rotation, with identical framing on both sides.
const point=new T.Vector3();
function placeCamera(){
  const aspect=views[0].w/views[0].h;
  const {az,el}=state,r=L*.98*.86/Math.tan(cam.fov*Math.PI/360)*Math.max(1,.95/aspect);
  cam.position.set(Math.cos(az)*Math.cos(el),Math.sin(az)*Math.cos(el),Math.sin(el)).multiplyScalar(r).addScalar(L/2);
  cam.lookAt(L/2,L/2,L/2);cam.clearViewOffset();cam.aspect=1;cam.updateProjectionMatrix();cam.updateMatrixWorld();
  let x0=2,x1=-2,y0=2,y1=-2;
  for(const x of [0,L])for(const y of [0,L])for(const z of [0,L]){
    point.set(x,y,z).project(cam);
    x0=Math.min(x0,point.x);x1=Math.max(x1,point.x);
    y0=Math.min(y0,point.y);y1=Math.max(y1,point.y);
  }
  const width=Math.max(x1-x0,(y1-y0)*aspect)/1.92,height=width/aspect;
  cam.setViewOffset(1,1,.5+(x0+x1)/4-width/2,.5-(y0+y1)/4-height/2,width,height);
}

function draw(dt){
  setFields();
  for(const v of views){stepFree(v,dt);stepBound(v,dt)}
  render();
  $('loading').hidden=true;
}
return {layout,draw,reset:resetParticles,rotate:true};
}
let view;
try {view=await simulation();}
catch(error){console.warn('Using recorded fields for this browser.',error);}
if(!view)view=recordings();
// Plot every accepted PI-RBF step and each FEM reference step.
const chart=$('chart'),time=$('time'),play=$('play');
// Both histories use Cref·µm³. For the mean divide by tissue volume.
// For the total bound amount, 1 µM·µm³ = 10⁻⁶ fmol and Cref = 46 µM.
function curve(model,key,scale){
  const x=S[model].t_h, y=S[model][key].map(v=>v*scale);
  const refY=META.fem[model][key].map(v=>v*scale);
  return {model,color:css('--'+model),x,y,refY,error:relativeError(x,y,refY)};
}
const unbound=MODELS.map(m=>curve(m,'tissue',1/VOL));
// Healthy tissue has no mineral binding sites, so no relative error is defined.
const bound=[curve('calcified','bound',46e-6)];
let series=unbound;
const svgEl=(name,atts,parent,text='')=>{
  const node=document.createElementNS('http://www.w3.org/2000/svg',name);
  for(const [k,v] of Object.entries(atts))node.setAttribute(k,v);
  node.textContent=text;
  parent.appendChild(node);return node;
};
// Both solvers use the same 76 intervals. Sum squared deviations and
// reference values separately, using the end-of-step values.
// Interpolating the two cumulative sums counts only the elapsed fraction
// of the current interval. The result is independent of playback direction.
function relativeError(x,y,refY){
  const error=[0],reference=[0];
  for(let i=1;i<x.length;i++){
    const dt=x[i]-x[i-1];
    error.push(error[i-1]+dt*(y[i]-refY[i])**2);
    reference.push(reference[i-1]+dt*refY[i]**2);
  }
  return t=>{
    const norm=interp(t,x,reference);
    return norm>0 ? (100*Math.sqrt(interp(t,x,error)/norm)).toFixed(4)+'%' : '—';
  };
}
const description='Relative L² error of the tissue-averaged unbound concentration curve versus FEM, weighted by elapsed time. Averaging can mask local differences. At 4 h the full 3D field errors are '+META.models.healthy.volumeError.toFixed(3)+'% (healthy) and '+META.models.calcified.volumeError.toFixed(3)+'% (calcified).';
const chartLabel=chart.getAttribute('aria-label');
const svg=chart.querySelector('svg'),range=$('error-range'),metric=chart.querySelector('.metric');
const values=Object.fromEntries(MODELS.map(m=>[m,metric.querySelector('.'+m+' .value')]));
metric.title=description;
let plot;
function selectQuantity(isBound){
  series=isBound?bound:unbound;
  $('unbound').setAttribute('aria-pressed',!isBound);
  $('bound').setAttribute('aria-pressed',isBound);
  $('concentration-unit').hidden=isBound;
  $('amount-unit').hidden=!isBound;
  metric.querySelector('.healthy').hidden=isBound;
  metric.title=isBound?'Time-weighted relative L² error in total bound amount versus FEM. Healthy tissue has no mineral binding sites.':description;
  buildChart();
}
$('unbound').onclick=()=>selectQuantity(false);
$('bound').onclick=()=>selectQuantity(true);
function buildChart(){
  svg.replaceChildren();
  const w=chart.clientWidth,h=chart.clientHeight;
  const isBound=series===bound, max=isBound?8:.08;
  const l=isBound?23:w<325?33:41,r=w-17,top=9,bot=h-23;
  const X=t=>l+(r-l)*t/24,Y=v=>bot-(bot-top)*v/max;
  svg.setAttribute('viewBox','0 0 '+w+' '+h);
  svgEl('rect',{x:l,y:top,width:X(4)-l,height:Math.max(0,bot-top),fill:'#ffffff',opacity:.045},svg);
  svgEl('line',{x1:X(4),x2:X(4),y1:top,y2:bot,stroke:'#737380','stroke-dasharray':'3 4'},svg);
  for(let i=0;i<=4;i++){
    const c=max*i/4,y=Y(c);
    svgEl('line',{x1:l,y1:y,x2:r,y2:y,stroke:i?'#303036':'#505058'},svg);
    svgEl('text',{x:l-7,y:y+4,'text-anchor':'end'},svg,i?c.toFixed(isBound?0:2):'0');
  }
  for(let t=0;t<=24;t+=4){
    svgEl('text',{x:X(t),y:bot+19,'text-anchor':'middle'},svg,t===24?'24 h':String(t));
  }
  const path=(ts,ys)=>ts.map((t,i)=>(i?'L':'M')+X(t).toFixed(2)+','+Y(ys[i]).toFixed(2)).join('');
  const group=svgEl('g',{fill:'none','stroke-linejoin':'round','stroke-linecap':'round'},svg);
  const clip=svgEl('clipPath',{id:'played'},svgEl('defs',{},svg));
  const rect=svgEl('rect',{x:0,y:0,height:h},clip);
  for(const s of series){
    const a={d:path(s.x,s.y),stroke:s.color,'stroke-width':3};
    svgEl('path',{...a,opacity:.48},group);
    svgEl('path',{...a,'clip-path':'url(#played)'},group);
  }
  for(const s of series){
    svgEl('path',{d:path(s.x,s.refY),stroke:'#ffffff','stroke-width':1,'stroke-dasharray':'3 3',opacity:.81},group);
  }
  const cursor=svgEl('line',{y1:top,y2:bot,stroke:'#ffffff',opacity:.52},svg);
  const marks=series.map(q=>svgEl('circle',{r:4.1,fill:q.color,stroke:'#141418','stroke-width':1.5},svg));
  const heading=(w<305?'L² error':'Relative L² error')+(isBound?'':' of mean');
  plot={rect,cursor,marks,l,r,X,Y,heading};
  syncChart();
}
function syncChart(){
  const {rect,cursor,marks,X,Y,heading}=plot,t=state.t,x=X(t);
  const hour=t.toFixed(t>0&&t<.1?2:1)+' h';
  const span=t>0?'0–'+hour:'0 h';
  const caption=heading+' · '+span;
  if(range.textContent!==caption)range.textContent=caption;
  rect.setAttribute('width',x);cursor.setAttribute('x1',x);cursor.setAttribute('x2',x);
  series.forEach((s,i)=>{
    marks[i].setAttribute('cx',x);
    marks[i].setAttribute('cy',Y(interp(t,s.x,s.y)));
    const value=s.error(t),label=values[s.model];
    if(label.textContent!==value)label.textContent=value;
  });
  const quantity=series===bound?'Total amount bound to mineral in calcified tissue over 24 hours, in femtomoles. Healthy tissue has no binding sites. PI-RBF versus FEM.':chartLabel;
  const errors=series.map(s=>s.model+' '+values[s.model].textContent).join(', ');
  chart.setAttribute('aria-label',quantity+' '+(t>0?'Relative L² error over '+span+', '+errors+'.':'Relative L² error is undefined at 0 h.'));
  time.value=t;
  time.style.setProperty('--fill',t/24*100+'%');
  $('now').textContent=hour;
  const phase=t<4?'infusion':'washout';
  if($('phases').dataset.phase!==phase) $('phases').dataset.phase=phase;
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let shown=false,previous=0,animation=0;
let stageVisible=false;
function update(dt=0){
  syncChart();
  if(stageVisible&&!document.hidden)view.draw(dt);
}
function rewind(){
  state.t=0;
  view.reset();
}
function loop(now){
  if(!previous)previous=now;
  const elapsed=now-previous;
  if(elapsed>=(state.t===24 ? 350 : 32)){
    previous=now;
    if(state.t===24){
      rewind();
      update();
    }else{
      // Slow the infusion and show the longer washout at a faster rate.
      const dt=Math.min(.12,elapsed*.001);
      const speed=state.t<4?.46:state.t<8?.85:2.15;
      const advance=speed*dt;
      // Double only the part of each step after 12 h, including a step that crosses 12 h.
      const until12=Math.max(0,12-state.t);
      state.t=Math.min(24,state.t+advance+Math.max(0,advance-until12));
      update(dt);
    }
  }
  animation=requestAnimationFrame(loop);
}
function schedule(){
  previous=0;
  cancelAnimationFrame(animation);
  if(!shown||document.hidden)return;
  update();
  if(state.playing)animation=requestAnimationFrame(loop);
}
function playing(p){
  if(p&&state.t===24)rewind();
  state.playing=p;play.classList.toggle('running',p);
  play.setAttribute('aria-label',p?'Pause simulation':'Play simulation');
  schedule();
}
function seek(t){
  state.t=Math.min(24,Math.max(t,0));
  view.reset();
  playing(false);
}
play.onclick=()=>playing(!state.playing);
time.oninput=()=>seek(+time.value);
function chartSeek(e){seek(24*(e.clientX-chart.getBoundingClientRect().left-plot.l)/(plot.r-plot.l))}
chart.onpointerdown=e=>{if(e.button===0){chart.setPointerCapture(e.pointerId);chartSeek(e)}};
chart.onpointermove=e=>{if(chart.hasPointerCapture(e.pointerId))chartSeek(e)};
if(view.rotate){
let drag;
stage.onpointerdown=e=>{
  if(e.button!==0)return;
  drag=[e.clientX,e.clientY,state.az,state.el];
  stage.setPointerCapture(e.pointerId);
};
stage.onpointermove=e=>{
  if(!stage.hasPointerCapture(e.pointerId))return;
  const sensitivity=5.5/stage.clientWidth;
  state.az=drag[2]-(e.clientX-drag[0])*sensitivity;
  state.el=Math.max(-1.42,Math.min(1.42,drag[3]+(e.clientY-drag[1])*sensitivity));
  if(!state.playing)update();
};
function restoreCamera(){
  Object.assign(state,defaultCamera);
  update();
}
stage.ondblclick=restoreCamera;
if(resetButton){
  resetButton.hidden=false;
  resetButton.onclick=restoreCamera;
}

  canvas.addEventListener('webglcontextlost',()=>{
    stage.onpointerdown=stage.onpointermove=stage.ondblclick=null;
    view=recordings();view.layout();schedule();
  },{once:true});
}
function resizeView(){view.layout();buildChart();schedule()}
const resize=new ResizeObserver(resizeView);
resize.observe(stage);resize.observe(chart);
view.layout();buildChart();playing(!reduced.matches);
viewActivity(document.body,(on,entering)=>{
  shown=on;
  if(entering&&state.playing)rewind();
  schedule();
});
new IntersectionObserver(([entry])=>{
  stageVisible=entry.isIntersecting;
  if(stageVisible){view.reset();schedule()}
}).observe(stage);
reduced.addEventListener('change',()=>{if(reduced.matches)playing(false)});
})();
