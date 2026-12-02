import { lessonIds } from './content';
export type Progress = { lesson_id: string; completed: boolean; quiz_score: number | null; reflection: string; updated_at: string };
export function points(rows: Progress[]) { return rows.reduce((n,r)=>n+(r.completed?50:0)+(r.quiz_score===null?0:r.quiz_score*10),0); }
export function percentage(rows: Progress[]) { return Math.round(rows.filter(r=>r.completed).length/lessonIds.length*100); }
export function mergeProgress(rows: Progress[], entry: Progress): Progress[] {
 const old=rows.find(r=>r.lesson_id===entry.lesson_id);
 const next={...entry,completed:!!(old?.completed||entry.completed),quiz_score:old?.quiz_score===null||old?.quiz_score===undefined?entry.quiz_score:entry.quiz_score===null?old.quiz_score:Math.max(old.quiz_score,entry.quiz_score)};
 return [...rows.filter(r=>r.lesson_id!==entry.lesson_id),next];
}
export function csvCell(value: unknown) { let s=String(value??''); if (/^[=+@\-\t\r]/.test(s)) s="'"+s; return '"'+s.replaceAll('"','""')+'"'; }
export function exportRows(rows:Progress[]) {
 return '\uFEFF'+[['Materi','Selesai','Nilai kuis (%)','Refleksi','Diperbarui'],...rows.map(r=>[r.lesson_id,r.completed?'Ya':'Belum',r.quiz_score===null?'':Math.round(r.quiz_score/3*100),r.reflection,r.updated_at])].map(r=>r.map(csvCell).join(',')).join('\r\n');
}
