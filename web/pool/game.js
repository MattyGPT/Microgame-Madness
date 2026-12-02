'use strict';
(()=>{
 const $=id=>document.getElementById(id),canvas=$('table'),ctx=canvas.getContext('2d'),{Table,W,H,R,pockets,opponents,submodeCount}=PoolModel;
 let game=new Table(),active=false,paused=false,angle=0,drag=null,last=0,effects=[],audio,muted=false,notes=0,clock=0,record=null,botWait=0,cloudRun=null,calloutTimer=null;
 const colors=['#fff4dc','#f8c63c','#5f8bef','#e85769','#9b71cd','#f29a47','#58c7aa','#ba536a','#202c3c','#e8c854','#759ef1','#e77c83','#b491db','#eab871','#70cbbb','#bc7988'];
 const trophy=CrownPacks.art({crown:'pool'});
 $('trophy').innerHTML=trophy;
 let records=[];try{records=JSON.parse(localStorage.getItem('microgame.penguin-pool.matches')||'[]').filter(r=>Number.isFinite(r.score)).slice(0,5);}catch{}
 function showRecords(){$('records').replaceChildren(...records.map((r,i)=>{const li=document.createElement('li');li.textContent=(i===0?'♛ ':'')+(r.score?'WIN':'LOSS')+' · '+r.shots+' shots';return li;}));}showRecords();
 const ladderKey='microgame.penguin-pool.ladder.v1';
 let cleared=0;
 function readLadder(){
  try{
   const stored=localStorage.getItem(ladderKey);
   const count=stored===null?(records.some(r=>r.score===1)?1:0):Number(stored);
   if(Number.isInteger(count)&&count>=0&&count<=opponents.length)cleared=Math.max(cleared,count);
   if(stored===null&&cleared)localStorage.setItem(ladderKey,String(cleared));
  }catch{}
 }
 function highestOpponent(){return Math.min(cleared,opponents.length-1);}
 function fillOpponents(select,selected){
  select.replaceChildren(...opponents.map((bot,index)=>{
   const option=new Option((index+1)+'. '+bot.name+' · '+bot.species+(index>cleared?' · locked':''),String(index));
   option.disabled=index>cleared;return option;
  }));
  select.value=String(Math.min(selected,highestOpponent()));
 }
 function showLadder(selected){
  fillOpponents($('opponent'),selected);
  $('ladder-progress').textContent=cleared+' / '+opponents.length+' opponents beaten';
 }
 for(const id of ['submode','new-submode']){
  for(let level=1;level<=submodeCount;level++){
   const label=level===1?' · Easiest':level===submodeCount?' · Hardest':'';
   $(id).add(new Option('Level '+level+label,String(level)));
  }
 }
 $('opponent').onchange=()=>{$('submode').value='1';};
 $('new-opponent').onchange=()=>{$('new-submode').value='1';};
 readLadder();showLadder(highestOpponent());
 window.addEventListener('storage',e=>{if(e.key===ladderKey){readLadder();showLadder(Number($('opponent').value));}});
 function sound(note,duration=.12,volume=.1,delay=0){if(!audio||muted)return;const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=440*2**((note-69)/12);g.gain.setValueAtTime(volume,audio.currentTime+delay);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+delay+duration);o.connect(g);g.connect(audio.destination);if(record?.audio)g.connect(record.audio);o.start(audio.currentTime+delay);o.stop(audio.currentTime+delay+duration);o.onended=()=>{o.disconnect();g.disconnect();};}

 function clearCallout(){clearTimeout(calloutTimer);$('pool-callout').hidden=true;}
 function callout(title,detail,kind='pot'){
  const el=$('pool-callout');clearCallout();el.dataset.kind=kind;el.querySelector('strong').textContent=title;el.querySelector('span').textContent=detail;
  el.hidden=false;el.style.animation='none';void el.offsetWidth;el.style.animation='';
  const notes=kind==='foul'?[52,47,40]:kind==='win'?[72,79,84,88]:kind==='time'?[64,57]:[79,84,88];
  notes.forEach((note,i)=>sound(note,.19,kind==='foul'?.09:.075,i*.075));
  calloutTimer=setTimeout(()=>{el.hidden=true;},1500);
 }
 function enableAudio(){
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)return;
  audio ||= new Audio();
  audio.resume().catch(()=>{});
 }
 function start(mode='bot',opponent=Number($('opponent').value),submode=Number($('submode').value)){readLadder();const level=Number.isInteger(opponent)&&opponent>=0&&opponent<=highestOpponent()?opponent:0;drag=null;clearCallout();enableAudio();game=new Table(mode,level,submode);$('opponents').hidden=true;botWait=0;cloudRun=game.mode==='bot'?globalThis.PoolProgress?.begin():null;active=true;paused=false;effects=[];angle=0;$('cover').hidden=true;$('pause').textContent='Pause';$('status').textContent=game.practice?'Solo practice · no bot, no timer.':game.mode==='local'?'Player 1 breaks. Share this device with Player 2. Local matches do not rank.':game.playerName(1)+' · Difficulty '+game.submode+'/'+submodeCount+'. You break.';}
 function finish(){active=false;const won=game.winner===0;
  readLadder();
  const advanced=game.mode==='bot'&&won&&game.opponent===cleared;
  if(advanced){cleared++;try{localStorage.setItem(ladderKey,String(cleared));}catch{}}
  showLadder(advanced?highestOpponent():game.opponent);
  $('submode').value=String(advanced&&game.opponent!==highestOpponent()?1:game.submode);
  $('opponents').hidden=game.mode!=='bot';
  const unlock=advanced?(cleared===opponents.length?'All opponents beaten!':opponents[cleared].name+' unlocked!'):'';
  callout(game.time>=600&&!game.practice?'TIME’S UP!':game.practice?'TABLE CLEARED!':game.winner===null?'DRAW!':game.mode==='local'?'PLAYER '+(game.winner+1)+' WINS!':won?'RACK WON!':'RACK LOST!',game.message,game.time>=600&&!game.practice?'time':game.practice||won||game.mode==='local'?'win':'foul');$('cover').hidden=false;$('cover').innerHTML='<p class="eyebrow">RACK COMPLETE</p><h2>'+(game.practice?'Practice complete!':game.winner===null?'A frosty draw!':game.playerName(game.winner)+' wins! 🐧')+'</h2><p>'+game.message+'</p><p>'+game.shots+' shots · '+game.scratches+' scratches</p>'+(unlock?'<p><strong>'+unlock+'</strong></p>':'')+'<button id="again">'+(game.mode==='bot'?'Play selected opponent':'Rack the ice again ↗')+'</button>';$('again').onclick=()=>start(game.mode);if(game.mode==='bot'){records.unshift({score:won?1:0,shots:game.shots});records=records.slice(0,5);try{localStorage.setItem('microgame.penguin-pool.matches',JSON.stringify(records));}catch{}showRecords();globalThis.PoolProgress?.finish(cloudRun,won);}}
 const humanTurn=()=>game.mode!=='bot'||game.turn===0;
 function performShot(shot){if(!active||paused||!humanTurn()||shot.turn!==game.turn)return;if(game.shoot(shot.angle,shot.power,Number($('call-ball').value),Number($('call-pocket').value))){$('status').textContent='Watch the angles…';sound(48,.08,.18);}}
 function shoot(power=+$('power').value/100){if(!active||paused||!humanTurn()||game.moving||game.ballInHand)return;calls();performShot({angle,power,turn:game.turn});}
 function botShot(){
  if(game.ballInHand){
   if(game.placeBotCue())$('status').textContent='Ball in hand · '+game.playerName(1)+' lines up a shot.';
   return;
  }
  game.takeBotShot();
 }
 function calls(){const legal=game.legalBalls(),values=[...$('call-ball').options].map(o=>Number(o.value));if(legal.join()!==values.join()){const old=+$('call-ball').value;$('call-ball').replaceChildren(...legal.map(id=>{const option=document.createElement('option');option.value=id;option.textContent='Ball '+id;return option;}));if(legal.includes(old))$('call-ball').value=old;}$('turn').textContent=game.playerName(game.turn)+' · '+(game.groups[game.turn]||'open table');}
 function pause(){if(!active||$('confirm').open)return;drag=null;paused=!paused;$('pause').textContent=paused?'Resume':'Pause';$('status').textContent=paused?'Table paused.':'Aim your next shot.';}
 $('start').onclick=()=>start();$('practice').onclick=()=>start('practice');$('local-play').onclick=()=>start('local');$('shoot').onclick=()=>shoot();$('pause').onclick=pause;
 let wasPaused=false;
 $('mode').onchange=()=>{$('new-opponent-field').hidden=$('mode').value!=='bot';};
 $('new').onclick=()=>{
  drag=null;wasPaused=paused;paused=true;
  $('confirm').querySelector('p').textContent=active?'Your current table is paused. Starting over discards this score.':'Choose how to play your next rack.';
  $('cancel').textContent=active?'Keep playing':'Cancel';
  $('mode').value=game.mode;$('mode').onchange();fillOpponents($('new-opponent'),active&&game.mode==='bot'?game.opponent:Number($('opponent').value));
  $('new-submode').value=active&&game.mode==='bot'?String(game.submode):$('submode').value;
  $('confirm').showModal();
 };
 $('cancel').onclick=()=>$('confirm').close();$('restart').onclick=()=>{wasPaused=false;$('confirm').close();start($('mode').value,Number($('new-opponent').value),Number($('new-submode').value));};
 $('confirm').addEventListener('close',()=>{paused=wasPaused;});
 $('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.querySelector('main').requestFullscreen();}catch{$('status').textContent='Full screen is unavailable in this browser. Rotate your phone for a wider table.';}};
 $('sound').onclick=()=>{enableAudio();muted=!muted;$('sound').textContent=muted?'♫ Sound off':'♫ Sound on';};
 function point(e){const b=canvas.getBoundingClientRect();return{x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height};}
 canvas.onpointerdown=e=>{canvas.focus({preventScroll:true});if(drag||!active||paused||!humanTurn()||game.moving)return;const pos=point(e);if(game.ballInHand){game.placeCue(pos.x,pos.y);$('status').textContent=game.ballInHand?'Choose clear ice for the cue ball.':'Cue ball placed. Aim your shot.';return;}if(!game.cue)return;e.preventDefault();if(Math.hypot(pos.x-game.cue.x,pos.y-game.cue.y)>25)angle=Math.atan2(pos.y-game.cue.y,pos.x-game.cue.x);drag={...pos,angle,id:e.pointerId};canvas.setPointerCapture(e.pointerId);};
 canvas.onpointermove=e=>{if(!active||paused||!humanTurn()||game.moving||!game.cue)return;const pos=point(e);if(drag&&drag.id===e.pointerId){const pull=(drag.x-pos.x)*Math.cos(drag.angle)+(drag.y-pos.y)*Math.sin(drag.angle);$('power').value=Math.max(10,Math.min(100,10+pull/2));angle=drag.angle;$('status').textContent='Power '+$('power').value+'% · release to shoot';}else if(e.pointerType==='mouse')angle=Math.atan2(pos.y-game.cue.y,pos.x-game.cue.x);};
 canvas.onpointerup=e=>{if(drag?.id===e.pointerId){drag=null;shoot();}};canvas.onpointercancel=e=>{if(drag?.id===e.pointerId)drag=null;};window.addEventListener('blur',()=>drag=null);
 document.addEventListener('keydown',e=>{if(e.target.matches('input,button,select')||$('confirm').open)return;if(['ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();if(e.key==='ArrowLeft')angle-=.035;if(e.key==='ArrowRight')angle+=.035;if(e.key===' ')shoot();if(e.key.toLowerCase()==='p')pause();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&active&&!paused)pause();});
 function ball(b){ctx.save();ctx.translate(b.x,b.y);ctx.shadowColor='#001b26aa';ctx.shadowBlur=8;ctx.shadowOffsetY=5;const g=ctx.createRadialGradient(-4,-5,1,0,0,15);g.addColorStop(0,'#fff');g.addColorStop(.25,'#d8f7ff');g.addColorStop(.48,colors[b.id]);g.addColorStop(1,b.id===0?'#a6baba':'#172531');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.strokeStyle='#ecffffa0';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-8,-4);ctx.lineTo(-2,-8);ctx.lineTo(5,-2);ctx.lineTo(9,0);ctx.stroke();if(b.id>8){ctx.strokeStyle='#f7eee2';ctx.lineWidth=6;ctx.beginPath();ctx.arc(0,0,8,0,Math.PI*2);ctx.stroke();}if(b.id){ctx.fillStyle='#f8f0dd';ctx.beginPath();ctx.arc(0,0,5.5,0,Math.PI*2);ctx.fill();ctx.fillStyle='#172531';ctx.font='bold 7px sans-serif';ctx.textAlign='center';ctx.fillText(b.id,0,2.5);}ctx.restore();}
 function draw(){ctx.clearRect(0,0,W,H);const wood=ctx.createLinearGradient(0,0,W,H);wood.addColorStop(0,'#dbf7ff');wood.addColorStop(.5,'#5588b0');wood.addColorStop(1,'#c4efff');ctx.fillStyle=wood;ctx.fillRect(0,0,W,H);ctx.strokeStyle='#e8ffffaa';ctx.lineWidth=2;ctx.strokeRect(8,8,984,534);const felt=ctx.createRadialGradient(450,240,20,500,275,560);felt.addColorStop(0,'#7ccddd');felt.addColorStop(1,'#275b86');ctx.fillStyle=felt;ctx.fillRect(27,27,946,496);ctx.strokeStyle='#b4f3ff';ctx.lineWidth=10;ctx.strokeRect(29,29,942,492);
 ctx.globalAlpha=.12;ctx.strokeStyle='#b4e1bc';ctx.lineWidth=.5;for(let y=39;y<520;y+=5){ctx.beginPath();ctx.moveTo(40,y);ctx.lineTo(960,y);ctx.stroke();}ctx.globalAlpha=1;
 for(const [x,y]of pockets){ctx.fillStyle='#d0f6ff';ctx.beginPath();ctx.arc(x,y,27,0,Math.PI*2);ctx.fill();ctx.fillStyle='#08141c';ctx.beginPath();ctx.arc(x,y,23,0,Math.PI*2);ctx.fill();}
 for(let i=1;i<8;i++)for(const y of[13,537]){ctx.fillStyle='#f4ffff';ctx.beginPath();ctx.arc(125*i,y,2.5,0,7);ctx.fill();}
 ctx.fillStyle='#e2e0b51c';ctx.font='bold 35px Georgia';ctx.textAlign='center';ctx.fillText('PENGUIN POOL',500,280);
 if(active&&!paused&&humanTurn()&&!game.moving&&!game.ballInHand&&game.cue){const b=game.cue;ctx.save();ctx.strokeStyle='#f5efcf99';ctx.setLineDash([7,8]);ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(b.x,b.y);const nx=Math.cos(angle),ny=Math.sin(angle);let distance=700,ghost=false;
 for(const other of game.balls){if(!other.id)continue;const dx=other.x-b.x,dy=other.y-b.y,along=dx*nx+dy*ny,side=dx*ny-dy*nx;if(along>0&&Math.abs(side)<24){const contact=along-Math.sqrt(576-side*side);if(contact>0&&contact<distance){distance=contact;ghost=true;}}}
 for(const wall of [nx>0?(W-39-b.x)/nx:nx<0?(39-b.x)/nx:Infinity,ny>0?(H-39-b.y)/ny:ny<0?(39-b.y)/ny:Infinity])if(wall>0&&wall<distance){distance=wall;ghost=false;}
 ctx.lineTo(b.x+nx*distance,b.y+ny*distance);ctx.stroke();ctx.setLineDash([]);if(ghost){ctx.beginPath();ctx.arc(b.x+nx*distance,b.y+ny*distance,R,0,Math.PI*2);ctx.stroke();}const pull=25+(+$('power').value)*.3;ctx.lineWidth=6;ctx.strokeStyle='#d6ab70';ctx.beginPath();ctx.moveTo(b.x-Math.cos(angle)*pull,b.y-Math.sin(angle)*pull);ctx.lineTo(b.x-Math.cos(angle)*(pull+150),b.y-Math.sin(angle)*(pull+150));ctx.stroke();ctx.restore();}
 game.balls.forEach(ball);
 for(const p of effects){ctx.globalAlpha=Math.min(1,p.life);ctx.fillStyle='#ffe9a8';ctx.font='bold 22px sans-serif';ctx.fillText(p.text,p.x,p.y);ctx.globalAlpha=1;}
 if(paused){ctx.fillStyle='#061e2a99';ctx.fillRect(0,0,W,H);ctx.fillStyle='#fff0c9';ctx.font='32px Georgia';ctx.fillText('TABLE PAUSED',500,275);}
 if(record){record.ctx.drawImage(canvas,0,0,1000,550);record.ctx.fillStyle='#091f29';record.ctx.fillRect(0,550,1000,100);record.ctx.fillStyle='#ebc78a';record.ctx.font='bold 24px sans-serif';record.ctx.textAlign='left';record.ctx.fillText('PENGUIN POOL  /  MMU1.5',30,588);record.ctx.font='18px sans-serif';record.ctx.fillStyle='#e8f0e5';record.ctx.fillText(record.caption||'Pool · Aim, bank, pocket. Repeat.',30,622);record.ctx.textAlign='right';record.ctx.fillText(game.score+' PTS',970,622);}
 }
 function frame(ts){const dt=last?Math.min(.04,(ts-last)/1000):0;last=ts;if(active&&!paused){game.tick(dt);if(game.mode==='bot'&&game.turn===1&&!game.moving&&!game.shot&&!game.over){botWait+=dt;if(botWait>1){botWait=0;botShot();}}else botWait=0;clock+=dt;if(clock>.25){clock=0;const scale=[60,64,67,71,69,67,64,62];sound(scale[notes++%8],.28,.035);if(notes%4===0)sound(36+[0,5,7,5][Math.floor(notes/8)%4],.7,.05);}const events=game.events.splice(0);for(const e of events){if(e.type==='hit')sound(75,.035,.04);if(e.type==='pot'){effects.push({x:e.x,y:e.y,text:'Ball '+e.id,life:1.4});$('status').textContent='Ball '+e.id+' pocketed.';}if(e.type==='turn')$('status').textContent=game.message;if(e.type==='scratch')$('status').textContent=game.practice?'Scratch · place the cue ball back on the ice.':'Scratch · opponent receives ball in hand.';}
 const foul=events.find(e=>e.type==='foul'),scratch=events.some(e=>e.type==='scratch'),pots=events.filter(e=>e.type==='pot');
 if(foul)callout('FOUL!',foul.reason+' · '+game.playerName(foul.player),'foul');
 else if(scratch)callout(game.practice?'SCRATCH!':'FOUL!','Cue ball pocketed · '+game.playerName(events.find(e=>e.type==='scratch').player??game.turn),'foul');
 else if(pots.length)callout(pots.length>1?pots.length+' BALLS IN!':'BALL IN!',game.playerName(pots[0].player??game.turn)+' · '+pots.map(e=>'Ball '+e.id).join(' + '));
 effects.forEach(p=>{p.life-=dt;p.y-=dt*15;});effects=effects.filter(p=>p.life>0);if(game.over)finish();}
 calls();$('score').textContent=game.groups[0]||'Open';$('shots').textContent=game.shots;$('potted').textContent=(15-game.balls.filter(b=>b.id).length)+' / 15';const t=game.practice?game.time:Math.max(0,600-game.time);$('time').textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');$('shoot').disabled=!active||paused||game.moving||!humanTurn()||game.ballInHand;draw();requestAnimationFrame(frame);}
 globalThis.Pool={start,get game(){return game;},get paused(){return paused;},shoot(a,p){angle=a;shoot(p);},trophy,
 beginCapture(){enableAudio();const c=document.createElement('canvas');c.width=1000;c.height=650;record={canvas:c,ctx:c.getContext('2d'),audio:audio?.createMediaStreamDestination?.()};const stream=c.captureStream(30);record.audio?.stream.getAudioTracks().forEach(t=>stream.addTrack(t));return stream;},caption(text){if(record)record.caption=text;},endCapture(){record=null;}};
 requestAnimationFrame(frame);
})();
