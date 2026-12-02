const {test}=require('node:test'),assert=require('node:assert/strict'),{Table}=require('./model');
function shot(t,{first=1,pots=[],rail=true,callBall=1,callPocket=0,br=false}={}){t.shot={player:t.turn,first,pots,rail,rails:new Set([1,2,3,4]),callBall,callPocket,break:br,legal:t.legalBalls()};t.resolveShot();}
test('rack puts 8 in center and opposite groups in rear corners',()=>{const t=new Table();assert.equal(t.balls[5].id,8);assert.notEqual(t.group(t.balls[11].id),t.group(t.balls[15].id));assert.ok(t.shoot(0,.7));assert.equal(t.shoot(0,1),false);});
test('legal called pocket assigns groups; missed call passes turn with no bonus',()=>{const t=new Table();shot(t,{pots:[{id:1,pocket:0}]});assert.equal(t.groups[0],'solids');assert.equal(t.turn,0);assert.equal(t.score,0);shot(t,{pots:[{id:2,pocket:1}],callBall:2});assert.equal(t.turn,1);assert.equal(t.score,0);});
test('scratch, wrong first contact and no rail award ball in hand',()=>{for(const options of[{pots:[{id:0,pocket:0}]},{first:9},{rail:false}]){const t=new Table();t.groups=['solids','stripes'];shot(t,options);assert.equal(t.turn,1);assert.equal(t.ballInHand,true);assert.equal(t.placeCue(690,275),false);assert.equal(t.placeCue(200,200),true);}});
test('early, wrong-pocket and scratched 8 lose; legal last 8 wins',()=>{for(const kind of['early','wrong','scratch','legal']){const t=new Table();t.groups=['solids','stripes'];if(kind!=='early')t.balls=t.balls.filter(b=>!t.group(b.id)||t.group(b.id)==='stripes');shot(t,{first:8,callBall:8,pots:[{id:8,pocket:kind==='wrong'?1:0},...(kind==='scratch'?[{id:0,pocket:0}]:[])]});assert.equal(t.over,true);assert.equal(t.winner,kind==='legal'?0:1);assert.equal(t.score,kind==='legal'?1:0);}});
test('break keeps table open and spots 8 instead of awarding win',()=>{const t=new Table();t.balls=t.balls.filter(b=>b.id!==8);shot(t,{br:true,pots:[{id:8,pocket:0},{id:1,pocket:0}]});assert.equal(t.over,false);assert.equal(t.groups[0],null);assert.equal(t.balls.filter(b=>b.id===8).length,1);});
test('ten-minute timer ends ranked match but not practice',()=>{for(const practice of[false,true]){const t=new Table(practice);t.time=599.99;t.tick(.02);assert.equal(t.over,!practice);}});
test('rolling and collisions dissipate energy and stay finite',()=>{const t=new Table(true);t.shoot(0,1);let prior=t.balls.reduce((s,b)=>s+b.vx*b.vx+b.vy*b.vy,0);for(let i=0;i<1500;i++){t.tick(1/120);const energy=t.balls.reduce((s,b)=>s+b.vx*b.vx+b.vy*b.vy,0);assert.ok(energy<=prior+1e-6);assert.ok(t.balls.every(b=>Number.isFinite(b.x)&&Number.isFinite(b.y)));prior=energy;}assert.equal(t.moving,false);});
test('equal-mass head-on collision transfers motion without adding energy',()=>{const t=new Table(true);t.balls=[{id:0,x:300,y:275,vx:400,vy:0},{id:1,x:324,y:275,vx:0,vy:0},{id:8,x:850,y:350,vx:0,vy:0}];t.tick(.01);assert.ok(t.balls[1].vx>350);assert.ok(t.cue.vx<30);});
test('normal turns preserve the cue; only ball in hand permits bot placement',()=>{const t=new Table();const before=[t.cue.x,t.cue.y];shot(t);assert.equal(t.turn,1);assert.deepEqual([t.cue.x,t.cue.y],before);assert.equal(t.placeBotCue(),false);t.ballInHand=true;assert.equal(t.placeBotCue(),true);assert.ok(t.balls.every(b=>!b.id||Math.hypot(b.x-t.cue.x,b.y-t.cue.y)>=26));t.balls=t.balls.filter(b=>b.id);t.ballInHand=true;assert.equal(t.placeBotCue(),true);assert.ok(t.cue);});
test('solo practice never passes control and local mode never places a bot cue',()=>{const t=new Table('practice');shot(t,{first:null,rail:false});assert.equal(t.turn,0);assert.equal(t.ballInHand,false);assert.equal(t.over,false);const local=new Table('local');local.turn=1;local.ballInHand=true;assert.equal(local.placeBotCue(),false);local.time=600;local.tick(.01);assert.equal(local.winner,null);});

test('bot chooses a clear straight shot behind a legal target',()=>{const t=new Table();t.turn=1;t.ballInHand=true;t.groups=['stripes','solids'];t.balls=[{id:0,x:100,y:400,vx:0,vy:0},{id:1,x:500,y:200,vx:0,vy:0},{id:9,x:800,y:300,vx:0,vy:0}];assert.equal(t.placeBotCue(),true);assert.equal(t.cue.x,500);assert.equal(t.cue.y,270);assert.equal(t.ballInHand,false);});
test('bot placement avoids occupied space and does not move a rolling cue',()=>{const t=new Table();t.turn=1;t.ballInHand=true;t.cue.vx=20;const before=[t.cue.x,t.cue.y];assert.equal(t.placeBotCue(),false);assert.deepEqual([t.cue.x,t.cue.y],before);t.cue.vx=0;assert.equal(t.placeBotCue(),true);assert.ok(t.cue.x>=40&&t.cue.x<=960&&t.cue.y>=40&&t.cue.y<=510);assert.ok(t.balls.every(b=>!b.id||Math.hypot(b.x-t.cue.x,b.y-t.cue.y)>=26));});

test('each successive opponent pots a long straight shot more consistently',()=>{
 const {opponents}=require('./model');
 let previous=-1;
 for(let level=0;level<opponents.length;level++){
  let potted=0;
  for(let attempt=0;attempt<30;attempt++){
   const table=new Table('bot',level);
   table.turn=1;table.breakShot=false;table.groups=['stripes','solids'];
   table.balls=[[0,500,460],[1,500,190],[8,760,50]].map(([id,x,y])=>({id,x,y,vx:0,vy:0}));
   assert.equal(table.takeBotShot(()=>attempt/29),true);
   for(let frame=0;frame<2000&&table.shot;frame++)table.tick(.02);
   if(table.events.some(event=>event.type==='pot'&&event.id===1))potted++;
  }
  assert.ok(potted>previous);previous=potted;
 }
});

test('all 100 bot difficulties progressively tighten aim and shot power',()=>{
 const {opponents,submodeCount}=require('./model');
 assert.equal(opponents.length*submodeCount,100);
 let previousAngle=Infinity,previousPower=Infinity;
 for(let opponent=0;opponent<opponents.length;opponent++){
  for(let level=1;level<=submodeCount;level++){
   const t=new Table('bot',opponent,level);
   t.turn=1;t.breakShot=false;t.groups=['stripes','solids'];
   t.balls=[[0,500,460],[1,500,190],[8,760,50]].map(([id,x,y])=>({id,x,y,vx:0,vy:0}));
   assert.equal(t.takeBotShot(()=>1),true);
   const angle=Math.abs(Math.atan2(t.cue.vx,-t.cue.vy)),speed=Math.hypot(t.cue.vx,t.cue.vy);
   assert.ok(angle<previousAngle&&speed<previousPower);
   previousAngle=angle;previousPower=speed;
  }
 }
});
