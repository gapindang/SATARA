-- Opsional: jalankan HANYA pada database uji lokal terpisah.
-- Membutuhkan schema.sql serta auth.users dan auth.uid() dari Supabase.
-- Seluruh data pengujian dibatalkan oleh ROLLBACK.
begin;
insert into auth.users(id,email,raw_user_meta_data) values
 ('00000000-0000-0000-0000-000000000001','student-a@example.test','{"display_name":"Siswa A"}'),
 ('00000000-0000-0000-0000-000000000002','student-b@example.test','{"display_name":"Siswa B"}'),
 ('00000000-0000-0000-0000-000000000003','teacher@example.test','{"display_name":"Guru"}');
update public.profiles set role='teacher' where id='00000000-0000-0000-0000-000000000003';
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',true);
select public.save_learning_progress('jawa-puisi',true,array[1,0,2],'Tulisan Siswa A');
select public.save_learning_progress('jawa-puisi',false,array[0,1,0],null);
do $$ begin
 if (select quiz_score from public.learning_progress where lesson_id='jawa-puisi')<>3 then raise exception 'Best score regressed'; end if;
 if (select count(*) from public.profiles)<>1 then raise exception 'Student sees another profile'; end if;
 begin update public.profiles set role='teacher' where id=auth.uid(); raise exception 'Student role escalation succeeded'; exception when insufficient_privilege then null; end;
 begin insert into public.learning_progress(user_id,lesson_id,quiz_score) values(auth.uid(),'sumatra-puisi',3); raise exception 'Direct progress write succeeded'; exception when insufficient_privilege then null; end;
 begin insert into public.classrooms(name,teacher_id) values('Forbidden class',auth.uid()); raise exception 'Student created a class'; exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',true);
do $$ begin if (select count(*) from public.learning_progress)<>0 then raise exception 'Student B reads Student A'; end if; end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',true);
insert into public.classrooms(name,teacher_id) values('Kelas Uji',auth.uid());
do $$ begin if (select count(*) from public.learning_progress)<>0 then raise exception 'Teacher sees unjoined student'; end if; end $$;
reset role;
update public.classrooms set code='ABCDEF12' where name='Kelas Uji' and teacher_id='00000000-0000-0000-0000-000000000003';
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',true);
select public.join_classroom('ABCDEF12');
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',true);
do $$ begin
 if (select count(*) from public.learning_progress)<>1 then raise exception 'Teacher cannot read member progress'; end if;
 if (select count(*) from public.profiles)<>2 then raise exception 'Teacher profile scoping failed'; end if;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',true);
do $$ begin
 for i in 1..20 loop if not public.consume_tutor_request() then raise exception 'Quota denied early'; end if; end loop;
 if public.consume_tutor_request() then raise exception 'Quota exceeded 20'; end if;
end $$;
reset role;
set local role anon;
do $$ begin
 begin perform * from public.learning_progress; raise exception 'Anonymous progress read succeeded'; exception when insufficient_privilege then null; end;
end $$;
rollback;
