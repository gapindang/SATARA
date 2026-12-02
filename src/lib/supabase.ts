'use client';
export type Session = { access_token:string; refresh_token:string; expires_at:number; user:{ id:string; email?:string; user_metadata:Record<string,string>; app_metadata:Record<string,string> } };
const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/,'') || '';
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
export const configured = !!(url && key);
let session:Session|null=null;
let refreshing:Promise<Session>|null=null;
export function currentSession(){ return session; }
export function storeSession(next:Session|null) {
 session=next;
 if(next) localStorage.setItem('satara.session',JSON.stringify(next));
 else localStorage.removeItem('satara.session');
}
export async function request(path:string, options:RequestInit={}, authenticated=false):Promise<any> {
 if(!configured) throw new Error('Akun daring belum diaktifkan. Kamu tetap bisa mencoba mode jelajah.');
 if(authenticated) await validSession();
 const result=await fetch(url+path,{...options,headers:{apikey:key,'Content-Type':'application/json',...(authenticated&&session?{Authorization:'Bearer '+session.access_token}:{}),...options.headers},signal:options.signal||AbortSignal.timeout(18000)});
 const body=await result.json().catch(()=>null);
 if(!result.ok) {
   if(result.status===401&&authenticated){storeSession(null);throw new Error('Sesi berakhir. Silakan masuk kembali.')}
   const message=body?.msg||body?.message||body?.error_description||'Permintaan gagal. Periksa koneksi, lalu coba lagi.';
   if(message==='Invalid login credentials')throw new Error('Email atau kata sandi belum sesuai.');
   if(message==='Email not confirmed')throw new Error('Konfirmasi emailmu terlebih dahulu melalui tautan yang dikirim.');
   throw new Error(message);
 }
 return body;
}
export async function validSession() {
 if(!session)throw new Error('Silakan masuk terlebih dahulu.');
 if(session.expires_at>Date.now()/1000+60)return session;
 if(!refreshing)refreshing=(async()=>{
   try{const data=await request('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:session!.refresh_token})});const next={...data,expires_at:Date.now()/1000+data.expires_in};storeSession(next);return next;}
   catch(e){storeSession(null);throw e;}finally{refreshing=null}
 })();
 return refreshing;
}
export async function restoreSession() {
 try{const hash=new URLSearchParams(location.hash.slice(1));if(hash.has('error_description')){const message=hash.get('error_description')!;history.replaceState({},'',location.pathname);throw new Error(message)}
 if(hash.has('access_token')){
  const access=hash.get('access_token')!;const user=await request('/auth/v1/user',{headers:{Authorization:'Bearer '+access}});
  storeSession({access_token:access,refresh_token:hash.get('refresh_token')||'',expires_at:Date.now()/1000+Number(hash.get('expires_in')||3600),user});
  history.replaceState({},'',location.pathname);
 }else {const raw=localStorage.getItem('satara.session');if(raw)session=JSON.parse(raw);}
 if(session){await validSession();const user=await request('/auth/v1/user',{},true);storeSession({...session!,user});}return session;
 }catch(e){storeSession(null);throw e}
}
export async function signIn(email:string,password:string) {
 const data=await request('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email,password})});
 storeSession({...data,expires_at:Date.now()/1000+data.expires_in});return session!;
}
export async function signUp(email:string,password:string,name:string,role:string) {
 return request('/auth/v1/signup?redirect_to='+encodeURIComponent(location.origin+'/belajar'),{method:'POST',body:JSON.stringify({email,password,data:{display_name:name,requested_role:role}})});
}
export function googleSignIn(){if(!configured)throw new Error('Masuk dengan Google belum diaktifkan. Gunakan mode jelajah untuk mencoba.');location.assign(url+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(location.origin+'/belajar'))}
export async function signOut(){try{if(session)await request('/auth/v1/logout',{method:'POST'},true)}finally{storeSession(null)}}
export async function resetPassword(email:string){return request('/auth/v1/recover?redirect_to='+encodeURIComponent(location.origin+'/profil?reset=1'),{method:'POST',body:JSON.stringify({email})})}
