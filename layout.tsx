
import Link from 'next/link';
export default function L({children}:{children:React.ReactNode}){
  return (<html lang="ar" dir="rtl"><body>
    <nav className="sticky top-0 bg-white/90 backdrop-blur border-b z-10">
      <div className="container mx-auto p-3 flex items-center gap-4">
        <Link href="/ar/feed" className="font-bold">Points PRO</Link>
        <div className="flex gap-3 text-sm">
          <Link href="/ar/feed">Feed</Link>
          <Link href="/ar/wallet">Wallet</Link>
          <Link href="/ar/games">Games</Link>
          <Link href="/ar/ai">AI</Link>
        </div>
        <div className="ml-auto"><Link href="/ar/login" className="btn">Login</Link></div>
      </div>
    </nav>
    <main className="p-5 container mx-auto">{children}</main>
  </body></html>);
}
