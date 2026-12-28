// Original vector illustration. Rectangle positions follow the two-dimensional
// view in the Random Rectangles recording. The tree, batches and credits are
// constructed for this explanation and do not replay measured planner events.
const cuts = [0, 16, 33, 40, 48, 56, 64, 76];
const connectionExtra = cuts[1]-7;
const totalExtra = cuts[2]-15;
export const connectionOutcomes = {success: 6.35, timeout: 11};
const {success: connectionSuccessAt, timeout: timeoutExampleAt} = connectionOutcomes;
export const FILM_STAGES = cuts.slice(0, -1).map((start, id) => ({id, start, end: cuts[id + 1]}));
export function phaseStart(stage,part){
  const {start,end}=FILM_STAGES[stage];
  const [second,third]=stage===0?[connectionSuccessAt,timeoutExampleAt]:
    stage===1?[11+connectionExtra,16+connectionExtra]:[start+(end-start)/3,start+2*(end-start)/3];
  return [start,second,third][part];
}
export function filmPhase(stage,time){
  return time<phaseStart(stage,1)?0:time<phaseStart(stage,2)?1:2;
}

const ZH = {
  header: '蜂群如何分配下一批样本', mark: '二维机制示意', map: '随机矩形场景', legend: ['基础样本','雇佣蜂','观察蜂','侦察蜂'],
  steps: ['自适应对称搜索','自适应非对称搜索','结算延迟反馈','比较中心 A 与 A′','用 B′ 替换停滞区域 B','分配采样槽位','整批入图并重启搜索'],
  roles: ['阶段 I','阶段 II','延迟评价','雇佣蜂','侦察蜂','观察蜂','样本接纳'],
  small: ['两棵树能否连通？','从首批样本到区域中心','哪些样本可以计分？','等额试探','从档案中选择新中心','下一批采样计划','批次概况'],
  body: [
    ['在限定时间内，从起点 S 和目标 G 分别扩展搜索树，遇阻时调整步长，尝试连接两棵树。',
     '连接成功。将验证通过的路径存为当前最优路径，后续搜索继续降低路径代价。',
     '若超时仍未连通，则从两棵树中保留间隔足够的分支及其完整祖先链，供图搜索复用。'],
    ['接着看连接成功的情形。首批采用基础采样，方点表示已接纳的样本。反向搜索从目标出发，稀疏检查边并估计剩余代价。',
     '前向搜索从起点逐边验证。图中受阻边的可达源点进入种子档案。若反向树依赖这条边，规划器会加密检查并修复反向树。',
     '规划第二批样本时，从前向已验证可达的状态中选出 A，再从种子档案中选出 B，建立两个采样区域。'],
    ['样本入图后，前向搜索记录哪些样本获得了验证机会，以及它们对可达性和路径改进的贡献。',
     '规划新批次时，结算早先批次中已获前向验证机会的样本，按采样来源更新对应区域的质量。',
     '尚未获得前向验证机会的样本继续等待，留到后续批次结算。'],
    ['雇佣蜂在当前中心 A 附近提出候选中心 A′。本例为两个中心各安排两个试探样本。',
     '两个中心各接纳两个样本，且反馈全部结算后，雇佣蜂比较两组样本的平均奖励。',
     'A′ 的平均奖励更高，且与其他中心的间距符合要求。雇佣蜂将中心从 A 移到 A′。'],
    ['区域 B 的停滞计数达到阈值，侦察蜂开始寻找替代中心。',
     '侦察蜂检查档案种子是否有效、与其他中心是否相隔足够远。若没有合格种子，则保留 B。',
     '侦察蜂选中合格种子，在 B′ 开始新的区域生命周期。图中已有的节点保留在原处。'],
    ['本例共 20 个槽位。先预留 10 个基础采样槽位，再为两个中心各安排 2 个试探槽位。',
     '观察蜂为剩余 6 个引导槽位逐一选择区域。区域质量越高，获选概率越大。试探和招募共用每个区域的上限。',
     '达到上限的区域退出本轮分配。若所有区域均已满，剩余槽位用于基础采样。'],
    ['按槽位采样。局部尝试次数达到上限后改用基础采样。只接纳有效、不重复且在当前采样域内的样本。',
     '记录每个样本的实际来源。若中途暂停，保留槽位计划、尝试次数和已接纳样本，恢复时继续填充。',
     '20 个样本全部接纳后，整批加入搜索图。反向搜索更新估计，前向搜索验证新连接，继续寻找代价更低的路径。']
  ],
  firstBatch:'第 1 批', secondBatch:'第 2 批', reachablePoint:'已验证可达', savedSeed:'源点入档',
  successExample:'连接成功', timeoutExample:'另一种结果 · 超时未连通', bestPath:'最优路径',
  usePath:'交给图搜索优化', useHints:'复用两棵树的连续分支', reuseLimit:'默认每棵树至多 64 个非根状态', continueExample:'下阶段沿成功分支演示',
  reachableCenter:'可达点建区', archiveCenter:'档案种子建区', centers:'区域中心',
  candidateLabel:'候选中心', adopted:'采纳候选，中心迁移',
  source: '起点',goal:'目标', blocked:'受阻', joined:'连通',existing:'已有图点', reached:'已获机会', waiting:'待反馈',
  credit:'归因',quality:'区域质量', settled:'已结算',stay:'保持待定', old:'当前中心',candidate:'候选中心',mean:'平均收益', higher:'较高', lower:'较低',
  stalled:'已停滞',seed:'档案种子',renewed:'新生命周期',slots:'槽位',accepted:'已接纳',ready:'整批入图',origin:'实际来源',example:'示例批次', batch:'采样批次',
};
const EN = {
  header:'How the colony allocates a batch',mark:'2D mechanism illustration',map:'Random Rectangles',legend:['Base sample','Employed bee','Onlooker bee','Scout bee'],
  steps: ['Adaptive symmetric search','Adaptive asymmetric search','Apply delayed feedback','Compare A and A′','Replace B with B′','Allocate sampling slots','Insert the batch and restart'],
  roles: ['Phase I','Phase II','Delayed feedback','Employed bee','Scout bee','Onlooker bee','Sample admission'],
  small: ['Can the trees connect?','From samples to regions','Which samples count?','Matched trials','Seed selection','Next batch','Batch summary'],
  body: [
    ['Grow trees from S and G within a time limit. Adjust the step size when an extension is blocked and try to connect the trees.',
     'The trees connect. Save the verified path as the best path so far. Graph search can now look for a cheaper path.',
     'If time runs out before the trees connect, reuse well-spaced branches from both trees. Keep the full chain of ancestors for each retained state.'],
    ['Follow the successful connection. Squares show accepted base samples in batch 1. Reverse search from G checks edges sparsely to estimate the remaining cost.',
     'Forward search from S checks each edge. Here it saves the reachable source of a blocked edge as a seed. If the reverse tree uses that edge, repair it with denser checks.',
     'For batch 2, choose A from states verified as reachable from S and B from the seed archive. Each becomes the center of a sampling region.'],
    ['Forward search records which samples it considers and how they help reach new states or improve a path.',
     'When planning a new batch, use feedback from earlier samples that forward search considered. Update the quality of the region that produced each sample.',
     'Samples still waiting for a forward check stay pending. Their feedback can count in a later batch.'],
    ['The employed bee proposes A′ near the current center A. Each center gets two trial slots in this example.',
     'Once each center has two accepted samples and all four rewards are available, compare the mean rewards.',
     'A′ earns a higher mean reward and is far enough from other centers. The employed bee moves the center from A to A′.'],
    ['Region B reaches its stagnation limit. The scout bee looks for a replacement.',
     'The scout checks the archive for a valid seed far enough from other centers. If none qualifies, keep B.',
     'The selected seed becomes B′ and starts a new regional lifetime. Existing graph nodes stay in place.'],
    ['Of the 20 slots shown here, reserve 10 for base samples and assign two trials to each of the two centers.',
     'Onlookers assign the six remaining slots one at a time. Higher quality increases the chance of selection. Trials and recruits share a per-region cap.',
     'Exclude regions as they reach the cap. If all regions fill up, use any remaining slots for base sampling.'],
    ['Sample each slot, switching to base sampling at the local attempt limit. Accept only valid, distinct samples within the current sampling domain.',
     'Record how each sample was drawn. If interrupted, save the slot plan, attempt counts and accepted samples to resume later.',
     'Insert all 20 accepted samples together. Reverse search updates cost estimates and forward search verifies new connections to find a cheaper path.']
  ],
  firstBatch:'Batch 1', secondBatch:'Batch 2', reachablePoint:'Verified reachable', savedSeed:'Source saved as seed',
  successExample:'Connection succeeds', timeoutExample:'Alternate outcome · timeout', bestPath:'Best path',
  usePath:'Improve in graph search', useHints:'Reuse branches of both trees', reuseLimit:'Up to 64 non-root states per tree', continueExample:'Next: the successful branch',
  reachableCenter:'From a reachable state', archiveCenter:'From the seed archive', centers:'Region centers',
  candidateLabel:'Candidate center', adopted:'Candidate accepted · center shifts',
  source:'Start',goal:'Goal',blocked:'Blocked',joined:'Connected',existing:'Graph state',reached:'Used',waiting:'Pending',
  credit:'Origin',quality:'Region quality',settled:'Settled',stay:'Pending',old:'Current',candidate:'Candidate',mean:'Mean reward',higher:'Higher',lower:'Lower',
  stalled:'Stalled',seed:'Archive seed',renewed:'New lifetime',slots:'Slots',accepted:'Accepted',ready:'Batch inserted',origin:'Actual origin',example:'Example batch',batch:'Sampling batch',
};

const C = {paper:'#fff',ink:'#181c20',muted:'#4b5359',line:'#c7cacf',field:'#fff', obstacle:'#343d36',
  teal:'#168775',amber:'#c68321',gold:'#eda637',purple:'#8664af',blue:'#237e78',red:'#b94838',base:'#78887b'};
const batchRevealAt = 46.4;
const trialRevealAt = 22.7;
const clamp = (n,a=0,b=1) => Math.min(b,Math.max(a,n));
const ramp = (n,a,b) => clamp((n-a)/(b-a));
const ease = n => n*n*(3-2*n);
const blend = (a,b,f) => [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
const dist = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1]);
const obstacles = [
  [44,0,71,12],[42,7,61,19],[56,16,70,29],[46,21,60,35],[66,23,81,39],[60,23,66,30],
  [32,34,48,53],[46,32,64,36],[50,35,75,46],[43,43,64,49],[45,46,55,59],[14,16,28,36],
  [17,22,30,40],[83,25,96,43],[2,47,19,65],[56,50,76,67],[37,61,50,75],[25,67,44,84],
  [16,84,30,96],[4,87,25,98],[48,80,66,92],[40,87,53,100],[76,90,88,94],[73,93,90,100]
];
const S=[40,60], G=[90,10], A=[53.6,72.5], AD=[58.5,72.5], B=[23.5,54.5], BN=[85,52], BT=[88.2,52];
const unused=[26.7,57.6];
const ROUTE=[S,[44.1,60.1],[49.8,60.1],[52.7,61.4],[53.6,67.9],[54,73.8],[62.5,73.7],[74.5,71.4],
  [80.4,68.3],[85.3,62.4],BN,[90.7,47.2],[97.6,44.6],[97.6,24],[94.9,18.6],G];
const scoutRoute = [B, [30, 57.3], ...ROUTE.slice(0, ROUTE.indexOf(BN) + 1)];
const scoutDeparture = 31.25;
const scoutArrival = 34.6;
const scoutReplacement = 36.25;
const trialPoints=[[51.8,72.2],[54.3,75.7],[57.4,69.5],[60.2,72.9]];

// Slab intersection also handles parallel and tangent segments. All graph
// edges are tested with clearance before they enter a frame.
function firstHit(a,b,pad=0) {
  let hit=Infinity;
  for(const rect of obstacles){
    let enter=0,exit=1;
    for(let d=0;d<2;d++){
      const dx=b[d]-a[d],lo=rect[d]-pad,hi=rect[d+2]+pad;
      if(Math.abs(dx)<1e-9){if(a[d]<lo||a[d]>hi){enter=2;break;}continue;}
      const t0=(lo-a[d])/dx,t1=(hi-a[d])/dx;
      enter=Math.max(enter,Math.min(t0,t1));exit=Math.min(exit,Math.max(t0,t1));
    }
    if(enter<=exit&&enter<=1&&exit>=0)hit=Math.min(hit,enter);
  }
  return hit;
}
const clear=(a,b,pad=.23)=>!Number.isFinite(firstHit(a,b,pad));
const valid=p=>p[0]>1&&p[0]<99&&p[1]>1&&p[1]<99&&clear(p,p,.4);
const verified=(a,b)=>{if(!clear(a,b))throw new Error("Illustration edge touches obstacle");return [a,b];};
const routeEdges=ROUTE.slice(1).map((p,i)=>verified(ROUTE[i],p));
const directStop=blend(S,G,firstHit(S,G,.1));
let seed=642047;
function random(){ seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296; }
const treeNodes=[...ROUTE],branches=[];
for(let attempt=0;attempt<16000 && branches.length<116;attempt++){
  const q=[2+random()*96,2+random()*96];
  if(!valid(q))continue;
  let near=treeNodes[0];
  for(const p of treeNodes)if(dist(q,p)<dist(q,near))near=p;
  const distance=dist(q,near);
  if(distance<2.7)continue;
  const p=blend(near,q,Math.min(1,(3.5+random()*3)/distance));
  if(!valid(p)||!clear(near,p,.45))continue;
  treeNodes.push(p);branches.push(verified(near,p));
}
const firstSearchEdges=[verified(ROUTE[4],A),verified(S,[34.2,58.5]),
  verified([34.2,58.5],[28.3,55.7]),verified([28.3,55.7],B)];
const firstSamples=[...firstSearchEdges.map(([,p])=>p),...branches.slice(8,26).map(([,p])=>p)];
const blockedMove=[B,blend(B,[13.5,55],firstHit(B,[13.5,55],.1))];
const historical=[verified([28.3,55.7],unused),...trialPoints.map((p,i)=>verified(i<2?A:ROUTE[6],p))];
const plan=['trial','base','guided','base','trial','guided','base','base','guided','trial','base','guided','base','trial','guided','base','base','guided','base','base'];
const trialNext=[[83.1,50.8],[87.3,53.7],[86.1,54.7],[89.9,50.4]];
const guided=[[57.4,75.6],[60.1,70.2],[55.7,70.4],[61.4,75.3],[56.8,73.6],[84,54.1]];
const accepted=[];let trialN=0,guidedN=0;
const routeLength=routeEdges.reduce((n,[a,b])=>n+dist(a,b),0);
for(const source of plan){
  let p;
  if(source==='trial')p=trialNext[trialN++];
  else if(source==='guided')p=guided[guidedN++];
  else{
    // A baseline draw lies inside the example's improving domain.
    do{p=[3+random()*94,3+random()*94];}while(!valid(p)||dist(S,p)+dist(p,G)>=routeLength||[...treeNodes,...accepted.map(a=>a.p)].some(q=>dist(q,p)<1.5));
  }
  if(!valid(p))throw new Error("Invalid example sample");
  accepted.push({source,p});
}
const newEdges=[];
accepted.forEach(({p},i)=>{
  const options=[...treeNodes,...accepted.slice(0,i).map(a=>a.p)].filter(q=>clear(p,q,.3)&&dist(q,p)<18).sort((a,b)=>dist(a,p)-dist(b,p));
  options.slice(0,2).forEach(q=>newEdges.push(verified(q,p)));
});

const map={x:24,y:96,w:621,h:435};
const project=p=>[map.x+map.w*p[0]/100,map.y+map.h*p[1]/100];
const originColor=s=>s==='trial'?C.purple:s==='guided'?C.amber:C.base;
function stroke(ctx,a,b,color,width=1,dash=[]){
  ctx.save();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();ctx.restore();
}
function dot(ctx,p,r,color,outline=null){
  ctx.beginPath();ctx.arc(p[0],p[1],Math.max(.1,r),0,Math.PI*2);if(color){ctx.fillStyle=color;ctx.fill();}
  if(outline){ctx.lineWidth=1.5;ctx.strokeStyle=outline;ctx.stroke();}
}
function diamond(ctx,p,r,color){ctx.beginPath();ctx.moveTo(p[0],p[1]-r);ctx.lineTo(p[0]+r,p[1]);ctx.lineTo(p[0],p[1]+r);ctx.lineTo(p[0]-r,p[1]);ctx.closePath();ctx.fillStyle=color;ctx.fill();}
function rect(ctx,x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}
function txt(ctx,value,x,y,size=17,color=C.ink,bold=500,align='left'){
  ctx.font=`${bold} ${size}px Inter,"Segoe UI","Microsoft YaHei",Arial,sans-serif`;ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.fillText(value,x,y);
}
function mline(ctx,a,b,color,width=1,progress=1,dash=[]){if(progress>0)stroke(ctx,project(a),project(blend(a,b,clamp(progress))),color,width,dash);}
function halo(ctx,p,r,color,alpha=1,dashed=false){
  ctx.save();ctx.globalAlpha*=alpha;const [x,y]=project(p);ctx.beginPath();ctx.arc(x,y,r*Math.min(map.w,map.h)/100,0,Math.PI*2);
  ctx.fillStyle=color+'18';ctx.fill();ctx.setLineDash(dashed?[4,4]:[]);ctx.lineWidth=2;ctx.strokeStyle=color;ctx.stroke();ctx.restore();
}
function tag(ctx,p,label,color,dx=8,dy=-10){
  const [x,y]=project(p);txt(ctx,'',x,y,15,color,650);const w=ctx.measureText(label).width+12;
  const tx=clamp(x+dx,map.x+3,map.x+map.w-w-3);const ty=clamp(y+dy,map.y+20,map.y+map.h-2);
  rect(ctx,tx,ty-16,w,21,C.paper);txt(ctx,label,tx+6,ty,15,color,650);
}
function ping(ctx,p,color,seconds){
  if(seconds<0||seconds>1)return;
  ctx.save();ctx.globalAlpha*=1-seconds;dot(ctx,project(p),4+15*seconds,null,color);ctx.restore();
}
function paintMap(ctx){
  rect(ctx,map.x,map.y,map.w,map.h,C.field);
  for(let x=0;x<=100;x+=5)for(let y=0;y<=100;y+=5)dot(ctx,project([x,y]),.83,'#b5b9bd');
  for(const [x1,y1,x2,y2] of obstacles){
    const a=project([x1,y1]),b=project([x2,y2]);rect(ctx,a[0],a[1],b[0]-a[0],b[1]-a[1],C.obstacle);
  }
  ctx.strokeStyle=C.line;ctx.lineWidth=1;ctx.strokeRect(map.x,map.y,map.w,map.h);
}
function sourceShape(ctx,source,p,r){
  const col=originColor(source);
  if(source==='trial')diamond(ctx,p,r+1,col);
  else if(source==='guided')dot(ctx,p,r,col);
  else{rect(ctx,p[0]-r,p[1]-r,r*2,r*2,col);}
}

function center(ctx,p,letter,color,age=1){
  ctx.save();ctx.globalAlpha*=age;
  halo(ctx,p,6.4*age,color,1);diamond(ctx,project(p),5,color);
  tag(ctx,p,letter,color,-14,-31);ctx.restore();
}
function cross(ctx,p,color,r=5){
  const [x,y]=project(p);stroke(ctx,[x-r,y-r],[x+r,y+r],color,2.3);stroke(ctx,[x-r,y+r],[x+r,y-r],color,2.3);
}
function pointAlong(points,t){
  const lengths=points.slice(1).map((p,i)=>dist(points[i],p));
  const sum=lengths.reduce((a,b)=>a+b,0);let offset=clamp(t)*sum;
  for(let i=0;i<lengths.length;i++){
    if(offset<=lengths[i]||i===lengths.length-1)return blend(points[i],points[i+1],clamp(offset/lengths[i]));
    offset-=lengths[i];
  }
}
function travel(ctx,points,t,color){
  dot(ctx,project(pointAlong(points,t)),4.3,color,C.paper);
}
function drawScoutFlight(ctx,t,time){
  const opacity = ramp(t,scoutDeparture,scoutDeparture+.22)*(1-ramp(t,35.75,36.7));
  if(opacity<=0)return;
  const progress = ease(ramp(t,scoutDeparture,scoutArrival));
  if(progress<1){
    ctx.save();ctx.globalAlpha*=opacity*.75;
    for(let i=1;i<scoutRoute.length;i++){
      mline(ctx,scoutRoute[i-1],scoutRoute[i],C.purple,2,1,[2,5]);
    }
    ctx.restore();
  }
  mapBee(ctx,pointAlong(scoutRoute,progress),time,4,.78,opacity);
}
function drawFirstRegions(ctx,t,tr){
  if(t>=7.25){
    const age=t-7.25;
    firstSamples.forEach(p=>{
      sourceShape(ctx,'base',project(p),3);
      ping(ctx,p,C.base,age/.55);
    });
  }
  firstSearchEdges.forEach(([a,b],i)=>{
    const f=ramp(t,11+i*.48,11.48+i*.48);
    mline(ctx,a,b,i===0?C.teal:'#698c74',2.5,f);
  });
  if(t>=11.48&&t<17.2){
    dot(ctx,project(A),4.5,C.teal,C.paper);
    tag(ctx,A,tr.reachablePoint,C.teal,7,35);
  }
  const blocked=ramp(t,13.1,13.65);
  mline(ctx,...blockedMove,C.red,2,blocked,[4,3]);
  if(blocked===1)cross(ctx,blockedMove[1],C.red,4);
  if(t>=14&&t<20.6){
    diamond(ctx,project(B),5,C.amber);
    tag(ctx,B,tr.savedSeed,C.amber,-14,-27);
  }
}
function drawConnection(ctx,t,timedOut,tr){
  const leftEdges=routeEdges.slice(0,8),rightEdges=routeEdges.slice(8).reverse();
  const reach=ramp(t,1.7,6.35);
  [leftEdges,rightEdges].forEach((set,side)=>{
    set.forEach(([a,b],i)=>{
      const f=clamp(reach*set.length-i);
      if(!f)return;
      const first=side?b:a,second=side?a:b;
      const retained=timedOut&&i<3;
      const color=side?'#397a71':'#926d1d';
      ctx.save();
      if(timedOut&&!retained)ctx.globalAlpha=.25;
      mline(ctx,first,second,color,retained?3.5:2.4,f);
      dot(ctx,project(blend(first,second,f)),retained?4.5:3,color);
      ctx.restore();
    });
  });
  if(t<6.7){
    const f=ramp(t,.15,1.3);mline(ctx,S,directStop,C.red,2,f,[4,4]);
    if(t>1.18){cross(ctx,directStop,C.red,5);if(t<3.5)tag(ctx,directStop,tr.blocked,C.red,7,-9);}
  }
  if(t>6.35){
    ctx.save();ctx.globalAlpha*=ramp(t,6.35,6.8)*.95;
    routeEdges.forEach(([a,b])=>mline(ctx,a,b,'#3b7960',2.8));ctx.restore();
    if(t<8)ping(ctx,ROUTE[8],C.teal,clamp((t-6.1)/1.5));
  }
}

function drawWorld(ctx,time,stage,tr){
  const t=stage>=2?time-totalExtra:stage===1?time-connectionExtra:time;
  const initialTime=stage>=2?cuts[2]-connectionExtra:t;
  const alternate=stage===0&&time>=timeoutExampleAt;
  const returnToPath=alternate?ramp(time,cuts[1]-1.3,cuts[1]-.45):1;
  ctx.save();ctx.beginPath();ctx.rect(map.x,map.y,map.w,map.h);ctx.clip();paintMap(ctx);
  if(alternate&&returnToPath<1){
    ctx.save();ctx.globalAlpha*=1-returnToPath;
    drawConnection(ctx,4.55,true,tr);ctx.restore();
  }
  if(returnToPath>0){
    ctx.save();ctx.globalAlpha*=returnToPath;
    drawConnection(ctx,alternate?cuts[1]:t,false,tr);ctx.restore();
  }
  if(alternate&&returnToPath>0){
    badge(ctx,map.x+12,map.y+26,tr.continueExample,C.teal);
  }else if(stage===0&&time>=connectionSuccessAt){
    badge(ctx,map.x+12,map.y+26,alternate?tr.timeoutExample:tr.successExample,alternate?C.amber:C.teal);
  }
  if(stage>=1)drawFirstRegions(ctx,initialTime,tr);
  if(stage>=2){
    // Existing graph states stay on the map. Extend the illustrated search
    // gradually during feedback instead of introducing a new map at the cut.
    const edges=branches.length*ramp(t,15,19.1);
    branches.forEach(([a,b],i)=>{
      const growth=clamp(edges-i);
      if(growth<=0)return;
      mline(ctx,a,b,'#789286',1.1,growth);
      dot(ctx,project(blend(a,b,growth)),1.8,'#607d6f');
    });
    historical.forEach(([a,b],i)=>{
      const f=ramp(t,15+i*.35,15.6+i*.35);
      mline(ctx,a,b,'#698c74',1.3,f);
      if(f>0)dot(ctx,project(blend(a,b,f)),2.6,C.base);
    });
  }
  const aNow=blend(A,AD,ease(ramp(t,28.2,29.5)));
  if(stage>=1){
    const ageA=ease(ramp(initialTime,17.2,18.15));
    const ageB=ease(ramp(initialTime,20.6,21.55));
    if(ageA>0)center(ctx,aNow,'A',C.teal,ageA);
    const newLife=ease(ramp(t,scoutArrival,scoutReplacement));
    if(ageB>0&&newLife<1)center(ctx,B,'B',t>=30.6?C.red:C.amber,ageB*(1-newLife));
    if(t>=30.6&&t<scoutReplacement){cross(ctx,B,C.red,5);if(t<34.2)tag(ctx,B,tr.stalled,C.red,-18,40);}
    if(newLife>0)center(ctx,BN,'B′',C.amber,newLife);
    if(t>=32.7&&t<36.7){
      diamond(ctx,project(BN),5.5,C.blue);ping(ctx,BN,C.blue,(t-32.7)%1);
      if(t<34.9)tag(ctx,BN,tr.seed,C.purple,-16,-16);

    }
  }
  if(stage===4)drawScoutFlight(ctx,t,time);
  if(stage===2){
    dot(ctx,project(unused),4,C.paper,C.base);
    ping(ctx,unused,C.base,((t-15)/1.9)%1);
    tag(ctx,unused,tr.waiting,C.muted,-48,26);

    ping(ctx,A,C.teal,((t-15)/1.8)%1);
    if(t>17.6)tag(ctx,A,tr.settled,C.teal,-8,38);
  }
  if(stage>=2){
    trialPoints.forEach((point,i)=>{
      const existing=t>=15.6?1:0;
      if(existing<=0)return;
      const flight=ramp(t,trialRevealAt,trialRevealAt+.5);
      const beeAlpha=flight*(1-ramp(t,29.45,30));
      if(beeAlpha<1){
        ctx.save();ctx.globalAlpha*=1-beeAlpha;
        sourceShape(ctx,'trial',project(point),3.4*existing);ctx.restore();
      }
      if(beeAlpha>0){
        const origin=i<2?A:AD;
        mapBee(ctx,blend(origin,point,ease(flight)),time+i*.23,3,.35,beeAlpha);
      }
    });
  }
  if(stage===3){
    const candidate=ramp(t,22.25,23.7)*(1-ramp(t,28.2,29.5));
    if(candidate>0)halo(ctx,AD,6.4,C.purple,candidate,true);
    if(t<28.2){
      tag(ctx,A,'A · '+tr.old,C.teal,-38,43);
      if(candidate>.5)tag(ctx,AD,'A′ · '+tr.candidateLabel,C.purple,9,23);
    }else {
      tag(ctx,aNow,tr.adopted,C.teal,12,41);
      ping(ctx,AD,C.teal,(t-28.2)/1.4);
    }
  }
  if(stage===5){
    // These bees illustrate slot assignments. The sample batch appears next.
    guided.forEach((point,i)=>{
      const f=ramp(t,40.6,41.25);
      if(f<=0)return;
      const origin=i===5?BN:AD;
      mapBee(ctx,blend(origin,point,ease(f)),time+i*.17,5,.3,f*(1-ramp(t,45.45,46)));
    });
  }
  if(stage===6){
    if(t>=batchRevealAt){
      const age=t-batchRevealAt;
      accepted.forEach(({p,source})=>{
        sourceShape(ctx,source,project(p),3.5);
        ping(ctx,p,originColor(source),age/.65);
      });
    }
    if(t>54.2){
      const edgeCount=ramp(t,54.2,57.3)*newEdges.length;
      newEdges.forEach(([a,b],i)=>mline(ctx,a,b,'#248c78',1.4,clamp(edgeCount-i)));
      travel(ctx,ROUTE,ramp(t,54.9,57.85),C.teal);
    }
  }
  [[S,'S',C.teal],[G,'G',C.amber]].forEach(([p,letter,col])=>{
    const a=project(p);dot(ctx,a,9,C.paper,col);txt(ctx,letter,a[0],a[1]+4.3,12,col,750,'center');
  });
  ctx.restore();
}

// Bee icon drawn from small vector ellipses and curves.
function bee(ctx,x,y,t,stage){
  ctx.save();
  ctx.translate(x,y+Math.sin(t*3)*1.3);
  ctx.rotate(stage===4?-.23:stage===5?Math.PI/2:-.12);
  const ellipse=(a,b,rx,ry,rot,fill,line)=>{ctx.beginPath();ctx.ellipse(a,b,rx,ry,rot,0,2*Math.PI);ctx.fillStyle=fill;ctx.fill();if(line){ctx.strokeStyle=line;ctx.lineWidth=1.2;ctx.stroke();}};
  for(const k of [-1,1]){
    const flutter=.07*Math.sin(t*18+k);
    ellipse(-2,-8,15,6,-.66+flutter,'#ecf4eacc','#739486');
    ellipse(3,-10,12,5,-1.12-flutter,'#f5f9efdd','#8ea69b');
  }
  ellipse(-8,1,15,8,-.05,'#e3ab48','#424a37');
  ctx.save();ctx.beginPath();ctx.ellipse(-8,1,15,8,-.05,0,Math.PI*2);ctx.clip();
  for(const i of [-17,-10,-3])stroke(ctx,[i,-9],[i-4,12],'#414732',3.8);ctx.restore();
  ellipse(4,0,7,7,0,'#67583d');ellipse(11,-1,5,5,0,'#3d4436');dot(ctx,[13,-2],1.4,'#efcf8e');
  stroke(ctx,[13,-4],[18,-10],C.ink,1);stroke(ctx,[16,-4],[22,-6],C.ink,1);
  for(const k of [-7,0,5]){stroke(ctx,[k,5],[k+3,10],C.ink,1.1);stroke(ctx,[k+3,10],[k+8,12],C.ink,1.1);}
  ctx.restore();
}
function mapBee(ctx,p,time,role,size,opacity){
  ctx.save();
  ctx.translate(...project(p));
  ctx.scale(size,size);
  ctx.globalAlpha*=opacity;
  bee(ctx,0,0,time,role);
  ctx.restore();
}

function badge(ctx,x,y,label,col){
  txt(ctx,'',x,y,16,col,650);const w=ctx.measureText(label).width+18;
  rect(ctx,x,y-18,w,26,col);txt(ctx,label,x+9,y+1,16,'#fff',650);
}

export const filmText = lang => lang==='zh'?ZH:EN;

// Use the same clock and sample plan as the map.
export function stageSummary(time,stage,lang){
  const tr=filmText(lang), t=stage>=2?time-totalExtra:time;
  const zh=lang==='zh';
  switch(stage){
    case 0:
      if(t>=timeoutExampleAt)return [tr.bestPath+' ∅',tr.useHints+' · '+tr.reuseLimit];
      if(t>=connectionSuccessAt)return [tr.bestPath+' σ★',tr.usePath];
      return ['S ⇄ G','S → G   '+(t<1.3?'…':tr.blocked)];
    case 1:{
      const elapsed=t-connectionExtra;
      return [elapsed<16?tr.firstBatch:tr.secondBatch,tr.centers+'   '+(elapsed<17.2?'0':elapsed<20.6?'A':'A + B')];
    }
    case 2:return ['t → t + 1',tr.reached+'   '+(t>17.6?tr.settled:'…')+'   ·   '+(zh?'未使用':'Unused')+'   '+tr.stay];
    case 3:return [t>=28.2?'A → A′':(zh?'每个中心 2 个':'2 per center'),t>=trialRevealAt?'μ   2 / 2     ·     ν   2 / 2':'μ   0 / 2     ·     ν   0 / 2'];
    case 4:return [t>=scoutArrival?'B → B′':'B · '+tr.stalled,tr.seed+'   '+(t>33.3?'z ✓':'…')+'   ·   '+(t>=scoutArrival?'ℓ3 → ℓ4':'ℓ3')];
    default:{
      const n=stage===6&&t>=batchRevealAt?accepted.length:0;
      const assigned=clamp((t-38.4)/7)*plan.length;
      let trial=0,guided=plan.filter(s=>s==='trial').length;
      const slots=plan.map(s=>{
        if(s==='base')return s;
        const rank=s==='trial'?trial++:guided++;
        return stage===6||t>=46||assigned>3+rank*1.55?s:'pending';
      });
      const count=stage===5?slots.filter(s=>s!=='pending').length:n;
      return [count+' / '+plan.length+' '+(stage===5?(zh?'已分配':'assigned'):(zh?'已接纳':'accepted')),'',slots];
    }
  }
}

export function renderColonyFrame(ctx,time,{lang='zh'}={}){
  const idx=FILM_STAGES.findLastIndex(s=>s.start<=time);
  ctx.save();
  ctx.scale(ctx.canvas.width/map.w,ctx.canvas.height/map.h);
  ctx.translate(-map.x,-map.y);
  ctx.lineCap='round';ctx.lineJoin='round';
  drawWorld(ctx,time,idx,filmText(lang));
  ctx.restore();
}
