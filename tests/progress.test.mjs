import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
await mkdir('tmp/tests',{recursive:true});
for(const name of ['themes','island-content','content','progress']){
 const source=await readFile('src/lib/'+name+'.ts','utf8');
 const output=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText.replaceAll("from './island-content'","from './island-content.mjs'").replace("import catalog from '@/data/island-topics.json';", "const catalog="+await readFile('src/data/island-topics.json','utf8')+';').replaceAll("from './content'","from './content.mjs'").replaceAll("from './themes'","from './themes.mjs'");
 await writeFile('tmp/tests/'+name+'.mjs',output);
}
const {lessonIds,getLesson}=await import(pathToFileURL(process.cwd()+'/tmp/tests/content.mjs'));
const {mergeProgress,points,percentage,csvCell,exportRows}=await import(pathToFileURL(process.cwd()+'/tmp/tests/progress.mjs'));
const entry=(patch={})=>({lesson_id:'jawa-puisi',completed:false,quiz_score:null,reflection:'',updated_at:'2026-12-02T00:00:00Z',...patch});
test('Katalog materi pengantar dan tema daerah dapat dibuka, ID tidak valid ditolak',()=>{assert.equal(new Set(lessonIds).size,435);for(const id of lessonIds){assert.ok(getLesson(id)?.text.length>150)}assert.equal(getLesson('jawa-puisi-injection'),null);assert.equal(getLesson('invalid'),null)});
test('mengulang kuis mempertahankan nilai terbaik tanpa menggandakan poin',()=>{let rows=mergeProgress([],entry({completed:true,quiz_score:3}));rows=mergeProgress(rows,entry({quiz_score:1}));assert.equal(rows.length,1);assert.equal(points(rows),80);assert.equal(rows[0].quiz_score,3);assert.equal(rows[0].completed,true)});
test('menyimpan tulisan tidak menghapus penyelesaian dan nilai kuis',()=>{const rows=mergeProgress([entry({completed:true,quiz_score:2})],entry({reflection:'Tulisan baru'}));assert.equal(points(rows),70);assert.equal(rows[0].reflection,'Tulisan baru')});
test('progres mencakup seluruh materi dan mulai dari nol',()=>{assert.equal(percentage([]),0);assert.equal(percentage(lessonIds.map(lesson_id=>entry({lesson_id,completed:true}))),100)});
test('CSV mempertahankan tulisan multiline dan menetralkan formula spreadsheet',()=>{assert.equal(csvCell('=HYPERLINK("x")'),'"\'=HYPERLINK(""x"")"');const output=exportRows([entry({reflection:'Baris 1\n"Baris 2"'})]);assert.ok(output.includes('"Baris 1\n""Baris 2"""'));assert.ok(output.startsWith('\uFEFF'))});
