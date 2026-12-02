-- Jalankan sekali di SQL Editor proyek Supabase baru.
-- Tidak membutuhkan service-role key di aplikasi.
begin;
create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null default 'Penjelajah' check (char_length(display_name) between 1 and 80),
 role text not null default 'student' check (role in ('student','teacher')),
 created_at timestamptz not null default now()
);
create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
 insert into public.profiles(id,display_name)
 values(new.id,left(coalesce(nullif(trim(new.raw_user_meta_data->>'display_name'),''),'Penjelajah'),80));
 return new;
end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
-- Tambahkan profil untuk pengguna yang sudah ada sebelum migrasi.
insert into public.profiles(id,display_name) select id,left(coalesce(nullif(trim(raw_user_meta_data->>'display_name'),''),'Penjelajah'),80) from auth.users on conflict(id) do nothing;
create table if not exists public.lesson_catalog (id text primary key);
insert into public.lesson_catalog(id)
select r || '-' || g from unnest(array['sumatra','jawa','kalimantan','sulawesi','nusa-tenggara','maluku','papua']) r
cross join unnest(array['puisi','prosa','drama']) g
on conflict do nothing;
insert into public.lesson_catalog(id)
select province || '-' || theme || '-' || genre from (values
 ('aceh','saman'),
 ('aceh','kopi-gayo'),
 ('aceh','hutan-leuser'),
 ('sumatera-utara','danau-toba'),
 ('sumatera-utara','ulos'),
 ('sumatera-utara','hutan-batang-toru'),
 ('sumatera-barat','rumah-gadang'),
 ('sumatera-barat','danau-maninjau'),
 ('sumatera-barat','rendang'),
 ('riau','tenun-siak'),
 ('riau','sungai-siak'),
 ('riau','zapin'),
 ('jambi','sungai-batanghari'),
 ('jambi','batik-jambi'),
 ('jambi','candi-muaro-jambi'),
 ('sumatera-selatan','sungai-musi'),
 ('sumatera-selatan','songket-palembang'),
 ('sumatera-selatan','rumah-limas'),
 ('bengkulu','rafflesia'),
 ('bengkulu','tabot'),
 ('bengkulu','danau-dendam-tak-sudah'),
 ('lampung','tapis'),
 ('lampung','way-kambas'),
 ('lampung','kain-kapal'),
 ('kepulauan-bangka-belitung','pantai-batu-granit'),
 ('kepulauan-bangka-belitung','nganggung'),
 ('kepulauan-bangka-belitung','kebun-lada'),
 ('kepulauan-riau','pulau-penyengat'),
 ('kepulauan-riau','mak-yong'),
 ('kepulauan-riau','mangrove-pesisir'),
 ('jakarta','ondel-ondel'),
 ('jakarta','kota-tua'),
 ('jakarta','mangrove-angke'),
 ('jawa-barat','angklung'),
 ('jawa-barat','kampung-naga'),
 ('jawa-barat','lanskap-kebun-teh'),
 ('jawa-tengah','batik-lasem'),
 ('jawa-tengah','dataran-tinggi-dieng'),
 ('jawa-tengah','sedekah-laut'),
 ('yogyakarta','wayang-kulit'),
 ('yogyakarta','lereng-merapi'),
 ('yogyakarta','pesisir-gunungkidul'),
 ('jawa-timur','reog-ponorogo'),
 ('jawa-timur','lanskap-bromo'),
 ('jawa-timur','mangrove-wonorejo'),
 ('banten','masyarakat-baduy'),
 ('banten','ujung-kulon'),
 ('banten','debus'),
 ('bali','subak'),
 ('bali','kecak'),
 ('bali','penglipuran'),
 ('nusa-tenggara-barat','tenun-sasak'),
 ('nusa-tenggara-barat','rinjani'),
 ('nusa-tenggara-barat','tambora'),
 ('nusa-tenggara-timur','tenun-ikat'),
 ('nusa-tenggara-timur','komodo'),
 ('nusa-tenggara-timur','pasola'),
 ('kalimantan-barat','tembawang'),
 ('kalimantan-barat','sungai-kapuas'),
 ('kalimantan-barat','tenun-ikat-dayak'),
 ('kalimantan-tengah','rumah-betang'),
 ('kalimantan-tengah','hutan-sebangau'),
 ('kalimantan-tengah','kerajinan-rotan'),
 ('kalimantan-selatan','pasar-terapung'),
 ('kalimantan-selatan','sasirangan'),
 ('kalimantan-selatan','pegunungan-meratus'),
 ('kalimantan-timur','sungai-mahakam'),
 ('kalimantan-timur','manik-manik-dayak'),
 ('kalimantan-timur','pesut-mahakam'),
 ('kalimantan-utara','sungai-kayan'),
 ('kalimantan-utara','iraw-tengkayu'),
 ('kalimantan-utara','mangrove-tarakan'),
 ('sulawesi-utara','bunaken'),
 ('sulawesi-utara','kolintang'),
 ('sulawesi-utara','kabasaran'),
 ('sulawesi-tengah','tenun-donggala'),
 ('sulawesi-tengah','danau-poso'),
 ('sulawesi-tengah','lembah-bada'),
 ('sulawesi-selatan','pinisi'),
 ('sulawesi-selatan','tenun-sengkang'),
 ('sulawesi-selatan','karst-maros-pangkep'),
 ('sulawesi-tenggara','wakatobi'),
 ('sulawesi-tenggara','tenun-buton'),
 ('sulawesi-tenggara','kabhanti'),
 ('gorontalo','karawo'),
 ('gorontalo','tumbilotohe'),
 ('gorontalo','danau-limboto'),
 ('sulawesi-barat','sandeq'),
 ('sulawesi-barat','tenun-mandar'),
 ('sulawesi-barat','mangrove-pesisir-mandar'),
 ('maluku','sasi'),
 ('maluku','pela-gandong'),
 ('maluku','rempah-banda'),
 ('maluku-utara','rempah-ternate-tidore'),
 ('maluku-utara','cakalele'),
 ('maluku-utara','lanskap-halmahera'),
 ('papua','danau-sentani'),
 ('papua','isolo-sentani'),
 ('papua','sagu'),
 ('papua-barat','pegunungan-arfak'),
 ('papua-barat','rumah-kaki-seribu'),
 ('papua-barat','mangrove-teluk-bintuni'),
 ('papua-barat-daya','raja-ampat'),
 ('papua-barat-daya','hutan-waigeo'),
 ('papua-barat-daya','kehidupan-pesisir-sorong'),
 ('papua-tengah','danau-paniai'),
 ('papua-tengah','budaya-kamoro'),
 ('papua-tengah','pesisir-mimika'),
 ('papua-pegunungan','lembah-baliem'),
 ('papua-pegunungan','noken'),
 ('papua-pegunungan','kebun-ubi'),
 ('papua-selatan','ukiran-asmat'),
 ('papua-selatan','wasur'),
 ('papua-selatan','lanskap-boven-digoel')
) as topics(province,theme)
cross join unnest(array['puisi','prosa','drama']) genre
on conflict do nothing;

-- Tema pulau berbasis sumber; 24 tema x 3 genre.
insert into public.lesson_catalog(id)
select 'pulau-' || island || '-' || topic || '-' || genre from (values
 ('sumatra','lubuk-larangan'),
 ('sumatra','hutan-leuser'),
 ('sumatra','banjir-sumatra'),
 ('jawa','pranata-mangsa'),
 ('jawa','panas-bumi'),
 ('jawa','longsor-jawa'),
 ('kalimantan','hutan-adat'),
 ('kalimantan','gambut-sebangau'),
 ('kalimantan','banjir-melawi'),
 ('sulawesi','pinisi'),
 ('sulawesi','karst-maros'),
 ('sulawesi','pesisir-sulut'),
 ('bali','subak'),
 ('bali','hutan-batur'),
 ('bali','limbah-suwung'),
 ('nusa-tenggara','awig-awig'),
 ('nusa-tenggara','rumput-laut'),
 ('nusa-tenggara','hari-tanpa-hujan'),
 ('maluku','sasi'),
 ('maluku','tuna-maluku'),
 ('maluku','gempa-banda'),
 ('papua','noken'),
 ('papua','sagu'),
 ('papua','karhutla-merauke')
) as topics(island,topic)
cross join unnest(array['puisi','prosa','drama']) genre
on conflict do nothing;
alter table public.lesson_catalog enable row level security;
revoke all on public.lesson_catalog from anon,authenticated;

create table public.learning_progress (
 user_id uuid not null references public.profiles(id) on delete cascade,
 lesson_id text not null references public.lesson_catalog(id),
 completed boolean not null default false,
 quiz_score smallint check (quiz_score between 0 and 3),
 reflection text not null default '' check (char_length(reflection)<=5000),
 updated_at timestamptz not null default now(),
 primary key(user_id,lesson_id)
);
create table public.classrooms (
 id uuid primary key default gen_random_uuid(),
 teacher_id uuid not null references public.profiles(id) on delete cascade,
 name text not null check (char_length(name) between 1 and 80),
 code text not null unique default upper(left(replace(gen_random_uuid()::text,'-',''),8)),
 created_at timestamptz not null default now()
);
create table public.class_members (
 classroom_id uuid not null references public.classrooms(id) on delete cascade,
 student_id uuid not null references public.profiles(id) on delete cascade,
 joined_at timestamptz not null default now(),
 primary key(classroom_id,student_id)
);
create index class_members_student_idx on public.class_members(student_id);
create index classrooms_teacher_idx on public.classrooms(teacher_id);
create function public.is_teacher() returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.profiles where id=auth.uid() and role='teacher');
$$;
create function public.owns_class(p_id uuid) returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.classrooms where id=p_id and teacher_id=auth.uid());
$$;
create function public.is_class_member(p_id uuid) returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.class_members where classroom_id=p_id and student_id=auth.uid());
$$;
create function public.teaches_student(p_id uuid) returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.class_members m join public.classrooms c on c.id=m.classroom_id where m.student_id=p_id and c.teacher_id=auth.uid());
$$;
alter table public.profiles enable row level security;
alter table public.learning_progress enable row level security;
alter table public.classrooms enable row level security;
alter table public.class_members enable row level security;
revoke all on public.profiles,public.learning_progress,public.classrooms,public.class_members from anon,authenticated;
grant select on public.profiles,public.learning_progress,public.classrooms,public.class_members to authenticated;
grant update(display_name) on public.profiles to authenticated;
grant insert(name,teacher_id) on public.classrooms to authenticated;
create policy profiles_read on public.profiles for select to authenticated using(id=(select auth.uid()) or public.teaches_student(id));
create policy profiles_update_name on public.profiles for update to authenticated using(id=(select auth.uid())) with check(id=(select auth.uid()));
create policy progress_read on public.learning_progress for select to authenticated using(user_id=(select auth.uid()) or public.teaches_student(user_id));
create policy classrooms_read on public.classrooms for select to authenticated using(teacher_id=(select auth.uid()) or public.is_class_member(id));
create policy classrooms_create on public.classrooms for insert to authenticated with check(teacher_id=(select auth.uid()) and public.is_teacher());
create policy class_members_read on public.class_members for select to authenticated using(student_id=(select auth.uid()) or public.owns_class(classroom_id));
create function public.save_learning_progress(p_lesson_id text,p_completed boolean default false,p_answers integer[] default null,p_reflection text default null)
returns setof public.learning_progress language plpgsql security definer set search_path = '' as $$
declare score smallint := null; uid uuid := auth.uid();
begin
 if uid is null then raise exception 'Silakan masuk terlebih dahulu.'; end if;
 if p_lesson_id is null or not exists(select 1 from public.lesson_catalog where id=p_lesson_id) then raise exception 'Materi tidak valid.'; end if;
 if p_reflection is not null and char_length(p_reflection)>5000 then raise exception 'Tulisan maksimal 5000 karakter.'; end if;
 if p_answers is not null then
  if cardinality(p_answers)<>3 or array_ndims(p_answers)<>1 or array_lower(p_answers,1)<>1 or exists(select 1 from unnest(p_answers) a where a is null or a<0 or a>2) then raise exception 'Jawab ketiga pertanyaan dengan pilihan yang valid.'; end if;
  -- Kunci kuis pengantar sesuai src/lib/content.ts.
  score := (case when p_answers[1]=1 then 1 else 0 end)+(case when p_answers[2]=0 then 1 else 0 end)+(case when p_answers[3]=2 then 1 else 0 end);
 end if;
 return query insert into public.learning_progress as lp(user_id,lesson_id,completed,quiz_score,reflection)
 values(uid,p_lesson_id,coalesce(p_completed,false),score,coalesce(p_reflection,''))
 on conflict(user_id,lesson_id) do update set
 completed=lp.completed or excluded.completed,
 quiz_score=greatest(lp.quiz_score,excluded.quiz_score),
 reflection=case when p_reflection is null then lp.reflection else p_reflection end,
 updated_at=now()
 returning *;
end; $$;
create function public.join_classroom(p_code text) returns uuid language plpgsql security definer set search_path = '' as $$
declare cid uuid; uid uuid := auth.uid();
begin
 if uid is null then raise exception 'Silakan masuk terlebih dahulu.'; end if;
 if not exists(select 1 from public.profiles where id=uid and role='student') then raise exception 'Hanya akun siswa yang dapat bergabung.'; end if;
 if p_code !~ '^[0-9A-F]{8}$' then raise exception 'Kode kelas tidak valid.'; end if;
 select id into cid from public.classrooms where code=upper(trim(p_code));
 if cid is null then raise exception 'Kelas tidak ditemukan. Periksa kembali kode dari guru.'; end if;
 insert into public.class_members(classroom_id,student_id) values(cid,uid) on conflict do nothing;
 return cid;
end; $$;
create table public.tutor_usage (
 user_id uuid not null references public.profiles(id) on delete cascade,
 usage_day date not null default current_date,
 requests integer not null default 0,
 primary key(user_id,usage_day)
);
alter table public.tutor_usage enable row level security;
revoke all on public.tutor_usage from anon,authenticated;
create function public.consume_tutor_request() returns boolean language plpgsql security definer set search_path = '' as $$
declare used integer; uid uuid:=auth.uid();
begin
 if uid is null then return false; end if;
 insert into public.tutor_usage as t(user_id,usage_day,requests) values(uid,current_date,1)
 on conflict(user_id,usage_day) do update set requests=t.requests+1 where t.requests<20
 returning requests into used;
 return used is not null;
end; $$;
revoke all on function public.handle_new_user() from public,anon,authenticated;
revoke all on function public.is_teacher(),public.owns_class(uuid),public.is_class_member(uuid),public.teaches_student(uuid),public.save_learning_progress(text,boolean,integer[],text),public.join_classroom(text),public.consume_tutor_request() from public,anon;
grant execute on function public.is_teacher(),public.owns_class(uuid),public.is_class_member(uuid),public.teaches_student(uuid),public.save_learning_progress(text,boolean,integer[],text),public.join_classroom(text),public.consume_tutor_request() to authenticated;
commit;
-- Verifikasi guru secara manual melalui SQL Editor sesudah mengecek identitas:
-- update public.profiles set role='teacher' where id='UUID-GURU-YANG-DIVERIFIKASI';
