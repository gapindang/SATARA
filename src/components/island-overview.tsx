'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Leaf, Mountain, Radio, MapPin } from '@/components/icons';
import type { Genre } from '@/lib/content';
import { categories, topicUrl, type Island, type TopicCategory } from '@/lib/island-content';
import { Hero } from './shell';
import { CurationNote, sourceDate } from './source-references';
const icons={'kearifan-lokal':Leaf,sda:Mountain,'isu-2026':Radio};
export function IslandOverview({island,genre}:{island:Island;genre:Genre}){
 const [filter,setFilter]=useState<TopicCategory|'semua'>('semua');
 const shown=island.topics.filter(t=>filter==='semua'||t.category===filter);
 return <><Link className="text-button journey-back" href={'/peta?jenis='+genre}><ArrowLeft size={15}/>Kembali ke peta · {genre}</Link>
  <Hero title={'Menjelajah '+island.name} subtitle={island.description} quote={false}/>
  <div className="island-context"><span className="pill">Karya pilihan: {genre}</span><span>Langkah 3 · Temukan tema yang ingin kamu suarakan</span></div>
  <section aria-labelledby="island-topics-heading" className="island-topics"><div className="section-heading"><div><span className="eyebrow">MENGENAL TEMPAT, MENEMUKAN MAKNA</span><h2 id="island-topics-heading">Pilih pijakan ceritamu</h2></div></div>
   <div className="filter-pills topic-filters" role="group" aria-label="Kategori tema"><button className={filter==='semua'?'selected':''} aria-pressed={filter==='semua'} onClick={()=>setFilter('semua')}>Semua tema</button>{Object.entries(categories).map(([id,label])=><button key={id} className={filter===id?'selected':''} aria-pressed={filter===id} onClick={()=>setFilter(id as TopicCategory)}>{label}</button>)}</div>
   <p className="sr-only" role="status">{shown.length} tema ditampilkan</p>
   <div className="island-topic-grid">{shown.map(topic=>{const Icon=icons[topic.category],source=topic.sources[0];return <article className={'island-topic-card topic-'+topic.category} key={topic.id}><div className="topic-icon"><Icon size={27}/></div><span className="eyebrow">{categories[topic.category]}</span><h3><Link href={topicUrl(island.id,topic.id,genre)}>{topic.title}</Link></h3><p className="topic-location"><MapPin size={13}/>{topic.location}</p><p>{topic.summary}</p><div className="topic-source-preview"><span>{source.publisher}</span><small>{source.kind==='latar'?'Rujukan latar':source.kind==='agenda'?'Agenda':'Laporan'} · {sourceDate(source.publishedAt)}</small></div><Link className="theme-choose" href={topicUrl(island.id,topic.id,genre)}>Pilih tema & aktivitas<ArrowRight size={16}/></Link></article>})}</div>
   <CurationNote/>
  </section></>
}
