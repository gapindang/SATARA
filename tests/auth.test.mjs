import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import ts from 'typescript';

const source=ts.transpileModule(await readFile('src/lib/supabase.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const originals={fetch:globalThis.fetch,location:globalThis.location,history:globalThis.history,localStorage:globalThis.localStorage};
const env={...process.env};let sequence=0,storage,historyCalls;
const user={id:'user-one',email:'siswa@example.test',user_metadata:{display_name:'Siswa'},app_metadata:{}};
const token=(overrides={})=>({access_token:'access-one',refresh_token:'refresh-one',expires_in:3600,user,...overrides});
const saved=(overrides={})=>({...token(),expires_at:Date.now()/1000+3600,...overrides});
const client=()=>import('data:text/javascript;base64,'+Buffer.from(source+'\n// instance '+sequence++).toString('base64'));
test.beforeEach(()=>{
 process.env.NEXT_PUBLIC_SUPABASE_URL='https://auth-test.supabase.co';process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY='sb_publishable_test';
 storage=new Map();historyCalls=[];
 globalThis.localStorage={getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,value),removeItem:key=>storage.delete(key)};
 globalThis.location={origin:'http://localhost:4321',pathname:'/',search:'',hash:'',assign:()=>{}};
 globalThis.history={replaceState:(_state,_title,url)=>historyCalls.push(url)};
 globalThis.fetch=async()=>{throw Error('Unexpected network call')};
});
test.after(()=>{process.env=env;for(const [key,value] of Object.entries(originals))globalThis[key]=value});

test('login mengirim email tanpa spasi dan menyimpan sesi asli',async()=>{
 const db=await client();let request;
 globalThis.fetch=async(url,options)=>{request={url,options};return Response.json(token())};
 await db.signIn(' siswa@example.test ','password123');
 assert.match(request.url,/grant_type=password/);assert.equal(JSON.parse(request.options.body).email,user.email);
 assert.equal(request.options.headers.get('apikey'),'sb_publishable_test');assert.equal(db.currentSession().user.id,user.id);
 assert.equal(JSON.parse(storage.get('satara.session')).refresh_token,'refresh-one');
});
test('login salah dan pembatasan percobaan memberi pesan Indonesia tanpa sesi palsu',async()=>{
 const db=await client();globalThis.fetch=async()=>Response.json({msg:'Invalid login credentials'},{status:400});
 await assert.rejects(()=>db.signIn(user.email,'wrong'),/Email atau kata sandi/);assert.equal(db.currentSession(),null);
 globalThis.fetch=async()=>Response.json({},{status:429});await assert.rejects(()=>db.signIn(user.email,'wrong'),/Terlalu banyak/);
});
test('daftar memakai sesi yang diberikan server tanpa login kedua',async()=>{
 const db=await client();let count=0,body;
 globalThis.fetch=async(_url,options)=>{count++;body=JSON.parse(options.body);return Response.json(token())};
 await db.signUp(user.email,'password123',' Siswa ','teacher');
 assert.equal(count,1);assert.equal(db.currentSession().user.id,user.id);assert.equal(body.data.display_name,'Siswa');assert.equal(body.data.requested_role,'teacher');
});
test('daftar dengan konfirmasi email belum membuat sesi',async()=>{
 const db=await client();globalThis.fetch=async()=>Response.json(user);await db.signUp(user.email,'password123','Siswa','student');assert.equal(db.currentSession(),null);
});
test('pemulihan sesi dan refresh bersamaan hanya mengirim satu refresh token',async()=>{
 const db=await client();storage.set('satara.session',JSON.stringify(saved({expires_at:0})));let refreshCount=0;
 globalThis.fetch=async url=>{if(url.includes('refresh_token')){refreshCount++;return Response.json(token({access_token:'refreshed'}))}return Response.json(user)};
 const [a,b]=await Promise.all([db.restoreSession(),db.restoreSession()]);assert.equal(refreshCount,1);assert.equal(a.access_token,'refreshed');assert.equal(b.access_token,'refreshed');
});
test('refresh gagal karena jaringan tidak membuang sesi yang masih bisa dipulihkan',async()=>{
 const db=await client();db.storeSession(saved({expires_at:0}));globalThis.fetch=async()=>{throw Error('Offline')};
 await assert.rejects(()=>db.validSession(),/Periksa koneksi/);assert.equal(db.currentSession().refresh_token,'refresh-one');
});
test('refresh token ditolak menghapus sesi dan memberitahu UI',async()=>{
 const db=await client();db.storeSession(saved({expires_at:0}));let cleared=0;db.onSessionCleared(()=>cleared++);
 globalThis.fetch=async()=>Response.json({msg:'Invalid Refresh Token'},{status:400});await assert.rejects(()=>db.validSession());assert.equal(db.currentSession(),null);assert.equal(cleared,1);
});
test('keluar ketika refresh berlangsung tidak menghidupkan kembali sesi',async()=>{
 const db=await client();db.storeSession(saved({expires_at:0}));let finish;
 globalThis.fetch=()=>new Promise(resolve=>{finish=resolve});const refreshing=db.validSession();db.storeSession(null);finish(Response.json(token()));
 await assert.rejects(()=>refreshing,/Sesi telah berubah/);assert.equal(db.currentSession(),null);
});
test('penyimpanan sesi rusak dibersihkan tanpa memanggil jaringan',async()=>{
 const db=await client();storage.set('satara.session','{invalid');assert.equal(await db.restoreSession(),null);assert.equal(storage.has('satara.session'),false);
});
test('callback pemulihan menghapus token dari URL sambil mempertahankan query',async()=>{
 const db=await client();location.pathname='/reset-password';location.search='?from=email';location.hash='#access_token=callback&refresh_token=refresh&expires_in=3600&type=recovery';
 globalThis.fetch=async()=>Response.json(user);await db.restoreSession();assert.equal(db.currentSession().access_token,'callback');assert.equal(historyCalls.at(-1),'/reset-password?from=email');
});
test('callback gagal juga menghapus token dari alamat browser',async()=>{
 const db=await client();location.hash='#access_token=expired&refresh_token=old';globalThis.fetch=async()=>Response.json({msg:'Expired'},{status:401});
 await assert.rejects(()=>db.restoreSession());assert.equal(historyCalls.at(-1),'/');assert.equal(db.currentSession(),null);
});
test('tautan pemulihan menuju halaman sandi dan pembaruan wajib memakai sesi',async()=>{
 const db=await client();let target,options;globalThis.fetch=async(url,init)=>{target=url;options=init;return Response.json({})};
 await db.resetPassword(user.email);assert.equal(new URL(target).searchParams.get('redirect_to'),'http://localhost:4321/reset-password');
 await assert.rejects(()=>db.updatePassword('password123'),/Silakan masuk/);db.storeSession(saved());await db.updatePassword('new-password123');assert.equal(options.method,'PUT');assert.equal(options.headers.get('Authorization'),'Bearer access-one');
});
