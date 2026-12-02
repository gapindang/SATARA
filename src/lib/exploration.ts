import { provinces, type Province } from './themes';
import type { Genre } from './content';
export const isGenre = (value:unknown):value is Genre => value==='puisi'||value==='prosa'||value==='drama';
export function explorationUrl(genre:Genre,province?:Pick<Province,'id'>){const query=new URLSearchParams({jenis:genre});if(province)query.set('provinsi',province.id);return '/peta?'+query.toString()}
export function readExploration(query:Pick<URLSearchParams,'get'>){const requested=query.get('jenis');return {genre:isGenre(requested)?requested:'puisi' as Genre,province:provinces.find(p=>p.id===query.get('provinsi'))}}
export type MapView = {x:number;y:number;width:number;height:number};
export const INITIAL_MAP_VIEW:MapView={x:0,y:0,width:1100,height:500};
export function clampMapView(view:MapView):MapView{const width=Math.min(1100,Math.max(1100/6,view.width)),height=width*500/1100;return {x:Math.max(0,Math.min(1100-width,view.x)),y:Math.max(0,Math.min(500-height,view.y)),width,height}}
export function zoomMap(view:MapView,factor:number){const width=view.width/factor,height=width*500/1100;return clampMapView({x:view.x+(view.width-width)/2,y:view.y+(view.height-height)/2,width,height})}
export function fitProvince(bounds:number[]):MapView{const [left,top,right,bottom]=bounds;const width=Math.max(1100/6,Math.max(right-left+75,(bottom-top+55)*2.2));return clampMapView({x:(left+right-width)/2,y:(top+bottom-width*500/1100)/2,width,height:width*500/1100})}
