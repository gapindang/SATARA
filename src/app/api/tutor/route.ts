import { NextRequest, NextResponse } from 'next/server';
export const runtime='nodejs';
export const maxDuration=30;
export async function POST(req:NextRequest){
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(!process.env.OPENAI_API_KEY)return NextResponse.json({error:'Pendamping AI belum diaktifkan. Gunakan panduan belajar yang tersedia.'},{status:503});
 if(!url||!key)return NextResponse.json({error:'Layanan akun belum dikonfigurasi.'},{status:503});
 const origin=req.headers.get('origin');
 if(origin&&origin!==new URL(req.url).origin)return NextResponse.json({error:'Permintaan tidak diizinkan.'},{status:403});
 const auth=req.headers.get('authorization')||'';
 if(!auth.startsWith('Bearer '))return NextResponse.json({error:'Masuk dengan akun daring untuk menggunakan pendamping AI.'},{status:401});
 try{
  const check=await fetch(url+'/auth/v1/user',{headers:{apikey:key,Authorization:auth},signal:AbortSignal.timeout(8000)});
  if(!check.ok)return NextResponse.json({error:'Sesi berakhir. Silakan masuk kembali.'},{status:401});
  const raw=await req.text();if(raw.length>12000)return NextResponse.json({error:'Pesan terlalu panjang.'},{status:413});
  let body;try{body=JSON.parse(raw)}catch{return NextResponse.json({error:'Format pesan tidak valid.'},{status:400})}
  if(!Array.isArray(body.messages)||body.messages.length<1||body.messages.length>8||body.messages.some((m:any)=>!['user','assistant'].includes(m.role)||typeof m.content!=='string'||m.content.length>2000))return NextResponse.json({error:'Kirim maksimal 8 pesan dengan panjang hingga 2.000 karakter.'},{status:400});
  if(body.messages.at(-1).role!=='user')return NextResponse.json({error:'Pertanyaan terakhir harus berasal dari pengguna.'},{status:400});
  const quota=await fetch(url+'/rest/v1/rpc/consume_tutor_request',{method:'POST',headers:{apikey:key,Authorization:auth,'Content-Type':'application/json'},body:'{}',signal:AbortSignal.timeout(8000)});
  if(!quota.ok)return NextResponse.json({error:'Layanan batas penggunaan belum tersedia. Hubungi pengelola.'},{status:503});
  if(await quota.json()!==true)return NextResponse.json({error:'Batas 20 pertanyaan hari ini tercapai. Kamu masih bisa memakai panduan materi.'},{status:429});
  const response=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4.1-mini',max_completion_tokens:650,messages:[{role:'system',content:'Kamu Teman Belajar SATARA, pendamping sastra ekologis siswa SMA. Jawab dalam bahasa Indonesia yang ramah, ringkas, dan mendidik. Bahas puisi, prosa, drama, citraan, ekologi, serta budaya Nusantara. Bimbing berpikir dengan pertanyaan, jangan mengerjakan tugas panjang untuk siswa. Jangan mengarang kutipan, judul karya terkenal, atau fakta budaya. Bedakan contoh orisinal dengan kutipan. Akui ketidakpastian dan sarankan verifikasi bersama guru. Jangan memberi nilai resmi. Jangan meminta data pribadi. Jika pertanyaan di luar pembelajaran, arahkan kembali dengan sopan.'},...body.messages]}),signal:AbortSignal.timeout(22000)});
  if(!response.ok)return NextResponse.json({error:'Pendamping AI sedang tidak tersedia. Coba kembali nanti.'},{status:502});
  const data=await response.json();const answer=data.choices?.[0]?.message?.content;
  if(!answer)return NextResponse.json({error:'Jawaban belum tersedia. Coba pertanyaan lain.'},{status:502});
  return NextResponse.json({answer});
 }catch{return NextResponse.json({error:'Koneksi pendamping terputus. Silakan coba lagi.'},{status:503})}
}
