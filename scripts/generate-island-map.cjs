const fs=require('fs');
const shapes=JSON.parse(fs.readFileSync('src/data/indonesia-provinces.json','utf8'));
const groups=[
 ['sumatra','Sumatra',['11','12','13','14','15','16','17','18','19','21']],
 ['jawa','Jawa',['31','32','33','34','35','36']],
 ['kalimantan','Kalimantan',['61','62','63','64','65']],
 ['sulawesi','Sulawesi',['71','72','73','74','75','76']],
 ['bali','Bali',['51']],
 ['nusa-tenggara','Nusa Tenggara',['52','53']],
 ['maluku','Kepulauan Maluku',['81','82']],
 ['papua','Papua',['91-A','91-B','91-C','91-D','92-A','92-B']]
];
const results=groups.map(([id,name,ids])=>{
 const parts=shapes.filter(s=>ids.includes(s.id)),edges=new Map();
 for(const part of parts)for(const match of part.path.matchAll(/M[^Z]+Z/g)){
  const pts=[...match[0].matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)].map(m=>[+m[1],+m[2]]);
  if(pts.length>1&&String(pts[0])===String(pts.at(-1)))pts.pop();
  for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];if(String(a)===String(b))continue;const key=[String(a),String(b)].sort().join('|');const old=edges.get(key);if(old)old.count++;else edges.set(key,{a,b,count:1})}
 }
 const boundary=[...edges.values()].filter(e=>e.count%2===1),adj=new Map();
 boundary.forEach((edge,index)=>{for(const pt of [edge.a,edge.b]){const key=String(pt);if(!adj.has(key))adj.set(key,[]);adj.get(key).push(index)}});
 const used=new Set(),rings=[];
 for(let i=0;i<boundary.length;i++){
  if(used.has(i))continue;
  const edge=boundary[i],ring=[edge.a,edge.b];used.add(i);let current=edge.b;
  while(String(current)!==String(ring[0])){
   const next=adj.get(String(current)).find(index=>!used.has(index));
   if(next===undefined)throw Error('Open coastline for '+id+' at '+current);
   used.add(next);const e=boundary[next];current=String(e.a)===String(current)?e.b:e.a;ring.push(current);
  }
  if(ring.length>3)rings.push(ring);
 }
 function area(r){return Math.abs(r.reduce((n,p,i)=>{const q=r[(i+1)%r.length];return n+p[0]*q[1]-q[0]*p[1]},0)/2)}
 rings.sort((a,b)=>area(b)-area(a));
 const points=rings.flat(),xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 const bounds=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
 const main=rings[0],center=[main.reduce((n,p)=>n+p[0],0)/main.length,main.reduce((n,p)=>n+p[1],0)/main.length].map(n=>+n.toFixed(2));
 return {id,name,path:rings.map(r=>r.map((p,i)=>(i?'L':'M')+p.join(',')).join('')+'Z').join(''),bounds,center,provinceCount:parts.length,removedBoundaryEdges:[...edges.values()].filter(e=>e.count>1).length,coastlineCount:rings.length};
});
fs.writeFileSync('src/data/indonesia-islands.json',JSON.stringify(results));
console.log(results.map(({path,...rest})=>({...rest,pathBytes:path.length})));
