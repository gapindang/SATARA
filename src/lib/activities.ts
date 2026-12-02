import type { Genre } from './content';
import { islandLessonId } from './island-content';
export const activities=[
 {id:'membaca',tab:'read',name:'Membaca',description:'Baca konteks faktual, kenali pesan, dan telusuri sumbernya.'},
 {id:'menulis',tab:'write',name:'Menulis',description:'Kembangkan puisi, prosa, atau drama dari tema pilihanmu.'},
 {id:'menyimak',tab:'listen',name:'Menyimak',description:'Dengarkan pembacaan konteks dan catat gagasan pentingnya.'},
 {id:'berbicara',tab:'speak',name:'Berbicara',description:'Sampaikan tanggapanmu dan latih pembacaan dengan rekaman.'},
] as const;
export type Activity=(typeof activities)[number]['id'];
export const activityTab=(value:string|null)=>activities.find(a=>a.id===value)?.tab||'read';
export const activityUrl=(island:string,topic:string,genre:Genre,activity:Activity)=>'/materi/'+islandLessonId(island,topic,genre)+'?aktivitas='+activity;
