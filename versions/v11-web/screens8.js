// The packaged tap recording is not distributed in this snapshot.
const volume8=()=>profile.volume8==null?.8:profile.volume8/100;
function mix8(){if(typeof bus!=="undefined"&&bus)bus.gain.value=profile.muted?0:volume8();}
function click8(){
 if(profile.muted)return;
 mix8(); // Original gameplay sound effects remain available through Web Audio.
}
function profile8(){
 if(!form8)form8={name:profile.display||"Habib",id:profile.badge8||0,photo:localStorage.getItem("picture8")};
 const photo=form8.id===6&&form8.photo&&form8.photo.startsWith("data:image/jpeg;base64,");
 return head("Profile")+'<div>'+(photo?'<img class="crest" src="'+form8.photo+'">':profileFace10(form8.id))+'<p>'+(photo?"Your photo":"Your avatar")+'</p></div>'+
 '<label>Your name<input id="display8" maxlength="18" value="'+clean(form8.name)+'"></label><div>Choose an avatar</div><div class="icons8">'+
 avatars10()+'</div>'+
 '<input hidden type="file" accept="image/*" id="upload8">'+B("photo8","Upload your photo","trim")+B("save8","Save profile","green trim big8")+row(B("options","Settings"),B("history","History"),B("feedback","Feedback"));
}
function overlay8(){
 const flip=game.side==="local"&&game.players[1].side===game.state.turn;
 return '<div inert aria-hidden="true" class="frozen8">'+field8()+'</div><section class="modal8'+(flip?' north':'')+'">'+
 (screenName==="hint"?'<div class="bulb">💡</div><h2>Need a hint?</h2><p>Watch a 6-second Future Wala message. One free hint per side in each match.</p>'+B("showTip","▶ Watch and get hint","green"):
 '<h2>Future Wala</h2><p>Technology · E-commerce · AI</p><progress max="6" value="'+(6-seconds)+'"></progress><h2>'+seconds+'</h2>')+B("resume","Cancel")+'</section>';
}
render=function(){
 app.className=screenName+" theme"+profile.theme;
 let v;
 switch(screenName){
 case "stats":v=stats10();break;case "chest":v=daily10();break;case "replay":app.classList.add("match");v=film10();break;case "privacy":v=head("Privacy","options")+'<section class="card10">Azmari by Future Wala<p>Profile, chosen photo, local player ID, match history, replays, settings, feedback drafts and rewards stay on this device. Reminders are optional.</p><p>Clearing app storage or uninstalling deletes local progress. We run no analytics, cloud accounts or advertising SDK.</p><p>Feedback drafts stay local in this public web snapshot. No external messaging contact is configured.</p></section>'+B("feedback","Contact Future Wala");break;case "splash":v=splash9();break;
 case "history":v=history9();break;
 
 case "boards":v=store10();break;
 case "countdown":v=count9();break;
 case "home":v=home10();break;
 case "campaign":v=levels8();break;
 case "ranges":v=head("Levels","campaign")+Array.from({length:10},(_,i)=>B("band"+i,(i*5+1)+" – "+(i*5+5),page8===i?"green":"")).join("");break;
 case "habib":v=ribbon("Play with Habib")+'<div class="habib8"><b>◡</b></div><h2>How strong should Habib be?</h2>'+levels.map((l,i)=>B("ai8"+i,pair(l+" "+"★".repeat(i+1),["Relaxed game, good for learning","Habib looks at your replies","Habib thinks several moves ahead"][i])+'<br>Win '+coin+' '+reward(i),["green","amber","red"][i])).join("")+B("home","Back");break;
 case "setup":v=setup8();break;
 case "hint":case "sponsor":app.classList.add("match");v=overlay8();break;
 case "match":v=field8();break;
 case "profile":v=profile8()+account10();break;
 case "options":v=head("Settings","profile")+'<h3>'+profile.coins+' coins · '+profile.wins+' wins / '+profile.games+' matches</h3><p>Win a solo match to earn a diamond.</p>'+B("sound",profile.muted?"Sound off":"Sound on")+'<label>Effects volume<input type="range" min="0" max="100" value="'+Math.round(volume8()*100)+'" id="vol8"></label>'+dailyControl()+B("privacy","Privacy")+B("home","Home","green");break;
 case "rules":v=rules8();break;
 case "leave":v=head("Leave match?","resume")+'<p>Your position will be saved on this phone.</p>'+B("home","Save & exit","green")+B("resume","Keep playing");break;
 case "result":v=result8()+offer10();if(game.end!=="Draw"&&(game.side==="local"||game.side===game.end))app.classList.add("victory");break;
 default:oldRender();if(screenName==="boards")app.insertAdjacentHTML("beforeend",nav());return;
 }
 app.innerHTML=v;
};
refreshDaily=function(){if(screenName==="options")render()};
start=function(){
 const p=side!=="local"&&rival>=50;
 oldStart();game.practice=p;if(p)game.campaign=false;save();
};
goBack=function(){
 if(screenName==="replay"){close10();return true}if(screenName==="splash")return false;
 if(screenName==="leave"){resume();return true}
 if(screenName==="options"){visit("profile");return true}
 return oldBack();
};
app.onclick=e=>{
 const b=e.target.closest("button");if(!b||b.closest(".frozen8"))return;
 const id=b.dataset.action;
 if(!id)return screenName==="match"?oldClick(e):undefined;
 if(handle10(id))return;
 if(id!=="sound")click8();

 if(id==="profile")form8=null;
 if(id==="campaign"){page8=Math.floor(current()/5);practice=false}
 if(id==="next")practice=false;
 if(id==="direct"){practice=false;return selectFight(current())}
 if(id.startsWith("fight"))practice=false;
 if(id.startsWith("ai8")){practice=true;level=+id.slice(3);rival=50+level;if(side==="local")side="Army";return visit("setup")}
 if(id==="prev8"||id==="next8"){page8=(page8+(id==="prev8"?9:1))%10;return render()}
 if(id.startsWith("band")){page8=+id.slice(4);return visit("campaign")}
 if(id==="lang8"){urdu=!urdu;return render()}
 if(/^pic(0|[7-9]|1[012])$/.test(id)&&(+id.slice(3)-7)*10<=profile.done){form8.id=+id.slice(3);return render()}
 if(id==="photo8")return document.getElementById("upload8").click();
 if(id==="save8"){
  profile.display=form8.name.trim()||"Habib";profile.badge8=form8.id;
  if(form8.id===6)localStorage.setItem("picture8",form8.photo);else localStorage.removeItem("picture8");
  save();form8=null;return visit("home");
 }
 if((id==="rematch"||id==="restart")&&game&&game.practice&&screenName!=="replace"){
    side=game.side;level=game.level;rival=game.rival;return id==="restart"?visit("replace"):start();
 }
 if(id==="rematch"&&screenName==="replace"&&rival>=50)return start();
 return oldClick(e);
};
document.addEventListener("input",e=>{
 if(e.target.id==="display8")form8.name=e.target.value;
 if(e.target.id==="vol8"){profile.volume8=+e.target.value;mix8();save()}
});
document.addEventListener("change",e=>{
 if(e.target.id!=="upload8"||!e.target.files.length)return;
 const img=new Image(),url=URL.createObjectURL(e.target.files[0]);
 img.onload=()=>{
  const c=document.createElement("canvas");c.width=c.height=192;
  const w=img.width,h=img.height,d=Math.min(w,h);
  c.getContext("2d").drawImage(img,(w-d)/2,(h-d)/2,d,d,0,0,192,192);
  URL.revokeObjectURL(url);
  if(screenName==="profile"){form8.photo=c.toDataURL("image/jpeg",.84);form8.id=6;render()}
 };
 img.onerror=()=>{URL.revokeObjectURL(url);alert("Please choose a different photo.")};img.src=url;
});

