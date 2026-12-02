import type { Metadata } from 'next';
import { Provider } from '@/components/provider';
import './globals.css';
export const metadata:Metadata={title:{default:'SATARA · Sastra Nusantara',template:'%s · SATARA'},description:'Jelajahi keindahan sastra Indonesia, kenali budayanya, dan jaga kelestariannya. Pembelajaran sastra ekologis untuk siswa SMA.',icons:{icon:'/assets/mark.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="id"><body><a href="#main" className="skip-link">Lewati ke konten</a><Provider>{children}</Provider></body></html>}
