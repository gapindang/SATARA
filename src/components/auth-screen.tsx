'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { BookOpen, MapPin, Gamepad2, Leaf, GraduationCap, Users, Mail, LockKeyhole, Eye, EyeOff, LogIn, Home, Trophy, CircleHelp, LoaderCircle, UserRound, GoogleMark } from '@/components/icons';
import { Brand } from './brand';
import { useSatara } from './provider';
import { googleSignIn, signUp, resetPassword, configured, authProviders } from '@/lib/supabase';
type Mode='login'|'signup'|'reset';
export function AuthScreen(){
 const router=useRouter(),ctx=useSatara(),emailRef=useRef<HTMLInputElement>(null);
 const [mode,setMode]=useState<Mode>('login'),[role,setRole]=useState<'student'|'teacher'>('student'),[show,setShow]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[success,setSuccess]=useState('');
 const [googleEnabled,setGoogleEnabled]=useState(false);
 useEffect(()=>{let active=true;if(configured)authProviders().then(settings=>{if(active)setGoogleEnabled(settings.external?.google===true)}).catch(()=>{});return()=>{active=false}},[]);
 useEffect(()=>{if(ctx.ready&&ctx.user&&!ctx.demo&&!busy)router.replace(ctx.user.role==='teacher'?'/kelas':'/belajar')},[ctx.ready,ctx.user,ctx.demo,busy,router]);
 function switchMode(next:Mode){if(busy)return;setMode(next);setError('');setSuccess('');setShow(false)}
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy||!ctx.ready)return;setError('');setSuccess('');
  const form=new FormData(e.currentTarget),email=String(form.get('email')||'').trim(),password=String(form.get('password')||''),name=String(form.get('name')||'').trim();
  if(mode==='signup'&&!name){setError('Nama lengkap perlu diisi, bukan hanya spasi.');return}
  setBusy(true);try{
   if(mode==='login'){await ctx.login(email,password);router.push('/belajar')}
   else if(mode==='signup'){const result=await signUp(email,password,name,role);if(result.access_token){await ctx.refresh();router.push('/belajar')}else setSuccess('Pendaftaran berhasil! Buka emailmu untuk mengonfirmasi akun.'+(role==='teacher'?' Akun guru memerlukan persetujuan pengelola.':''))}
   else{await resetPassword(email);setSuccess('Jika email terdaftar, tautan pemulihan akan dikirim. Periksa kotak masukmu.')}
  }catch(e){setError(e instanceof Error?e.message:'Permintaan belum berhasil. Coba kembali.')}finally{setBusy(false)}
 }
 function explore(as:'student'|'teacher'){if(busy)return;try{ctx.enterDemo(as);router.push(as==='teacher'?'/kelas':'/belajar')}catch(e){setError((e as Error).message)}}
 const features=[{icon:BookOpen,text:<>Eksplorasi<br/>Karya Sastra</>},{icon:MapPin,text:<>Peta Interaktif<br/>Nusantara</>},{icon:Gamepad2,text:<>Belajar<br/>Sambil Bermain</>},{icon:Leaf,text:<>Tingkatkan<br/>Kesadaran Ekologis</>}];
 return <div className="auth-page">
 <header className="topbar auth-topbar"><Link href="/" aria-label="SATARA Beranda"><Brand/></Link><nav aria-label="Navigasi utama"><Link className="active" href="/"><Home size={17}/>Beranda</Link><Link href="/tentang"><BookOpen size={17}/>Tentang SATARA</Link><Link href="/peta"><MapPin size={17}/>Peta Sastra</Link><Link href="/misi"><Trophy size={17}/>Poin & Lencana</Link><Link href="/bantuan"><CircleHelp size={17}/>Bantuan</Link></nav><button type="button" className="button small" disabled={busy} onClick={()=>{switchMode('login');emailRef.current?.focus({preventScroll:true})}}><UserRound size={16}/>Masuk</button></header>
 <main id="main" className="auth-scene"><div className="scene-shade"/><section className="auth-intro" aria-label="Selamat datang di SATARA"><Brand large/><p className="intro-quote">Jelajahi keindahan sastra Indonesia,<br/>kenali budayanya, dan jaga kelestariannya!</p><span className="gold-stroke"/><div className="feature-list">{features.map(({icon:Icon,text},i)=><div key={i}><span><Icon size={27}/></span><p>{text}</p></div>)}</div><p className="intro-footnote">Sastra untuk Alam, Alam untuk Kita</p></section>
 <section className="login-card ornament" id="login" aria-labelledby="auth-heading"><div className="login-heading"><h1 id="auth-heading">{mode==='signup'?'Mulai Ceritamu di SATARA':mode==='reset'?'Kembali ke Perjalananmu':'Selamat Datang di SATARA!'}</h1><p>{mode==='signup'?'Daftar dan jadilah bagian dari penjelajah sastra Nusantara.':mode==='reset'?'Masukkan email untuk mendapatkan tautan pemulihan kata sandi.':'Masuk untuk melanjutkan perjalanan literasimu bersama kami.'}</p></div><div className="leaf-divider"><Leaf size={18}/></div>
 <form onSubmit={submit} className="auth-form" aria-busy={busy}>
 {mode==='signup'&&<label className="input-wrap"><UserRound size={19}/><span className="sr-only">Nama lengkap</span><input name="name" placeholder="Nama lengkap" required maxLength={80} autoComplete="name" disabled={busy}/></label>}
 <label className="input-wrap"><Mail size={19}/><span className="sr-only">Email</span><input ref={emailRef} name="email" type="email" placeholder="Alamat email" required autoComplete="email" disabled={busy}/></label>
 {mode!=='reset'&&<label className="input-wrap"><LockKeyhole size={19}/><span className="sr-only">Kata sandi</span><input name="password" type={show?'text':'password'} placeholder="Kata sandi" required minLength={mode==='signup'?8:1} maxLength={128} autoComplete={mode==='signup'?'new-password':'current-password'} disabled={busy}/><button type="button" className="icon-button eye" aria-label={show?'Sembunyikan kata sandi':'Tampilkan kata sandi'} aria-pressed={show} disabled={busy} onClick={()=>setShow(!show)}>{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></label>}
 {mode==='signup'&&<div className="role-options" role="group" aria-label="Peran yang diminta saat pendaftaran"><button type="button" disabled={busy} aria-pressed={role==='student'} className={role==='student'?'selected':''} onClick={()=>setRole('student')}><GraduationCap size={18}/>Siswa</button><button type="button" disabled={busy} aria-pressed={role==='teacher'} className={role==='teacher'?'selected':''} onClick={()=>setRole('teacher')}><Users size={18}/>Guru</button></div>}
 {mode==='login'&&<button className="text-button forgot" type="button" disabled={busy} onClick={()=>switchMode('reset')}>Lupa kata sandi?</button>}
 {!configured&&<p className="auth-service-note">Akun daring belum diaktifkan. Kamu bisa mulai lewat mode jelajah di bawah.</p>}
 {error&&<p className="form-error" role="alert">{error}</p>}{success&&<p className="form-success" role="status">{success}</p>}
 <button type="submit" className="button full" disabled={busy||!configured||!ctx.ready}>{busy?<LoaderCircle size={18} className="spin"/>:null}{!ctx.ready?'Memeriksa sesi...':mode==='signup'?'Daftar Sekarang':mode==='reset'?'Kirim Tautan Pemulihan':<>Masuk <LogIn size={17}/></>}</button>
 </form>
 {mode!=='reset'&&<><div className="or-divider"><span>atau</span></div><button type="button" className="button outline full google" disabled={busy||!ctx.ready||!configured||!googleEnabled} onClick={()=>{setError('');try{googleSignIn()}catch(e){setError((e as Error).message)}}}><GoogleMark size={19}/>Masuk dengan Google</button>{configured&&!googleEnabled&&<p className="auth-service-note">Masuk dengan Google belum tersedia. Gunakan email dan kata sandi.</p>}</>}
 <p className="signup-link">{mode==='login'?<>Belum punya akun? <button type="button" disabled={busy} onClick={()=>switchMode('signup')}>Daftar di sini</button></>:<button type="button" disabled={busy} onClick={()=>switchMode('login')}>Kembali ke halaman masuk</button>}</p>
 <div className="demo-access"><span className="demo-title">Jelajahi SATARA tanpa akun</span><div className="demo-role-actions"><button type="button" disabled={busy} onClick={()=>explore('student')}><GraduationCap size={16}/>Jelajah Siswa</button><button type="button" disabled={busy} onClick={()=>explore('teacher')}><Users size={16}/>Jelajah Guru</button></div><span>Progres jelajah tersimpan di perangkat ini</span></div>
 </section></main><footer className="auth-footer">SATARA · Smart Literature Learning <span>Merawat sastra, merayakan Nusantara.</span></footer></div>
}
