-- SkillSwap schema: run in Supabase SQL editor
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text, bio text, avatar_url text, created_at timestamptz default now());
create table skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  kind text not null check (kind in ('teach','learn')),
  title text not null,
  category text not null check (category in ('Technology','Academics','Arts & Design','Music','Languages','Fitness','Others')),
  level text not null check (level in ('Beginner','Intermediate','Advanced')),
  availability text, description text, created_at timestamptz default now());
create table swap_requests (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references profiles(id) on delete cascade,
  receiver_id uuid not null references profiles(id) on delete cascade,
  requested_skill_id uuid not null references skills(id) on delete cascade,
  offered_skill_id uuid references skills(id) on delete set null,
  message text,
  status text not null default 'pending' check (status in ('pending','accepted','declined','completed')),
  created_at timestamptz default now(), check (requester_id <> receiver_id));

create function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin insert into profiles(id, display_name) values (new.id, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email,'@',1))); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

alter table profiles enable row level security;
alter table skills enable row level security;
alter table swap_requests enable row level security;
create policy "profiles readable" on profiles for select using (true);
create policy "own profile update" on profiles for update using (auth.uid() = id);
create policy "skills readable" on skills for select using (true);
create policy "own skill insert" on skills for insert with check (auth.uid() = user_id);
create policy "own skill update" on skills for update using (auth.uid() = user_id);
create policy "own skill delete" on skills for delete using (auth.uid() = user_id);
create policy "parties read requests" on swap_requests for select using (auth.uid() in (requester_id, receiver_id));
create policy "requester creates" on swap_requests for insert with check (auth.uid() = requester_id);
create policy "parties update status" on swap_requests for update using (auth.uid() in (requester_id, receiver_id));
create policy "requester deletes pending" on swap_requests for delete using (auth.uid() = requester_id and status = 'pending');

insert into storage.buckets (id, name, public) values ('avatars','avatars',true) on conflict do nothing;
create policy "avatar read" on storage.objects for select using (bucket_id = 'avatars');
create policy "avatar upload own folder" on storage.objects for insert to authenticated with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
