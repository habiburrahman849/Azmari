const oldRender=render,oldClick=app.onclick,oldBack=goBack,oldStart=start,B=button;
const coin='<span class="coin">III</span>',gem="💎 ",diamonds=()=>profile.gems;
const me=()=>clean(profile.display||"Habib"),reward=l=>[10,20,30][l];
const row=(...a)=>'<div class="row8">'+a.join("")+'</div>',ribbon=t=>'<div class="ribbon">'+t+'</div>';
const head=(t,b="home")=>row(B(b,"Back","short"),ribbon(t)),pair=(t,s)=>'<strong>'+t+'</strong><span>'+s+'</span>';
const chest='<span class="chest8"><u></u></span>';
function crest(i=0){
 if(i>=3)return '<span class="crest shield8 c'+i+'"></span>';
 return '<svg viewBox="0 0 100 100" class="crest"><circle cx="50" cy="50" r="44" fill="'+["#c58027","#993809","#203585"][i]+'"/><circle cx="50" cy="50" r="44" fill="none" stroke="#ffc633" stroke-width="11" stroke-dasharray="16 7.04" transform="rotate(-86 50 50)"/><circle cx="50" cy="54" r="27.5" fill="#ffda7d"/><path fill="#111a4d" d="M35 46h5v7h-5zM60 46h5v7h-5zM47 61h6v5l8 6-3 4-8-5-8 5-3-4 8-6z"/></svg>';
}
const strip=()=>row(B("profile","⭐ "+(current()+1)+" "+me(),"user8"),"<div>"+gem+diamonds()+"</div>","<div>"+coin+" "+profile.coins+"</div>");
const nav=()=>'<nav>'+["home","campaign","boards","rules","profile"].map((id,i)=>B(id,["🏠","🏆",'<span class="ludo9"></span>',"📖","👤"][i]+"<br>"+["Home","Levels","Boards","Rules","Profile"][i],screenName===id?"here":"")).join("")+'</nav>';
let page8=0,practice=false,form8,urdu=true;

function lobby(){
 const g=profile.save,i=g?g.rival:current(),r=rivals[i],local=g&&g.side==="local";
 const desc=local?"Two players":(i>=50?"Practice":"Level "+(i+1))+" vs "+r[0];
 return strip()+ribbon("AZMARI")+B(g?"resume":"direct",chest+'<div>'+pair(g?"CONTINUE":"PLAY",desc)+'<span>Win '+coin+' '+(local?10:reward(r[1]))+'</span></div>',"hero8 green trim")+
 B("habib",pair("🦁 Play with Habib","Easy, Medium or Hard"),"red feature8")+
 row(B("local",'<span class="star8">🏆</span>'+pair("2 Players","One phone"),"tile8"),B("campaign",'<span class="star8">★</span>'+pair("Levels",profile.done+" of 50 cleared"),"tile8"))+
 '<div class="soon">🌐 &nbsp; Online play <mark>Coming soon</mark></div>'+nav();
}
function levels8(){
 const a=page8*5;
 let list="";
 for(let i=a+4;i>=a;i--){
  const [n,l]=rivals[i],done=i<profile.done,lock=i>profile.done;
  list+='<button class="path8 '+(lock?"locked8":done?"green":"red")+'" '+(lock?'disabled':'data-action="fight'+i+'"')+'>'+portrait(i)+'<b>'+(i+1)+'</b><div>'+pair(n,done?"★★★ cleared":(lock?levels[l]:"Tap to play")+' '+coin+' '+reward(l))+'</div><em>'+(lock?"🔒":done?"✓":"▶")+'</em></button>';
 }
 return strip()+ribbon("LEVELS")+row(B("prev8","◀","short"),B("ranges",(a+1)+" – "+(a+5)+" / 50 ▾"),B("next8","▶","short"))+'<section class="road">'+list+'</section>'+nav();
}
function setup8(){
 return head(practice?"Habib":"Level "+(rival+1),practice?"habib":"campaign")+'<h2>'+rivals[rival][0]+', '+levels[level]+'. Choose your side</h2>'+
 ["Azmari","Army"].map((role,i)=>B(role,(face10(i))+pair(role9(role)+(side===role?" ✓":""),i?"20 sheep. Trap both Azmari.":"Capture 13 sheep. You move first."),"side8 trim "+(i?"red":"violet"))).join("")+
 '<div>Win reward &nbsp;'+coin+' '+reward(level)+'</div>'+B("begin","Start match","green trim big8");
}
