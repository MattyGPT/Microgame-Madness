'use strict';
(() => {
 const $=id=>document.getElementById(id), dialog=$('news-dialog');
 let config, moderator=false, localModerator=false, teamMember=false, posts=[], tab='posts', busy=false, observer;

 const timers=new Map();let feedCache=null, localLikeCache=new Set(), refreshGen=0, permissionsGen=0, suppressCloseRefresh=false;
 let read=new Set(), readOwner='';
 const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function postBody(body){
  const text=String(body||''),video=text.match(/^https:\/\/microgame-madness\.com\/media\/[a-z0-9-]+\.mp4$/m);
  if(!video)return `<p class="news-body">${esc(text)}</p>`;
  const idx=video.index,before=text.slice(0,idx),after=text.slice(idx+video[0].length);
  return `<p class="news-body">${esc(before.trim())}</p><figure class="news-video"><video controls playsinline preload="metadata" src="${esc(video[0])}" poster="${esc(video[0].replace('.mp4','.jpg'))}" aria-label="Gameplay preview"></video><figcaption>Gameplay sneak peek · <a href="${esc(video[0])}" target="_blank" rel="noopener">Open video ↗</a></figcaption></figure><p class="news-body">${esc(after.trim())}</p>`;
 }
 function session(){return typeof accountApp!=='undefined'?accountApp?.session:null;}
 function signedInUser(){
  const state=session()?.snapshot();
  return state?.user&&!state.user.is_anonymous&&!state.requiresSignIn?state.user:null;
 }
 function key(){return 'microgame.news.seen.'+(signedInUser()?.id||'guest');}
 function seen(){if(readOwner!==key()){readOwner=key();read=new Set();}try{return new Set([...JSON.parse(localStorage.getItem(key())||'[]'),...read]);}catch{return read;}}
 const mediaTypes=new Set(['image/jpeg','image/png','image/gif','image/webp','video/mp4','video/webm']);
 function attachmentButton(row){
  if(!mediaTypes.has(row.media_type))return '';
  const label=row.media_type.startsWith('video/')?'video':'picture';
  return `<div class="news-attachment"><button type="button" data-attachment="${esc(row.id)}">View ${label}</button></div>`;
 }
 async function showAttachment(button){
  const row=feedCache?.comments.find(c=>c.id===button.dataset.attachment);
  if(!row||!mediaTypes.has(row.media_type))return;
  button.disabled=true;
  try{
   const encoded=await rpc('news_attachment',{target:row.id});
   if(!encoded)throw Error('This attachment is unavailable.');
   const video=row.media_type.startsWith('video/');
   const media=document.createElement(video?'video':'img');
   if(video){media.controls=true;media.playsInline=true;}else media.alt='Picture attached to '+row.name+'’s suggestion';
   media.onerror=()=>{if(media.isConnected){media.replaceWith(button);$('news-status').textContent='This browser could not display the attachment.';}};
   media.src='data:'+row.media_type+';base64,'+encoded;
   button.replaceWith(media);
  }finally{button.disabled=false;}
 }
 async function sendSuggestion(body,file){
  if(!file)return rpc('news_action',{action:'comment',body});
  if(!mediaTypes.has(file.type))throw Error('Choose a JPG, PNG, GIF, WebP, MP4, or WebM file.');
  if(!file.size||file.size>3*1024*1024)throw Error('Choose a nonempty file up to 3 MB.');
  const encoded=await new Promise((resolve,reject)=>{
   const reader=new FileReader();
   reader.onload=()=>resolve(reader.result.split(',')[1]);
   reader.onerror=()=>reject(Error('Could not read the selected file.'));
   reader.readAsDataURL(file);
  });
  return rpc('news_attach_suggestion',{body,mime:file.type,encoded});
 }
 async function rpc(name,body={}) {
  if(!config){
   const current=await fetch('./leaderboard-config.json',{cache:'no-store'}).then(r=>r.json());
   if(!current.url||!current.key)throw Error('News is waiting for the server connection. Please refresh.');
   config=current;
  }
  const headers={'Content-Type':'application/json',apikey:config.key};
  if(signedInUser())headers.Authorization='Bearer '+await session().token();
  const r=await fetch(config.url+'/rest/v1/rpc/'+name,{method:'POST',headers,body:JSON.stringify(body),signal:AbortSignal.timeout(name==='news_attach_suggestion'||name==='news_attachment'?60000:12000)});
  if(!r.ok&&name==='news_attach_suggestion'){
   if(r.status===401||r.status===403)throw Error('Sign in to post a suggestion with an attachment.');
   throw Error(r.status===400?'Check the file format and try again.':'Could not upload the attachment. Please try again.');
  }
  if(!r.ok){const err=Error(['news_action','news_suggestion_like'].includes(name)?'Sign in to participate, then try again.':name==='news_discussion'?'Sign in to comment or like. Reading discussions is public.':'News is unavailable. Please try again.');err.status=r.status;throw err;}
  return r.json();
 }
 async function localAdmin(body){const r=await fetch('/__news',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const data=await r.json();if(!r.ok)throw Error(data.error);return data;}
 async function loadFeed(){
  try{return await rpc('news_feed');}
  catch(error){
   if(!['localhost','127.0.0.1'].includes(location.hostname))throw error;
   try{return await localAdmin({action:'publicFeed'});}catch{throw error;}
  }
 }
 async function admin(body){
  if(!localModerator&&teamMember)return rpc('news_team',{action:body.action,target:body.id||null,title:body.title||null,body:body.body||null});
  return localAdmin(body);
 }
 const editor=$('news-editor'),writeButton=$('news-write');
 function updateEditor(){
  const suggesting=tab==='suggestions';
  writeButton.hidden=!suggesting&&!moderator;
  writeButton.textContent=suggesting?'Write suggestion':'Write news';
  $('news-compose').hidden=!suggesting;
  $('news-publish').hidden=suggesting||!moderator;
  if(writeButton.hidden&&editor.open)editor.close();
 }
 writeButton.onclick=()=>{
  $('news-editor-status').textContent='';
  $('news-editor-title').textContent=writeButton.textContent;
  editor.showModal();
  $(tab==='suggestions'?'news-comment':'news-title').focus();
 };
 $('news-editor-close').onclick=()=>editor.close();
 async function permissions(){
  const gen=++permissionsGen, owner=key(), previous=moderator;
  if(['localhost','127.0.0.1'].includes(location.hostname)){
   let available=false;
   try{available=(await localAdmin({action:'status'})).moderator===true;}catch{}
   if(gen!==permissionsGen||owner!==key())return;
   localModerator=available;
  }
  const user=signedInUser();
  if(!user){teamMember=false;}
  else{
   try{
    const res=await rpc('news_team');
    if(gen!==permissionsGen||owner!==key())return;
    teamMember=Boolean(res.moderator);
   }catch(err){
    if(gen!==permissionsGen||owner!==key())return;
    if(err?.status===401||err?.status===403)teamMember=false;
   }
  }
  moderator=localModerator||teamMember;
  updateEditor();
  $('news-moderation').hidden=!moderator;
  $('news-creator-label').textContent=localModerator?'Nate’s creator desk':'Aidan’s moderator desk';
  window.dispatchEvent(new CustomEvent('news-access',{detail:{allowed:moderator}}));
  if(previous!==moderator&&dialog.open)refresh();
 }
 globalThis.NewsCommunity={rpc,session,allowed:()=>moderator,chat:body=>!localModerator&&teamMember?rpc('news_chat',body===undefined?{}:{body}):localAdmin({action:'chat',...(body===undefined?{}:{body})})};
 let subscribed=null,feedIdentity=key();
 function watchIdentity(){
  const current=session();
  if(current&&current!==subscribed){subscribed=current;current.subscribe(()=>{const changed=feedIdentity!==key();if(changed){editor.close();$('news-compose').reset();$('news-publish').reset();if(popup.open){suppressCloseRefresh=true;popup.close();}feedIdentity=key();feedCache=null;posts=[];badge();teamMember=false;moderator=localModerator;window.dispatchEvent(new CustomEvent('news-access',{detail:{allowed:moderator,identityChanged:true}}));refresh();permissions();}});}
  if(!document.hidden)permissions();
 }
 function badge(){const news=posts.filter(p=>!p.seen&&!seen().has(p.id)).length,suggestions=(feedCache?.comments||[]).reduce((n,c)=>n+(Number(c.unread_count)||0),0),total=news+suggestions;
 for(const [id,n] of [['news-badge',total],['news-posts-badge',news],['news-suggestions-badge',suggestions]]){const el=$(id);el.textContent=n;el.hidden=!n;}
 $('news-open').setAttribute('aria-label',`Microgame News, ${news} unread posts, ${suggestions} new comments on your suggestions`);
 $('news-posts').setAttribute('aria-label',`News, ${news} unread posts`);$('news-suggestions').setAttribute('aria-label',`Suggestions, ${suggestions} new comments on your suggestions`);
 }
 function creatorLikes(row){const names=[...new Set(row.creator_likes||[])];return names.length?`<span class="news-creator-like">★ Liked by ${names.length} creator${names.length===1?'':'s'} (${names.map(esc).join(', ')})</span>`:row.creator_liked?'<span class="news-creator-like">★ Liked by a creator</span>':'';}

 function musicState(){document.dispatchEvent(new Event('news-room-state'));}
 function stop(){timers.forEach(clearTimeout);timers.clear();observer?.disconnect();}
 function observe(){
  stop();if(!dialog.open||tab!=='posts'||document.hidden)return;
  observer=new IntersectionObserver(entries=>entries.forEach(e=>{
   const id=e.target.dataset.post;
   if(!e.isIntersecting||e.intersectionRatio<=0){clearTimeout(timers.get(id));timers.delete(id);return;}
   if(seen().has(id)||timers.has(id))return;
   timers.set(id,setTimeout(async()=>{
    timers.delete(id);if(document.hidden||!dialog.open||tab!=='posts')return;
    read.add(id);try{localStorage.setItem(key(),JSON.stringify([...seen()]));}catch{}
    const p=posts.find(p=>p.id===id);if(p)p.seen=true;badge();
    if(signedInUser())try{await rpc('news_action',{action:'seen',target:id});}catch{}
   },5000));
  }),{threshold:[0],root:$('news-scroll')});
  dialog.querySelectorAll('[data-post]').forEach(el=>observer.observe(el));
 }
 function art(id){return CubieCustoms.svg(CubieCustoms.catalog.find(c=>c.id===id)||CubieCustoms.catalog[0]);}
 const avatars=new IntersectionObserver(entries=>{
  for(const entry of entries){
   const target=entry.target;
   if(!entry.isIntersecting||!target.isConnected)continue;
   const item=CubieCustoms.catalog.find(c=>c.id===target.dataset.cubie)||CubieCustoms.catalog[0];
   target.innerHTML=CubieCustoms.thumbnail(item);
   avatars.unobserve(target);
  }
 },{root:$('news-scroll'),rootMargin:'100px'});
 function discussionButton(kind,id,count,unread=0){const n=Number(count)||0,u=Number(unread)||0;return `<button type="button" class="news-comments-button" data-discussion="${esc(id)}" data-kind="${esc(kind)}">Comments · ${n}${u?` <span class="news-count">${u} new</span>`:''}</button>`;}
 const popup=document.createElement('dialog');popup.id='news-comments-dialog';popup.className='news-dialog news-discussion';
 popup.innerHTML=`<header class="news-discussion-heading"><h2>Comments</h2><button type="button" id="discussion-close" aria-label="Close comments">✕</button></header><p id="discussion-context"></p><div id="discussion-list" aria-live="polite"></div><form id="discussion-form"><p id="discussion-parent"></p><label for="discussion-body">Join the conversation</label><textarea id="discussion-body" maxlength="1000" required placeholder="Kind words and bright ideas…"></textarea><small>One comment every 3 seconds.</small><p><button type="submit">Post comment</button></p></form><p id="discussion-status" role="alert"></p>`;
 document.body.append(popup);
 let discussion=null,discussionRows=[],discussionBusy=false,replyTo=null,nextComment=0;
 const discussionDrafts=new Map();
 const discussionKey=()=>discussion?discussion.storageKey:'';
 async function discuss(action,target,body,parent,kind=discussion?.kind){return localModerator?localAdmin({action:'discussion',operation:action,id:target,kind,...(body===undefined?{}:{body}),parent}):rpc('news_discussion',{action,target,kind,body:body??null,parent:parent||null});}
 function kindNotice(result){$('news-kind-art').innerHTML=art('classic');$('news-kind-message').textContent=`You will be temporarily banned from commenting for ${result.hours?'24 hours':'10 minutes'}. Please keep the arcade friendly. Five violations lead to a 24-hour commenting ban.`;$('news-kind').showModal();}
 function replyBanner(){const row=discussionRows.find(r=>r.id===replyTo);$('discussion-parent').innerHTML=row?`Replying to <strong>${esc(row.label)}</strong> <button type="button" id="discussion-cancel-reply">Cancel</button>`:'';if($('discussion-cancel-reply'))$('discussion-cancel-reply').onclick=()=>{replyTo=null;replyBanner();};}
 async function loadDiscussion(){const active=discussion;if(!active)return;const currentKey=active.storageKey,rows=await discuss('list',active.id,undefined,undefined,active.kind);if(currentKey!==discussionKey()||!popup.open)return;discussionRows=rows;
  $('discussion-list').innerHTML=rows.map(r=>{const parent=rows.find(p=>p.id===r.parent);return `<article class="news-reply ${r.creator?(r.label==='Nate'?'news-reply-nate':'news-reply-aidan'):''} ${parent?'news-discussion-child':''}"><header><strong>${esc(r.label)} ${r.creator?'<span>★ CREATOR</span>':''}</strong><small>${esc(new Date(r.created_at).toLocaleString())}</small></header>${parent?`<small>↳ Replying to ${esc(parent.label)}</small>`:''}<p class="news-body">${esc(r.body)}</p><button type="button" data-comment-like="${esc(r.id)}" aria-pressed="${Boolean(r.liked)}">${r.liked?'♥':'♡'} ${Number(r.likes)||0}</button>${creatorLikes(r)} <button type="button" data-comment-reply="${esc(r.id)}">Reply</button>${r.can_delete?` <button type="button" data-comment-delete="${esc(r.id)}">Delete</button>`:''}</article>`;}).join('')||'<p class="news-empty">Start the conversation!</p>';replyBanner();
  if(active.kind==='suggestion'&&signedInUser()&&!document.hidden){await rpc('news_discussion_seen',{target:active.id,seen_replies:rows.map(r=>r.id)});if(currentKey===discussionKey()&&popup.open){const c=feedCache?.comments?.find(c=>c.id===active.id);if(c)c.unread_count=0;badge();}}
 }
 async function openDiscussion(id,kind){discussion={id,kind,storageKey:key()+kind+id};replyTo=null;discussionRows=[];$('discussion-list').textContent='Loading comments…';$('discussion-status').textContent='';$('discussion-body').value=discussionDrafts.get(discussionKey())||'';$('discussion-context').textContent=kind==='post'?(posts.find(p=>p.id===id)?.title||'News discussion'):'Suggestion discussion';replyBanner();dialog.querySelectorAll('video').forEach(v=>v.pause());popup.showModal();try{await loadDiscussion();}catch(e){$('discussion-status').textContent=e.message;}}
 $('discussion-close').onclick=()=>popup.close();
 popup.addEventListener('close',()=>{if(discussion)discussionDrafts.set(discussion.storageKey,$('discussion-body').value);discussion=null;const suppress=suppressCloseRefresh;suppressCloseRefresh=false;if(!suppress&&dialog.open)refresh();});
 $('discussion-body').oninput=()=>{if(discussion)discussionDrafts.set(discussion.storageKey,$('discussion-body').value);};
 $('discussion-list').onclick=async e=>{const b=e.target.closest('button');const active=discussion;if(!b||discussionBusy||!active)return;if(b.dataset.commentReply){replyTo=b.dataset.commentReply;replyBanner();$('discussion-body').focus();return;}discussionBusy=true;try{if(b.dataset.commentLike)await discuss('like',b.dataset.commentLike,undefined,undefined,active.kind);else if(b.dataset.commentDelete){if(!await ArcadeDialogs.ask({title:'Delete this comment?',message:'This removes the comment for everyone. This cannot be undone.',acceptLabel:'Delete comment',danger:true}))return;if(discussion!==active)return;await discuss('delete',b.dataset.commentDelete,undefined,undefined,active.kind);}else return;if(discussion===active)await loadDiscussion();}catch(error){if(discussion===active)$('discussion-status').textContent=error.message;}finally{discussionBusy=false;}};
 $('discussion-form').onsubmit=async e=>{e.preventDefault();const active=discussion;if(discussionBusy||!active)return;if(!localModerator&&!signedInUser()){$('discussion-status').textContent='Sign in to join the conversation.';return;}if(Date.now()<nextComment){$('discussion-status').textContent='Please wait 3 seconds between comments.';return;}discussionBusy=true;const button=e.target.querySelector('[type=submit]');button.disabled=true;
  try{const result=await discuss('create',active.id,$('discussion-body').value,replyTo,active.kind);if(result.kind){kindNotice(result);return;}if(result.error)throw Error(result.error);nextComment=Date.now()+3000;discussionDrafts.delete(active.storageKey);if(discussion===active){$('discussion-body').value='';replyTo=null;$('discussion-status').textContent='Comment posted.';await loadDiscussion();}}
  catch(error){if(discussion===active)$('discussion-status').textContent=error.message;}finally{discussionBusy=false;button.disabled=false;}
 };
 let statusFilter='open';
 const suggestionStatus=row=>row.resolved?'resolved':row.declined?'declined':'open';
 function decisionControls(row){
  if(!localModerator)return '';
  const id=esc(row.id);
  if(row.declined||row.resolved)return `<button type="button" data-suggestion-id="${id}" data-decision="open">${row.declined?'Undo decline':'Undo resolve'}</button>`;
  return `<button type="button" data-suggestion-id="${id}" data-decision="resolved">Resolve</button><button type="button" data-suggestion-id="${id}" data-decision="declined">Decline suggestion</button>`;
 }
 async function refresh(useCache=false){
  const gen=++refreshGen;
  try{
   const owner=key();
   let data=feedCache,refreshError='';
   if(useCache!==true||!data){
    try{data=await loadFeed();useCache=false;}
    catch(error){
     if(!data)throw error;
     useCache=true;refreshError='Could not refresh. Showing the last loaded feed.';
    }
   }
   if(gen!==refreshGen||owner!==key())return;feedCache=data;posts=data.posts;badge();
   if(useCache!==true)$('news-updated').textContent='Updated '+new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
   const query=$('news-search').value.trim().toLowerCase(),filter=$('news-filter').value;
   const rows=(tab==='posts'?posts:data.comments.filter(row=>suggestionStatus(row)===statusFilter)).filter(row=>[row.title,row.body,row.name,row.author_label].some(text=>String(text||'').toLowerCase().includes(query))).filter(row=>filter==='unread'&&tab==='posts'?!row.seen&&!seen().has(row.id):filter==='creator'&&tab==='suggestions'?row.creator_liked:true).slice().sort((a,b)=>$('news-sort').value==='popular'?(b.likes||0)-(a.likes||0)||Date.parse(b.created_at)-Date.parse(a.created_at):Date.parse(b.created_at)-Date.parse(a.created_at));
   $('news-results').textContent=`${rows.length} ${tab==='posts'?'updates':'ideas'} · Latest 100 on the board`;
   $('news-list').setAttribute('aria-labelledby','news-'+tab);
   let localLikes=new Set();
   if(localModerator&&tab==='suggestions'){
    if(useCache!==true){
     try{
      const likes=await localAdmin({action:'suggestionLikes'});
      if(gen!==refreshGen||owner!==key())return;
      localLikeCache=new Set(likes.map(row=>row.comment));
     }catch{/* The public suggestions remain readable with the last known creator likes. */}
    }
    localLikes=localLikeCache;
   }
   $('news-reward').hidden=tab!=='suggestions'||(!data.reward&&Boolean(signedInUser()));
   if(!$('news-reward').hidden&&!$('news-reward-art').firstChild)$('news-reward-art').innerHTML=art('news_anchor');
   $('news-reward-progress').value=data.reward?.earned?10:Math.min(10,data.reward?.approved||0);
   $('news-reward-copy').textContent=data.reward?.earned?'Front-Page Thinker achievement earned · Empyrorite News Cubie unlocked!':`Empyrorite News Cubie · ${data.reward?.approved||0}/10 suggestions liked by Nate or Aidan. Each suggestion counts once. Sign in to save your reward.`;
   if(useCache!==true&&data.reward&&signedInUser()&&typeof accountApp!=='undefined'&&(data.reward.earned?(!saved.shop.owned.includes('news_anchor')||!saved.achievements.unlocked.news_ideas_10):saved.achievements.stats.creatorApprovedIdeas!==Number(data.reward.approved))){
    try{await accountApp.controller.flush();await accountApp.controller.pull();if(gen===refreshGen&&owner===key())accountApp.applyCurrent();}catch{}
   }
   if(gen!==refreshGen||owner!==key())return;
   dialog.querySelectorAll('video').forEach(video=>video.pause());
   avatars.disconnect();
   $('news-list').innerHTML=tab==='posts'?rows.map(p=>`<article class="news-entry ${p.author_label==='Aidan, the gametester'?'news-fire':'news-galaxy'}" data-post="${esc(p.id)}"><p class="eyebrow">${esc(p.author_label||'Nate, the creator')} · ${esc(new Date(p.created_at).toLocaleDateString())}</p><h3>${esc(p.title)}</h3>${postBody(p.body)}<button data-like="${esc(p.id)}" aria-pressed="${Boolean(localModerator?p.local_liked:p.liked)}">${(localModerator?p.local_liked:p.liked)?'♥ Liked':'♡ Like'} · ${Number(p.likes)||0}</button>${discussionButton('post',p.id,p.comment_count)}${moderator?` <button data-delete-post="${esc(p.id)}">Delete post</button>`:''}</article>`).join('')||'<p class="news-empty">Fresh from the arcade, soon.<br>Updates and bug fixes will appear here.</p>':
   rows.map(c=>`<article class="news-entry news-suggestion is-${suggestionStatus(c)}"><header class="news-author"><span class="news-avatar" data-cubie="${esc(c.cubie)}"></span><div><strong>${esc(c.name)}</strong><div>${(c.medals||[]).map(m=>`${['','🥇','🥈','🥉'][m.place]||''} ${esc(m.game)}`).join(' · ')}</div><small>${esc(new Date(c.created_at).toLocaleString())}</small></div></header>${localModerator?`<div class="news-decisions">${decisionControls(c)}</div>`: ''}<p class="news-body">${esc(c.original_body??c.body)}</p>${c.declined?'<p class="news-decision">Declined by the creator</p>':c.resolved?'<p class="news-decision">Resolved by the creator</p>':''}${attachmentButton(c)}<button data-suggestion-like="${esc(c.id)}" aria-pressed="${Boolean(localModerator?localLikes.has(c.id):c.liked)}">${(localModerator?localLikes.has(c.id):c.liked)?'♥ Liked':'♡ Like'} · ${Number(c.likes)||0}</button>${creatorLikes(c)}  ${moderator?`<button data-delete="${esc(c.id)}">Delete for everyone</button> <button data-block="${esc(c.id)}">Block commenting</button>`:''}${discussionButton('suggestion',c.id,c.replies?.length,c.unread_count)}</article>`).join('')||`<p class="news-empty">No ${statusFilter} suggestions yet.</p>`;
   if(!rows.length&&(query||filter!=='all'))$('news-list').innerHTML='<p class="news-empty">No matches yet. Try another search or choose Everything.</p>';
   for(const avatar of $('news-list').querySelectorAll('.news-avatar'))avatars.observe(avatar);
   $('news-status').textContent=refreshError;observe();musicState();
  }catch(e){if(gen===refreshGen)$('news-status').textContent=e.message;}
 }
 async function act(fn){if(busy)return;busy=true;try{await fn();}catch(e){$(editor.open?'news-editor-status':'news-status').textContent=e.message;}finally{busy=false;}}
 $('news-open').onclick=()=>{$('news-sort').value=globalThis.ArcadeSettings?.get('newsSort')||'newest';$('news-filter').value=globalThis.ArcadeSettings?.get('newsFilter')||'all';dialog.showModal();musicState();refresh();};
 $('news-close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{editor.close();if(popup.open){suppressCloseRefresh=true;popup.close();}stop();dialog.querySelectorAll('video').forEach(video=>video.pause());musicState();});
 for(const event of ['play','pause','ended','emptied'])dialog.addEventListener(event,e=>{if(e.target.tagName==='VIDEO'){if(event==='play')dialog.querySelectorAll('video').forEach(video=>{if(video!==e.target)video.pause();});musicState();}},true);
 document.addEventListener('visibilitychange',observe);
 $('news-refresh').onclick=()=>act(async()=>{const button=$('news-refresh');button.disabled=true;button.textContent='Refreshing…';try{await refresh();}finally{button.disabled=false;button.textContent='Refresh';}});
 for(const id of ['news-search','news-sort','news-filter'])$(id).addEventListener(id==='news-search'?'input':'change',()=>refresh(true));
 function selectStatus(value){
  statusFilter=value;
  for(const button of $('news-status-tabs').querySelectorAll('button'))button.setAttribute('aria-pressed',String(button.dataset.statusFilter===value));
  $('news-scroll').scrollTop=0;
 }
 $('news-status-tabs').onclick=e=>{
  const button=e.target.closest('[data-status-filter]');
  if(button){selectStatus(button.dataset.statusFilter);refresh(true);}
 };
 for(const name of ['posts','suggestions'])$('news-'+name).onclick=()=>{tab=name;$('news-status-tabs').hidden=tab!=='suggestions';for(const t of ['posts','suggestions'])$('news-'+t).setAttribute('aria-selected',String(t===tab));updateEditor();refresh();};
 $('news-list').onclick=e=>{act(async()=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.attachment){await showAttachment(b);return;}
  if(b.dataset.discussion){await openDiscussion(b.dataset.discussion,b.dataset.kind);return;}
  if(b.dataset.decision){
   if(!localModerator)return;
   await localAdmin({action:'setSuggestionStatus',id:b.dataset.suggestionId,status:b.dataset.decision});
   await refresh();
   $('news-status').textContent='Suggestion moved to '+b.dataset.decision+'.';
   return;
  }
  if(b.dataset.suggestionLike){if(localModerator)await localAdmin({action:'suggestionLike',id:b.dataset.suggestionLike});else await rpc('news_suggestion_like',{target:b.dataset.suggestionLike});}
  if(b.dataset.like){if(localModerator)await localAdmin({action:'postLike',id:b.dataset.like});else await rpc('news_action',{action:'like',target:b.dataset.like});}
  for(const [field,action] of [['delete','delete'],['block','block'],['deletePost','deletePost']])if(b.dataset[field]){
   if(!await ArcadeDialogs.ask({title:action==='block'?'Block this player?':'Delete this post or suggestion?',message:action==='block'?'This player will no longer be able to comment until a moderator unblocks them.':'This removes it for everyone. This cannot be undone.',acceptLabel:action==='block'?'Block commenting':'Delete for everyone',danger:true}))return;
   await admin({action,id:b.dataset[field]});
  }
  await refresh();
 });};
 $('news-compose').onsubmit=e=>{e.preventDefault();act(async()=>{
  const form=$('news-compose'),submit=form.querySelector('[type=submit]');
  const comment=$('news-comment'),picker=$('news-file'),file=picker.files[0];
  submit.disabled=comment.disabled=picker.disabled=true;
  if(file)submit.textContent='Uploading…';
  try{
   const result=await sendSuggestion(comment.value,file);
   if(result.kind){kindNotice(result);return;}
   if(result.error)throw Error(result.error);
   form.reset();editor.close();selectStatus('open');
   await refresh();
  }finally{
   submit.disabled=comment.disabled=picker.disabled=false;
   submit.textContent='Post suggestion';
  }
 });};
 $('news-kind-close').onclick=()=>$('news-kind').close();
 $('news-publish').onsubmit=e=>{e.preventDefault();act(async()=>{await admin({action:'publish',title:$('news-title').value,body:$('news-body').value});$('news-publish').reset();editor.close();await refresh();});};
 $('news-blocked').onclick=()=>act(async()=>{
  const rows=await admin({action:'blocked'});$('news-block-list').replaceChildren();
  for(const row of rows){const b=document.createElement('button');b.textContent='Unblock '+(row.handle||'player');b.onclick=()=>act(async()=>{await admin({action:'unblock',id:row.owner});b.remove();});$('news-block-list').append(b);}
  if(!rows.length)$('news-block-list').textContent='No blocked players.';
 });
 watchIdentity();
 if(typeof accountApp!=='undefined'&&accountApp?.ready?.then)accountApp.ready.then(watchIdentity, ()=>{});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)watchIdentity();});
 setInterval(watchIdentity,10000);
 refresh();setInterval(()=>{if(!document.hidden&&!busy&&!popup.open&&![...dialog.querySelectorAll('video')].some(video=>!video.paused&&!video.ended))refresh();},60000);
})();
