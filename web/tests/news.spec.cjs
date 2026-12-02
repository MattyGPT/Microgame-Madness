const {test,expect}=require('@playwright/test');
test('news spans the grid, reads only while visible, and shows Cubie warning',async({page})=>{
 await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
 await page.route('https://news.test/**',r=>r.fulfill({json:r.request().url().endsWith('news_feed')?{posts:[{id:'00000000-0000-0000-0000-000000000001',title:'Next up',body:'More Cubies are coming.',created_at:'2026-11-19',likes:2,liked:false,seen:false}],comments:[]}:{kind:true,hours:false}}));
 await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
 await page.goto('/');
 await expect(page.locator('#news-badge')).toHaveText('1');
 await page.locator('#news-open').click();await expect(page.locator('#news-list')).toContainText('Next up');
 await page.waitForTimeout(2500);await page.locator('#news-close').click();await page.waitForTimeout(3000);
 await expect(page.locator('#news-badge')).toBeVisible();
 await page.locator('#news-open').click();await expect(page.locator('#news-badge')).toBeHidden({timeout:8000});
 await page.locator('#news-suggestions').click();await page.locator('#news-write').click();await page.locator('#news-comment').fill('bad word');await page.locator('#news-compose button').click();
 await expect(page.locator('#news-kind')).toBeVisible();await expect(page.locator('#news-kind-message')).toContainText('10 minutes');
 await expect(page.locator('#news-kind-art svg')).toBeVisible();
});

test('suggestions show likes and ten-idea Empyrorite reward progress',async({page})=>{
 let liked=false;
 await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
 await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
 await page.route('https://news.test/**',async r=>{
  if(r.request().url().endsWith('news_suggestion_like')){liked=!liked;return r.fulfill({json:{}});}
  return r.fulfill({json:{posts:[],reward:{approved:3,earned:false},comments:[{id:'00000000-0000-0000-0000-000000000001',body:'More tiny adventures',name:'Cubie fan',cubie:'classic',medals:[],created_at:'2026-11-19',likes:liked?2:1,liked,creator_liked:true}]}});
 });
 await page.goto('/');await page.locator('#news-open').click();await page.locator('#news-suggestions').click();
 await expect(page.locator('#news-reward')).toContainText('3/10');await expect(page.locator('#news-reward')).toContainText('Empyrorite');
 const like=page.locator('[data-suggestion-like]');await expect(like).toHaveAttribute('aria-pressed','false');
 await like.click();await expect(like).toHaveAttribute('aria-pressed','true');await expect(like).toContainText('2');
 await like.click();await expect(like).toHaveAttribute('aria-pressed','false');await expect(like).toContainText('1');
 await expect(page.locator('.news-creator-like')).toContainText('Liked by a creator');
 await expect(page.locator('.news-cubie-wave')).toHaveCount(0);
 await page.locator('#news-search').fill('no matching idea');await expect(page.locator('[data-suggestion-like]')).toHaveCount(0);await expect(page.locator('#news-list')).toContainText('No matches');
 await page.locator('#news-search').fill('adventures');await expect(page.locator('[data-suggestion-like]')).toHaveCount(1);
 await page.locator('#news-sort').selectOption('popular');await page.locator('#news-filter').selectOption('creator');await expect(page.locator('[data-suggestion-like]')).toHaveCount(1);
});

test('official gameplay preview renders as a controlled video without allowing arbitrary embeds',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
 await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
 await page.route('**/__news',r=>r.fulfill({status:404,json:{}}));
 await page.route('https://news.test/**',r=>r.fulfill({json:{posts:[{id:'preview',title:"What's Poppin?",body:'Watch this!\nhttps://microgame-madness.com/media/balloon-pop-preview.mp4\nSee ya round! —Nate',created_at:'2026-11-20',likes:0},{id:'unsafe',title:'Plain text',body:'<script>alert(1)</script>\nhttps://untrusted.example/video.mp4',created_at:'2026-11-19',likes:0}],comments:[]}}));
 await page.goto('/');await page.locator('#news-open').click();
 const video=page.locator('#news-list video');await expect(video).toHaveCount(1);await expect(video).toHaveAttribute('controls','');await expect(video).toHaveAttribute('playsinline','');await expect(video).not.toHaveAttribute('autoplay','');
 await expect(page.locator('#news-list')).toContainText('See ya round!');await expect(page.locator('#news-list script')).toHaveCount(0);
});

test('news broadcast music yields to video audio and returns after pause or close',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
 await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
 await page.route('**/__news',r=>r.fulfill({status:404,json:{}}));
 await page.route('https://news.test/**',r=>r.fulfill({json:{posts:[{id:'music-preview',title:'Preview',body:'https://microgame-madness.com/media/balloon-pop-preview.mp4',created_at:'2026-11-20',likes:0}],comments:[]}}));
 await page.route('https://microgame-madness.com/media/balloon-pop-preview.mp4',r=>r.fulfill({path:require('node:path').resolve(__dirname,'../media/balloon-pop-preview.mp4'),contentType:'video/mp4'}));
 await page.goto('/');await page.locator('#news-open').click();
 await expect.poll(()=>page.evaluate(()=>musicPlayer?.theme)).toBe('news_broadcast');await expect.poll(()=>page.evaluate(()=>musicPlayer?.playing)).toBe(true);
 const video=page.locator('#news-list video');await video.evaluate(async v=>{v.muted=true;await v.play();});
 await expect.poll(()=>page.evaluate(()=>musicPlayer?.playing)).toBe(false);
 await video.evaluate(v=>v.pause());await expect.poll(()=>page.evaluate(()=>musicPlayer?.playing)).toBe(true);await expect.poll(()=>page.evaluate(()=>musicPlayer?.theme)).toBe('news_broadcast');
 await video.evaluate(v=>v.play());await expect.poll(()=>page.evaluate(()=>musicPlayer?.playing)).toBe(false);
 await page.locator('#news-close').click();await expect.poll(()=>video.evaluate(v=>v.paused)).toBe(true);await expect.poll(()=>page.evaluate(()=>musicPlayer?.theme)).not.toBe('news_broadcast');
});


test('compact suggestions open comments with creator bling, replies, likes and saved drafts',async({page})=>{
 const replies=[{id:'mod',body:'Great idea!',label:'Aidan',creator:true,created_at:'2026-11-20',likes:0}];
 await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
 await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
 await page.route('https://news.test/**',r=>r.fulfill({json:{posts:[],comments:[{id:'idea',body:'Add more balloons',name:'Player',cubie:'classic',medals:[],created_at:'2026-11-20',replies}]}}));
 await page.route('**/__news',r=>{const b=r.request().postDataJSON();if(b.action==='status')return r.fulfill({json:{moderator:true}});if(b.action==='discussion'){if(b.operation==='create')replies.push({id:'reply-one',body:b.body,parent:b.parent,label:'Nate',creator:true,created_at:'2026-11-21',likes:0});if(b.operation==='like'){replies[0].likes=1;replies[0].liked=true;}return r.fulfill({json:b.operation==='list'?replies:{}});}return r.fulfill({json:[]});});
 await page.goto('/');await expect(page.locator('#autumn-open')).toBeVisible();await page.locator('#news-open').click();await page.locator('#news-suggestions').click();
 expect((await page.locator('.news-avatar').boundingBox()).width).toBeLessThanOrEqual(28);
 await expect(page.locator('#news-list .news-reply')).toHaveCount(0);
 await page.locator('[data-discussion="idea"]').click();
 await expect(page.locator('.news-reply-aidan')).toContainText('CREATOR');
 await page.locator('[data-comment-reply="mod"]').click();await expect(page.locator('#discussion-parent')).toContainText('Aidan');
 const input=page.locator('#discussion-body');await input.fill('Thanks! <b>More ideas</b>');
 await page.locator('#discussion-close').click();await page.locator('[data-discussion="idea"]').click();await expect(input).toHaveValue('Thanks! <b>More ideas</b>');
 await page.locator('[data-comment-reply="mod"]').click();await page.locator('#discussion-form [type=submit]').click();
 await expect(page.locator('.news-reply-nate')).toContainText('Thanks! <b>More ideas</b>');await expect(page.locator('.news-reply b')).toHaveCount(0);
 await expect(page.locator('.news-discussion-child')).toContainText('Replying to Aidan');
 await page.locator('[data-comment-like="mod"]').click();await expect(page.locator('[data-comment-like="mod"]')).toHaveAttribute('aria-pressed','true');
});
test('tab badges separate news from suggestion replies and show creator names',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
 await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
 await page.route('https://news.test/**',r=>r.fulfill({json:r.request().url().endsWith('news_discussion')?[{id:'reply',body:'Great idea',label:'Player',created_at:'2026-11-22',likes:2,creator_likes:['Aidan','Nate']}]:{posts:[{id:'post',title:'Update',body:'Hello',created_at:'2026-11-22',seen:false,likes:0}],comments:[{id:'suggestion',body:'More penguins',name:'Player',cubie:'classic',medals:[],created_at:'2026-11-22',likes:2,creator_likes:['Aidan','Nate'],unread_count:2,replies:[{},{}]}]}}));
 await page.goto('/');await expect(page.locator('#news-badge')).toHaveText('3');await page.locator('#news-open').click();await expect(page.locator('#news-posts-badge')).toHaveText('1');await expect(page.locator('#news-suggestions-badge')).toHaveText('2');await page.locator('#news-suggestions').click();await expect(page.locator('.news-creator-like')).toHaveText('★ Liked by 2 creators (Aidan, Nate)');
 const comments=page.locator('[data-discussion="suggestion"]');await expect(comments).toContainText('2 new');expect((await comments.boundingBox()).height).toBeGreaterThanOrEqual(46);await comments.click();await expect(page.locator('#discussion-list')).toContainText('Liked by 2 creators (Aidan, Nate)');
});

test('signed-in players can comment on news without moderator access',async({page})=>{
 const replies=[];let token;
 await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
 await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
 await page.route('**/__news',r=>r.fulfill({status:404,json:{}}));
 await page.route('https://news.test/**',r=>{
  const body=r.request().postDataJSON();
  if(r.request().url().endsWith('news_discussion')){
   if(body.action==='create'){token=r.request().headers().authorization;replies.push({id:'player-reply',label:'PlayerOne',creator:false,body:body.body,created_at:'2026-11-23',likes:0,can_delete:true});}
   return r.fulfill({json:body.action==='list'?replies:{}});
  }
  if(r.request().url().endsWith('news_team'))return r.fulfill({json:{moderator:false}});
  return r.fulfill({json:{posts:[{id:'post',title:'Update',body:'Hello',created_at:'2026-11-23',likes:0}],comments:[]}});
 });
 await page.goto('/');await page.locator('#news-open').click();await page.locator('[data-discussion="post"]').click();
 await page.locator('#discussion-body').fill('Thanks for the update!');await page.locator('#discussion-form [type=submit]').click();
 await expect(page.locator('#discussion-status')).toContainText('Sign in');
 await page.evaluate(()=>{accountApp={session:{snapshot:()=>({user:{id:'player-one',handle:'PlayerOne'}}),token:async()=>'player-token',subscribe:()=>{}}};});
 await page.locator('#discussion-form [type=submit]').click();
 await expect(page.locator('#discussion-list')).toContainText('Thanks for the update!');expect(token).toBe('Bearer player-token');
 await expect(page.locator('#discussion-list')).not.toContainText('CREATOR');
});

test('creator access recovers when the local server becomes available and likes use local identity',async({page})=>{
 let available=false,liked=false;
 await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
 await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
 await page.route('https://news.test/**',r=>r.fulfill({json:{posts:[{id:'post',title:'Update',body:'Hello',created_at:'2026-11-23',likes:liked?1:0,local_liked:liked}],comments:[]}}));
 await page.route('**/__news',r=>{const b=r.request().postDataJSON();if(!available)return r.fulfill({status:404,json:{}});if(b.action==='postLike')liked=!liked;return r.fulfill({json:b.action==='status'?{moderator:true}:{}});});
 await page.goto('/');await page.locator('#news-open').click();await expect(page.locator('#news-write')).toBeHidden();available=true;
 await expect(page.locator('#news-write')).toBeVisible({timeout:15000});await expect(page.locator('#autumn-open')).toBeVisible();
 const like=page.locator('[data-like="post"]');await like.click();await expect(like).toHaveAttribute('aria-pressed','true');await expect(like).toContainText('1');
 await like.click();await expect(like).toHaveAttribute('aria-pressed','false');
});

test('transient news_team outage does not close Autumn Room or wipe unsent drafts',async({page})=>{
 let teamOk=true;
 await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
 await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
 await page.route('**/__news',r=>r.fulfill({status:404,json:{}}));
 await page.route('https://news.test/**',r=>{
  if(r.request().url().endsWith('news_team'))return teamOk?r.fulfill({json:{moderator:true}}):r.fulfill({status:503,json:{}});
  if(r.request().url().endsWith('news_chat'))return r.fulfill({json:[{id:1,label:'Aidan',body:'Hi',created_at:'2026-11-23T12:00:00Z',mine:true}]});
  return r.fulfill({json:{posts:[],comments:[]}});
 });
 await page.goto('/');
 await page.evaluate(()=>{accountApp={session:{snapshot:()=>({user:{id:'mod-1',handle:'Aidan'}}),token:async()=>'mod-token',subscribe:()=>{}}};});
 await expect(page.locator('#autumn-open')).toBeVisible({timeout:15000});
 await page.locator('#autumn-open').click();
 await page.locator('#autumn-message').fill('Unsent draft stays safe');
 teamOk=false;
 await page.waitForTimeout(10500);
 await expect(page.locator('#autumn-room')).toBeVisible();
 await expect(page.locator('#autumn-message')).toHaveValue('Unsent draft stays safe');
});

test('players whose saved session needs sign-in can still read News and Suggestions',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
 await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
 await page.route('**/__news',r=>r.fulfill({status:404,json:{}}));
 await page.route('https://news.test/**',r=>r.fulfill({json:{
  posts:[{id:'post',title:'Public update',created_at:'2026-11-23'}],
  comments:[{id:'idea',body:'Public suggestion',created_at:'2026-11-23'}],
 }}));
 await page.goto('/');
 await page.evaluate(()=>{
  accountApp={session:{
   snapshot:()=>({user:{id:'returning-player',is_anonymous:false},requiresSignIn:true}),
   token:async()=>{throw Error('Sign in again');},subscribe:()=>{},
  }};
 });
 await page.locator('#news-open').click();
 await page.locator('#news-suggestions').click();
 await expect(page.locator('#news-list')).toContainText('Public suggestion');
 await page.locator('#news-posts').click();
 await expect(page.locator('#news-list')).toContainText('Public update');
 await expect(page.locator('#news-write')).toBeHidden();
});

test('switching tabs during an outage uses the matching cached feed',async({page})=>{
 let offline=false;
 await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
 await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
 await page.route('**/__news',r=>r.fulfill({status:404,json:{}}));
 await page.route('https://news.test/**',r=>offline?r.fulfill({status:503,json:{}}):r.fulfill({json:{
  posts:[{id:'post',title:'News headline',created_at:'2026-11-23'}],
  comments:[{id:'idea',body:'Community idea',created_at:'2026-11-23'}],
 }}));
 await page.goto('/');
 await page.locator('#news-open').click();
 await expect(page.locator('#news-list')).toContainText('News headline');
 offline=true;
 await page.locator('#news-suggestions').click();
 await expect(page.locator('#news-list')).toContainText('Community idea');
 await expect(page.locator('#news-status')).toContainText('last loaded feed');
 offline=false;
 await page.locator('#news-refresh').click();
 await expect(page.locator('#news-status')).toBeEmpty();
});

for(const [mime,file] of [['image/png','idea.png'],['video/mp4','idea.mp4']]){
 test('suggestion file picker posts and reopens '+mime,async({page})=>{
  const buffer=mime==='image/png'?Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/a9kAAAAASUVORK5CYII=','base64'):require('node:fs').readFileSync(require('node:path').resolve(__dirname,'../media/balloon-pop-preview.mp4'));
  let comments=[];
  await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
  await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
  await page.route('**/__news',r=>r.fulfill({status:404,json:{}}));
  await page.route('https://news.test/**',async r=>{
   const method=r.request().url().split('/').pop();
   if(method==='news_attach_suggestion'){
    const data=r.request().postDataJSON();
    expect(data).toEqual({body:'My idea',mime,encoded:buffer.toString('base64')});
    comments=[{id:'idea',body:data.body,name:'Player',media_type:mime}];
    return r.fulfill({json:{id:'idea'}});
   }
   if(method==='news_attachment')return r.fulfill({json:buffer.toString('base64')});
   return r.fulfill({json:{posts:[],comments}});
  });
  async function open(){await page.goto('/');await page.locator('#news-open').click();await page.locator('#news-suggestions').click();}
  await open();
  await page.locator('#news-write').click();await page.locator('#news-comment').fill('My idea');
  await page.getByLabel('Upload a picture or video').setInputFiles({name:file,mimeType:mime,buffer});
  await page.getByRole('button',{name:'Post suggestion'}).click();
  await expect(page.locator('[data-attachment]')).toBeVisible();
  await open();
  await page.locator('[data-attachment]').click();
  const media=page.locator(mime==='image/png'?'.news-attachment img':'.news-attachment video');
  await expect.poll(()=>media.evaluate(el=>el.naturalWidth||el.videoWidth)).toBeGreaterThan(0);
 });
}

test('suggestions move between status grids and only the local creator can change them',async({page},info)=>{
 let status='open',local=true;
 await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
 await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
 await page.route('https://news.test/**',r=>r.fulfill({json:{posts:[],comments:[
  {id:'idea',name:'Player',body:'Auto aim',declined:status==='declined',resolved:status==='resolved'},
  {id:'other',name:'Another player',body:'More games'}
 ]}}));
 await page.route('**/__news',r=>{
  if(!local)return r.fulfill({status:404,json:{}});
  const data=r.request().postDataJSON();
  if(data.action==='setSuggestionStatus'){expect(data.id).toBe('idea');status=data.status;}
  return r.fulfill({json:data.action==='status'?{moderator:true}:[]});
 });
 async function open(){
  await page.goto('/');
  await page.locator('#news-open').click();
  await page.locator('#news-suggestions').click();
 }
 const idea=page.locator('.news-suggestion').filter({hasText:'Auto aim'});
 const filter=value=>page.locator('[data-status-filter="'+value+'"]').click();
 await open();
 await expect(page.locator('.news-suggestion')).toHaveCount(2);
 const positions=await page.locator('.news-suggestion').evaluateAll(cards=>cards.map(card=>card.offsetLeft));
 expect(positions[0]===positions[1]).toBe(info.project.name==='mobile');
 for(const [action,group,undo] of [['Decline suggestion','declined','Undo decline'],['Resolve','resolved','Undo resolve']]){
  await idea.getByRole('button',{name:action,exact:true}).click();
  await expect(idea).toHaveCount(0);
  await filter(group);
  await expect(idea.locator('.news-decision')).toContainText(group==='declined'?'Declined':'Resolved');
  await idea.getByRole('button',{name:undo}).click();
  await expect(idea).toHaveCount(0);
  await filter('open');
  await expect(idea).toBeVisible();
 }
 await idea.getByRole('button',{name:'Resolve',exact:true}).click();
 await expect(idea).toHaveCount(0);
 local=false;
 await open();await filter('resolved');
 await expect(idea).toBeVisible();
 await expect(page.locator('[data-decision]')).toHaveCount(0);
});

test('scrolling a full suggestion board keeps the arcade in place',async({page,isMobile})=>{
 const comments=Array.from({length:100},(_,i)=>({id:String(i),name:'Player',body:'Idea '+i,cubie:'shop_disco'}));
 await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
 await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
 await page.route('https://news.test/**',r=>r.fulfill({json:{posts:[],comments}}));
 await page.route('**/__news',r=>r.fulfill({json:{moderator:false}}));
 await page.goto('/');
 await page.locator('#news-open').click();
 await page.locator('#news-suggestions').click();
 const list=page.locator('#news-scroll');
 await expect(list.locator('.news-suggestion')).toHaveCount(100);
 await list.scrollIntoViewIfNeeded();
 const arcadeY=await page.evaluate(()=>scrollY);
 const avatars=list.locator('.news-avatar svg');
 await expect.poll(()=>avatars.count()).toBeGreaterThan(0);
 expect(await avatars.count()).toBeLessThan(100);
 const box=await list.boundingBox();
 const x=Math.round(box.x+box.width/2), y=Math.round(box.y+box.height/2);
 const cdp=isMobile?await page.context().newCDPSession(page):null;
 async function scrollDown(){
  if(cdp){
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
   for(let dy=10;dy<=80;dy+=10)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-dy}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }else{
   await page.mouse.move(x,y);
   await page.mouse.wheel(0,500);
  }
 }
 await scrollDown();
 await expect.poll(()=>list.evaluate(el=>el.scrollTop)).toBeGreaterThan(0);
 await list.evaluate(el=>el.scrollTop=el.scrollHeight);
 await scrollDown();
 await expect(list.locator('.news-suggestion').last().locator('svg')).toBeAttached();
 expect(await page.evaluate(()=>scrollY)).toBe(arcadeY);
 await page.locator('#news-close').click();
 await expect(page.locator('#news-dialog')).toBeHidden();
 expect(await page.evaluate(()=>getComputedStyle(document.documentElement).overflowY)).not.toBe('hidden');
});

test('posting controls stay reachable while reading and while drafting in a short viewport',async({page},info)=>{
 await page.setViewportSize({width:info.project.name==='mobile'?390:1000,height:520});
 await page.addInitScript(()=>localStorage.setItem('microgame-madness.welcome.v1','complete'));
 await page.route('**/leaderboard-config.json',r=>r.fulfill({json:{url:'https://news.test',key:'public'}}));
 const posts=Array.from({length:20},(_,i)=>({id:'post'+i,title:'Update '+i,body:'Arcade news',created_at:'2026-11-19'}));
 await page.route('https://news.test/**',r=>r.fulfill({json:{posts,comments:[]}}));
 await page.route('**/__news',r=>r.fulfill({json:r.request().postDataJSON().action==='status'?{moderator:true}:[]}));
 await page.goto('/');await page.locator('#news-open').click();
 await expect(page.locator('.news-entry')).toHaveCount(20);
 await page.locator('#news-scroll').evaluate(el=>el.scrollTop=el.scrollHeight);
 await page.locator('#news-dialog').evaluate(el=>el.scrollTop=el.scrollHeight);
 const write=page.getByRole('button',{name:'Write news',exact:true});
 await expect(write).toBeInViewport({ratio:1});await write.click();
 await page.locator('#news-title').fill('New update');
 await page.locator('#news-body').fill('Ready to play');
 await expect(page.getByRole('button',{name:'Publish news for everyone'})).toBeInViewport({ratio:1});
 await page.getByRole('button',{name:'Close editor'}).click();
 await write.click();await expect(page.locator('#news-title')).toHaveValue('New update');
 await page.getByRole('button',{name:'Publish news for everyone'}).click();
 await expect(page.locator('#news-editor')).toBeHidden();
 await page.locator('#news-suggestions').click();await page.locator('#news-write').click();
 await expect(page.getByRole('button',{name:'Post suggestion',exact:true})).toBeInViewport({ratio:1});
});
