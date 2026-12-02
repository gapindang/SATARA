import {readFile,writeFile,mkdir,appendFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import ts from 'typescript';
export const directory='tmp/ui-tests';
await mkdir(directory,{recursive:true});
const fixtureSource=`
export const state={ctx:null,route:'http://localhost:4321/',queries:new URLSearchParams(),calls:[],db:async()=>[],signup:async()=>({}),reset:async()=>{},google:()=>{},local:new Map()};
export const useSatara=()=>state.ctx;
export function fresh(){state.db=async()=>[];state.signup=async()=>({});state.reset=async()=>{};state.google=()=>{};state.calls=[];state.local=new Map();state.route='http://localhost:4321/';state.queries=new URLSearchParams();state.ctx={ready:true,demo:true,user:{id:'demo',name:'Penjelajah',role:'student'},progress:[],notice:m=>state.calls.push(['notice',m]),enterDemo:role=>{state.ctx.user={id:'demo',name:'Penjelajah',role:role||'student'};state.calls.push(['demo',role||'student'])},login:async(...args)=>state.calls.push(['login',...args]),logout:async()=>{state.calls.push(['logout']);state.ctx.user=null},save:async(...args)=>state.calls.push(['save',...args]),updateName:async name=>state.calls.push(['name',name])}}
fresh();
`;
const hooksSource=`
export {Suspense} from 'react';
export function createContext(initial){return {Provider:function Provider(){},value:initial}}
export const useContext=context=>context.value;
let active;
export function useState(initial){const h=active,index=h.index++;if(!(index in h.slots))h.slots[index]=typeof initial==='function'?initial():initial;return [h.slots[index],next=>{h.slots[index]=typeof next==='function'?next(h.slots[index]):next}]}
export function useRef(initial){const h=active,index=h.index++;return h.slots[index]??(h.slots[index]={current:initial})}
export function useCallback(fn,deps){const h=active,index=h.index++,old=h.slots[index];if(!old||deps.some((v,i)=>!Object.is(v,old.deps[i])))h.slots[index]={fn,deps};return h.slots[index].fn}
export function useEffect(effect,deps){const h=active,index=h.index++,old=h.dependencies[index];if(!old||!deps||deps.some((d,i)=>!Object.is(d,old[i]))){h.dependencies[index]=deps;h.pending.push(()=>{h.cleanups[index]?.();h.cleanups[index]=effect()})}}
export function harness(component,props={}){const h={slots:[],dependencies:[],cleanups:[],pending:[],index:0,tree:null,render(){h.index=0;h.pending=[];active=h;h.tree=component(props);active=null;for(const effect of h.pending)effect();return h.tree},dispose(){for(const cleanup of h.cleanups)if(typeof cleanup==='function')cleanup()}};h.render();return h}
`;
await writeFile(directory+'/fixture.mjs',fixtureSource);
await writeFile(directory+'/hooks.mjs',hooksSource);
await writeFile(directory+'/navigation.mjs',`import {state} from './fixture.mjs';export const useRouter=()=>({push:url=>state.calls.push(['push',url]),replace:url=>state.calls.push(['replace',url])});export const usePathname=()=>new URL(state.route).pathname;export const useSearchParams=()=>state.queries;`);
await writeFile(directory+'/link.mjs',`export default function Link(){return null}`);
await writeFile(directory+'/image.mjs',`export default function Image(){return null}`);
await writeFile(directory+'/shell-stub.mjs',`export function Hero(){return null}`);
await writeFile(directory+'/brand.mjs',`export function Brand(){return null}`);
await writeFile(directory+'/sources.mjs',`export function SourceReferences(){return null}export function CurationNote(){return null}export const sourceDate=v=>v||'';`);
await writeFile(directory+'/db.mjs',`import {state} from './fixture.mjs';export let configured=true;export const setConfigured=v=>configured=v;export const request=(...args)=>state.db(...args);export const signUp=(...args)=>state.signup(...args);export const resetPassword=(...args)=>state.reset(...args);export const googleSignIn=()=>state.google();export const restoreSession=async()=>null;export const currentSession=()=>({access_token:'test'});export const validSession=async()=>({access_token:'test'});`);
await appendFile(directory+'/db.mjs',`export const onSessionCleared=()=>()=>{};export const storeSession=()=>{};export const authProviders=async()=>({external:{google:true}});export const updatePassword=password=>state.db('/auth/v1/user',{method:'PUT',body:JSON.stringify({password})},true);`);
const iconSource=await readFile('src/lib/icon-sources.ts','utf8');
await writeFile(directory+'/icon-sources.mjs',ts.transpileModule(iconSource,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText);
const names=Object.keys((await import(pathToFileURL(process.cwd()+'/'+directory+'/icon-sources.mjs'))).iconNames);
await writeFile(directory+'/icons.mjs',[...names,'GoogleMark'].map(n=>'export function '+n+'(){return null}').join('\n'));
for(const name of ['themes','island-content','content','progress','activities','exploration']){
 let source=await readFile('src/lib/'+name+'.ts','utf8');
 source=source.replace("import catalog from '@/data/island-topics.json';",'const catalog='+await readFile('src/data/island-topics.json','utf8')+';');
 let code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
 code=code.replace(/from '\.\/([\w-]+)'/g,"from './$1.mjs'");
 await writeFile(directory+'/'+name+'.mjs',code);
}
for(const name of ['auth-screen','password-recovery','shell','lesson','provider','classes','student-pages','tutor','indonesia-map','island-overview','explore']){
 let source=await readFile('src/components/'+name+'.tsx','utf8');
 source=source.replace("import shapes from '@/data/indonesia-islands.json';",'const shapes='+await readFile('src/data/indonesia-islands.json','utf8')+';');
 const imports={'react':'hooks','next/navigation':'navigation','next/link':'link','next/image':'image','@/components/icons':'icons','./provider':'fixture','@/lib/supabase':'db','./shell':'shell-stub','./brand':'brand','./source-references':'sources','@/lib/content':'content','@/lib/progress':'progress','@/lib/activities':'activities','@/lib/island-content':'island-content','@/lib/exploration':'exploration'};
 let code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 for(const [from,to] of Object.entries(imports))code=code.replaceAll("from '"+from+"'","from './"+to+".mjs'");
 code=code.replaceAll("from './student-pages'","from './student-pages.mjs'");
 if(name==='explore')code=code.replace(/export \{ MapExplorer \} from '[^']+';/,'');
 if(name==='lesson')code+='\nexport {ActivitySync};\n';
 await writeFile(directory+'/'+name+'.mjs',code);
}
export const importComponent=async name=>import(pathToFileURL(process.cwd()+'/'+directory+'/'+name+'.mjs'));
export const {state,fresh}=await importComponent('fixture');
export const {harness}=await importComponent('hooks');
export function nodes(tree,predicate){const all=[];function walk(node){if(Array.isArray(node))return node.forEach(walk);if(!node||typeof node!=='object')return;if(predicate(node))all.push(node);walk(node.props?.children)}walk(tree);return all}
export function text(node){if(Array.isArray(node))return node.map(text).join(' ');if(typeof node==='string'||typeof node==='number')return String(node);return node&&typeof node==='object'?text(node.props?.children):''}
export function find(tree,tag,label){const node=nodes(tree,n=>n.type===tag&&(n.props['aria-label']===label||text(n).includes(label)))[0];if(!node)throw Error('Missing '+tag+' '+label);return node}
export const event=()=>({preventDefault(){},currentTarget:{}});

const onlineSource=await readFile('src/components/icons.tsx','utf8');await writeFile(directory+'/icons-real.mjs',ts.transpileModule(onlineSource,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText.replace("from 'react'","from './hooks.mjs'").replace("from '@/lib/icon-sources'","from './icon-sources.mjs'"));
