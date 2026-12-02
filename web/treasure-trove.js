'use strict';
const TreasureTrove=(()=>{
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function difficulty(round){
    // Keep the early progression, then grow the board more gradually without a cap.
    const count=round<16?3+Math.floor((round-1)/3):8+Math.floor(2*Math.log2(round/16));
    const seconds=round<=24?.92*Math.pow(.94,round-1):(.92*Math.pow(.94,23))/(1+.25*Math.log2(round/24));
    return {count,swaps:5+round*2,seconds};
  }
  class Round {
    constructor(round=1,random=Math.random){this.round=round;this.random=random;this.settings=difficulty(round);this.order=Array.from({length:this.settings.count},(_,i)=>i);this.target=Math.floor(random()*this.order.length);this.phase='reveal';this.age=0;this.step=0;this.move=null;this.picked=null;}
    plan(){
      const n=this.order.length,a=Math.floor(this.random()*n);let b=(a+1+Math.floor(this.random()*(n-1)))%n;
      const from=[...this.order],to=[...from];let type='Crossing swap';
      if(this.round>=9&&this.step%5===4){type='Double crossing';[to[a],to[b]]=[to[b],to[a]];const rest=from.map((_,i)=>i).filter(i=>i!==a&&i!==b);[to[rest[0]],to[rest[1]]]=[to[rest[1]],to[rest[0]]];}
      else if(this.round>=6&&this.step%4===2){type='Three-chest carousel';let d=(b+1)%n;while(d===a||d===b)d=(d+1)%n;[to[a],to[b],to[d]]=[from[d],from[a],from[b]];}
      else if(this.round>=3&&this.step%4===1){type='False swap';}
      else [to[a],to[b]]=[to[b],to[a]];
      this.move={from,to,a,b,type};this.age=0;this.phase='shuffle';
    }
    advance(dt){
      if(!['reveal','close','shuffle','settle'].includes(this.phase))return;
      this.age+=Math.min(.05,Math.max(0,dt));
      if(this.phase==='reveal'&&this.age>=1.7){this.phase='close';this.age=0;}
      else if(this.phase==='close'&&this.age>=.45)this.plan();
      else if(this.phase==='shuffle'){
        while(this.phase==='shuffle'&&this.age>=this.settings.seconds){
          const remaining=this.age-this.settings.seconds;this.order=this.move.to;this.step++;
          if(this.step>=this.settings.swaps){this.phase='settle';this.move=null;}else this.plan();
          this.age=remaining;
        }
      }
      else if(this.phase==='settle'&&this.age>=.35){this.phase='choose';this.age=0;}
    }
    choose(slot){if(this.phase!=='choose'||!Number.isInteger(slot)||slot<0||slot>=this.order.length)return null;this.picked=this.order[slot];this.phase=this.picked===this.target?'won':'lost';return this.phase==='won';}
    positions(){
      const n=this.order.length,cols=Math.min(n,Math.max(4,Math.ceil(Math.sqrt(n*1.5)))),rows=Math.ceil(n/cols);
      const point=slot=>{const row=Math.floor(slot/cols),rowCount=Math.min(cols,n-row*cols);return {x:(slot%cols+1)/(rowCount+1),y:rows===1?.51:(row+1)/(rows+1)};};
      return Array.from({length:n},(_,id)=>{
        const slot=this.order.indexOf(id);let start=point(slot),end=start,progress=0,lift=0;
        if(this.phase==='shuffle'){
          const m=this.move;start=point(m.from.indexOf(id));end=point(m.to.indexOf(id));progress=clamp(this.age/this.settings.seconds,0,1);
          if(m.type==='False swap'&&(slot===m.a||slot===m.b)){end=point(slot===m.a?m.b:m.a);progress=Math.sin(progress*Math.PI)*.78;}
          const eased=(1-Math.cos(progress*Math.PI))/2;lift=Math.sin(progress*Math.PI)*(id%2?1:-1)*Math.min(.15,.45/(rows+1));
          if(start.x===end.x&&start.y===end.y)lift=0;
          return {id,slot,x:start.x+(end.x-start.x)*eased,y:start.y+(end.y-start.y)*eased+lift,lift};
        }
        return {id,slot,...start,lift};
      });
    }
  }
  // Material details share the same chest silhouette and lid animation on every board.
  const spectrum=['#ff8cac','#ffbb79','#fff29a','#a5ffc2','#88f4ff','#9bbdff','#c2a0ff','#f5abff'];
  const star='M0 -9L2 -2 9 0 2 2 0 9 -2 2 -9 0 -2 -2Z';
  const panels={
    hammered:'<g fill="#ffe1ae" stroke="#743b30" stroke-width="1.5" opacity=".7"><ellipse cx="42" cy="31" rx="5" ry="3"/><ellipse cx="53" cy="42" rx="6" ry="3"/><ellipse cx="72" cy="29" rx="6" ry="3"/><ellipse cx="78" cy="44" rx="4" ry="2"/></g>',
    glacier:'<path d="M26 48l19-26 9 17-14 12Zm27-9 15-18 12 21-18 8Z" fill="#e4fbff" opacity=".66"/><path d="m41 21 10 9-6 9 11 13m21-32-6 12 9 7" fill="none" stroke="#ebffff" stroke-width="2"/>',
    volcanic:'<path d="m42 18 9 10-5 7 11 8-5 10m-6-18-11 3m43-20-9 12 6 6-10 13m9-16 11 3" fill="none" stroke="#ff854e" stroke-width="3"/><path d="m42 18 9 10-5 7 11 8m20-23-8 10 6 6" fill="none" stroke="#ffeb9a"/>',
    nacre:'<g stroke="#255662" stroke-width="1.6"><path d="m36 29 14-9 8 11-12 12Z" fill="#a9edc8"/><path d="m50 20 17 0-9 11Z" fill="#c5b4e3"/><path d="m58 31 9-11 13 8-7 13Z" fill="#99dfeb"/><path d="m46 43 12-12 15 10-12 11Z" fill="#ecb6d6"/></g>',
    seraph:'<g fill="none" stroke="#917cae"><path d="m36 44 14-16 10 4 10-4 14 16M39 46l14-8 7 5 7-5 14 8"/><ellipse cx="60" cy="28" rx="15" ry="4" stroke="#fce69c" stroke-width="3"/></g>'
  };
  const inclusions={
    tiger:'<path d="m48 54 17-5 6 5-24 8Z" fill="#ffe7a1"/><path d="m50 62 19-5-7 10-9 3Z" fill="#986335"/>',
    frost:'<path d="m60 45-8 13 7 14 1-16 9 3Z" fill="#eeffff"/><path d="m48 59 12-3 7-6" fill="none" stroke="#79bfdc"/>',
    ember:'<path d="m60 47-6 12 6 12 7-10-5-1 3-8-6 5Z" fill="#ffe26f"/>',
    opal:'<path d="m47 58 14-12 5 5-13 12Z" fill="#cbb7ff"/><path d="m54 65 14-13 5 5-15 12Z" fill="#77efdc"/><path d="m59 70 12-12-7 15Z" fill="#ffb3d9"/>'
  };
  // Paired finishes use the same engraving on the lid and inside the cut stone.
  const engravings={
    tide:'M-12 -3Q-8 -8 -4 -3T4 -3T12 -3M-12 3Q-8 -2 -4 3T4 3T12 3',
    fern:'M-7 8Q-2 1 7 -8M-4 4Q-12 2 -9 -3Q-3 -1 -4 4ZM0 0Q1 -7 6 -8Q7 -3 0 0ZM0 0Q7 -1 10 2Q5 5 0 0Z',
    weave:'M-11 -6L4 7M-6 -8L10 6M-11 1L-4 7M-9 7L6 -7M0 7L11 -4',
    porcelain:'M-11 6Q-4 -2 8 -6M-6 1Q-8 -6 -3 -8M0 -3Q2 3 8 4M5 -5Q7 -1 11 -2',
    honeycomb:'M-9 -4L-5 -7 -1 -4V1L-5 4 -9 1ZM-1 -4L3 -7 7 -4V1L3 4 -1 1ZM-5 4V8M3 4V8',
    malachite:'M-12 5Q-7 -9 1 -4T12 -4M-11 8Q-6 -5 1 -1T12 -1M-8 9Q-4 -1 2 2T11 3',
    gear:'M-2 -5L0 -8 3 -7 3 -5 6 -3 9 -3 9 0 6 1 5 4 6 7 3 8 1 6 -2 6 -4 8 -7 6 -6 3 -7 1 -10 0 -9 -3 -6 -3 -4 -5ZM3 0A3 3 0 1 1 -3 0A3 3 0 1 1 3 0Z',
    feather:'M-9 7Q-10 -4 9 -8Q11 4 -9 7ZM-9 7L8 -7M-3 2V-3M1 -1L6 0',
    coral:'M0 8V-4M0 3L-7 -1 -9 -7M-7 -1L-11 0M0 0L6 -3 7 -8M6 -3L11 -5M0 -4L-3 -8',
    compass:'M0 -9L3 -2 10 0 3 2 0 9 -3 2 -10 0 -3 -2ZM-2 2L2 -2M-8 -6L-5 -4M8 6L5 4',
    ginkgo:'M0 7L-1 3Q-7 3 -11 -3Q-8 -8 -2 -8L0 -4 2 -8Q8 -7 11 -3Q6 3 1 3ZM0 3L-7 -4M1 3L7 -4',
    snow:'M0 -9V9M-9 -5L9 5M-9 5L9 -5M-3 -7L0 -4 3 -7M-3 7L0 4 3 7M-8 -1L-5 -3 -5 -6M8 1L5 3 5 6',
    lunar:'M1 -8A8 8 0 1 0 5 6Q-5 5 -4 -2Q-4 -6 1 -8ZM7 -6V0M4 -3H10',
    storm:'M2 -9L-7 1H-1L-4 9 8 -3H2ZM-11 -5H-6M7 6H11',
    orrery:'M-11 4Q-15 0 -3 -4T11 -4Q15 0 3 4T-11 4ZM4 0A4 4 0 1 1 -4 0A4 4 0 1 1 4 0ZM8 -7L9 -8',
    phoenix:'M0 7L-6 3 -11 -5 -4 -2 -6 -8 1 -2 7 -8 6 -3 12 -6 8 1 3 4 0 9ZM0 4L2 -1 4 -2'
  };
  for(const [material,path] of Object.entries(engravings)){
    panels[material]=`<g transform="translate(60 35) scale(1.55)" stroke-linejoin="round">
      <path d="M-15 0l4-7q11-5 22 0l4 7-4 7q-11 5-22 0Z" fill="var(--trove-wood)" stroke="var(--trove-grain)" stroke-width=".8"/>
      <path d="${path}" fill="none" stroke="var(--trove-grain)" stroke-width="1.4" stroke-linecap="round"/></g>`;
    inclusions[material]=`<g transform="translate(60 57)" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="${path}" stroke="var(--trove-facet)" stroke-width="3"/>
      <path d="${path}" stroke="#fff7d9" stroke-width="1.2"/></g>`;
  }
  function angelWings(){
    const feathers=[0,1,2].map(i=>`<path d="M26 74Q8 63 5 41Q17 50 29 62Q25 57 23 54Q34 64 34 75Z" transform="rotate(${-25*i} 28 72)" fill="${['#edfaff','#d5daf6','#f6e2ff'][i]}" stroke="#acaccf" stroke-width="1.3"/>`).join('');
    return `<g fill="none" stroke-linecap="round"><path d="M4 76Q19 104 58 72T116 59" stroke="#80e9d8" stroke-width="4"/><path d="M4 81Q23 101 59 77T116 64" stroke="#efbbfb" stroke-width="2"/></g><g>${feathers}</g><g transform="translate(120 0) scale(-1 1)">${feathers}</g>`;
  }
  function guardianCrest(){
    const gems=spectrum.map((color,i)=>{
      const angle=i*Math.PI/4,x=60+30*Math.cos(angle),y=84+11*Math.sin(angle);
      return `<g transform="translate(${x} ${y})"><path d="m0-4 3 3-3 5-3-5Z" fill="${color}" stroke="#fff" stroke-width=".8"/></g>`;
    }).join('');
    return `<g><ellipse cx="60" cy="84" rx="30" ry="11" fill="none" stroke="#ead6ff" stroke-width="1.8"/>${gems}<path d="${star}" transform="translate(60 84)" fill="#fff7cd" stroke="#b69974"/></g>`;
  }
  function diamond(material) {
    const outline = 'M60 42l18 17-18 22-18-22Z';
    if (material !== 'starheart') return `<path d="${outline}" fill="var(--trove-gem, #7ffff0)" stroke="#eefff6" stroke-width="2"/><path d="M42 59h36M60 42v39" stroke="var(--trove-facet, #21bdb0)" stroke-width="2"/>${inclusions[material]||''}`;

    return `<path d="${outline}" fill="#b4f3ff" fill-opacity=".09" stroke="#dffbff" stroke-width="2"/>
      <ellipse cx="60" cy="59" rx="12" ry="3" transform="rotate(-19 60 59)" fill="none" stroke="#c9bcfc" opacity=".7"/>
      <g fill-opacity=".57">
        <path d="M42 59l9-8.5 9 8.5Z" fill="#ff5688"/>
        <path d="M51 50.5l9-8.5v17Z" fill="#ffb64d"/>
        <path d="M60 42l9 8.5-9 8.5Z" fill="#fff178" fill-opacity=".35"/>
        <path d="M69 50.5l9 8.5H60Z" fill="#79ffb7"/>
        <path d="M78 59l-9 11-9-11Z" fill="#52eeff"/>
        <path d="M69 70l-9 11V59Z" fill="#528dff"/>
        <path d="M60 81l-9-11 9-11Z" fill="#b68aff" fill-opacity=".28"/>
        <path d="M51 70l-9-11h18Z" fill="#ff71cb"/>
      </g>
      <path d="M42 59h36M60 42v39" fill="none" stroke="#f5ffff" stroke-opacity=".55" stroke-width=".7"/>
      <path d="M46 57l12-12-6 9Z" fill="#fff" fill-opacity=".93"/>
      <path d="M70 61l-9 15 5-12Z" fill="#eaffff" fill-opacity=".83"/>
      <path d="${star}" transform="translate(60 58) scale(.54)" fill="#fffbe9"/>
      <path d="${star}" transform="translate(72 58) scale(.32)" fill="#fff"/>`;
  }
  function chest(material='',gemMaterial=''){return `<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="104" rx="47" ry="9" fill="#020c1988"/>${material==='seraph'?angelWings():''}<g class="trove-treasure"><g transform="translate(0 ${gemMaterial?-5:0})"><ellipse cx="60" cy="68" rx="36" ry="28" fill="#ffdf6b33"/>${diamond(gemMaterial)}</g><circle cx="38" cy="79" r="8" fill="#ffd469"/><circle cx="79" cy="79" r="8" fill="#ffe39b"/></g><path d="M16 58h88v39l-9 8H25l-9-8Z" fill="var(--trove-wood, #4b281f)" stroke="#d9a858" stroke-width="3"/><path d="M21 65h78M21 77h78M21 89h78" stroke="var(--trove-grain-dark, #865338)" stroke-width="3"/><path d="M29 60v43M91 60v43" stroke="#e4b55f" stroke-width="9"/>${material==='seraph'?guardianCrest():''}<g class="trove-lid"><path d="M16 60V43Q17 19 40 18h40q23 1 24 25v17Z" fill="var(--trove-lid, #75442b)" stroke="#f1c671" stroke-width="3"/><path d="M19 47h82M26 32h67" stroke="var(--trove-grain, #b07743)" stroke-width="4"/>${panels[material]||''}<path d="M31 59V39q0-13 12-20M89 59V39q0-13-12-20" fill="none" stroke="#edbe64" stroke-width="9"/><path d="M16 57h88" stroke="#ffe09a" stroke-width="6"/><rect x="50" y="50" width="20" height="23" rx="3" fill="#deb45f" stroke="#fff0b2" stroke-width="2"/><circle cx="60" cy="58" r="3" fill="#4b331f"/><path d="M60 58v7" stroke="#4b331f" stroke-width="3"/></g><g fill="#fff2c0"><circle cx="30" cy="92" r="2"/><circle cx="90" cy="92" r="2"/><circle cx="30" cy="67" r="2"/><circle cx="90" cy="67" r="2"/></g></svg>`;}
  class Game {
    constructor(root,{owner=()=> 'guest',blocked=()=>false,onResult=()=>{}}={}){
      this.root=root;this.owner=owner;this.blocked=blocked;this.onResult=onResult;this.visible=false;this.paused=false;this.round=null;this.frame=0;this.last=0;this.buttons=[];this.ownerKey=null;
      root.innerHTML=`<div class="trove-heading"><div><p class="eyebrow">FOLLOW THE FORTUNE</p><h3>Treasure Trove</h3></div><div class="trove-record">Best streak <strong id="trove-best">0</strong></div></div><p class="trove-instructions">Watch the glowing gem, follow its chest through the shuffle, then choose where it ended up. Each round adds speed and new tricks. Clear round 6 for 21 total points (1 + 2 + 3 + 4 + 5 + 6).</p><div class="trove-hud"><span id="trove-round">Round 1</span><span id="trove-technique">Ready to sail?</span><button id="trove-pause" type="button" disabled>Pause</button></div><div class="trove-stage"><div class="trove-compass" aria-hidden="true">✧</div><div class="trove-chests"></div></div><div class="trove-progress" aria-hidden="true"><span></span></div><p id="trove-status" role="status" aria-live="polite">Start a voyage. Keep your eyes on the treasure.</p><button id="trove-next" type="button">Start voyage</button><p class="trove-help">Tap or click a chest · Tab + Enter also works · No guessing timer</p>`;
      this.stage=root.querySelector('.trove-chests');this.next=root.querySelector('#trove-next');this.pause=root.querySelector('#trove-pause');
      this.next.onclick=()=>this.start(this.round?.phase==='won'?this.round.round+1:1);
      this.pause.onclick=()=>{this.paused=!this.paused;this.pause.textContent=this.paused?'Resume':'Pause';this.last=0;this.paint();};

      document.addEventListener('visibilitychange',()=>{this.last=0;});
    }
    storageKey(){return `microgame-madness.treasure-trove:${this.owner()}`;}
    best(){try{return Math.max(0,Number(localStorage.getItem(this.storageKey()))||0);}catch{return 0;}}
    setVisible(value){
      this.visible=value;this.root.hidden=!value;cancelAnimationFrame(this.frame);this.last=0;
      if(value){const owner=this.owner();if(owner!==this.ownerKey){this.ownerKey=owner;this.round=null;this.stage.replaceChildren();this.next.hidden=false;this.next.textContent='Start voyage';this.pause.disabled=true;this.root.querySelector('#trove-status').textContent='Start a voyage. Keep your eyes on the treasure.';}
        this.root.querySelector('#trove-best').textContent=this.best();this.frame=requestAnimationFrame(now=>this.tick(now));}
    }
    start(number){if(this.blocked())return;this.runOwner=this.owner();this.round=new Round(number);this.paused=false;this.pause.textContent='Pause';this.pause.disabled=false;this.next.hidden=true;this.stage.replaceChildren();this.buttons=[];
      for(let id=0;id<this.round.order.length;id++){const button=document.createElement('button');button.type='button';button.className='trove-chest';button.innerHTML=chest(this.root.dataset.chestMaterial,this.root.dataset.gemMaterial);button.onclick=()=>this.choose(this.round.order.indexOf(id));this.stage.append(button);this.buttons.push(button);}
      this.last=0;this.paint();
    }
    choose(slot){if(!this.round||this.paused||this.blocked()||this.runOwner!==this.owner())return;const won=this.round.choose(slot);if(won===null)return;this.onResult(this.runOwner,{score:won?this.round.round:0,level:this.round.round,won});
      if(won)try{localStorage.setItem(this.storageKey(),String(Math.max(this.best(),this.round.round)));}catch{}
      this.root.querySelector('#trove-best').textContent=this.best();this.paint();this.next.focus({preventScroll:true});
    }
    tick(now){if(!this.visible)return;this.frame=requestAnimationFrame(time=>this.tick(time));const dt=this.last?(now-this.last)/1000:0;this.last=now;
      if(!document.hidden&&!this.paused){this.round?.advance(dt);this.paint();}}
    paint(){const game=this.round;if(!game)return;
      this.root.classList.toggle('trove-paused',this.paused);
      this.root.querySelector('#trove-round').textContent=`Round ${game.round} · ${game.order.length} chests · ${(game.phase==='won'?game.round:game.round-1)*(game.phase==='won'?game.round+1:game.round)/2} points`;
      this.root.querySelector('#trove-technique').textContent=this.paused?'Paused':game.phase==='shuffle'?`${game.move.type} · ${game.step+1}/${game.settings.swaps}`:game.phase==='choose'?'Choose your chest':game.phase==='reveal'?'Remember the gem':'Treasure secured?';
      const copy=this.paused?'Paused. Resume when you are ready.':({reveal:'There’s the treasure! Follow this chest.',close:'Lids down. Watch closely.',shuffle:'Follow the chest—not the empty space.',settle:'The chests are coming to rest…',choose:'Which chest holds the gem?',won:'Treasure found! Ready for a harder round?',lost:`The glowing chest held the treasure. Your streak: ${game.round-1}.`})[game.phase];
      const status=this.root.querySelector('#trove-status');if(status.textContent!==copy)status.textContent=copy;
      const ended=['won','lost'].includes(game.phase);this.next.hidden=!ended;this.next.textContent=game.phase==='won'?'Next round →':'Try again';this.pause.disabled=ended;
      this.root.querySelector('.trove-progress span').style.width=`${game.phase==='choose'||ended?100:game.step/game.settings.swaps*100}%`;
      const cols=Math.max(4,Math.ceil(Math.sqrt(game.order.length*1.5))),rows=Math.ceil(game.order.length/cols);
      const chestWidth=Math.min(26,80/(cols+1),65/(rows+1));
      for(const point of game.positions()){
        const button=this.buttons[point.id];button.style.left=point.x*100+'%';button.style.top=point.y*100+'%';button.style.zIndex=String(Math.round(point.y*100));button.style.setProperty('--chest-width',`${chestWidth}%`);
        button.disabled=game.phase!=='choose'||this.paused;button.setAttribute('aria-label',`Treasure chest ${point.slot+1}`);
        const open=(game.phase==='reveal'&&point.id===game.target)||(ended&&(point.id===game.target||point.id===game.picked));
        button.classList.toggle('open',open);button.classList.toggle('has-treasure',open&&point.id===game.target);button.classList.toggle('wrong',game.phase==='lost'&&point.id===game.picked);
      }
    }
  }
  return {Round,difficulty,Game,chest};
})();
if(typeof module!=='undefined')module.exports=TreasureTrove;
