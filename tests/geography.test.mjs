import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
await mkdir('tmp/map-tests',{recursive:true});
for(const name of ['themes','island-content','content','exploration']){
 const source=await readFile('src/lib/'+name+'.ts','utf8');
 const code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText.replaceAll("from './island-content'","from './island-content.mjs'").replace("import catalog from '@/data/island-topics.json';", "const catalog="+await readFile('src/data/island-topics.json','utf8')+';').replaceAll("from './themes'","from './themes.mjs'").replaceAll("from './content'","from './content.mjs'");
 await writeFile('tmp/map-tests/'+name+'.mjs',code);
}
const {provinces,thematicLessonId,thematicLessonIds}=await import(pathToFileURL(process.cwd()+'/tmp/map-tests/themes.mjs'));
const {getLesson}=await import(pathToFileURL(process.cwd()+'/tmp/map-tests/content.mjs'));
const {readExploration,explorationUrl,zoomMap,fitProvince,INITIAL_MAP_VIEW}=await import(pathToFileURL(process.cwd()+'/tmp/map-tests/exploration.mjs'));
const shapes=JSON.parse(await readFile('src/data/indonesia-provinces.json','utf8'));
test('38 provinsi memiliki batas geografis dan pilihan tema yang terhubung satu per satu',()=>{
 assert.equal(provinces.length,38);assert.equal(shapes.length,38);
 assert.equal(new Set(provinces.map(p=>p.id)).size,38);
 assert.equal(new Set(provinces.map(p=>p.shapeId)).size,38);
 for(const p of provinces){const shape=shapes.find(s=>s.id===p.shapeId);assert.ok(shape,p.name);assert.equal(p.themes.length,3);assert.match(shape.path,/^M/);assert.ok(shape.path.length>40);assert.ok(shape.bounds.every(Number.isFinite));assert.ok(shape.bounds[0]>=0&&shape.bounds[2]<=1100);assert.ok(shape.bounds[1]>=0&&shape.bounds[3]<=500)}
});
test('pilihan jenis karya dan provinsi tetap terbawa oleh URL dan navigasi kembali',()=>{
 const bali=provinces.find(p=>p.id==='bali');
 for(const genre of ['puisi','prosa','drama']){const url=explorationUrl(genre,bali),state=readExploration(new URL(url,'https://satara.test').searchParams);assert.equal(state.genre,genre);assert.equal(state.province.id,'bali')}
 assert.equal(readExploration(new URLSearchParams('jenis=tidak-valid&provinsi=unknown')).province,undefined);
 assert.equal(readExploration(new URLSearchParams('jenis=tidak-valid')).genre,'puisi');
});
test('tema terpilih mengubah materi, wilayah, dan instruksi menulis untuk setiap genre',()=>{
 const bali=provinces.find(p=>p.id==='bali'),subak=bali.themes.find(t=>t.id==='subak');
 for(const genre of ['puisi','prosa','drama']){const lesson=getLesson(thematicLessonId(bali,subak,genre));assert.equal(lesson.genre.id,genre);assert.equal(lesson.province.id,'bali');assert.equal(lesson.theme.title,'Subak');assert.match(lesson.title,/Subak/);assert.match(lesson.text,/Subak/);assert.match(lesson.writingPrompt,/Subak/);assert.match(lesson.writingPrompt,new RegExp(genre))}
 assert.equal(thematicLessonIds.length,342);assert.equal(new Set(thematicLessonIds).size,342);
 assert.equal(getLesson('bali-tema-yang-tidak-ada-puisi'),null);
});
test('provinsi pemekaran Papua memiliki konteks dan ID yang berbeda',()=>{
 const ids=['papua','papua-barat','papua-barat-daya','papua-tengah','papua-pegunungan','papua-selatan'];
 for(const id of ids){const p=provinces.find(p=>p.id===id);assert.ok(p);const lesson=getLesson(thematicLessonId(p,p.themes[0],'drama'));assert.equal(lesson.province.id,id)}
});
test('zoom dan pemilihan provinsi kecil tetap berada di dalam batas peta',()=>{
 let view=INITIAL_MAP_VIEW;for(let i=0;i<20;i++)view=zoomMap(view,1.5);assert.ok(1100/view.width<=6.001);
 for(const shape of shapes){const v=fitProvince(shape.bounds);assert.ok(v.x>=0&&v.y>=0);assert.ok(v.x+v.width<=1100.001);assert.ok(v.y+v.height<=500.001)}
 for(let i=0;i<20;i++)view=zoomMap(view,1/1.5);assert.deepEqual(view,INITIAL_MAP_VIEW);
});
