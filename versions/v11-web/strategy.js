// Scores are positive for Sheep. Every candidate comes from the same rules as human play.
const perimeter11=[];
for(let a=0;a<25;a++)for(let b=0;b<25;b++)if(outerPair([a,b]))perimeter11.push([a,b]);
const dist11=Array.from({length:25},(_,i)=>Array.from({length:25},(_,j)=>
 Math.max(Math.abs(i%5-j%5),Math.abs(Math.floor(i/5)-Math.floor(j/5)))));
const key11=s=>(s.turn==="Army"?"S":"L")+(s.unlocked?"1":"0")+s.cells.join(",");
function evaluate11(s,routes){
 const [a,b]=s.lions;
 let exits=0,jumps=0,corner=0;
 for(const m of routes){
  if(m.from===a)exits++;
  if(m.over!==undefined)jumps++;
  if(!s.unlocked&&(m.to===0||m.to===4||m.to===20||m.to===24))corner++;
 }
 // Favour a reachable perimeter pair. A blocked lion must be on that pair.
 const other=routes.length-exits;
 let best=Infinity;
 for(const [u,v] of perimeter11){
  const d=dist11[a][u]*(exits?8:34)+dist11[b][v]*(other?8:34);
  if(d>=best)continue;
  let cost=d+(s.cells[u]>0?6:0)+(s.cells[v]>0?6:0);
  for(const m of routes)cost+=dist11[m.to][m.from===a?u:v];
  best=Math.min(best,cost);
 }
 return 260-s.captures*80-routes.length*6-jumps*23-best
    +(outerPair(s.lions)?44:0)+(!exits||!other?36:0)-(s.unlocked?22:corner*3);
}
function choose(s,level,history=[]){
 const sign=s.turn==="Army"?1:-1, limit=[300,2600,15000][level];
 const deadline=Date.now()+[50,135,330][level],stop={},cache=new Map(),pv=new Map();
 const prior=history.slice(-12),win=100000;
 let nodes=0;
 const roots=moves(s).map(m=>({m,x:advance(s,m)}));
 if(!roots.length)return null;
 for(const r of roots){
  r.outcome=winner(r.x);
  if(r.outcome===s.turn)return r.m;
  r.repeat=prior.filter(k=>k===key11(r.x)).length;
  r.noise=Math.random()*[72,5,.05][level];
  r.v=sign*evaluate11(r.x,rawMoves(r.x,"Azmari"));
 }
 function search(x,depth,alpha,beta,ply){
  if(++nodes>limit||(nodes%32===0&&Date.now()>deadline))throw stop;
  if(x.captures>=rules.target)return -win+ply;
  const hash=key11(x),idx=hash+"/"+depth;
  if(cache.has(idx))return cache.get(idx);
  const sheep=x.turn==="Army",routes=rawMoves(x,"Azmari");
  if(!routes.length&&outerPair(x.lions))return win-ply;
  const list=sheep?moves(x):routes;
  if(!list.length)return 0;
  if(!sheep&&x.captures===rules.target-1&&routes.some(m=>m.over!==undefined))return -win+ply+1;
  if(!depth){
   if(sheep&&outerPair(x.lions)&&list.some(m=>!rawMoves(advance(x,m),"Azmari").length))return win-ply-1;
   const score=evaluate11(x,routes);cache.set(idx,score);return score;
  }
  const a0=alpha,b0=beta,first=pv.get(hash);
  const rank=m=>first&&first.from===m.from&&first.to===m.to?100:m.over!==undefined?50:
   sheep?10-Math.min(dist11[m.to][x.lions[0]],dist11[m.to][x.lions[1]]):graph.getNeighbors(m.to).length;
  list.sort((a,b)=>rank(b)-rank(a));
  let best=sheep?-Infinity:Infinity,pick;
  for(const m of list){
   const v=search(advance(x,m),depth-1,alpha,beta,ply+1);
   if(sheep?v>best:v<best){best=v;pick=m}
   if(sheep)alpha=Math.max(alpha,best);else beta=Math.min(beta,best);
   if(alpha>=beta)break;
  }
  pv.set(hash,pick);
  if(best>a0&&best<b0)cache.set(idx,best);
  return best;
 }
 let choice=roots[0].m;
 for(let depth=0;depth<=[0,2,5][level];depth++){
  roots.sort((a,b)=>b.v-a.v);
  let best=-Infinity,next;
  try{
   for(const r of roots){
    const bias=r.noise-r.repeat*34;
    const v=r.outcome==="Draw"?0:sign*search(r.x,depth,sign===1?best-bias:-Infinity,sign===1?Infinity:bias-best,1)+bias;
    r.v=v;
    if(v>best){best=v;next=r.m}
   }
  }catch(e){if(e===stop)break;throw e}
  choice=next;
  if(best>90000||Date.now()>=deadline)break;
 }
 return choice;
}
