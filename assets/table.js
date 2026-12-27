const clean=v=>String(v).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
let seats, tip=null, seconds=6, draft=localStorage.getItem("draft7")||"", stars=Number(localStorage.getItem("stars7"))||0;
function setupSeats(){
    return '<header>'+button("home","Back")+'<small>PASS & PLAY</small></header><h2>Across the table</h2><p>Player 1 sits at the bottom. Azmari starts.</p>'+
    seats.map((p,i)=>'<label class="seat">'+portrait(i?5:0)+'<span>Player '+(i+1)+' &middot; '+p.side+'<input maxlength="18" id="seat'+i+'" value="'+clean(p.name)+'"></span></label>').join("")+
    '<small>Player 1 plays</small><footer>'+["Azmari","Army"].map(s=>button("pick"+s,s,seats[0].side===s?"active":"")).join("")+'</footer><p>Winner earns 10 coins for this device.</p>'+button("sit","Start match","gold");
}
function player(side){return game.players.find(p=>p.side===side)}
function hintButton(){
    return thinking()||game.end?"":game.used[game.state.turn]?'<small>Hint used</small>':button("hint","Hint","help");
}
function table(){
    const s=game.state;
    function panel(i){
        const p=game.players[i],active=p.side===s.turn&&!game.end;
        return '<div class="panel '+(i?"north ":"")+(active?"playing":"")+'">'+portrait(i?5:0)+'<div><b>'+clean(p.name)+'</b><br><small>'+p.side+(active?" &middot; YOUR TURN":"")+'</small></div>'+(active?hintButton():"")+'</div>';
    }
    return panel(1)+'<footer><small>Army '+(20-s.captures)+'</small>'+button("pause",game.end?"Home":"Pause","compact")+'<small>Captures '+s.captures+'/13</small></footer>'+board(s)+
        '<p role="status" class="notice '+(player(s.turn)===game.players[1]?"north":"")+'">'+(game.end?game.end:notice||"Select a piece &middot; A33 "+(s.unlocked?"open by jump":"locked"))+'</p>'+panel(0);
}
function hintScreen(){
    return '<section class="sponsor"><strong>FW</strong><h2>Future Wala</h2><p>Technology &middot; E-commerce &middot; AI</p></section><h3>Free move hint</h3><p>One per side each match. No coins needed.</p>'+
        (screenName==="hint"?button("showTip","Show 6-second message","gold"):'<progress max="6" value="'+(6-seconds)+'"></progress><h2>'+seconds+'</h2>')+button("resume","Cancel");
}
function sponsor(){
    seconds=6;visit("sponsor");
    const tick=()=>{
        if(screenName!=="sponsor")return;
        if(document.hidden)return visit("pause");
        if(--seconds){render();timer=setTimeout(tick,1000);return}
        tip=choose(game.state,2);
        if(!tip)return resume();
        game.used[game.state.turn]=true;
        save();notice="Hint &middot; "+coord(tip.from)+" &rarr; "+coord(tip.to);
        resume();selected=tip.from;render();
    };
    timer=setTimeout(tick,1000);
}
function contact(){
    return '<header>'+button("home","Back")+'<small>AZMARI / 07</small></header><h2>How was your match?</h2><footer>'+[1,2,3,4,5].map(i=>button("rate"+i,"&#9733;",stars>=i?"active":"")).join("")+'</footer>'+
    '<textarea id="draft" maxlength="750" rows="5" placeholder="Describe a bug or share an idea...">'+clean(draft)+'</textarea><p>Draft saved locally. External feedback links are not configured in this public source snapshot.</p>'+button("erase","Clear draft","link");
}
function fillMessage(){ /* Local-only draft in the public snapshot. */ }
document.addEventListener("input",e=>{
    const el=e.target;
    if(el.id==="draft"){draft=el.value;localStorage.setItem("draft7",draft);fillMessage()}
    if(/^seat[01]$/.test(el.id))seats[Number(el.id[4])].name=el.value;
});
