'use client';
import Link from 'next/link';
import { Feather, BookOpen, Drama, MapPin, ChevronRight, Check } from '@/components/icons';
import { genres, type Genre } from '@/lib/content';
import { islands, islandUrl } from '@/lib/island-content';
import { Hero } from './shell';
import { IndonesiaMap } from './indonesia-map';
const icons={puisi:Feather,prosa:BookOpen,drama:Drama};
export function MapExplorer({genre}:{genre:Genre}){
 const chosen=genres.find(g=>g.id===genre)!;
 return <div className="geo-explorer island-explorer">
  <Hero title="Satu Pulau, Beragam Cerita" subtitle="Pilih pulau di peta Indonesia. Temukan kearifan lokal, sumber daya alam, dan isu nyata sebagai pijakan karya sastramu." quote={false}/>
  <ol className="exploration-steps" aria-label="Tahapan belajar"><li className="is-complete"><span><Check size={15}/></span><div>Jenis karya<b>{chosen.name}</b></div><Link href="/materi">Ubah</Link></li><li className="is-current"><span>2</span><div>Pilih pulau<b>Jelajahi Nusantara</b></div></li><li><span>3</span><div>Tema & aktivitas<b>Temukan inspirasimu</b></div></li></ol>
  <section className="province-map-section">
   <div className="province-map-toolbar"><div className="filter-pills" role="group" aria-label="Jenis karya">{genres.map(g=>{const Icon=icons[g.id];return <Link key={g.id} href={'/peta?jenis='+g.id} aria-current={genre===g.id?'page':undefined} className={genre===g.id?'selected':''}><Icon size={16}/>{g.name}</Link>})}</div><p className="map-instruction"><MapPin size={16}/>Klik pulau untuk membuka halamannya</p></div>
   <IndonesiaMap genre={genre}/>
  </section>
  <section className="province-directory" aria-labelledby="island-directory-title"><div className="section-heading"><div><span className="eyebrow">PULAU & KEPULAUAN NUSANTARA</span><h2 id="island-directory-title">Dari mana ceritamu bermula?</h2></div><p className="muted">Pulau kecil juga bisa dipilih melalui daftar ini.</p></div>
   <div className="island-directory">{islands.map((island,index)=><Link className="island-directory-card" href={islandUrl(island.id,genre)} key={island.id}><span className="island-number">{String(index+1).padStart(2,'0')}</span><div><h3>{island.name}</h3><p>Kearifan lokal · SDA · Isu 2026</p></div><ChevronRight size={19}/></Link>)}</div>
  </section>
 </div>
}
