const lion9='<img class="crest" src="lion.png" alt="Azmari">';
const animals9=["Sheep","Rabbit","Goat","Deer","Calf","Markhor"];
const role9=s=>s==="Army"?"Sheep":s;
function avatar9(i){return i>=7?animal9(i-7):i?crest(i):lion9}
function animal9(k){
 const fur=["#584353","#fff4dd","#d89a54","#c97438","#fff4dc","#dfbd82"][k];
 const horns=['','<ellipse cx="34" cy="31" rx="10" ry="27" transform="rotate(-15 34 31)" fill="#fff7ea"/><path d="M34 37L29 17" stroke="#ff9d99" stroke-width="8"/>','<path d="M39 41 Q17 22 28 7 Q30 23 48 31" fill="#ffe184"/>','<path d="M40 41 Q21 23 27 9 M27 27 L13 19 M34 32 L38 15" stroke="#ffd16b" stroke-width="6" fill="none"/>','<path d="M37 30 Q22 29 20 14 L30 20 L42 19" fill="#ffce72"/>','<path d="M39 40 Q12 24 27 21 Q21 13 37 3 Q31 14 39 20 L33 25 L46 32" fill="#ffcc47"/><path d="M27 21L37 19 M28 29L35 26" stroke="#915127"/>'][k];
 const ear='<path d="M34 45Q19 31 6 39 Q10 59 30 55" fill="'+fur+'"/><path d="M15 43L25 49" stroke="#ffaea3" stroke-width="5"/>';
 const half=horns+(k===1?'':ear);
 return '<svg class="pet9 crest" role="img" aria-label="'+animals9[k]+'" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="'+["#bb2746","#15855f","#bd6027","#216fa6","#b63626","#552992"][k]+'" stroke="#ffdc79" stroke-width="3"/><g stroke="#301e35" stroke-width="2.2" stroke-linecap="round">'+half+'<g transform="translate(100) scale(-1 1)">'+half+'</g>'+
 (k===0?'<path fill="#fff8e7" d="M19 58Q8 44 21 35Q16 19 35 20Q49 5 63 20Q83 16 80 35Q94 46 80 58Q87 73 70 76Q65 94 49 86Q34 95 28 77Q11 74 19 58"/>':'')+
 (k===5||k===2?'<path d="M36 72L44 91L50 86L53 95L65 72" fill="#51322d"/>':'')+
 '<rect x="26" y="'+(k===0?36:30)+'" width="48" height="'+(k===0?44:50)+'" rx="22" fill="'+fur+'"/>'+
 (k===4?'<path fill="#523446" d="M28 43 Q36 25 50 33 L43 47 Q31 63 28 43"/>':'')+
 '<ellipse cx="50" cy="69" rx="'+(k===4?21:15)+'" ry="11" fill="'+(k===4?"#ffa999":"#ffe0b9")+'"/><path fill="#291935" d="M46 64h8l-4 4z"/><path d="M44 71Q50 76 56 71" fill="none"/></g>'+
 [40,60].map(x=>'<circle cx="'+x+'" cy="53" r="5" fill="#201937" stroke="white" stroke-width="1.4"/><circle cx="'+(x-1)+'" cy="51" r="1.6" fill="white"/>').join("")+'</svg>';
}
function splash9(){return '<div>'+lion9+'<h1>AZMARI</h1>Two lions. Twenty sheep.</div>'+B("home","Start playing","green trim big8")+'<div>A game by <b>Future Wala</b><p>Designed by Habib UR Rahman</p></div>'}
function count9(){return '<div class="duo9">'+face10(0)+' VS '+face10(1)+'</div><h2>Azmari moves first</h2><div class="clock9">'+count+'</div><p>'+["","Go for it!","Find your first move","Get ready"][count]+'</p>'}
function steps9(list,x,y){
 if(tip)list=[tip];
 return list.map(m=>'<path class="route9" d="M'+x(m.from)+' '+y(m.from)+' L'+x(m.to)+' '+y(m.to)+'"/>').join("");
}
function field8(){
 const s=game.state,n=20-s.captures,cap='Captures '+s.captures+'/13',turn=role9(s.turn);
 const tools=row(B("leave","Leave","red"),B("pause","Pause"),B("sound",profile.muted?"Muted":"Sound"));
 const selectedName=s.turn==="Army"?"Sheep":"Azmari "+(1+s.lions.indexOf(selected));
 const text=selected>=0&&!tip?selectedName+" selected · "+coord(selected):notice==="GO!"?"Azmari moves first":notice||(s.unlocked?"A33 open by capture":"Visit a corner to unlock A33");
 const msg='<div class="white8" role="status">'+text+'</div>';
 const hint=a=>a&&!game.used[s.turn]&&!game.end?B("hint","Hint"):'<button disabled>'+(!a?"Hint":"Hint used")+'</button>';
 function panel(i){
  const p=game.players[i],active=p.side===s.turn&&!game.end;
  return '<div class="vers8 '+(i?"north":"")+'"><div class="'+(active?"turn8":"")+'">'+pair(clean(p.name)+" · "+role9(p.side),(active?"Your turn · ":"Waiting · ")+(p.side==="Army"?n+" sheep":cap))+'</div>'+hint(active)+'</div>';
 }
 if(game.side==="local")return panel(1)+board(s)+msg+tools+panel(0);
 const title=game.end?role9(game.end):thinking()?rivals[game.rival][0]+" is thinking":"Your turn";
 return tools+'<div class="wallet9">'+coin+' '+profile.coins+'　'+gem+diamonds()+'　·　Move '+(s.ply+(game.end?0:1))+'</div><div class="status8"><span>'+turn+'<br>'+title+'</span><span>'+cap+'<progress max="13" value="'+s.captures+'"></progress></span></div>'+board(s)+msg+'<div class="who9">'+me()+' · '+role9(game.side)+'　|　'+n+' sheep left</div>'+row(hint(!thinking()),B("home","Save & exit","green"));
}
function boards9(){
 return ribbon("Boards")+'<div>'+profile.done+' / 50 levels cleared · '+(1+Math.floor(profile.done/10))+' of 6 unlocked</div><div class="zoo9">'+themes.map((name,i)=>{
 const locked=i*10>profile.done;
 return '<button class="theme'+i+'" '+(locked?'disabled':'data-action="skin'+i+'"')+' aria-pressed="'+(profile.theme===i)+'">'+animal9(i)+'<strong>'+animals9[i]+'</strong>'+name+'<br><small>'+(locked?'🔒 Level '+i*10:profile.theme===i?'✓ Equipped':'Equip')+'</small></button>';
 }).join("")+'</div><p>Animal styles follow the sheep rules.</p>'+nav();
}
function result8(){
 const draw=game.end==="Draw",local=game.side==="local",win=!draw&&(local||game.side===game.end);
 const next=game.clear&&profile.done<50,r=rivals[current()],sheep=game.end==="Army";
 let streak=0;
 for(const x of profile.log){if(x.side==="local")continue;if(x.result!=="Victory")break;streak++}
 const winnerName=local&&!draw?clean(player(game.end).name)+" · ":win?me()+" · ":"";
 const outcome=draw?"The sheep have no legal move.":sheep?"Both Azmari trapped on a diagonal":"13 sheep captured";
 const art=draw?'<div class="duo9">'+face10(0)+' = '+face10(1)+'</div>':face10(sheep?1:0);
 return ribbon(draw?"DRAW":win?"VICTORY!":"DEFEAT")+'<section class="end9 '+(draw?"tie9":win?"win9":"loss9")+'">'+art+'<h2>'+winnerName+(draw?"Even match":sheep?"Sheep win":"Azmari wins")+'</h2>'+outcome+'<p>'+game.state.ply+' moves · '+game.state.captures+'/13 captures</p></section>'+
 row('<div>'+coin+' +'+(game.reward||0)+' coins</div>','<div>'+(local?"Two players":win?gem+" +1 diamond":draw?"Draw":"Streak reset")+'</div>')+
 (game.prize?B("boards",game.prize+" unlocked"):win&&!local?'<div>'+chest+'<br>'+streak+' in a row!</div>':draw?'<p>Try a fresh opening in the rematch.</p>':!win?'<p>'+(game.side==="Army"?"Keep your sheep close to block jumps.":"Leave both Azmari an escape route.")+'</p>':'')+
 (next?B("next",pair("Next level "+(profile.done+1)+" · "+r[0],levels[r[1]]+" · "+reward(r[1])+" coins"),"green trim"):B("rematch",draw?"Rematch":win?"Play again":"Try again","green big8"))+
 row(next?B("rematch","Play again"):B("campaign","Levels"),B("home","Home"));
}
function history9(){
 return head("History","profile")+'<div>'+profile.games+' solo matches · '+profile.wins+' wins</div>'+(profile.log.length?'<div class="ladder">'+profile.log.map((h,i)=>{
 const local=h.side==="local",label=local?"Two players":(h.id>=50?"Practice":"Level "+(h.id+1))+" · "+rivals[h.id][0];
 return '<article class="'+(h.result==="Draw"?"even":h.result==="Defeat"?"lost":"won")+'"><b>'+label+'</b><strong>'+h.result.replace("(Army)","(Sheep)")+'</strong><p>'+(local?"":role9(h.side)+" · ")+h.moves+' moves · '+h.caps+'/13 captures</p><small>'+new Date(h.date).toLocaleString()+'</small>'+(h.hasReplay?B('watch'+i,'▶ Replay'):'')+'</article>';
 }).join("")+'</div>':'<p>Finish a match to see it here.</p>')+B("home","Home","green");
}
function rules8(){
 const lines=urdu?[
 ["پہلی چال","دو ازمری اور بیس بھیڑیں کھیلتی ہیں۔ پہلی چال ہمیشہ ازمری کی ہے۔ ہر باری میں ایک چال چلیں۔"],
 ["بھیڑیں","ایک بھیڑ کو لکیر پر اگلے خالی نقطے تک لے جائیں۔ بھیڑ دوسری بھیڑ کے ساتھ نہیں رک سکتی اور ازمری کو نہیں پکڑ سکتی۔"],
 ["ازمری","لکیر پر ایک قدم چلیں یا ایک بھیڑ کے اوپر سے سیدھی چھلانگ لگا کر اگلے خالی نقطے پر اتریں۔ ایک باری میں صرف ایک بھیڑ پکڑ سکتے ہیں۔ موقع چھوڑنے پر کوئی جرمانہ نہیں۔"],
 ["مرکز","کسی ایک ازمری کے کونے تک پہنچنے پر دونوں کے لیے مرکز کھلتا ہے۔ ازمری صرف بھیڑ پکڑ کر مرکز میں آ سکتی ہے۔ بھیڑوں پر یہ پابندی نہیں۔"],
 ["جیت","ازمری ۱۳ بھیڑیں پکڑ کر جیتتی ہے۔ بھیڑوں کو دونوں ازمری کو بارہ بیرونی خانوں میں سے ایک ہی خانے کے ترچھے مخالف کونوں پر بند کرنا ہے۔ غلط جگہ دوسری ازمری کو بند کرنے پر چال دوبارہ چلیں۔"],
 ["برابری","اگر بھیڑوں کی باری پر کوئی جائز چال باقی نہ ہو تو مقابلہ برابر ہے۔"]]:
 [["First move","Two lions. Twenty sheep. Azmari starts. Take turns making one move each."],["Sheep","Move one sheep along a line to an adjacent empty point. No stacking or capturing."],["Azmari","Step along a line or jump over one sheep to an empty point beyond it. Only one capture per turn. No penalty for missing a jump."],["Center","Reach any corner with either Azmari. Both may then enter A33 only by capturing. Sheep can use A33 at any time."],["Win","Azmari wins by capturing 13 sheep. Sheep win by trapping both Azmari on opposite corners of the same one of 12 outer squares. Retry an invalid second trap."],["Draw","The sheep have no legal move on their turn."]];
 return '<section class="guide" dir="'+(urdu?"rtl":"ltr")+'">'+head(urdu?"کھیل کے قواعد":"Rules").replace("Back",urdu?"واپس":"Back")+lines.map(([t,d])=>'<div class="white8"><b>'+t+' · </b>'+d+'</div>').join("")+B("lang8",urdu?"English":"اردو")+'</section>';
}

