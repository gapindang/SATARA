import { notFound } from 'next/navigation';
import { getLesson, lessonIds } from '@/lib/content';
import { Lesson } from '@/components/lesson';
export const dynamicParams = false;
export function generateStaticParams(){return lessonIds.map(slug=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return {title:getLesson(slug)?.title||'Materi tidak ditemukan'}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!getLesson(slug))notFound();return <Lesson key={slug} id={slug}/>}
