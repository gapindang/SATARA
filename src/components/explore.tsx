'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Feather, BookOpen, Drama, Leaf, Compass, Lightbulb, MapPin, Globe2, RotateCcw, CheckCircle2, Search } from '@/components/icons';
import { genres, facts } from '@/lib/content';
import { Hero } from './shell';
const genreIcons={puisi:Feather,prosa:BookOpen,drama:Drama};
export function Materials(){
 const [fact,setFact]=useState(0);
 return <><Hero title={<>Pilih Materi Sastra<br/>yang Ingin Kamu Pelajari!</>} subtitle={<>Jelajahi keindahan karya sastra Nusantara<br/>yang penuh makna dan kepedulian terhadap lingkungan.</>}/>
 <section className="material-grid" aria-label="Kategori materi sastra">{genres.map(g=>{const Icon=genreIcons[g.id];return <article className="material-card ornament" key={g.id}><div className="card-picture"><Image src={'/assets/'+g.id+'.jpg'} alt={g.name==='Puisi'?'Lembar puisi dengan pena bulu dan bunga':g.name==='Prosa'?'Buku cerita dan lukisan pemandangan Nusantara':'Topeng teater di antara tirai panggung'} width={460} height={216}/></div><div className="material-icon"><Icon size={32}/></div><div className="material-body"><h2>{g.name}</h2><p>{g.description}</p><Leaf size={14} className="little-leaf"/><Link className="button" href={'/peta?jenis='+g.id}>Mulai Belajar <span aria-hidden="true">→</span></Link></div></article>})}</section>
 <aside className="fact-banner"><Leaf size={34}/><div><h3>Tahukah Kamu?</h3><p aria-live="polite">{facts[fact]}</p></div><button className="button outline small" onClick={()=>setFact((fact+1)%facts.length)}>Lihat Fakta Menarik <Lightbulb size={15}/></button></aside><div className="learning-note"><Compass size={16}/><span>Pilih jenis sastra, jelajahi daerahnya, lalu temukan ceritamu.</span></div></>
}

export { MapExplorer } from './map-explorer';
