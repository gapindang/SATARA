'use client';
import { createContext, useContext, useState, useEffect, useCallback, useRef, type ReactNode } from 'react';
import * as db from '@/lib/supabase';
import { questions } from '@/lib/content';
import { mergeProgress, type Progress } from '@/lib/progress';
type User = { id:string; name:string; role:'student'|'teacher'; email?:string };
type Context = { user:User|null; demo:boolean; ready:boolean; progress:Progress[]; notice:(message:string)=>void; login:(email:string,password:string)=>Promise<void>; enterDemo:(role?:'student'|'teacher')=>void; logout:()=>Promise<void>; save:(id:string,options:{completed?:boolean;answers?:number[];reflection?:string})=>Promise<void>; refresh:()=>Promise<void>; updateName:(name:string)=>Promise<void> };
const AppContext=createContext<Context|null>(null);
export const useSatara=()=>{const ctx=useContext(AppContext);if(!ctx)throw new Error('Missing SATARA provider');return ctx};
export function Provider({children}:{children:ReactNode}) {
 const [user,setUser]=useState<User|null>(null),[demo,setDemo]=useState(true),[ready,setReady]=useState(false),[progress,setProgress]=useState<Progress[]>([]),[toast,setToast]=useState('');
 const progressRef=useRef<Progress[]>([]);
 useEffect(()=>{progressRef.current=progress},[progress]);
 const notice=useCallback((message:string)=>setToast(message),[]);
 useEffect(()=>{if(toast){const t=setTimeout(()=>setToast(''),6500);return()=>clearTimeout(t)}},[toast]);
 const hydrate=useCallback(async(session:db.Session)=>{
   const profiles=await db.request('/rest/v1/profiles?id=eq.'+session.user.id+'&select=display_name,role',{},true);
   const p=profiles[0];if(!p)throw new Error('Profil akun belum tersedia. Hubungi pengelola SATARA.');
   const rows=await db.request('/rest/v1/learning_progress?select=*&user_id=eq.'+session.user.id,{},true);
   if(db.currentSession()?.user.id!==session.user.id)return;
   setUser({id:session.user.id,name:p.display_name||session.user.user_metadata?.display_name||'Penjelajah',role:p.role==='teacher'?'teacher':'student',email:session.user.email});setDemo(false);progressRef.current=rows;setProgress(rows);
 },[]);
 useEffect(()=>{let active=true;(async()=>{try{const session=db.configured?await db.restoreSession():null;if(!active)return;if(session)await hydrate(session);else{const raw=localStorage.getItem('satara.demo');if(raw){const d=JSON.parse(raw);setUser(d);setProgress(JSON.parse(localStorage.getItem('satara.demo.progress')||'[]'));}}}catch(e){if(active)notice(e instanceof Error?e.message:'Kan lagi nanti.')}finally{if(active)setReady(true)}})();return()=>{active=false}},[hydrate,notice]);
 useEffect(()=>db.onSessionCleared(()=>{setUser(null);setDemo(true);progressRef.current=[];setProgress([])}),[]);
 const login=async(email:string,password:string)=>{try{await hydrate(await db.signIn(email,password));try{localStorage.removeItem('satara.demo')}catch{}}catch(e){db.storeSession(null);throw e}};
 const enterDemo=(role:'student'|'teacher'='student')=>{const u:User={id:'demo',name:'Penjelajah',role};localStorage.setItem('satara.demo',JSON.stringify(u));let restored:Progress[]=[];try{const raw=JSON.parse(localStorage.getItem('satara.demo.progress')||'[]');if(Array.isArray(raw))restored=raw}catch{}progressRef.current=restored;setUser(u);setDemo(true);setProgress(restored)};
 const logout=async()=>{try{if(db.currentSession())await db.signOut()}catch{notice('Kamu sudah keluar di perangkat ini. Sesi daring akan kedaluwarsa otomatis.')}finally{setUser(null);setDemo(true);progressRef.current=[];setProgress([]);try{localStorage.removeItem('satara.demo')}catch{}}};
 const save=async(id:string,options:{completed?:boolean;answers?:number[];reflection?:string})=>{
  if(!ready)throw new Error('Data akun masih dimuat. Coba simpan kembali sebentar lagi.');
  if(!user){if(demo)enterDemo();else throw new Error('Silakan masuk untuk menyimpan progres.');}
  let row:Progress;
  if(demo){const old=progress.find(p=>p.lesson_id===id);const genre=id.endsWith('-puisi')?'puisi':id.endsWith('-prosa')?'prosa':'drama';const score=options.answers?questions(genre).filter((q,i)=>options.answers![i]===q.answer).length:null;row={lesson_id:id,completed:options.completed||false,quiz_score:score,reflection:options.reflection??old?.reflection??'',updated_at:new Date().toISOString()};}
  else{const result=await db.request('/rest/v1/rpc/save_learning_progress',{method:'POST',body:JSON.stringify({p_lesson_id:id,p_completed:options.completed||false,p_answers:options.answers||null,p_reflection:options.reflection??null})},true);row=Array.isArray(result)?result[0]:result;}
  const next=mergeProgress(progressRef.current,row);if(demo)localStorage.setItem('satara.demo.progress',JSON.stringify(next));progressRef.current=next;setProgress(next);
 };
 const refresh=async()=>{if(db.currentSession())await hydrate(db.currentSession()!)};
 const updateName=async(name:string)=>{if(!user)return;if(!demo)await db.request('/rest/v1/profiles?id=eq.'+user.id,{method:'PATCH',body:JSON.stringify({display_name:name})},true);if(demo)localStorage.setItem('satara.demo',JSON.stringify({...user,name}));setUser({...user,name})};
 return <AppContext.Provider value={{user,demo,ready,progress,notice,login,enterDemo,logout,save,refresh,updateName}}>{children}<div className={'toast '+(toast?'visible':'')} role="status" aria-live="polite">{toast}</div></AppContext.Provider>;
}
