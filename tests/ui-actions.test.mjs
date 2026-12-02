import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import ts from 'typescript';
import {state,fresh,harness,nodes,text,find,event,importComponent} from './ui-harness.mjs';
const {AuthScreen}=await importComponent('auth-screen');
const {PasswordRecovery}=await importComponent('password-recovery');
const {Shell}=await importComponent('shell');
const {Provider}=await importComponent('provider');
const {Lesson,ActivitySync}=await importComponent('lesson');
const {Classes}=await importComponent('classes');
const {Missions,Profile,Evaluation}=await importComponent('student-pages');
const {Tutor}=await importComponent('tutor');
const {Materials}=await importComponent('explore');
const {IndonesiaMap}=await importComponent('indonesia-map');
const {IslandOverview}=await importComponent('island-overview');
const {islands}=await importComponent('island-content');
const {setConfigured}=await importComponent('db');
const OnlineIcons=await importComponent('icons-real');
const originals={document:globalThis.document,window:globalThis.window,navigator:globalThis.navigator,FormData:globalThis.FormData,localStorage:globalThis.localStorage,matchMedia:globalThis.matchMedia,speechSynthesis:globalThis.speechSynthesis,SpeechSynthesisUtterance:globalThis.SpeechSynthesisUtterance,MediaRecorder:globalThis.MediaRecorder,fetch:globalThis.fetch};
const listeners=new Map();
test.beforeEach(()=>{
 fresh();setConfigured(true);listeners.clear();
 globalThis.localStorage={getItem:key=>state.local.get(key)||null,setItem:(key,value)=>state.local.set(key,value),removeItem:key=>state.local.delete(key)};
 globalThis.FormData=class{constructor(form){this.values=form.values||{}}get(key){return this.values[key]??null}};
 globalThis.document={addEventListener:(name,fn)=>listeners.set(name,fn),removeEventListener:name=>listeners.delete(name),getElementById:id=>({scrollIntoView:()=>state.calls.push(['scroll',id]),focus:()=>{}}),body:{appendChild:()=>{}},createElement:()=>({click:()=>state.calls.push(['download']),remove:()=>{}})};
 globalThis.window={location:{get href(){return state.route}},history:{replaceState:(_a,_b,url)=>{state.route=String(url);state.queries=new URL(state.route).searchParams}},scrollTo:()=>{},MediaRecorder:class{}};
 globalThis.matchMedia=()=>({matches:true});
 Object.defineProperty(globalThis,'navigator',{configurable:true,value:{clipboard:{writeText:async value=>state.calls.push(['copy',value])},mediaDevices:{getUserMedia:async()=>({getTracks:()=>[{stop:()=>state.calls.push(['mic-stop'])}]})}}});
 globalThis.SpeechSynthesisUtterance=class{constructor(value){this.text=value}};
 globalThis.speechSynthesis={getVoices:()=>[{lang:'id-ID'}],cancel:()=>state.calls.push(['speech-stop']),speak:utterance=>state.calls.push(['speech-play',utterance.text])};globalThis.window.speechSynthesis=globalThis.speechSynthesis;
});
test.after(()=>{for(const [key,value] of Object.entries(originals))Object.defineProperty(globalThis,key,{configurable:true,writable:true,value})});

test('semua deklarasi tombol terhubung ke klik atau formulir dengan submit',async()=>{
 const missing=[];let total=0;
 for(const filename of await readdir('src/components')){
  if(!filename.endsWith('.tsx'))continue;
  const source=await readFile('src/components/'+filename,'utf8'),file=ts.createSourceFile(filename,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  const attr=(open,name)=>open.attributes.properties.find(p=>ts.isJsxAttribute(p)&&p.name.getText(file)===name);
  function visit(node,form=false){
   if(ts.isJsxElement(node)){const open=node.openingElement,tag=open.tagName.getText(file),next=tag==='form'?!!attr(open,'onSubmit'):form;
    if(tag==='button'){total++;const type=attr(open,'type')?.initializer;if(!attr(open,'onClick')&&!(next&&(!type||type.text!=='button')))missing.push(filename+':'+(file.getLineAndCharacterOfPosition(open.pos).line+1))}
    ts.forEachChild(node,n=>visit(n,next));return;
   }ts.forEachChild(node,n=>visit(n,form));
  }visit(file);
 }
 assert.ok(total>=40);assert.deepEqual(missing,[]);
});

test('login: tampilkan sandi, daftar, kembali, pemulihan, dan kirim login menjalankan aksinya',async()=>{
 const h=harness(AuthScreen);
 find(h.tree,'button','Tampilkan kata sandi').props.onClick();h.render();
 assert.equal(nodes(h.tree,n=>n.type==='input'&&n.props.name==='password')[0].props.type,'text');
 find(h.tree,'button','Daftar di sini').props.onClick();h.render();
 assert.ok(text(h.tree).includes('Mulai Ceritamu'));
 find(h.tree,'button','Guru').props.onClick();h.render();
 let signup;state.signup=async(...args)=>{signup=args;return {}};
 await nodes(h.tree,n=>n.type==='form')[0].props.onSubmit({preventDefault(){},currentTarget:{values:{email:'guru@test.id',password:'password123',name:' Guru '}}});h.render();
 assert.equal(signup[2],'Guru');assert.equal(signup[3],'teacher');assert.ok(text(h.tree).includes('Pendaftaran berhasil'));
 find(h.tree,'button','Kembali ke halaman masuk').props.onClick();h.render();
 find(h.tree,'button','Lupa kata sandi?').props.onClick();h.render();
 let recovered;state.reset=async email=>{recovered=email};
 await nodes(h.tree,n=>n.type==='form')[0].props.onSubmit({preventDefault(){},currentTarget:{values:{email:'siswa@test.id'}}});h.render();assert.equal(recovered,'siswa@test.id');
 find(h.tree,'button','Kembali ke halaman masuk').props.onClick();h.render();
 await nodes(h.tree,n=>n.type==='form')[0].props.onSubmit({preventDefault(){},currentTarget:{values:{email:'siswa@test.id',password:'password123'}}});
 assert.ok(state.calls.some(c=>c[0]==='login'&&c[1]==='siswa@test.id'));assert.ok(state.calls.some(c=>c[0]==='push'&&c[1]==='/belajar'));
});

test('jelajah siswa/guru menuju ruang yang sesuai dan layanan belum aktif diberi status',()=>{
 const h=harness(AuthScreen);find(h.tree,'button','Jelajah Siswa').props.onClick();assert.ok(state.calls.some(c=>c[0]==='push'&&c[1]==='/belajar'));
 find(h.tree,'button','Jelajah Guru').props.onClick();assert.equal(state.ctx.user.role,'teacher');assert.ok(state.calls.some(c=>c[0]==='push'&&c[1]==='/kelas'));
 setConfigured(false);h.render();assert.equal(find(h.tree,'button','Masuk dengan Google').props.disabled,true);assert.ok(text(h.tree).includes('Akun daring belum diaktifkan'));
});

test('pendaftaran tanpa konfirmasi memakai refresh profil dan tidak mengirim login kedua',async()=>{
 let refreshed=0;state.ctx.refresh=async()=>{refreshed++};state.signup=async()=>({access_token:'signup-session'});
 const h=harness(AuthScreen);find(h.tree,'button','Daftar di sini').props.onClick();h.render();
 await nodes(h.tree,n=>n.type==='form')[0].props.onSubmit({preventDefault(){},currentTarget:{values:{email:'siswa@test.id',password:'password123',name:'Siswa'}}});
 assert.equal(refreshed,1);assert.ok(!state.calls.some(c=>c[0]==='login'));h.dispose();
});

test('pemulihan menolak konfirmasi berbeda lalu menyimpan sandi dan keluar',async()=>{
 const h=harness(PasswordRecovery);const submit=values=>nodes(h.tree,n=>n.type==='form')[0].props.onSubmit({preventDefault(){},currentTarget:{values}});
 await submit({password:'password123',confirmation:'berbeda123'});h.render();assert.ok(text(h.tree).includes('belum sama'));assert.equal(state.calls.length,0);
 let body;state.db=async(_url,options)=>{body=JSON.parse(options.body)};
 await submit({password:'password123',confirmation:'password123'});h.render();assert.equal(body.password,'password123');assert.ok(state.calls.some(c=>c[0]==='logout'));assert.ok(text(h.tree).includes('Kata sandi berhasil diperbarui'));h.dispose();
});

test('menu informasi, akun, menu mobile, dan Escape membuka/menutup panel yang benar',async()=>{
 const h=harness(Shell,{children:'Materi'});
 find(h.tree,'button','Informasi belajar').props.onClick();h.render();assert.ok(text(h.tree).includes('Informasi belajarmu'));
 const links=nodes(h.tree,n=>n.props?.href);assert.ok(links.some(n=>n.props.href==='/evaluasi'));assert.ok(links.some(n=>n.props.href==='/misi'));
 find(h.tree,'button','Tutup informasi belajar').props.onClick();h.render();assert.ok(!text(h.tree).includes('Informasi belajarmu'));
 find(h.tree,'button','Buka menu akun').props.onClick();h.render();assert.ok(text(h.tree).includes('Profil saya'));
 listeners.get('keydown')({key:'Escape'});h.render();assert.ok(!text(h.tree).includes('Profil saya'));
 find(h.tree,'button','Buka menu').props.onClick();h.render();assert.equal(find(h.tree,'button','Tutup menu').props['aria-expanded'],true);
 listeners.get('keydown')({key:'Escape'});h.render();assert.equal(find(h.tree,'button','Buka menu').props['aria-expanded'],false);
 find(h.tree,'button','Buka menu akun').props.onClick();h.render();await find(h.tree,'button','Keluar').props.onClick();assert.ok(state.calls.some(c=>c[0]==='logout'));h.dispose();
});

test('materi: simpan tulisan, kuis dan pengulangan, menandai selesai, serta pembacaan suara',async()=>{
 const h=harness(Lesson,{id:'pulau-jawa-pranata-mangsa-puisi'});
 find(h.tree,'button','Menulis').props.onClick();h.render();assert.ok(state.route.includes('aktivitas=menulis'));
 nodes(h.tree,n=>n.type==='textarea')[0].props.onChange({target:{value:'Puisi tentang musim dan petani'}});h.render();
 await find(h.tree,'button','Simpan Tulisan').props.onClick();assert.ok(state.calls.some(c=>c[0]==='save'&&c[2].reflection==='Puisi tentang musim dan petani'));
 find(h.tree,'button','Membaca').props.onClick();h.render();await find(h.tree,'button','Tandai Selesai Dibaca').props.onClick();assert.ok(state.calls.some(c=>c[0]==='save'&&c[2].completed===true));
 find(h.tree,'button','Menyimak').props.onClick();h.render();find(h.tree,'button','Dengarkan Teks').props.onClick();h.render();assert.ok(state.calls.some(c=>c[0]==='speech-play'));find(h.tree,'button','Hentikan Pembacaan').props.onClick();
 find(h.tree,'button','Mulai Kuis').props.onClick();h.render();
 for(const [i,value] of [1,0,2].entries()){nodes(h.tree,n=>n.type==='input'&&n.props.name==='q'+i&&n.props.value===value)[0].props.onChange();h.render()}
 await nodes(h.tree,n=>n.type==='form')[0].props.onSubmit(event());h.render();assert.ok(state.calls.some(c=>c[0]==='save'&&String(c[2].answers)==='1,0,2'));assert.match(text(h.tree),/100\s*\/\s*100/);
 find(h.tree,'button','Coba Lagi').props.onClick();h.render();assert.equal(nodes(h.tree,n=>n.type==='input'&&n.props.checked).length,0);h.dispose();
});

test('aktivitas mengikuti perubahan query URL termasuk navigasi ke ID materi yang sama',()=>{
 let chosen;state.queries=new URLSearchParams('aktivitas=menulis');const h=harness(ActivitySync,{onChange:value=>{chosen=value}});assert.equal(chosen,'write');
 state.queries=new URLSearchParams('aktivitas=berbicara');h.render();assert.equal(chosen,'speak');h.dispose();
});

test('perekaman mulai/berhenti, unduhan tersedia, dan mikrofon dilepas',async()=>{
 class Recorder{static isTypeSupported(){return true}constructor(){this.state='inactive';this.mimeType='audio/webm'}start(){this.state='recording'}stop(){this.state='inactive';this.ondataavailable({data:new Blob(['audio'],{type:this.mimeType})});this.onstop()}}
 globalThis.MediaRecorder=Recorder;globalThis.window.MediaRecorder=Recorder;
 const h=harness(Lesson,{id:'pulau-jawa-pranata-mangsa-puisi'});find(h.tree,'button','Berbicara').props.onClick();h.render();
 await find(h.tree,'button','Mulai Merekam').props.onClick();h.render();assert.ok(text(h.tree).includes('Hentikan Rekaman'));
 await find(h.tree,'button','Hentikan Rekaman').props.onClick();h.render();assert.ok(nodes(h.tree,n=>n.type==='a'&&n.props.download).length);assert.ok(state.calls.some(c=>c[0]==='mic-stop'));h.dispose();
});

test('kelas guru: membuat kelas, membuka daftar, dan menyalin kode',async()=>{
 state.ctx.user.role='teacher';const h=harness(Classes);
 find(h.tree,'input','').props.onChange({target:{value:'Bahasa Indonesia XI A'}});h.render();
 await nodes(h.tree,n=>n.type==='form')[0].props.onSubmit(event());h.render();
 const saved=JSON.parse(state.local.get('satara.demo.classes'));assert.equal(saved[0].name,'Bahasa Indonesia XI A');assert.ok(text(h.tree).includes('Belum ada siswa'));
 await find(h.tree,'button','Salin Kode').props.onClick();assert.ok(state.calls.some(c=>c[0]==='copy'&&c[1]===saved[0].code));
 find(h.tree,'button','Lihat Siswa').props.onClick();h.render();assert.ok(nodes(h.tree,n=>n.props?.id==='class-roster').length);h.dispose();
});

test('profil dan evaluasi: pembaruan nama, gabung kelas, kata sandi, serta ekspor',async()=>{
 state.ctx.demo=false;state.ctx.user={id:'student-1',name:'Siswa',role:'student'};const h=harness(Profile);
 let input=nodes(h.tree,n=>n.type==='input'&&n.props.placeholder==='Siswa')[0];input.props.onChange({target:{value:'Nama Baru'}});h.render();
 await nodes(h.tree,n=>n.type==='form')[0].props.onSubmit(event());assert.ok(state.calls.some(c=>c[0]==='name'&&c[1]==='Nama Baru'));
 const requests=[];state.db=async(...args)=>{requests.push(args);return {}};
 let forms=nodes(h.tree,n=>n.type==='form');await forms.find(f=>text(f).includes('Gabung Kelas')).props.onSubmit({preventDefault(){},currentTarget:{values:{code:'abcd1234'}}});assert.ok(requests.some(r=>r[0].includes('join_classroom')&&r[1].body.includes('ABCD1234')));
 nodes(h.tree,n=>n.type==='input'&&n.props.type==='password')[0].props.onChange({target:{value:'newpassword123'}});h.render();await nodes(h.tree,n=>n.type==='form').find(f=>text(f).includes('Simpan Kata Sandi')).props.onSubmit(event());assert.ok(requests.some(r=>r[0]==='/auth/v1/user'&&r[1].method==='PUT'));h.dispose();
 state.ctx.progress=[{lesson_id:'jawa-puisi',completed:true,quiz_score:3,reflection:'Tulisan siswa',updated_at:'2026-12-02'}];const evaluation=harness(Evaluation);find(evaluation.tree,'button','Ekspor CSV').props.onClick();assert.ok(state.calls.some(c=>c[0]==='download'));
});

test('misi menulis menuju tab menulis; filter pulau, fakta, dan seluruh kontrol peta merespons',()=>{
 const missions=harness(Missions);assert.ok(nodes(missions.tree,n=>n.props?.href?.includes('aktivitas=menulis')).length);
 const overview=harness(IslandOverview,{island:islands[0],genre:'drama'});find(overview.tree,'button','Isu 2026').props.onClick();overview.render();assert.equal(nodes(overview.tree,n=>n.type==='article').length,1);assert.ok(text(overview.tree).includes('Banjir dan kesiapsiagaan'));find(overview.tree,'button','Semua tema').props.onClick();overview.render();assert.equal(nodes(overview.tree,n=>n.type==='article').length,3);
 const materials=harness(Materials);const before=text(materials.tree);find(materials.tree,'button','Lihat Fakta Menarik').props.onClick();materials.render();assert.notEqual(text(materials.tree),before);
 const map=harness(IndonesiaMap,{genre:'puisi'});const view=()=>nodes(map.tree,n=>n.type==='svg'&&n.props.className==='indonesia-geography')[0].props.viewBox;
 const initial=view();find(map.tree,'button','Perbesar peta').props.onClick();map.render();assert.notEqual(view(),initial);
 for(const name of ['Geser ke timur','Geser ke selatan','Geser ke barat','Geser ke utara']){find(map.tree,'button',name).props.onClick();map.render()}
 find(map.tree,'button','Perkecil peta').props.onClick();map.render();find(map.tree,'button','Lihat seluruh Indonesia').props.onClick();map.render();assert.equal(view(),initial);
});

test('tutor: saran, pertanyaan manual, dan pergantian mode menghasilkan respons',async()=>{
 const h=harness(Tutor);await find(h.tree,'button','Bantu aku memahami puisi').props.onClick();h.render();assert.ok(text(h.tree).includes('Puisi ekologis menggunakan kata'));
 nodes(h.tree,n=>n.type==='input'&&n.props.id==='chat-input')[0].props.onChange({target:{value:'Apa itu drama?'}});h.render();await nodes(h.tree,n=>n.type==='form')[0].props.onSubmit(event());h.render();assert.ok(text(h.tree).includes('Drama menyampaikan cerita'));
 state.ctx.demo=false;h.render();find(h.tree,'button','Pendamping AI').props.onClick();h.render();globalThis.fetch=async()=>Response.json({answer:'Jawaban AI uji'});
 nodes(h.tree,n=>n.type==='input'&&n.props.id==='chat-input')[0].props.onChange({target:{value:'Jelaskan sastra'}});h.render();await nodes(h.tree,n=>n.type==='form')[0].props.onSubmit(event());await new Promise(resolve=>setImmediate(resolve));h.render();assert.ok(text(h.tree).includes('Jawaban AI uji'),JSON.stringify(state.calls));find(h.tree,'button','Panduan Materi').props.onClick();h.render();assert.ok(text(h.tree).includes('respons dari bank materi'));h.dispose();
});


test('simpan tanpa akun membuat sesi jelajah dan kegagalan penyimpanan tidak menghasilkan progres palsu',async()=>{
 const h=harness(Provider,{children:null});await new Promise(resolve=>setImmediate(resolve));h.render();
 let ctx=h.tree.props.value;assert.equal(ctx.ready,true);assert.equal(ctx.user,null);
 await ctx.save('jawa-puisi',{reflection:'Tulisan tersimpan lokal'});h.render();
 assert.equal(h.tree.props.value.user.role,'student');assert.equal(JSON.parse(state.local.get('satara.demo.progress'))[0].reflection,'Tulisan tersimpan lokal');
 ctx=h.tree.props.value;const saved=ctx.progress;globalThis.localStorage.setItem=()=>{throw Error('Storage full')};
 await assert.rejects(()=>ctx.save('jawa-puisi',{completed:true}),/Storage full/);h.render();assert.deepEqual(h.tree.props.value.progress,saved);h.dispose();
});

test('tombol Google memanggil alur otorisasi dan tombol Masuk header memfokuskan email',()=>{
 let google=false;state.google=()=>{google=true};const h=harness(AuthScreen);find(h.tree,'button','Masuk dengan Google').props.onClick();assert.equal(google,true);
 const email=nodes(h.tree,n=>n.type==='input'&&n.props.name==='email')[0];let focusOptions;email.props.ref.current={focus:options=>{focusOptions=options}};
 nodes(h.tree,n=>n.type==='button'&&text(n).trim()==='Masuk')[0].props.onClick();assert.deepEqual(focusOptions,{preventScroll:true});h.dispose();
});


test('ikon memuat URL Iconify dan kembali ke fallback ketika jaringan gagal',()=>{
 const h=harness(OnlineIcons.Leaf,{size:27});let image=nodes(h.tree,n=>n.type==='img')[0];assert.equal(image.props.src,'https://api.iconify.design/lucide/leaf.svg');
 image.props.onLoad();h.render();assert.ok(nodes(h.tree,n=>n.props?.className==='online-icon-shape')[0].props.style.maskImage.includes('api.iconify.design/lucide/leaf.svg'));
 nodes(h.tree,n=>n.type==='img')[0].props.onError();h.render();assert.equal(nodes(h.tree,n=>n.props?.className==='online-icon-shape').length,0);h.dispose();
 const google=harness(OnlineIcons.GoogleMark);assert.ok(nodes(google.tree,n=>n.type==='img')[0].props.src.includes('logos/google-icon.svg'));nodes(google.tree,n=>n.type==='img')[0].props.onError();google.render();assert.equal(nodes(google.tree,n=>n.type==='img').length,0);google.dispose();
});
