const app=document.getElementById("app");
const levels=["Easy","Medium","Hard"];
const profile=JSON.parse(localStorage.getItem("azmari2") || "null") ||
    {coins:Number(localStorage.getItem("coins")||0),games:0,wins:0,save:null};
const save=()=>localStorage.setItem("azmari2",JSON.stringify(profile));
let game=profile.save, screenName="home", side="Army", level=1, selected=-1, timer;
// Portrait IDs are stored in saves. Keep them stable when adding new rivals.
const rivals=[
    ["Gul Nabbi",0,"#298983","#efa76c","#342232"],
    ["Abullas",0,"#527acc","#c57a51","#201f32"],
    ["Riad",0,"#ba6949","#f4bd83","#633128"],
    ["Yaseen Chandi",1,"#9756bc","#dc9057","#211d33"],
    ["Asker Zai",1,"#36719a","#f0af76","#463339"],
    ["Umair Zia",2,"#ba4247","#d68b60","#272233"],
    ["Wasi Ullah",2,"#247573","#edab7a","#443035"],
    ["Nafees",2,"#6056bf","#b87548","#211831"],
    ["Ziyad",2,"#a45634","#e99c66","#43323c"]
];

// Campaign IDs follow the roster order. Change the names here without resetting saves.
const additions=["Raid Gangassi","Umer Balu","Faisal Tann","Mutwalib Khan",
"Shahbaz","Arman","Zubair","Salman","Haroon","Irfan","Kashif",
"Danish","Fahad","Bilal","Rafiq","Sajid","Adnan","Hamza","Qasim","Waqar","Farhan",
"Saad","Shayan","Adeel","Junaid","Shahid","Taimur","Yasir","Noman","Sohail","Fawad",
"Imran","Zeeshan","Arif","Shahmir","Naveed","Rashid","Sher Khan","Babar","Shahzad","Sikandar"];
additions.forEach((name,i)=>{
    const n=i+10;
    const tier=n>=40?2:n%10===0||n%10>=7?2:n>=20||n%10>=4?1:0;
    rivals.push([name,tier,"hsl("+((n*137)%360)+",52%,40%)",rivals[i%9][3],rivals[(i*5)%9][4]]);
});
const themes=["Royal Guard","Jade Forest","Desert Fort","Glacier Pass","Ember Keep","Midnight Crown"];
profile.done=profile.done||0;
profile.theme=profile.theme||0;
profile.log=profile.log||[];
const current=()=>Math.min(49,profile.done);
let chapter=Math.floor(current()/10), donationTimer, streak=0, lastTick=0, reminder=false;
function campaign(){
    return '<header>'+button("home","Back")+'<h2>Campaign</h2><small>'+profile.done+'/50</small></header>'+
    '<progress max="50" value="'+profile.done+'"></progress><footer>'+
    [0,1,2,3,4].map(i=>button("page"+i,(10*i+1)+"-"+(10*i+10),chapter===i?"active":"")).join("")+
    '</footer><div class="ladder">'+rivals.map((r,i)=>Math.floor(i/10)!==chapter?"":
    '<button data-action="fight'+i+'" '+(i>profile.done?'disabled':i===profile.done?'class="active"':'')+'><strong>'+(i+1)+'</strong>'+badge(i)+'<small>'+
    (i<profile.done?"Cleared":i===profile.done?"Play":"Locked")+'</small></button>').join("")+'</div>';
}
function records(){
    return profile.log.length?'<div class="ladder">'+profile.log.map(h=>'<article><b>'+
    (h.side==="local"?"Two players":"Lv "+(h.id+1)+" &middot; "+rivals[h.id][0]+" &middot; You played "+h.side)+
    '</b><p>'+h.result+' &middot; '+h.moves+' moves &middot; '+h.caps+' captures</p><small>'+new Date(h.date).toLocaleString()+'</small></article>').join("")+'</div>':'<p>Finish your first match to see it here.</p>';
}
function finish(){
    const local=game.side==="local";
    profile.log.unshift({date:Date.now(),id:game.rival,side:game.side,result:game.end==="Draw"?"Draw":local?clean(player(game.end).name)+" wins ("+game.end+")":game.end===game.side?"Victory":"Defeat",moves:game.state.ply,caps:game.state.captures});
    if(!local && game.campaign && game.end===game.side && game.rival===profile.done){
        profile.done++;syncDaily();
        game.clear=true;
        if(profile.done%10===0) game.prize=themes[profile.done/10];
    }
}
function support(){
    return '<h2>Support Azmari</h2><p>Designed by Habib UR Rahman<br>Future Wala</p><p>Thank you for playing. All levels are free to play. Payment contact details are not configured in this source snapshot.</p>'+
    button("muteAsk","Turn reminders "+(profile.noAsk?"on":"off"),"link")+button(reminder?"resume":"home",reminder?"Keep playing":"Back","gold");
}
function track(name){
    clearTimeout(donationTimer);
    const now=Date.now(),today=new Date().toDateString();
    if(lastTick) streak+=now-lastTick;
    lastTick=0;
    if(name!=="match" || game.end || document.hidden){
        streak=0;
        return;
    }
    lastTick=now;
    // Public snapshot: automatic payment prompts are disabled.
    return;
    donationTimer=setTimeout(()=>{
        if(document.hidden||screenName!=="match"||game.end)return;
        profile.asked=new Date().toDateString();
        reminder=true;
        visit("support");
    },Math.max(0,300000-streak));
}
function selectFight(i){
    if(!Number.isInteger(i)||i<0||i>current())return;
    rival=i;level=rivals[i][1];
    if(side==="local")side="Army";
    visit("setup");
}
function byLevel(l,id){
    return rivals[id] && rivals[id][1]===l?id:rivals.findIndex(r=>r[1]===l);
}

let rival=byLevel(level,profile.rival);
function portrait(index){const id=index%9;
    const [name,l,color,skin,hair]=rivals[index];
    const styles=[
      'M12 28Q6 8 23 8Q35 -1 53 12L51 27L45 18L17 19Z',
      'M12 27Q3 17 12 13Q12 4 23 6Q31 -3 38 5Q50 2 51 12Q60 16 51 29L46 19Q30 26 17 19Z',
      'M11 26L7 10L19 14L17 4L26 9L42 2L40 8Q57 6 51 29L43 17L19 21Z',
      'M11 30Q4 10 28 7L47 2L44 7Q61 9 50 30L44 16Q32 23 16 21Z',
      'M12 28L10 13Q30 -5 54 12L52 29L44 17L18 18Z',
      'M11 28Q5 8 23 7L39 0L37 6L54 5L50 28L45 17L31 21L18 17Z',
      'M12 27Q7 4 32 4Q55 4 52 28L43 16L32 19L21 16Z',
      'M11 28Q1 18 12 11Q15 1 26 5Q34 -3 42 6Q58 6 52 28L45 17L24 15L17 22Z',
      'M11 30L8 11L24 3L37 5L51 2L48 9Q58 14 51 31L43 16L16 20Z'
    ];
    let svg='<svg class="face" aria-hidden="true" viewBox="0 0 64 64" fill="'+color+'"><rect width="64" height="64"/><circle cx="32" cy="37" r="29" fill="#ffffff33"/>'+
      '<path fill="#111f35" d="M0 65Q4 48 32 48T64 65"/><path fill="'+skin+'" d="M24 42H40V54L32 62L24 54Z"/>'+
      '<path fill="'+color+'" d="M4 64L16 51L24 49L32 64L40 49L49 51L60 64"/>'+
      '<g fill="'+skin+'"><circle cx="14" cy="32" r="6"/><circle cx="50" cy="32" r="6"/><rect x="14" y="10" width="36" height="42" rx="18"/></g>'+
      '<g fill="'+hair+'"><path d="'+styles[id]+'"/>';
    if([0,4,5,6,8].includes(id))svg+='<path d="M14 29Q18 43 26 38H38Q46 43 50 29Q52 50 32 55Q12 50 14 29"/>';
    if(id===0||id===4||id===6)svg+='<path fill="'+['#ead1a4','','','','#23324a','','#f4ede1'][id]+'" d="M10 19Q3 4 31 4T54 19Z"/><path fill="#170c2033" d="M9 13H55V20H9Z"/>';
    svg+='<path stroke="'+hair+'" stroke-width="3" stroke-linecap="round" d="'+(l===2?'M19 24L27 26M37 26L45 24':'M19 25L27 24M37 24L45 25')+'"/><ellipse cx="24" cy="31" rx="2" ry="3"/><ellipse cx="40" cy="31" rx="2" ry="3"/></g>';
    if(id===1||id===3||id===7)svg+='<g fill="none" stroke="'+(id===7?'#ffe68d':'#292637')+'" stroke-width="2"><circle cx="23" cy="31" r="7"/><circle cx="41" cy="31" r="7"/><path d="M30 31H34"/></g>';
    if(l===0)svg+='<circle cx="32" cy="36" r="4" fill="#fa5262"/><path d="M14 34L23 36M41 36L50 34" stroke="#fe9587" stroke-width="3"/>';
    if(l===1)svg+='<path fill="#ffd170" d="M10 13L54 13L53 19L11 19Z"/><path fill="#264361" d="M32 10L38 16L32 22L26 16Z"/>';
    if(l===2)svg+='<path fill="#201934" d="M10 25L32 29L54 25L49 38L32 35L15 38Z"/><path fill="#ff7047" d="M16 29L29 32L22 34ZM48 29L35 32L42 34Z"/><path fill="#ffc760" d="M10 16L5 1L22 15ZM54 16L59 1L42 15Z"/>';
    return svg+'<path fill="#fff4dc" stroke="#793c32" d="'+(l===2?'M27 42L38 40Q32 46 27 42':'M25 40Q32 42 39 40Q32 51 25 40')+'"/></svg>';
}
function badge(id){
    const [name,l]=rivals[id];
    return portrait(id)+'<span>'+name+'<em class="tier t'+l+'">'+levels[l]+'</em></span>';
}
function versus(g){
    return g.side==="local"?"":'<div class="versus">'+badge(g.rival)+'</div>';
}
// V2 saved positions did not record lion identities or corner visits.
if(game && !game.state.lions){
    let positions=rules.lions.slice(), unlocked=false;
    for(const state of [...(game.history||[]),game.state]){
        const occupied=[];state.cells.forEach((v,i)=>{if(v===-1)occupied.push(i)});
        const arrived=occupied.find(p=>!positions.includes(p));
        positions=positions.map(p=>occupied.includes(p)?p:arrived);
        state.lions=positions;
        unlocked = unlocked || occupied.some(p=>[0,4,20,24].includes(p));
        state.unlocked=unlocked;
    }
    game.elapsed=0;
    if(!rawMoves(game.state,"Azmari").length) game.state.turn="Army";
    save();
}
const defaults=()=>[{name:"Player 1",side:"Azmari"},{name:"Player 2",side:"Army"}];
if(game){
    game.used=game.used||{};
    game.players=game.players||defaults();
    game.rival=byLevel(game.level,game.rival);
    if(game.state.turn==="Azmari"&&!moves(game.state).length&&!outerPair(game.state.lions))game.state.turn="Army";
    if(winner(game.state)){game.end=winner(game.state);finish();profile.save=null;game=null;save();}
}
if(game && game.history){delete game.history;save();}
function syncDaily(){
    if(window.Daily)Daily.challenge(profile.done>=50?"All 50 levels cleared! Pick a rival for a rematch.":
        "Level "+(current()+1)+" - Can you beat "+rivals[current()][0]+"?");
}
function dailyControl(){
    return window.Daily?'<h3>Daily challenges</h3><p>11 AM and 7 PM on this phone</p>'+
        button("daily",Daily.enabled()?"Reminders on &middot; Turn off":"Turn on reminders"):"";
}
function refreshDaily(){if(screenName==="profile")render();}
syncDaily();
let clockStart=0, count=3, notice="";
const logo='<img class="logo" src="lion.png" alt="Azmari lion">';
function button(id,label,style=""){
    return '<button class="'+style+'" data-action="'+id+'">'+label+'</button>';
}
function visit(name){
    track(name);if(name!=="support")reminder=false;
    clearTimeout(timer);
    if(clockStart){
        game.elapsed+=Date.now()-clockStart;
        clockStart=0;
        save();
    }
    if(name==="match") clockStart=Date.now();
    if(name!=="match"){notice="";tip=null;}
    selected=-1;
    screenName=name;
    render();
    if(name==="match" && thinking()) timer=setTimeout(()=>play(choose(game.state,game.level)),notice?1750:850);
}
function thinking(){
    return game && !game.end && game.side!=="local" && game.side!==game.state.turn;
}
function begin(player){
    side=player;
    if(profile.save) return visit("replace");
    start();
}
function start(){
    clockStart=0;
    rival=byLevel(level,rival);
    if(side!=="local") {profile.level=level; profile.rival=rival;}
    tip=null;game={used:{},players:side==="local"?seats.map(p=>({...p})):defaults(),side,level,rival,campaign:side!=="local",state:opening(),end:"",elapsed:0,pending:true};
    profile.save=game;
    save();
    countdown(3);
}
function countdown(value){
    count=value;
    if(value===0){
        game.pending=false;
        save();
        notice="GO!";
        bells([523,659,784],0);
        visit("match");
        return;
    }
    visit("countdown");
    note(230,75,0,.23,.19,"triangle");note(392+(3-value)*98,392+(3-value)*98,0,.2,.09);
    timer=setTimeout(()=>countdown(value-1),1000);
}
function play(move){
    const before=game.state;tip=null;
    const missed=before.turn==="Azmari" && move.over===undefined &&
        moves(before).some(m=>m.over!==undefined);
    const oldTraps=trapped(before);
    soundMove(move);
    
    game.state=advance(game.state,move);
    const messages=[];
    if(missed) messages.push("Capture missed");
    if(!before.unlocked && game.state.unlocked) messages.push("Edge crossed - center unlocked");
    if(move.over!==undefined) messages.push("1 soldier captured");
    const flags=trapped(game.state);
    flags.forEach((flag,i)=>{
        if(flag===oldTraps[i]) return;
        messages.push("Azmari "+(i+1)+(flag?" trapped":" freed"));
        if(flag)bells([392,294,196],.22);else bells([523,784,1046],.24);
    });
    game.end=winner(game.state);
    if(game.end==="Draw")messages.push(flags.every(Boolean)?"Off-diagonal trap":"Army has no move");
    notice=messages.join(" / ");
    if(game.end){
        finish();profile.save=null;
        if(game.side==="local"&&game.end!=="Draw"){game.reward=10;profile.coins+=10;}else if(game.side!=="local"){
            profile.games++;
            const won=game.end===game.side;
            if(won) profile.wins++;
            game.reward=won?[10,20,30][game.level]:5;
            profile.coins+=game.reward;
        }
    }
    save();
    visit("match");
    animateMove(move);
    if(!before.unlocked && game.state.unlocked) {app.classList.add("unlocked");bells([494,622,740,988],.35);}
    if(game.end){
        const lost=game.side!=="local" && game.end!==game.side;
        const tune=game.end==="Draw"?[440,440]:lost?[440,349,294,220]:[392,494,587,784,988];
        bells(tune,.48);note(tune[0]/2,tune[0]/2,.45,.82,.11,"triangle");
        timer=setTimeout(()=>visit("result"),1200);
    }
}
function tap(p){
    if(thinking() || game.end) return;
    tip=null;
    const legal=rawMoves(game.state);
    const move=legal.find(m=>m.from===selected && m.to===p);
    if(move&&wrongTrap(game.state,move)){
        notice="Invalid second trap. Use opposite corners of one outer square. Try again.";
        selected=-1;return render();
    }
    if(move) return play(move);
    notice="";
    selected=p!==selected && legal.some(m=>m.from===p)?p:-1;
    if(selected>=0) note(520,660,0,.075,.07);
    render();
}
function coord(p){return "A"+(1+Math.floor(p/5))+(1+p%5);}
function board(state){
    const choices=rawMoves(state).filter(m=>m.from===selected && m.over===undefined);
    const flags=trapped(state);
    const x=i=>10+20*(i%5), y=i=>10+20*Math.floor(i/5);
    const paths=graph.edges.map(([a,b])=>'<path d="M'+x(a)+' '+y(a)+' L'+x(b)+' '+y(b)+'"/>').join("");
    const points=state.cells.map((n,i)=>{
        const target=choices.find(m=>m.to===i);
        let style=n>0?"army":n<0?"lion":"empty";
        if(target) style="step";if(tip&&tip.to===i)style="jump";
        if(i===12 && !state.unlocked && !n) style+=" locked";
        if(n<0) style+=" id"+(state.lions.indexOf(i)+1);
        if(flags[state.lions.indexOf(i)]) style+=" trapped";
        if(i===selected) style+=" chosen";
        if(state.last && i===state.last.to) style+=" last";
        const name=n>0?n+" Army":n<0?"Azmari":style;
        return '<button aria-label="'+coord(i)+' '+name+'" class="point '+style+'" data-point="'+i+'"><i>'+(n>0?n:"")+'</i></button>';
    }).join("");
    return '<div class="board"><svg viewBox="0 0 100 100">'+paths+'</svg>'+points+'</div>';
}
function match(sound){
    const s=game.state;
    const title=game.end ? (game.end==="Draw"?"Draw":game.end+" wins") :
        thinking()?"Thinking...":s.turn+" to move";
    const mode=game.side==="local"?"Two players":"You play "+game.side+" / "+levels[game.level];
    const hint=game.end ? (game.reward?"+"+game.reward+" coins earned":"Match complete") :
        thinking()?rivals[game.rival][0]+" plays "+s.turn:selected>=0?"Choose a destination":s.turn==="Army"?"Select an Army piece to move one soldier":"Select a lion";
    return '<header>'+(versus(game)||logo+'<b>AZMARI</b>')+sound+button("pause",game.end?"Home":"Pause")+'</header>'+
        '<section><small>'+mode+'</small><h2>'+title+'</h2></section>'+
        '<div class="score"><b>Army &nbsp; '+(rules.soldiers*rules.stacks.length-s.captures)+'</b><b>Captures &nbsp; '+s.captures+' / '+rules.target+'</b></div>'+
        board(s)+'<small class="center">A33 '+(s.unlocked?"unlocked":"locked")+' for lions</small>'+
        '<p class="notice" role="status">'+(notice || hint)+'</p><footer>'+(game.end?button("rematch","Rematch","gold"):
        hintButton()+button("home","Save & exit"))+'</footer>';
}
function render(){
    app.className=screenName+" theme"+profile.theme;
    const sound=button("sound",profile.muted?"Sound off":"Sound on","sound");
    if(screenName==="match"){app.innerHTML=game.side==="local"?table():match(sound);return;}
    const back=button("home","Back");
    const purse=button("profile",profile.coins+" coins","purse");
    let content="";
    switch(screenName){
    case "seats":content=setupSeats();break;
    case "hint":case "sponsor":content=hintScreen();if(game.side==="local"&&game.players[1].side===game.state.turn)app.classList.add("north");break;
    case "feedback":content=contact();break;
    case "countdown":
        content=versus(game)+logo+'<h2>Azmari moves first</h2><strong class="count">'+count+'</strong>';
        break;
    case "result":{
        const seconds=Math.floor(game.elapsed/1000);
        const won=game.side==="local" || game.side===game.end;
        const heading=game.end==="Draw"?"Draw":won?"Congratulations!":"Defeat";
        const detail=game.end==="Draw"?(trapped(game.state).every(Boolean)?"Both trapped outside a winning diagonal":"Army has no move"):game.side==="local"?clean(player(game.end).name)+" wins as "+game.end:game.end+" wins";
        app.classList.toggle('victory',won && game.end!=='Draw');
        content=versus(game)+logo+'<h2>'+heading+'</h2><h3>'+detail+'</h3><p>'+game.state.captures+
            ' captures / '+game.state.ply+' moves / '+Math.floor(seconds/60)+'m '+seconds%60+'s</p>'+
            '<p>+'+(game.reward||0)+' coins</p>'+(game.prize?'<h3>Board unlocked &middot; '+game.prize+'</h3>'+button("boards","Choose board"):"")+
            (game.clear?profile.done===50?'<h3>Campaign complete!</h3>':button("next","Play level "+(profile.done+1),"gold"):"")+button("rematch","Play again")+back;
        break;
    }
    case "home":
        content='<header>'+button("rules","How to play","link")+sound+purse+'</header><section class="hero">'+logo+'<h1>AZMARI</h1></section>'+
            (profile.save?button("resume","Continue match"+versus(profile.save),"gold"):"")+
            button("campaign",profile.done===50?"Campaign complete &middot; Replay":"Campaign &middot; Level "+(current()+1)+" &middot; "+rivals[current()][0],profile.save?"":"gold")+
            '<footer>'+button("local","Two players")+button("boards","Boards "+(1+Math.floor(profile.done/10))+"/6")+'</footer><footer>'+button("profile","Profile")+button("history","History")+button("feedback","Feedback")+'</footer>'+button("support","Designed by Habib UR Rahman &middot; Future Wala<br>Support the game","link");
        break;
    case "campaign": content=campaign();break;
    case "history":content='<header>'+back+'<h2>Match history</h2></header>'+records();break;
    case "support":content=support();break;
    case "boards":
        content='<header>'+back+'<h2>Boards</h2><small>'+profile.done+' levels cleared</small></header><div class="roster">'+themes.map((name,i)=>
            '<button class="theme'+i+'" data-action="skin'+i+'" aria-pressed="'+(profile.theme===i)+'" '+(i*10>profile.done?'disabled':'')+'><div class="sample"><span class="army"><i>5</i></span></div>'+name+'<small>'+(i*10>profile.done?'Clear level '+i*10:profile.theme===i?'Equipped':'Equip')+'</small></button>').join("")+'</div>';
        break;
    case "setup":
        content='<header>'+button("campaign","Levels")+sound+'</header><small>LEVEL '+(rival+1)+'</small>'+versus({side,rival})+
            '<h2>Choose your side</h2><p>Azmari moves first.</p><footer>'+["Azmari","Army"].map(s=>button(s,s,s===side?"active":"")).join("")+'</footer>'+button("begin","Start match","gold");
        break;
    case "profile":
        content=logo+'<h2>Player profile</h2><h3>'+profile.coins+' coins</h3><p>Computer matches since update</p><div class="score"><b>Played '+profile.games+'</b><b>Won '+profile.wins+'</b></div><p>Win 10, 20 or 30 coins on Easy, Medium or Hard. Earn 5 for a loss or draw.</p>'+dailyControl()+back;
        break;
    case "rules":
        content=logo+'<h2>How to play</h2><p>Azmari moves first. Step along a line or jump one soldier to an empty point. Take 13 to win. Missed jumps have no penalty.</p><p>Visit any corner with either lion. Both can then enter A33 by a jump only. Army can always use A33.</p><p>Move one soldier to an empty neighbor. Trap both lions diagonally opposite in the same outer square to win. Army must retry any move that traps both lions elsewhere. If Army cannot move on its turn, the match is drawn.</p>'+back;
        break;
    case "replace":
        content='<h2>Replace saved match?</h2><p>Starting over will discard the current match.</p>'+button("rematch","Start over","gold")+button("resume","Continue saved match")+back;
        break;
    case "pause":
        content=versus(game)+logo+'<h2>Paused</h2>'+button("resume","Resume","gold")+button("restart","Restart")+button("home","Save & exit");
    }
    app.innerHTML=content;if(screenName==="feedback")fillMessage();
}
function resume(){
    game=profile.save;
    if(game.pending) countdown(3);
    else visit("match");
}
function goBack(){
    if(screenName==="home") return false;if(["hint","sponsor"].includes(screenName)){resume();return true;}
    if(screenName==="support"&&reminder){resume();return true;}
    if(screenName==="countdown" || (screenName==="match" && !game.end)) visit("pause");
    else if(screenName==="pause") resume();
    else visit("home");
    return true;
}
app.onclick=e=>{
    const b=e.target.closest("button");
    if(!b) return;
    if(b.dataset.action==="sound"){
        profile.muted=!profile.muted;if(profile.muted)hush();
        save();
        enableAudio();
        note(580,740,0,.14,.1);
        render();
        return;
    }
    enableAudio();
    if(b.dataset.point!==undefined) return tap(Number(b.dataset.point));
    const id=b.dataset.action;
    if(id.startsWith("rate")){stars=Number(id.slice(4));localStorage.setItem("stars7",stars);return render();}if(id.startsWith("fight"))return selectFight(Number(id.slice(5)));
    if(id.startsWith("page")){chapter=Number(id.slice(4));return render();}
    if(id.startsWith("skin")){const i=Number(id.slice(4));if(themes[i]&&i*10<=profile.done){profile.theme=i;save();render();}return;}
    if(id==="Army" || id==="Azmari"){side=id;return render();}
    switch(id){
    case "campaign":chapter=Math.floor(current()/10);return visit("campaign");
    case "next":return selectFight(current());
    case "muteAsk":profile.noAsk=!profile.noAsk;save();return render();
    case "daily":if(window.Daily)Daily.toggle();return;
    case "begin": return begin(side);
    case "local":seats=defaults();return visit("seats");
    case "pickArmy":case "pickAzmari":seats[0].side=id.slice(4);seats[1].side=seats[0].side==="Army"?"Azmari":"Army";return render();
    case "sit":seats.forEach((p,i)=>p.name=p.name.trim()||("Player "+(i+1)));return begin("local");
    case "hint":if(!thinking()&&!game.used[game.state.turn])return visit("hint");return;
    case "showTip":return sponsor();
    case "erase":draft="";stars=0;localStorage.removeItem("draft7");localStorage.removeItem("stars7");return render();
    case "resume": return resume();
    case "restart": case "rematch":
        if(id==="restart" || screenName==="match" || screenName==="result"){seats=game.players;side=game.side;level=game.level;rival=game.rival;}
        if(side!=="local"&&rival>current())return selectFight(current());return id==="restart"?visit("replace"):start();
    case "pause": return goBack();
    default: visit(id);
    }
};
document.addEventListener("visibilitychange",()=>{
    if(document.hidden && ["countdown","match","hint","sponsor"].includes(screenName) && !game.end) visit("pause");
});
render();


