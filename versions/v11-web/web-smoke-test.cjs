const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const store=new Map(), app={innerHTML:'',className:'',classList:{add(){},toggle(){}},querySelectorAll(){return[]},insertAdjacentHTML(_,html){this.innerHTML+=html}};
const ctx=vm.createContext({console,Math,Date,setTimeout(){return 1},clearTimeout(){},matchMedia(){return {matches:true}},document:{hidden:false,getElementById(){return app},addEventListener(){}},localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}});
ctx.window=ctx;
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
for(const [,script] of read('index.html').matchAll(/<script src="([^"]+)"/g))vm.runInContext(read(script),ctx,{filename:script});
assert(app.innerHTML.includes('Start playing'));
const r=vm.runInContext(`
visit("home");
let home=app.innerHTML.includes('data-action="direct"')||app.innerHTML.includes('data-action="resume"');
let s=opening(),m=moves(s),choices=[0,1,2].map(l=>choose(s,l));
let tested={home,army:s.cells.filter(x=>x>0).reduce((a,b)=>a+b,0),lions:s.lions.length,center:m.every(x=>x.to!==12),perimeter:perimeter11.length,valid:choices.every(c=>m.some(q=>q.from===c.from&&q.to===c.to&&q.over===c.over)),captureWin:winner({...s,captures:13}),themeCount:themes.length,animalCount:[names10[0].length,names10[1].length],startSide:s.turn};
visit("feedback");tested.feedback=app.innerHTML.includes("External feedback links are not configured");
visit("privacy");tested.privacy=app.innerHTML.includes("No external messaging contact is configured");
shop10(2,0);tested.store=app.innerHTML.includes("Boards");
tested`,ctx);
assert(r.home);assert.equal(r.army,20);assert.equal(r.lions,2);assert(r.center);assert.equal(r.perimeter,48);assert(r.valid);assert.equal(r.captureWin,'Azmari');assert.equal(r.themeCount,17);assert.deepEqual(Array.from(r.animalCount),[17,16]);assert.equal(r.startSide,'Azmari');assert(r.feedback);assert(r.privacy);assert(r.store);
console.log('PASS: entry scripts, splash/home, opening/turn, centre restriction, perimeter pairs, legal AI choices, capture win, collection sizes, feedback/privacy and shop rendering.');
