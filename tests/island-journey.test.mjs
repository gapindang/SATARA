import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
const directory='tmp/island-tests';
await mkdir(directory,{recursive:true});
for(const name of ['island-content','themes','content','exploration','activities']){
 let source=await readFile('src/lib/'+name+'.ts','utf8');
 source=source.replace("import catalog from '@/data/island-topics.json';",'const catalog='+await readFile('src/data/island-topics.json','utf8')+';');
 let code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 for(const dep of ['island-content','themes','content','exploration','activities'])code=code.replaceAll("from './"+dep+"'","from './"+dep+".mjs'");
 await writeFile(directory+'/'+name+'.mjs',code);
}
const {islands,islandUrl,topicUrl,islandLessonId,islandLessonIds}=await import(pathToFileURL(process.cwd()+'/'+directory+'/island-content.mjs'));
const {getLesson}=await import(pathToFileURL(process.cwd()+'/'+directory+'/content.mjs'));
const {activities,activityUrl,activityTab}=await import(pathToFileURL(process.cwd()+'/'+directory+'/activities.mjs'));
const shapes=JSON.parse(await readFile('src/data/indonesia-islands.json','utf8'));
const original=JSON.parse(await readFile('src/data/indonesia-provinces.json','utf8'));
const {provinces}=await import(pathToFileURL(process.cwd()+'/'+directory+'/themes.mjs'));

test('pulau mewakili semua provinsi sekali dan garis batas internal benar-benar dihapus',()=>{
 assert.equal(shapes.length,8);assert.equal(shapes.reduce((n,s)=>n+s.provinceCount,0),38);
 for(const island of islands){
  const shape=shapes.find(s=>s.id===island.id);assert.ok(shape,island.id);
  const parts=provinces.filter(p=>island.id==='bali'?p.id==='bali':island.id==='nusa-tenggara'?p.regionId==='nusa-tenggara'&&p.id!=='bali':p.regionId===island.regionId);
  assert.equal(parts.length,shape.provinceCount);
  const counts=new Map(),result=new Map();
  function edges(path,visit){for(const ring of path.match(/M[^Z]+Z/g)||[]){const points=ring.slice(1,-1).split('L');for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length];if(a!==b)visit([a,b].sort().join('|'))}}}
  for(const p of parts){const input=original.find(s=>s.id===p.shapeId);edges(input.path,key=>counts.set(key,(counts.get(key)||0)+1))}
  edges(shape.path,key=>result.set(key,(result.get(key)||0)+1));
  const coastline=[...counts].filter(([,n])=>n===1).map(([k])=>k).sort();
  assert.deepEqual([...result.keys()].sort(),coastline,island.name+' coastline');
  assert.ok([...result.values()].every(n=>n===1));
  for(const [key,n] of counts)if(n>1)assert.equal(result.has(key),false,'interior edge: '+key);
 }
 assert.equal(shapes.find(s=>s.id==='jawa').provinceCount,6);
 assert.ok(shapes.find(s=>s.id==='jawa').removedBoundaryEdges>0);
});

test('semua genre, tema, dan empat aktivitas mempertahankan konteks perjalanan',()=>{
 assert.equal(islandLessonIds.length,72);assert.equal(new Set(islandLessonIds).size,72);
 for(const island of islands)for(const genre of ['puisi','prosa','drama']){
  assert.equal(new URL(islandUrl(island.id,genre),'https://satara.test').searchParams.get('jenis'),genre);
  for(const topic of island.topics){
   assert.ok(topicUrl(island.id,topic.id,genre).startsWith('/pulau/'+island.id+'/'+topic.id));
   const lesson=getLesson(islandLessonId(island.id,topic.id,genre));
   assert.equal(lesson.island.id,island.id);assert.equal(lesson.topic.id,topic.id);assert.equal(lesson.genre.id,genre);
   assert.ok(lesson.text.includes(topic.facts[0]));assert.ok(lesson.writingPrompt.includes(genre));
   for(const a of activities){const url=new URL(activityUrl(island.id,topic.id,genre,a.id),'https://satara.test');assert.equal(url.pathname,'/materi/'+lesson.id);assert.equal(activityTab(url.searchParams.get('aktivitas')),a.tab)}
  }
 }
 assert.equal(activityTab('invalid'),'read');
 assert.equal(getLesson('pulau-jawa-tema-palsu-puisi'),null);
});

test('setiap pulau menyediakan tiga kategori dan isu memakai sumber bertanggal 2026',()=>{
 for(const island of islands){
  assert.deepEqual(island.topics.map(t=>t.category).sort(),['isu-2026','kearifan-lokal','sda']);
  for(const topic of island.topics){
   assert.ok(topic.facts.length>=2);assert.ok(topic.location);assert.ok(topic.sources.length);
   for(const source of topic.sources){assert.ok(new URL(source.url).protocol==='https:');assert.ok(source.publisher);assert.equal(source.verifiedAt,'2026-12-02');if(source.publishedAt)assert.ok(source.publishedAt<='2026-12-02');if(topic.category==='isu-2026'){assert.match(source.publishedAt,/^2026-\d\d-\d\d$/);assert.equal(source.kind,'laporan')}}
  }
 }
 const sasi=islands.find(i=>i.id==='maluku').topics.find(t=>t.id==='sasi');
 assert.equal(sasi.sources[0].kind,'latar');assert.ok(sasi.facts.some(f=>f.includes('2013')));
});

let mapSource=await readFile('src/components/indonesia-map.tsx','utf8');
mapSource=mapSource.replace("import shapes from '@/data/indonesia-islands.json';",'const shapes='+JSON.stringify(shapes)+';');
let mapCode=ts.transpileModule(mapSource,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText.replaceAll("from '@/lib/island-content'","from './island-content.mjs'").replaceAll("from '@/lib/exploration'","from './exploration.mjs'");
await writeFile(directory+'/map.mjs',mapCode);
let iconSource=await readFile('src/lib/icon-sources.ts','utf8');await writeFile(directory+'/icon-sources.mjs',ts.transpileModule(iconSource,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText);
let iconsSource=await readFile('src/components/icons.tsx','utf8');await writeFile(directory+'/icons.mjs',ts.transpileModule(iconsSource,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText.replace("from '@/lib/icon-sources'","from './icon-sources.mjs'"));
await writeFile(directory+'/map.mjs',mapCode.replace("from '@/components/icons'","from './icons.mjs'"));
const {IndonesiaMap}=await import(pathToFileURL(process.cwd()+'/'+directory+'/map.mjs'));
test('React merender delapan area pulau tanpa peringatan children title',()=>{
 const errors=[],originalError=console.error;console.error=(...args)=>errors.push(args.join(' '));
 let markup;try{markup=renderToStaticMarkup(React.createElement(IndonesiaMap,{genre:'puisi'}))}finally{console.error=originalError}
 assert.deepEqual(errors,[]);
 assert.equal((markup.match(/class="island-map-link"/g)||[]).length,8);
 assert.equal((markup.match(/<title>/g)||[]).length,9);
 assert.ok(markup.includes('<title>Jawa — pilih keberagaman daerah</title>'));
 assert.ok(!markup.includes('Jawa Barat'));
});


test('bentuk serta nama pulau membawa tautan HTML langsung untuk setiap genre',()=>{
 for(const genre of ['puisi','prosa','drama']){
  const markup=renderToStaticMarkup(React.createElement(IndonesiaMap,{genre}));
  for(const island of islands){const href=islandUrl(island.id,genre);assert.equal(markup.split('href="'+href+'"').length-1,2,island.name+' memiliki tautan pada bentuk dan label');assert.ok(markup.includes('aria-label="Jelajahi '+island.name+', 3 pilihan tema"'))}
 }
});
