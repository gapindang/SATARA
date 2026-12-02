'use client';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { Brand } from './brand';
import { useSatara } from './provider';
import { currentSession, updatePassword } from '@/lib/supabase';
import { Eye, EyeOff, LockKeyhole, LoaderCircle } from '@/components/icons';

export function PasswordRecovery(){
 const ctx=useSatara();
 const [busy,setBusy]=useState(false),[show,setShow]=useState(false),[error,setError]=useState(''),[success,setSuccess]=useState(false);
 const hasSession=ctx.ready&&!!currentSession();
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy||!hasSession)return;
  const form=new FormData(e.currentTarget),password=String(form.get('password')||'');
  if(password.length<8){setError('Kata sandi minimal 8 karakter.');return}
  if(password!==String(form.get('confirmation')||'')){setError('Konfirmasi kata sandi belum sama.');return}
  setBusy(true);setError('');
  try{await updatePassword(password);await ctx.logout();setSuccess(true)}
  catch(e){setError(e instanceof Error?e.message:'Kata sandi belum berhasil diperbarui. Coba lagi.')}
  finally{setBusy(false)}
 }
 return <div className="auth-page">
  <header className="topbar auth-topbar"><Link href="/" aria-label="SATARA Beranda"><Brand/></Link><Link className="button small outline" href="/">Halaman Masuk</Link></header>
  <main id="main" className="auth-scene"><div className="scene-shade"/>
   <section className="auth-intro"><Brand large/><p className="intro-quote">Lanjutkan perjalanan literasimu<br/>bersama SATARA.</p></section>
   <section className="login-card ornament" aria-labelledby="recovery-heading">
    <div className="login-heading"><h1 id="recovery-heading">Buat Kata Sandi Baru</h1><p>Gunakan minimal 8 karakter untuk melindungi akunmu.</p></div>
    {!ctx.ready?<p role="status">Memeriksa tautan pemulihan...</p>:success?<><p className="form-success" role="status">Kata sandi berhasil diperbarui. Silakan masuk dengan kata sandi baru.</p><Link className="button full" href="/">Masuk ke SATARA</Link></>:!hasSession?<><p className="form-error" role="alert">Tautan pemulihan tidak valid atau sudah kedaluwarsa. Minta tautan baru melalui menu Lupa kata sandi.</p><Link className="button full" href="/">Kembali ke Halaman Masuk</Link></>:<form className="auth-form" onSubmit={submit} aria-busy={busy}>
     <label className="field">Kata sandi baru<span className="input-wrap"><LockKeyhole size={19}/><input name="password" type={show?'text':'password'} autoComplete="new-password" required minLength={8} maxLength={128} disabled={busy} aria-describedby={error?'recovery-error':undefined}/><button type="button" className="icon-button eye" aria-label={show?'Sembunyikan kata sandi':'Tampilkan kata sandi'} aria-pressed={show} disabled={busy} onClick={()=>setShow(!show)}>{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></span></label>
     <label className="field">Konfirmasi kata sandi<span className="input-wrap"><LockKeyhole size={19}/><input name="confirmation" type={show?'text':'password'} autoComplete="new-password" required minLength={8} maxLength={128} disabled={busy} aria-describedby={error?'recovery-error':undefined}/></span></label>
     {error&&<p className="form-error" id="recovery-error" role="alert">{error}</p>}
     <button type="submit" className="button full" disabled={busy}>{busy?<><LoaderCircle size={18} className="spin"/>Menyimpan...</>:'Simpan Kata Sandi Baru'}</button>
    </form>}
   </section>
  </main><footer className="auth-footer">SATARA · Smart Literature Learning <span>Merawat sastra, merayakan Nusantara.</span></footer>
 </div>
}
