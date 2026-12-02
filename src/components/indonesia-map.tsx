'use client';
import { useEffect, useRef, useState } from 'react';
import { Plus, Minus, Maximize2, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, MapPin, Compass } from '@/components/icons';
import shapes from '@/data/indonesia-islands.json';
import type { Genre } from '@/lib/content';
import { islands, islandUrl, type Island } from '@/lib/island-content';
import { INITIAL_MAP_VIEW, clampMapView, fitProvince, zoomMap, type MapView } from '@/lib/exploration';
type Shape = (typeof shapes)[number];
const colors:Record<string,string>={bali:'#9da97c',sumatra:'#819c76',jawa:'#668b6e',kalimantan:'#90a57f',sulawesi:'#6e9483','nusa-tenggara':'#a8ad7d',maluku:'#8caa95',papua:'#71917a'};
const islandByShape=new Map(islands.map(p=>[p.id,p]));
const labels=[{id:'sumatra',name:'SUMATRA',x:190,y:260},{id:'jawa',name:'JAWA',x:390,y:405},{id:'kalimantan',name:'KALIMANTAN',x:483,y:185},{id:'sulawesi',name:'SULAWESI',x:675,y:240},{id:'bali',name:'BALI',x:492,y:390},{id:'nusa-tenggara',name:'NUSA TENGGARA',x:575,y:448},{id:'maluku',name:'MALUKU',x:830,y:225},{id:'papua',name:'PAPUA',x:1005,y:330}];
export function IndonesiaMap({selected,genre}:{selected?:Island;genre:Genre}){
 const [view,setView]=useState<MapView>(INITIAL_MAP_VIEW),[hovered,setHovered]=useState<Island>(),[dragging,setDragging]=useState(false);
 const svgRef=useRef<SVGSVGElement>(null),pointer=useRef<{x:number;y:number;view:MapView;id:number}|null>(null),moved=useRef(false);
 const shape=shapes.find(s=>s.id===selected?.id);
 useEffect(()=>{if(shape)setView(fitProvince(shape.bounds));else setView(INITIAL_MAP_VIEW)},[shape]);
 function pan(x:number,y:number){setView(old=>clampMapView({...old,x:old.x+x*old.width*.18,y:old.y+y*old.height*.18}))}
 function release(event:React.PointerEvent<SVGSVGElement>){if(svgRef.current?.hasPointerCapture(event.pointerId))svgRef.current.releasePointerCapture(event.pointerId);pointer.current=null;setDragging(false)}
 const current=hovered||selected,zoom=1100/view.width;
 const paths=[...shapes.filter(s=>s.id!==selected?.id),...shapes.filter(s=>s.id===selected?.id)];
 return <section className={'geography-canvas '+(dragging?'is-dragging':'')} aria-label="Peta geografis interaktif Indonesia">
 <div className="geography-map-label"><Compass size={18}/><span>PETA NUSANTARA<small>8 pulau & kepulauan · pilih untuk menjelajah</small></span></div>
 <svg ref={svgRef} className="indonesia-geography" viewBox={[view.x,view.y,view.width,view.height].join(' ')} aria-label="Pilih salah satu dari 8 pulau & kepulauan Indonesia" role="group"
 onPointerDown={event=>{moved.current=false;if(event.pointerType==='mouse'&&event.button===0&&zoom>1){pointer.current={x:event.clientX,y:event.clientY,view,id:event.pointerId};moved.current=false}}}
 onPointerMove={event=>{const start=pointer.current;if(!start)return;const dx=event.clientX-start.x,dy=event.clientY-start.y;if(Math.hypot(dx,dy)>5||moved.current){moved.current=true;setDragging(true);if(!event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.setPointerCapture(event.pointerId);const rect=event.currentTarget.getBoundingClientRect();const scale=Math.min(rect.width/start.view.width,rect.height/start.view.height);setView(clampMapView({...start.view,x:start.view.x-dx/scale,y:start.view.y-dy/scale}))}}}
 onPointerUp={release} onPointerCancel={release} onClickCapture={event=>{if(moved.current){event.preventDefault();event.stopPropagation();moved.current=false}}}>
 <title>Peta geografis Indonesia dengan pulau utuh yang dapat dipilih</title><desc>Pilih pulau dengan klik, sentuhan, atau tombol Enter. Nama pulau juga dapat diklik. Daftar pulau juga tersedia di bawah peta. Perbesar peta untuk memilih pulau yang kecil. Batas antarpulau mengikuti garis pantai, tanpa pembagian provinsi.</desc>
 <defs><filter id="island-shadow" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#2b4c3e" floodOpacity=".16"/></filter></defs>
 <g className="geography-grid" aria-hidden="true">{[96,104,112,120,128,136,144].map(lng=><g key={lng}><line x1={32+(lng-95)*22.5} x2={32+(lng-95)*22.5} y1="0" y2="500"/><text x={32+(lng-95)*22.5+5} y="490">{lng}° BT</text></g>)}{[77,178,279,380].map(y=><line key={y} x1="0" x2="1100" y1={y} y2={y}/>)}<line className="equator" x1="0" x2="1100" y1="178" y2="178"/><text x="20" y="172">Khatulistiwa</text><text className="sea-name" x="350" y="460">SAMUDRA HINDIA</text><text className="sea-name" x="480" y="334">LAUT JAWA</text><text className="sea-name" x="815" y="365">LAUT BANDA</text></g>
 <g filter="url(#island-shadow)">{paths.map((s:Shape)=>{const island=islandByShape.get(s.id);if(!island)return null;const active=island.id===selected?.id;return <a key={s.id} href={islandUrl(island.id,genre)} className="island-map-link" aria-label={'Jelajahi '+island.name+', '+island.topics.length+' pilihan tema'}><path d={s.path} fillRule="evenodd" vectorEffect="non-scaling-stroke" className={'province-shape '+(active?'is-selected':'')} style={{fill:active?'#c4a56b':colors[island.id]}}
 onMouseEnter={()=>setHovered(island)} onMouseLeave={()=>setHovered(undefined)} onFocus={()=>setHovered(island)} onBlur={()=>setHovered(undefined)}><title>{island.name + " — pilih keberagaman daerah"}</title></path></a>})}</g>
 {zoom<=1.8&&<g className="geography-island-labels" aria-hidden="true">{labels.map(l=><a key={l.id} href={islandUrl(l.id,genre)} tabIndex={-1}><text x={l.x} y={l.y}>{l.name}</text></a>)}</g>}
 {shape&&selected&&<g className="selected-province-label" transform={'translate('+shape.center.join(',')+')'} aria-hidden="true"><circle r={6/zoom} fill="#314b32" stroke="#fff9e9" strokeWidth={2/zoom}/><text y={-13/zoom} style={{fontSize:14/zoom,strokeWidth:4/zoom}} textAnchor="middle">{selected.name}</text></g>}
 </svg>
 <div className="geography-controls" aria-label="Kontrol peta"><button type="button" aria-label="Perbesar peta" disabled={zoom>=5.99} onClick={()=>setView(v=>zoomMap(v,1.5))}><Plus size={19}/></button><span aria-hidden="true">{zoom.toFixed(1)}×</span><button type="button" aria-label="Perkecil peta" disabled={zoom<=1.01} onClick={()=>setView(v=>zoomMap(v,1/1.5))}><Minus size={19}/></button><button type="button" aria-label="Lihat seluruh Indonesia" onClick={()=>setView(INITIAL_MAP_VIEW)}><Maximize2 size={17}/></button></div>
 {zoom>1.01&&<div className="geography-pan" aria-label="Geser peta"><button aria-label="Geser ke utara" onClick={()=>pan(0,-1)}><ChevronUp size={17}/></button><button aria-label="Geser ke barat" onClick={()=>pan(-1,0)}><ChevronLeft size={17}/></button><button aria-label="Geser ke timur" onClick={()=>pan(1,0)}><ChevronRight size={17}/></button><button aria-label="Geser ke selatan" onClick={()=>pan(0,1)}><ChevronDown size={17}/></button></div>}
 <div className="geography-selection" role="status" aria-live="polite"><MapPin size={18}/><span>{current?current.name:'Indonesia'}<small>{current?current.topics.length+' tema: kearifan lokal, SDA, dan isu 2026':'Klik pulau untuk menemukan inspirasimu'}</small></span></div>
 <div className="geography-attribution"><a href="https://github.com/denyherianto/indonesia-geojson-topojson-maps-with-38-provinces" target="_blank" rel="noreferrer">Data batas: Deny Herianto</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a><span>Batas disederhanakan untuk pembelajaran.</span></div>
 </section>
}
