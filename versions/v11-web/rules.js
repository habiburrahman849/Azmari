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
