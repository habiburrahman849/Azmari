// Stable unlock IDs. The last six portraits are shop exclusives.
themes.push("Indus Night","Amber Dunes","Peacock Lake","Rose Marble","Pine Ridge","Blue Quartz","Copper Canyon","Moonlit Mist","Wild Orchard","Sapphire Silk","Imperial Violet");
const labels10=["Azmari","Sheep","Boards"];
const names10=[["Classic Azmari","Golden Lion","Bengal Tiger","Panther","Snow Leopard","White Tiger","White Lion","Fire Lion","Grey Wolf","Cheetah","Lynx","Jaguar","Emperor","Red Fox","Ice Tiger","Jade Panther","Royal Leopard"],["Sheep","Rabbit","Goat","Deer","Calf","Alpaca","Ram","Zebra","Mountain Goat","Flower Lamb","Ibex","Snow Hare","Markhor","Royal Markhor","Ice Ram","Jade Stag"],themes];
const tiles10=[[-1,0,1,2,3,4,5,6,7,16,17,18,20,19,21,22,23],[8,9,10,11,12,13,15,24,25,26,27,28,14,29,30,31]];
const today10=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000};
const need10=(k,i)=>i===0?0:k===2?3*i:i>(k===1?13:12)?Infinity:k?4*i-2:4*i;
const key10=(k,i)=>k+"-"+i;
const owns10=(k,i)=>profile.done>=need10(k,i)||profile.bought.includes(key10(k,i));
if(!profile.uid){
 profile.uid="AZ-"+Math.random().toString(36).slice(2,10).toUpperCase();
 profile.gems=profile.log.filter(h=>h.result==="Victory"&&h.side!=="local").length;
 profile.bought=[];profile.outfit=[0,profile.theme===5?12:profile.theme,profile.theme];
 for(let i=1;i<=Math.floor(profile.done/10);i++)profile.bought.push(key10(1,i===5?12:i),key10(2,i));
 profile.run=0;profile.best=0;
 save("V9 import");
}
let tab10=2,pick10=0,message10="",confirm10="",preview10=null,film=null,frame=0,auto=false,origin10="history";
function face10(k,i=(preview10||profile.outfit)[k]){
 const t=tiles10[k][i];if(t===-1)return lion9;
 return '<span role="img" aria-label="'+names10[k][i]+'" data-side="'+(k===1?'sheep':'azmari')+'" class="crest token10 '+(t>=16?"royal10":"")+'" style="background-position:'+((t%4)*100/3)+'% '+(Math.floor(t%16/4)*100/3)+'%"></span>';
}
function voice10(k){
 const i=profile.outfit[k],f=k?520+37*i:95+9*i;
 note(f,f*(k?1.42:.52),.05,.18,.08,k?"sine":"triangle");
 swish(f*3,f*(k?6:1),.08,.19,.065);
}
function profileFace10(id){
 if(id>=100)return face10(id>=200?1:0,id%100);
 if(id===6){const data=localStorage.getItem("picture8")||"";if(/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(data))return '<img class="crest" src="'+data+'">';return lion9}
 return avatar9(id||0)
}
function avatars10(){return [0,1].map(k=>names10[k].map((n,i)=>{
 if(!owns10(k,i))return "";
 const id=100+k*100+i;
 return B("icon"+id,face10(k,i)+(form8.id===id?" ✓":""),"trim")
}).join("")).join("")}
function account10(){return '<section class="card10">Offline guest · '+profile.uid+'</section>'+B("stats","Statistics & achievements","green")}
function run10(){return profile.day>=today10()-1?profile.run:0}
function next10(){
 const list=[];
 names10.forEach((a,k)=>a.forEach((name,i)=>{if(!owns10(k,i))list.push({name,k,i,l:need10(k,i)})}));
 return list.sort((a,b)=>a.l-b.l)[0];
}
function home10(){
 const g=profile.save,i=g?g.rival:current(),local=g&&g.side==="local",next=next10();
 const name=local?"Two players":(i>=50?"Practice":"Level "+(i+1))+" · "+rivals[i][0];
 return '<div class="top10">'+B("profile",profileFace10(profile.badge8)+'<span>'+me()+'<br><small>Level '+(current()+1)+'</small></span>')+B("boards",coin+" "+profile.coins+"　"+gem+diamonds())+'</div>'+
 '<div class="brand10">'+lion9+'<h1>AZMARI</h1></div>'+
 B(g?"resume":"direct",pair(g?"Continue match":"Play campaign",name+"　"+coin+" "+(local?10:reward(rivals[i][1]))),"green trim launch10")+
 row(B("habib",pair("Play with Habib","Choose difficulty"),"red"),B("local",pair("2 Players","One phone"),"violet"))+
 row(B("chest",pair(profile.claim===today10()?"✓ Collected":"🎁 Daily chest","🔥 "+run10()+" day streak")),B("stats",pair("🏆 Progress",profile.done+" / 50 cleared")))+
 B("boards",next?(Number.isFinite(next.l)?"Unlock "+next.name+" at level "+next.l:"Explore rare styles"):'Collection complete',"trim")+
 nav()
}
function cost10(k,i){return [40+i*10+(k===2?15:0),Math.ceil(i/3)+1]}
function offer10(){
 const n=next10();
 let call="";
 if(n){const [c,d]=cost10(n.k,n.i);if(profile.coins>=c||profile.gems>=d)call=B("offer",n.name+" available · View in shop")}
 return (game.fresh||[]).map(([k,i])=>B("shop"+k+"-"+i,(k===2?"🏞":face10(k,i))+names10[k][i]+" unlocked · View","reveal10 trim")).join("")+call+B("watch0","▶ Replay match");
}
function store10(){
 const k=tab10,i=pick10,owned=owns10(k,i),on=profile.outfit[k]===i,l=need10(k,i),[c,d]=cost10(k,i);
 const preview=profile.outfit.slice();preview[k]=i;preview10=preview;
 const selectedOld=selected,oldTip=tip;selected=-1;tip=null;
 const demo='<div class="demo10 match theme'+preview[2]+'" inert>'+board(opening()).replaceAll('<button ','<div ').replaceAll('</button>','</div>')+'</div>';
 selected=selectedOld;tip=oldTip;preview10=null;
 const price=confirm10==="coins"?c:d;
 return head("Collection")+row('<div>'+coin+' '+profile.coins+'</div>','<div>'+gem+diamonds()+'</div>')+
 row(...labels10.map((label,a)=>B("tab"+a,label,a===k?"green trim":"")))+demo+
 '<h2>'+names10[k][i]+'</h2><div aria-live="polite">'+(message10||(owned?on?"Equipped":"Owned":Number.isFinite(l)?"Free at level "+l+" · Or unlock early":"Shop exclusive"))+'</div>'+
 (owned?on?'':B("equip10","Equip","green"):confirm10?row(B("pay10","Spend "+price+" "+confirm10+"?","green"),B("cancel10","Cancel")):row(B("coins",coin+" "+c+" coins"),B("gems",gem+d+" diamonds")))+
 (message10.startsWith("Need")?B("chest","Earn rewards · Daily chest")+'<small>Win solo matches to earn diamonds.</small>':'')+
 '<div class="catalog10">'+names10[k].map((n,j)=>B("item"+j,(k===2?'<span class="swatch10 theme'+j+'"></span>':face10(k,j))+n+'<br><small>'+(profile.outfit[k]===j?"✓ Equipped":owns10(k,j)?"Owned":Number.isFinite(need10(k,j))?"Lv "+need10(k,j):"Shop")+'</small>',i===j?"trim green":"")).join("")+'</div>'+nav()
}
function record10(move){
 if(!game.trace)game.trace={base:game.state,list:[]};
 game.trace.list.push(move);
 if(thinking())return;
 const day=today10();
 if(!profile.day||day>profile.day){
  profile.run=profile.day===day-1?profile.run+1:1;
  profile.best=Math.max(profile.run,profile.best);profile.day=day;
 }
}
function award10(){
 const h=profile.log[0];h.trace=game.trace;h.hasReplay=true;
 if(h.result==="Victory")profile.gems++;
 game.fresh=[];
 if(game.clear)names10.forEach((a,k)=>a.forEach((n,i)=>{
  if(need10(k,i)===profile.done&&!profile.bought.includes(key10(k,i)))game.fresh.push([k,i]);
 }));
}
function daily10(){
 const claimed=profile.claim>=today10(),ready=profile.day===today10();
 return head("Daily chest")+'<section class="card10">'+chest+'<h2>🔥 '+run10()+' day streak</h2>Best streak · '+profile.best+' days<p>Play today to collect 20 coins. Every third consecutive play day also earns a diamond.</p></section>'+
 (claimed?'<h2>Collected today ✓</h2>':ready?B("take10","Collect 20 coins"+(profile.run%3===0?" + 1 diamond":""),"green trim"):B("home","Play a match first","green"))+B("boards","Visit the shop")
}
function stats10(){
 const a=profile.log.filter(x=>x.side!=="local"),loss=a.filter(x=>x.result==="Defeat").length,draw=a.filter(x=>x.result==="Draw").length;
 const wins=profile.wins,all=profile.games;
 let best=0,r=0;
 for(const h of a){r=h.result==="Victory"?r+1:0;best=Math.max(best,r)}
 const medals=[["First victory",wins>=1],["Three days running",profile.best>=3],["Five straight wins",best>=5],["Halfway there",profile.done>=25],["Campaign champion",profile.done===50],["Collector",profile.done>=6||profile.bought.length>=3]];
 return head("Statistics")+profileFace10(profile.badge8)+'<h2>'+me()+'</h2>'+row('<div>'+all+' solo games</div>','<div>'+(all?Math.round(100*wins/all):0)+'% wins</div>')+
 '<section class="card10">'+wins+' wins · '+loss+' losses · '+draw+' draws<p>Best win streak · '+best+'</p><p>'+profile.log.filter(x=>x.side==="local").length+' local matches</p></section><h2>Achievements</h2><div class="medals10">'+medals.map(([n,v])=>'<div>'+(v?"🏅":"🔒")+" "+n+'</div>').join("")+'</div>'+row(B("history","History"),B("chest","Daily chest","green"))
}
function beginFilm10(trace,source){
 if(!trace||!trace.list.length)return;
 film=[trace.base];for(const m of trace.list)film.push(advance(film[film.length-1],m));
 origin10=source;frame=source==="pause"?Math.max(0,film.length-5):0;auto=false;visit("replay")
}
function film10(){
 const s=film[frame],m=s.last;
 return head("Replay","close10")+'<div>Move '+s.ply+' / '+film[film.length-1].ply+' · Captures '+s.captures+'/13</div>'+board(s)+'<div class="white8">'+(m?coord(m.from)+" → "+coord(m.to)+(m.over!==undefined?" · Capture":""):"Starting position")+'</div>'+
 row(B("prev10","◀"),B("auto10",auto?"Pause":"Play","green"),B("forward10","▶"))+B("close10",origin10==="pause"?"Resume match":"Return")
}
function close10(){auto=false;film=null;if(origin10==="pause")resume();else visit(origin10)}
function tick10(){
 clearTimeout(timer);
 if(!auto||screenName!=="replay")return;
 timer=setTimeout(()=>{frame++;if(frame>=film.length-1)auto=false;render();tick10()},800)
}
function shop10(k,i){tab10=k;pick10=i;message10=confirm10="";visit("boards")}
function handle10(id){
 if(id==="boards"){shop10(2,profile.theme);return true}
 if(id==="offer"){let n=next10();if(n)shop10(n.k,n.i);return true}
 if(id.startsWith("shop")){shop10(...id.slice(4).split("-").map(Number));return true}
 if(id.startsWith("icon")){form8.id=+id.slice(4);render();return true}
 if(id==="take10"){
  if(profile.day===today10()&&!(profile.claim>=today10())){profile.claim=today10();profile.coins+=20;if(profile.run%3===0)profile.gems++;save("Daily chest");bells([523,659,784]);render()}
  return true
 }
 if(id==="recent10"){beginFilm10(game.trace,"pause");return true}
 if(id.startsWith("watch")){
  const i=+id.slice(5),h=profile.log[i];if(h)beginFilm10(h.trace||(window.Vault&&JSON.parse(Vault.replay(profile.log.length-i)||"null")),screenName);
  return true
 }
 if(screenName==="replay"){
  if(id==="close10"){close10();return true}
  clearTimeout(timer);
  if(id==="auto10"){auto=!auto;if(auto&&frame===film.length-1)frame=0;tick10()}
  else{auto=false;frame=Math.max(0,Math.min(film.length-1,frame+(id==="prev10"?-1:1)))}
  render();return true
 }
 if(screenName!=="boards")return false;
 const k=tab10,i=pick10,owned=owns10(k,i),[c,d]=cost10(k,i);
 message10="";
 if(id.startsWith("tab")){tab10=+id.slice(3);pick10=profile.outfit[tab10]}
 else if(id.startsWith("item")){pick10=+id.slice(4);if(window.scrollTo)window.scrollTo(0,0)}
 else if(id==="equip10"&&owned){
  profile.outfit[k]=i;profile.theme=profile.outfit[2];save("Equip");if(k!==2)voice10(k)
 }else if((id==="coins"||id==="gems")&&!owned){
  const diff=(id==="coins"?c:d)-profile[id];if(diff>0)message10="Need "+diff+" more "+id;
  else{confirm10=id;render();return true}
 }else if(id==="pay10"&&confirm10&&!owned){
  const price=confirm10==="coins"?c:d;
  if(profile[confirm10]>=price){
   profile[confirm10]-=price;profile.bought.push(key10(k,i));save("Shop "+key10(k,i));message10="Unlocked! Tap Equip to use.";bells([494,740,988])
  }
 }else if(!["cancel10","pay10","equip10","coins","gems"].includes(id))return false;
 confirm10="";render();return true
}
visit("splash");
