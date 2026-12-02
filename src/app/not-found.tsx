import Link from 'next/link';
export default function NotFound(){return <main id="main" className="empty-state" style={{margin:'15vh auto'}}><h1>Cerita ini belum ditemukan</h1><p>Halaman atau materi yang kamu cari tidak tersedia.</p><Link className="button" href="/materi">Kembali ke Materi</Link></main>}
