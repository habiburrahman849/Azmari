const rules = {
    stacks:[6,8,16,18], soldiers:5, lions:[10,14],
    target:13, first:"Azmari"
};
const graph = Azmari.board;
function opening(){
    const cells = Array(25).fill(0);
    for(const p of rules.stacks) cells[p] = rules.soldiers;
    for(const p of rules.lions) cells[p] = -1;
    return {cells,lions:rules.lions.slice(),unlocked:false,turn:rules.first,captures:0,ply:0};
}
function rawMoves(state,side=state.turn){
    const options = [];
    state.cells.forEach((piece,from)=>{
        if(side==="Army" ? piece<=0 : piece!==-1) return;
        for(const near of graph.getNeighbors(from)){
            if(!state.cells[near] && (side==='Army' || near!==12)) options.push({from,to:near});
            if(side==="Army" || state.cells[near]<=0) continue;
            const to=graph.continueStraight(from,near);
            if(to!==null && !state.cells[to] && (to!==12 || state.unlocked)) options.push({from,to,over:near});
        }
    });
    return options;
}
function advance(state,move){
    const cells=state.cells.slice();
    const army=state.turn==="Army";
    cells[move.from] -= army ? 1 : -1;
    cells[move.to] = army ? 1 : -1;
    const jump=move.over!==undefined;
    if(jump) cells[move.over]--;

    const lions=state.lions.map(p=>p===move.from ? move.to : p);
    const unlocked=state.unlocked || (!army && [0,4,20,24].includes(move.to));
    const next={cells,lions,unlocked,turn:army?"Azmari":"Army",
        captures:state.captures+Number(jump),ply:state.ply+1,last:move};
    
    return next;
}
function trapped(state){
    const routes=moves(state,"Azmari");
    return state.lions.map(p=>!routes.some(m=>m.from===p));
}
function outerPair([a,b]){
    const row=Math.floor(a/5), col=a%5;
    const otherRow=Math.floor(b/5), otherCol=b%5;
    if(Math.abs(row-otherRow)!==1 || Math.abs(col-otherCol)!==1) return false;
    return [row,col,otherRow,otherCol].some(n=>n===0 || n===4);
}

function wrongTrap(s,m){
    if(s.turn!=="Army" || outerPair(s.lions))return false;
    return !rawMoves(advance(s,m),"Azmari").length;
}
function moves(s,side=s.turn){
    const list=rawMoves(s,side);
    if(side!=="Army"||outerPair(s.lions))return list;
    const a=s.turn===side?s:{...s,turn:side};
    return list.filter(m=>!wrongTrap(a,m));
}
function winner(s){
    if(s.captures>=rules.target)return "Azmari";
    if(outerPair(s.lions)&&!moves(s,"Azmari").length)return "Army";
    if(s.turn==="Army"&&!moves(s).length)return "Draw";
    return "";
}
// Score legal escape routes against each diagonal on the twelve perimeter squares.
const pairs=[];
for(let a=0;a<25;a++)for(let b=a+1;b<25;b++)if(outerPair([a,b]))pairs.push([a,b]);
const distance=(a,b)=>Math.abs(a%5-b%5)+Math.abs(Math.floor(a/5)-Math.floor(b/5));
function drive(state){
    const [a,b]=state.lions, exits=moves(state,"Azmari");
    let cost=Infinity;
    for(const [x,y] of pairs) for(const flip of [false,true]){
        const u=flip?y:x,v=flip?x:y;
        let c=4*(distance(a,u)+distance(b,v));
        for(const m of exits)c+=distance(m.to,m.from===a?u:v);
        // Leave the destination accessible until the lions are in place.
        if(state.cells[u]>0)c+=4;
        if(state.cells[v]>0)c+=4;
        cost=Math.min(cost,c);
    }
    return cost;
}

function choose(s,level){
    const sign=s.turn==="Army"?1:-1;
    let budget=4500;
    function value(x,depth,alpha,beta){
        budget--;
        if(x.captures>=13)return -100000-depth;
        const routes=moves(x,"Azmari");
        if(!routes.length&&outerPair(x.lions))return 100000+depth;
        const army=x.turn==="Army";
        if(!depth||budget<=0){
            const blocked=x.lions.some(p=>!routes.some(m=>m.from===p));
            return -x.captures*65-routes.length*4-routes.filter(m=>m.over!==undefined).length*14
                -drive(x)*1.4+(outerPair(x.lions)?27:0)+(blocked?18:0);
        }
        const list=army?moves(x):routes.sort((a,b)=>Number(b.over!==undefined)-Number(a.over!==undefined));
        if(!list.length)return 0;
        let best=army?-Infinity:Infinity;
        for(const m of list){
            const v=value(advance(x,m),depth-1,alpha,beta);
            if(army){best=Math.max(best,v);alpha=Math.max(alpha,best)}
            else {best=Math.min(best,v);beta=Math.min(beta,best)}
            if(alpha>=beta||budget<=0)break;
        }
        return best;
    }
    let roots=moves(s).map(m=>({m,x:advance(s,m)}));
    for(const r of roots)if(winner(r.x)===s.turn)return r.m;
    let choice;
    for(let depth=0;depth<=[0,1,3][level];depth++){
        let best=-Infinity,next;
        for(const r of roots){
            r.v=(winner(r.x)==="Draw"?-50000:sign*value(r.x,depth,-Infinity,Infinity))+Math.random()*[100,5,.1][level];
            if(budget<=0)return choice||r.m;
            if(r.v>best){best=r.v;next=r.m}
        }
        choice=next;
        roots.sort((a,b)=>b.v-a.v);
    }
    return choice;
}
