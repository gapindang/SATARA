import { ExternalLink, LibraryBig } from '@/components/icons';
import type { Source } from '@/lib/island-content';
export function sourceDate(value:string|null){if(!value)return 'Tanggal terbit tidak dicantumkan';if(value.length===4)return 'Edisi '+value;return new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z'))}
export function SourceReferences({sources}:{sources:Source[]}){
 return <section className="source-references" aria-label="Sumber fakta"><h3><LibraryBig size={18}/>Jejak sumber</h3><ul>{sources.map(s=><li key={s.url}><span className="source-type">{s.kind==='latar'?'Rujukan latar':s.kind==='agenda'?'Agenda terjadwal':'Laporan faktual'}</span><a href={s.url} target="_blank" rel="noreferrer">{s.title}<ExternalLink size={13}/><span className="sr-only"> (buka tab baru)</span></a><p>{s.publisher} · {sourceDate(s.publishedAt)}</p><small>Diperiksa {sourceDate(s.verifiedAt)}</small></li>)}</ul></section>
}
export function CurationNote(){return <p className="curation-note">Kurasi diperiksa 2 Desember 2026. Isu merujuk pada lokasi dan periode dalam laporan, bukan pemantauan langsung. Tradisi dan profil alam dapat menggunakan rujukan yang lebih lama; tanggalnya tetap dicantumkan.</p>}
