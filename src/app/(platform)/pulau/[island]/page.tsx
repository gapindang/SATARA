import { notFound } from 'next/navigation';
import { getIsland } from '@/lib/island-content';
import { isGenre } from '@/lib/exploration';
import { IslandOverview } from '@/components/island-overview';
type Props={params:Promise<{island:string}>;searchParams:Promise<{jenis?:string|string[]}>};
export async function generateMetadata({params}:Props){const p=await params;return {title:getIsland(p.island)?.name||'Pulau tidak ditemukan'}}
export default async function Page({params,searchParams}:Props){const p=await params,query=await searchParams,island=getIsland(p.island);if(!island)notFound();return <IslandOverview island={island} genre={isGenre(query.jenis)?query.jenis:'puisi'}/>}
