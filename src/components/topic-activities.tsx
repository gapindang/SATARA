import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, PenLine, Headphones, Mic, MapPin } from '@/components/icons';
import type { Genre } from '@/lib/content';
import { categories, islandUrl, type Island, type IslandTopic } from '@/lib/island-content';
import { activities, activityUrl } from '@/lib/activities';
import { Hero } from './shell';
import { SourceReferences, CurationNote } from './source-references';
const icons={membaca:BookOpen,menulis:PenLine,menyimak:Headphones,berbicara:Mic};
export function TopicActivities({island,topic,genre}:{island:Island;topic:IslandTopic;genre:Genre}){
 return <><Link className="text-button journey-back" href={islandUrl(island.id,genre)}><ArrowLeft size={15}/>Kembali ke {island.name}</Link>
 <Hero title={topic.title} subtitle={topic.summary} quote={false}/>
 <div className="island-context"><span className="pill">{categories[topic.category]}</span><span><MapPin size={14}/>{topic.location}</span><span>Karya pilihan: {genre}</span></div>
 <div className="topic-detail-layout"><section className="panel topic-fact-panel"><span className="eyebrow">PIJAKAN FAKTUAL</span><h2>Kenali konteksnya dahulu</h2>{topic.facts.map(f=><p key={f}>{f}</p>)}<div className="notice-box">{topic.question}</div><SourceReferences sources={topic.sources}/></section>
 <section className="activity-picker" aria-labelledby="activity-heading"><span className="eyebrow">LANGKAH 4 · PILIH CARA BELAJARMU</span><h2 id="activity-heading">Mau mulai dari mana?</h2><p>Tema dan pilihan {genre} tetap terbawa ke aktivitasmu.</p><div className="activity-choice-grid">{activities.map(activity=>{const Icon=icons[activity.id];return <Link className="activity-choice" href={activityUrl(island.id,topic.id,genre,activity.id)} key={activity.id}><Icon size={23}/><div><h3>{activity.name}</h3><p>{activity.description}</p></div><ArrowRight size={17}/></Link>})}</div></section></div><CurationNote/></>
}
