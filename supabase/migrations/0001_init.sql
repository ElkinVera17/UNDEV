create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  completed_lessons text[] not null default '{}',
  streak_days int not null default 0,
  last_active_date date,
  ratings jsonb not null default '{}'
);

create table public.help_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  topic text not null check (char_length(topic) <= 120),
  description text not null check (char_length(description) <= 600),
  status text not null default 'open' check (status in ('open', 'answered')),
  created_at timestamptz not null default now()
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  body text not null,
  tag text not null,
  created_at timestamptz not null default now()
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  author_id uuid not null references auth.users (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table public.likes (
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  primary key (post_id, user_id)
);

create table public.creators_topics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  topic text not null,
  email text not null
);

create index help_requests_user_created_at_idx
  on public.help_requests (user_id, created_at desc);
create index posts_created_at_idx on public.posts (created_at desc);
create index comments_post_created_at_idx on public.comments (post_id, created_at);
create index creators_topics_topic_idx on public.creators_topics (topic);

create function public.create_profile_and_progress_for_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(nullif(pg_catalog.split_part(coalesce(new.email, ''), '@', 1), ''), 'estudiante')
  );

  insert into public.progress (user_id)
  values (new.id);

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.create_profile_and_progress_for_user();

alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.help_requests enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.likes enable row level security;
alter table public.creators_topics enable row level security;

create policy profiles_select_authenticated
  on public.profiles for select to authenticated
  using (true);
create policy profiles_update_own
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy progress_select_own
  on public.progress for select to authenticated
  using (user_id = (select auth.uid()));
create policy progress_insert_own
  on public.progress for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy progress_update_own
  on public.progress for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy help_requests_select_authenticated
  on public.help_requests for select to authenticated
  using (true);
create policy help_requests_insert_own
  on public.help_requests for insert to authenticated
  with check (user_id = (select auth.uid()));

create policy posts_select_authenticated
  on public.posts for select to authenticated
  using (true);
create policy posts_insert_own
  on public.posts for insert to authenticated
  with check (author_id = (select auth.uid()));
create policy posts_delete_own
  on public.posts for delete to authenticated
  using (author_id = (select auth.uid()));

create policy comments_select_authenticated
  on public.comments for select to authenticated
  using (true);
create policy comments_insert_own
  on public.comments for insert to authenticated
  with check (author_id = (select auth.uid()));
create policy comments_delete_own
  on public.comments for delete to authenticated
  using (author_id = (select auth.uid()));

create policy likes_select_authenticated
  on public.likes for select to authenticated
  using (true);
create policy likes_insert_own
  on public.likes for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy likes_delete_own
  on public.likes for delete to authenticated
  using (user_id = (select auth.uid()));

revoke all on public.creators_topics from anon, authenticated;
grant all on public.creators_topics to service_role;

grant select on public.profiles to authenticated;
grant update (display_name, avatar_url) on public.profiles to authenticated;
grant select, insert, update on public.progress to authenticated;
grant select, insert on public.help_requests to authenticated;
grant select, insert, delete on public.posts to authenticated;
grant select, insert, delete on public.comments to authenticated;
grant select, insert, delete on public.likes to authenticated;

create view public.posts_feed
with (security_invoker = true)
as
select
  p.id,
  p.author_id,
  p.title,
  p.body,
  p.tag,
  p.created_at,
  profiles.display_name as author_name,
  count(likes.post_id)::int as likes
from public.posts as p
join public.profiles on profiles.id = p.author_id
left join public.likes on likes.post_id = p.id
group by p.id, profiles.display_name;

grant select on public.posts_feed to authenticated;
