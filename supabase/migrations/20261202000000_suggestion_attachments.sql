create table news_private.attachments (
  comment_id uuid primary key references news_private.comments(id) on delete cascade,
  mime text not null,
  contents bytea not null check (octet_length(contents) between 1 and 3145728)
);

create or replace function public.news_action(action text, target uuid default null, body text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare who uuid := auth.uid(); comment_id uuid; person news_private.people; until_time timestamptz;
begin
  if who is null or exists(select 1 from accounts_private.deleted_accounts where owner = who) then
    raise exception 'Sign in to participate';
  end if;
  if action = 'seen' then
    insert into news_private.seen values(target, who) on conflict do nothing;
  elsif action = 'like' then
    if not exists(select 1 from accounts_private.identities where owner = who and active) then
      raise exception 'Create an account to like posts';
    end if;
    perform pg_advisory_xact_lock(hashtextextended(who::text, 1));
    delete from news_private.likes where post = target and owner = who;
    if not found then insert into news_private.likes values(target, who); end if;
  elsif action = 'comment' then
    if not exists(select 1 from accounts_private.identities where owner = who and active) then
      raise exception 'Create an account to suggest ideas';
    end if;
    insert into news_private.people(owner) values(who) on conflict do nothing;
    select * into person from news_private.people where owner = who for update;
    if person.blocked then return jsonb_build_object('error', 'Commenting has been blocked by the moderator.'); end if;
    if person.banned_until > now() then return jsonb_build_object('error', 'Commenting is paused until ' || person.banned_until, 'until', person.banned_until); end if;
    if body is null or length(btrim(body)) not between 1 and 1000 then raise exception 'Write between 1 and 1000 characters'; end if;
    if news_private.unkind(body) then
      until_time := now() + case when person.strikes + 1 >= 5 then interval '24 hours' else interval '10 minutes' end;
      update news_private.people set strikes = strikes + 1, banned_until = until_time where owner = who;
      return jsonb_build_object('kind', true, 'hours', person.strikes + 1 >= 5, 'until', until_time);
    end if;
    if person.last_comment > now() - interval '3 seconds' then return jsonb_build_object('error', 'Please wait 3 seconds between suggestions.'); end if;
    insert into news_private.comments(owner, body) values(who, btrim(body)) returning id into comment_id;
    update news_private.people set last_comment = now() where owner = who;
    return jsonb_build_object('id', comment_id);
  else raise exception 'Unknown action'; end if;
  return '{}'::jsonb;
end $$;

-- Keep the existing identity, moderation and cooldown checks in the same transaction.
create function public.news_attach_suggestion(body text, mime text, encoded text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb; payload bytea; valid boolean;
begin
  result := public.news_action('comment', null, body);
  if not result ? 'id' then return result; end if;
  if encoded is null or length(encoded) not between 4 and 4194304 then
    raise exception 'Choose a file up to 3 MB.';
  end if;
  payload := decode(encoded, 'base64');
  valid := case mime
    when 'image/png' then substring(payload from 1 for 8) = decode('89504e470d0a1a0a','hex')
    when 'image/jpeg' then substring(payload from 1 for 3) = decode('ffd8ff','hex')
    when 'image/gif' then substring(payload from 1 for 6) in (convert_to('GIF87a','UTF8'),convert_to('GIF89a','UTF8'))
    when 'image/webp' then substring(payload from 1 for 4) = convert_to('RIFF','UTF8') and substring(payload from 9 for 4) = convert_to('WEBP','UTF8')
    when 'video/mp4' then substring(payload from 5 for 4) = convert_to('ftyp','UTF8')
    when 'video/webm' then substring(payload from 1 for 4) = decode('1a45dfa3','hex')
    else false end;
  if not valid then raise exception 'Unsupported attachment format.'; end if;
  insert into news_private.attachments values ((result->>'id')::uuid, mime, payload);
  return result;
end $$;

create function public.news_attachment(target uuid) returns text
language sql stable security definer set search_path='' as $$
  select replace(encode(contents, 'base64'), chr(10), '') from news_private.attachments where comment_id=target
$$;
revoke all on function public.news_attach_suggestion(text,text,text), public.news_attachment(uuid) from public, anon, authenticated;
grant execute on function public.news_attach_suggestion(text,text,text) to authenticated;
grant execute on function public.news_attachment(uuid) to anon, authenticated;

create or replace function public.news_feed() returns jsonb language sql stable security definer set search_path='' as $$
 with totals as (
 select s.player_id,s.mode,round(sum(s.total::numeric*leaderboard_private.weight_quarters(s.mode,s.difficulty))/4) score,max(s.achieved_at) achieved
 from leaderboard_private.scores s where accounts_private.visible(s.player_id) group by s.player_id,s.mode
 ), ranked as (select player_id,mode,row_number() over(partition by mode order by score desc,achieved,player_id) place from totals)
 select jsonb_build_object('posts',coalesce((select jsonb_agg(row_to_json(p) order by p.created_at desc) from (
 select p.*, (select count(*) from news_private.replies r where r.post=p.id) comment_count, ((select count(*) from news_private.likes l where l.post=p.id)+p.local_liked::int) likes,
 exists(select 1 from news_private.likes l where l.post=p.id and l.owner=auth.uid()) liked,
 exists(select 1 from news_private.seen s where s.post=p.id and s.owner=auth.uid()) seen
 from news_private.posts p order by created_at desc limit 100) p),'[]'::jsonb),
 'reward',jsonb_build_object('approved',news_private.approved_count(auth.uid()),'earned',exists(select 1 from news_private.rewards where owner=auth.uid())),
 'comments',coalesce((select jsonb_agg(row_to_json(c) order by c.created_at desc) from (
 select c.id,c.body,(select a.mime from news_private.attachments a where a.comment_id=c.id) media_type,c.created_at,c.owner=auth.uid() mine,
 (select count(*) from news_private.replies r where r.comment=c.id and c.owner=auth.uid() and r.owner is distinct from auth.uid() and not exists(select 1 from news_private.reply_seen s where s.reply=r.id and s.owner=auth.uid())) unread_count,
 coalesce((select jsonb_agg(name order by name) from (select distinct news_private.creator_label(l.actor,l.owner) name from news_private.suggestion_likes l where l.comment=c.id) creators where name is not null),'[]'::jsonb) creator_likes,
 coalesce((select jsonb_agg(jsonb_build_object('id',r.id,'body',r.body,'label',r.label,'created_at',r.created_at) order by r.created_at,r.id) from news_private.replies r where r.comment=c.id),'[]'::jsonb) replies,
 (select count(*) from news_private.suggestion_likes l where l.comment=c.id) likes,
 exists(select 1 from news_private.suggestion_likes l where l.comment=c.id and l.owner=auth.uid()) liked,
 exists(select 1 from news_private.suggestion_likes l where l.comment=c.id and (l.actor='local_creator' or exists(select 1 from news_private.team t join accounts_private.identities i on i.owner=t.owner and i.active where t.owner=l.owner))) creator_liked,
 coalesce(t.label,i.handle,p.display_name,'Player') name,coalesce(p.cubie,'classic') cubie,
 coalesce((select jsonb_agg(jsonb_build_object('game',r.mode,'place',r.place)) from ranked r where r.player_id=c.owner and r.place<=3),'[]'::jsonb) medals
 from news_private.comments c left join accounts_private.profiles p on p.owner=c.owner left join accounts_private.identities i on i.owner=c.owner left join news_private.team t on t.owner=c.owner
 order by (select count(*) from news_private.replies r where r.comment=c.id and c.owner=auth.uid() and r.owner is distinct from auth.uid() and not exists(select 1 from news_private.reply_seen s where s.reply=r.id and s.owner=auth.uid())) desc,c.created_at desc limit 100) c),'[]'::jsonb));
$$;
notify pgrst,'reload schema';
