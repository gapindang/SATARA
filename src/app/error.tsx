'use client';
export default function Error({reset}:{reset:()=>void}){return <main id="main" className="empty-state" style={{margin:'15vh auto'}}><h1>Perjalanan terhenti sebentar</h1><p>Halaman belum berhasil dimuat. Silakan coba kembali.</p><button className="button" onClick={reset}>Coba Lagi</button></main>}
