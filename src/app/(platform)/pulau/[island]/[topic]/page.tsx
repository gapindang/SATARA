import { notFound } from 'next/navigation';
import { getIsland, getIslandTopic } from '@/lib/island-content';
import { isGenre } from '@/lib/exploration';
import { TopicActivities } from '@/components/topic-activities';
type Props={params:Promise<{island:string;topic:string}>;searchParams:Promise<{jenis?:string|string[]}>};
export async function generateMetadata({params}:Props){const p=await params;return {title:getIslandTopic(p.island,p.topic)?.title||'Tema tidak ditemukan'}}
export default async function Page({params,searchParams}:Props){const p=await params,query=await searchParams,island=getIsland(p.island),topic=getIslandTopic(p.island,p.topic);if(!island||!topic)notFound();return <TopicActivities island={island} topic={topic} genre={isGenre(query.jenis)?query.jenis:'puisi'}/>}
