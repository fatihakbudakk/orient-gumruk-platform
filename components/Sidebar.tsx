import Link from 'next/link';
export default function Sidebar(){return <aside className="side"><div className="brand">Orient <span>Portal</span></div><br/><Link className="active" href="/portal">Müşteri Paneli</Link><Link href="/dosyalar">Dosyalar</Link><Link href="/evraklar">Evraklar</Link><Link href="/admin">Admin</Link><Link href="/">Çıkış</Link></aside>}
