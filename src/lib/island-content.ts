import catalog from '@/data/island-topics.json';
import type { Genre, LessonData } from './content';

export type Source = {title:string;publisher:string;url:string;publishedAt:string|null;kind:'laporan'|'latar'|'agenda';verifiedAt:string};
export type TopicCategory = 'kearifan-lokal'|'sda'|'isu-2026';
export type IslandTopic = {id:string;category:TopicCategory;title:string;location:string;summary:string;facts:string[];question:string;sources:Source[]};
export type Island = {id:string;name:string;regionId:string;description:string;topics:IslandTopic[]};
export const islands = catalog as Island[];
export const categories:Record<TopicCategory,string>={'kearifan-lokal':'Kearifan lokal',sda:'Sumber daya alam','isu-2026':'Isu 2026'};
export const getIsland=(id:string)=>islands.find(i=>i.id===id);
export const getIslandTopic=(island:string,topic:string)=>getIsland(island)?.topics.find(t=>t.id===topic);
export const islandUrl=(id:string,genre:Genre)=>'/pulau/'+id+'?jenis='+genre;
export const topicUrl=(island:string,topic:string,genre:Genre)=>'/pulau/'+island+'/'+topic+'?jenis='+genre;
export const islandLessonId=(island:string,topic:string,genre:Genre)=>'pulau-'+island+'-'+topic+'-'+genre;
const genreIds:Genre[]=['puisi','prosa','drama'];
const names={puisi:'Puisi',prosa:'Prosa',drama:'Drama'};
export const islandLessonIds=islands.flatMap(i=>i.topics.flatMap(t=>genreIds.map(g=>islandLessonId(i.id,t.id,g))));
export function getIslandLesson(id:string):LessonData|null{
 for(const island of islands)for(const topic of island.topics)for(const genre of genreIds){
  if(id!==islandLessonId(island.id,topic.id,genre))continue;
  const text=topic.title+'\n'+topic.location+'\n\n'+topic.summary+'\n\n'+topic.facts.join('\n\n');
  const task=genre==='puisi'?'Rangkai citraan dan pilihan kata dalam puisi':genre==='prosa'?'Bangun alur dan sudut pandang dalam prosa':'Susun dialog dan petunjuk panggung dalam drama';
  return {id,island,topic,sources:topic.sources,genre:{id:genre,name:names[genre],description:'Karya berangkat dari konteks faktual.',subtitle:topic.title},title:topic.title,text,
   region:{id:island.regionId,name:island.name,title:island.name,ecology:island.description,wisdom:topic.question,lat:0,lng:0,x:0,y:0,poem:'',story:''},
   writingPrompt:task+' bertema “'+topic.title+'”. Gunakan konteks faktual di atas sebagai pijakan. Tokoh, dialog, dan peristiwa rekaan harus diberi penanda sebagai karya imajinatif; jangan mengatasnamakannya sebagai kesaksian nyata. Cantumkan sumber fakta yang digunakan. '+topic.question};
 }
 return null;
}
