import { MapExplorer } from '@/components/map-explorer';
import { isGenre } from '@/lib/exploration';
export const metadata={title:'Peta Interaktif Indonesia'};
export default async function Page({searchParams}:{searchParams:Promise<{jenis?:string|string[]}>}){
 const query=await searchParams;
 return <MapExplorer genre={isGenre(query.jenis)?query.jenis:'puisi'}/>;
}
