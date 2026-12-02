'use client';
export type Session = { access_token:string; refresh_token:string; expires_at:number; user:{ id:string; email?:string; user_metadata:Record<string,string>; app_metadata:Record<string,string> } };
const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/$/,'') || '';
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || '';
export const configured = !!(url && key && !url.includes('PROJECT_REF') && !key.startsWith('sb_secret_'));
let session:Session|null=null;
let refreshing:Promise<Session>|null=null;
let restoring:Promise<Session|null>|null=null;
const clearedListeners=new Set<()=>void>();
export function onSessionCleared(listener:()=>void){clearedListeners.add(listener);return()=>{clearedListeners.delete(listener)}}
export function currentSession(){ return session; }
export function storeSession(next:Session|null) {
 session=next;
 try{if(next) localStorage.setItem('satara.session',JSON.stringify(next));
 else localStorage.removeItem('satara.session');}catch{}
 if(!next)for(const listener of clearedListeners)listener();
}
export async function request(path:string, options:RequestInit={}, authenticated=false):Promise<any> {
 if(!configured) throw new Error('Akun daring belum diaktifkan. Kamu tetap bisa mencoba mode jelajah.');
 const active=authenticated?await validSession():null;
 const headers=new Headers(options.headers);headers.set('apikey',key);headers.set('Content-Type','application/json');
 if(active)headers.set('Authorization','Bearer '+active.access_token);
 let result:Response;
 try{result=await fetch(url+path,{...options,headers,signal:options.signal||AbortSignal.timeout(18000)})}
 catch{throw new Error('Tidak dapat terhubung ke layanan akun. Periksa koneksi internet, lalu coba lagi.')}
 const body=await result.json().catch(()=>null);
 if(!result.ok) {
   if(result.status===401&&authenticated){if(session===active)storeSession(null);throw new Error('Sesi berakhir. Silakan masuk kembali.')}
   const message=body?.msg||body?.message||body?.error_description||'Permintaan gagal. Periksa koneksi, lalu coba lagi.';
   if(message==='Invalid login credentials')throw new Error('Email atau kata sandi belum sesuai.');
   if(message==='Email not confirmed')throw new Error('Konfirmasi emailmu terlebih dahulu melalui tautan yang dikirim.');
   if(result.status===429)throw new Error('Terlalu banyak percobaan. Tunggu beberapa saat, lalu coba lagi.');
   if(body?.code==='PGRST205'||body?.code==='42P01')throw new Error('Data akun belum disiapkan. Pengelola perlu menjalankan supabase/schema.sql di Supabase.');
   const error=new Error(message);Object.assign(error,{status:result.status});throw error;
 }
 return body;
}
export async function validSession() {
 if(!session)throw new Error('Silakan masuk terlebih dahulu.');
 if(session.expires_at>Date.now()/1000+60)return session;
 if(!refreshing){const previous=session;refreshing=(async()=>{
   try{const data=await request('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:previous.refresh_token})});if(session!==previous)throw new Error('Sesi telah berubah. Silakan coba kembali.');const next={...data,expires_at:Date.now()/1000+data.expires_in};storeSession(next);return next;}
   catch(e){if(session===previous&&e instanceof Error&&'status' in e&&[400,401,403].includes(Number(e.status)))storeSession(null);throw e;}finally{refreshing=null}
 })();}
 return refreshing;
}
async function restore() {
 const callback=new URLSearchParams(location.hash.slice(1));
 try{const hash=new URLSearchParams(location.hash.slice(1));if(hash.has('error_description')){const message=hash.get('error_description')!;history.replaceState({},'',location.pathname+location.search);throw new Error(message)}
 if(hash.has('access_token')){
  const access=hash.get('access_token')!;const user=await request('/auth/v1/user',{headers:{Authorization:'Bearer '+access}});
  storeSession({access_token:access,refresh_token:hash.get('refresh_token')||'',expires_at:Date.now()/1000+Number(hash.get('expires_in')||3600),user});
  history.replaceState({},'',location.pathname+location.search);
 }else if(!session){let raw:string|null=null;try{raw=localStorage.getItem('satara.session')}catch{}if(raw){try{const saved=JSON.parse(raw);if(!saved?.access_token||!saved?.refresh_token||!saved?.user?.id||!Number.isFinite(saved.expires_at))throw new Error('Invalid session');session=saved}catch{storeSession(null)}}}
 if(session){await validSession();const user=await request('/auth/v1/user',{},true);storeSession({...session!,user});}return session;
 }finally{if(callback.has('access_token')||callback.has('error_description'))history.replaceState({},'',location.pathname+location.search)}
}
export function restoreSession(){if(!restoring)restoring=restore().finally(()=>{restoring=null});return restoring}
export async function signIn(email:string,password:string) {
 const data=await request('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email:email.trim(),password})});
 storeSession({...data,expires_at:Date.now()/1000+data.expires_in});return session!;
}
export async function signUp(email:string,password:string,name:string,role:string) {
 const data=await request('/auth/v1/signup?redirect_to='+encodeURIComponent(location.origin+'/belajar'),{method:'POST',body:JSON.stringify({email:email.trim(),password,data:{display_name:name.trim(),requested_role:role==='teacher'?'teacher':'student'}})});
 if(data.access_token)storeSession({...data,expires_at:Date.now()/1000+data.expires_in});
 return data;
}
export function googleSignIn(){if(!configured)throw new Error('Masuk dengan Google belum diaktifkan. Gunakan mode jelajah untuk mencoba.');location.assign(url+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(location.origin+'/belajar'))}
export async function signOut(){try{if(session)await request('/auth/v1/logout',{method:'POST'},true)}finally{storeSession(null)}}
export async function resetPassword(email:string){return request('/auth/v1/recover?redirect_to='+encodeURIComponent(location.origin+'/reset-password'),{method:'POST',body:JSON.stringify({email:email.trim()})})}
export async function updatePassword(password:string){if(password.length<8)throw new Error('Kata sandi minimal 8 karakter.');return request('/auth/v1/user',{method:'PUT',body:JSON.stringify({password})},true)}
export async function authProviders():Promise<{external?:{google?:boolean}}>{return request('/auth/v1/settings')}
