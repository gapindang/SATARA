-- Untuk proyek Supabase yang sudah menjalankan schema.sql sebelumnya.
-- Menambahkan tema pulau faktual dan katalog sebelumnya tanpa menghapus progres lama.
begin;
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

alter table public.learning_progress drop constraint if exists learning_progress_lesson_id_check;
do $$ begin
 if not exists(select 1 from pg_constraint where conname='learning_progress_lesson_id_fkey' and conrelid='public.learning_progress'::regclass) then
  alter table public.learning_progress add constraint learning_progress_lesson_id_fkey foreign key(lesson_id) references public.lesson_catalog(id);
 end if;
end $$;
create or replace function public.save_learning_progress(p_lesson_id text,p_completed boolean default false,p_answers integer[] default null,p_reflection text default null)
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

revoke all on function public.save_learning_progress(text,boolean,integer[],text) from public,anon;
grant execute on function public.save_learning_progress(text,boolean,integer[],text) to authenticated;
commit;
