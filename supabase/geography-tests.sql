-- Jalankan setelah schema.sql atau migrasi provinsi pada database uji.
begin;
insert into auth.users(id,email,raw_user_meta_data) values
 ('00000000-0000-0000-0000-000000000004','theme-a@example.test','{"display_name":"Siswa Tema A"}'),
 ('00000000-0000-0000-0000-000000000005','theme-b@example.test','{"display_name":"Siswa Tema B"}');
do $$ begin if (select count(*) from public.lesson_catalog)<>435 then raise exception 'Catalog does not match frontend'; end if; end $$;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000004',true);
select public.save_learning_progress('jawa-puisi',true,array[1,0,2],'Materi pengantar');
select public.save_learning_progress('bali-subak-drama',true,array[1,0,2],'Drama tentang pembagian air subak');
select public.save_learning_progress('bali-subak-drama',false,array[0,0,0],null);
select public.save_learning_progress('pulau-jawa-panas-bumi-puisi',false,null,'Puisi dari kajian panas bumi');
do $$ begin
 if (select count(*) from public.learning_progress)<>3 then raise exception 'Legacy and thematic progress are not independent'; end if;
 if (select quiz_score from public.learning_progress where lesson_id='bali-subak-drama')<>3 then raise exception 'Best thematic score was lost'; end if;
 if (select reflection from public.learning_progress where lesson_id='bali-subak-drama')<>'Drama tentang pembagian air subak' then raise exception 'Thematic reflection was lost'; end if;
 begin
  perform public.save_learning_progress('bali-tidak-ada-puisi',true,null,null);
  raise exception 'Invalid theme was accepted';
 exception when raise_exception then
  if SQLERRM<>'Materi tidak valid.' then raise; end if;
 end;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000005',true);
do $$ begin if (select count(*) from public.learning_progress)<>0 then raise exception 'Theme progress leaked across users'; end if; end $$;
reset role;
rollback;
