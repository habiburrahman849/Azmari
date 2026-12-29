let soundContext;
function enableAudio(){
    if(profile.muted || !window.AudioContext) return;
    try {
        soundContext = soundContext || new AudioContext();
        if(soundContext.state==="suspended") soundContext.resume().catch(()=>{});
    } catch { soundContext = null; }
}
function note(hz,endHz,delay,duration,volume,wave="sine"){
    if(profile.muted || !soundContext || document.hidden) return;
    const start=soundContext.currentTime+delay;
    const tone=soundContext.createOscillator();
    const gain=soundContext.createGain();
    tone.type=wave;
    tone.frequency.setValueAtTime(hz,start);
    tone.frequency.exponentialRampToValueAtTime(endHz,start+duration);
    gain.gain.setValueAtTime(0,start);
    gain.gain.linearRampToValueAtTime(volume,start+.004);
    gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
    tone.connect(gain).connect(effectsBus());
    tone.start(start);
    tone.stop(start+duration);
}
let bus;
function effectsBus(){
    if(!bus){
        bus=soundContext.createGain();
        bus.connect(soundContext.destination);
    }
    bus.gain.value=profile.muted?0:(profile.volume8==null ? .8 : profile.volume8/100);
    return bus;
}
function hush(){
    if(bus){bus.disconnect();bus=null;}
}
function swish(from,to,delay,duration,volume){
    if(profile.muted || !soundContext || document.hidden)return;
    const ctx=soundContext,t=ctx.currentTime+delay;
    const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate);
    const samples=buffer.getChannelData(0);
    for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
    const noise=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
    noise.buffer=buffer;
    filter.type="bandpass";
    filter.frequency.setValueAtTime(from,t);
    filter.frequency.exponentialRampToValueAtTime(to,t+duration);
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(volume,t+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
    noise.connect(filter).connect(gain).connect(effectsBus());
    noise.start(t);
}
function bells(notes,delay=.1){
    notes.forEach((f,i)=>{
        note(f,f,delay+i*.105,.46,.092);
        note(f*2.01,f*2,delay+i*.105,.16,.025);
    });
}
function soundMove(move){
    voice10(game.state.turn==='Army'?1:0);
    if(move.over!==undefined){
        swish(410,3500,0,.23,.34);
        note(240,58,.17,.32,.28,"triangle");
        swish(2100,180,.18,.18,.42);
        bells([659,988,1318],.23);
    } else if(game.state.turn==="Army"){
        for(const t of [0,.13]){
            note(290,87,t,.17,.23,"triangle");
            swish(2900,400,t,.115,.22);
            note(1270,940,t+.01,.08,.045);
        }
    } else {
        swish(340,1200,0,.29,.31);
        note(177,69,0,.33,.17,"triangle");
        note(152,64,.02,.37,.06,"sawtooth");
        note(480,142,.21,.14,.12);
    }
}
document.addEventListener("visibilitychange",()=>{if(document.hidden)hush()});
function animateMove(move){
    const points=app.querySelectorAll(".point");
    const token=points[move.to].querySelector("i");
    if(!token.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dx=points[move.from].offsetLeft-points[move.to].offsetLeft;
    const dy=points[move.from].offsetTop-points[move.to].offsetTop;
    token.animate([
        {transform:"translate("+dx+"px,"+dy+"px)"},
        {transform:"translate("+dx/2+"px,"+(dy/2-12)+"px) scale(1.15)"},
        {transform:"translate(0,0)"}
    ],{duration:260,easing:"ease-out"});
    if(move.over!==undefined) points[move.over].classList.add("captured");
}
