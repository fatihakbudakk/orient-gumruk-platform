import Link from 'next/link';
import { ShieldCheck, Ship, FileText, Bell, BarChart3, Lock } from 'lucide-react';

export default function Home(){
  return <>
    <header className="container nav">
      <div className="brand">Orient <span>Gümrük Müşavirliği</span></div>
      <nav className="navlinks"><a href="#hizmetler">Hizmetler</a><a href="#portal">Portal</a><a href="#iletisim">İletişim</a></nav>
      <Link className="btn primary" href="/login">Müşteri Girişi</Link>
    </header>
    <main className="container">
      <section className="hero">
        <div>
          <div className="kicker">Dijital Gümrük Operasyonları</div>
          <h1>İthalat ve ihracat süreçlerinizi tek ekrandan takip edin.</h1>
          <p className="lead">Orient Gümrük Müşavirliği; operasyon, evrak, beyanname ve dosya aşamalarını müşterileri için şeffaf, güvenli ve izlenebilir hale getirir.</p>
          <div className="actions"><Link className="btn primary" href="/login">Portala Giriş</Link><a className="btn" href="#hizmetler">Hizmetleri İncele</a></div>
        </div>
        <div className="card">
          <h3>Canlı Dosya Takibi</h3>
          <p className="muted">Müşteriler firma bazlı yetkiyle yalnızca kendi dosyalarını görüntüler.</p>
          <div className="grid">
            <div className="metric"><b>128</b><div className="muted small">Açık dosya</div></div>
            <div className="metric"><b>34</b><div className="muted small">Muayene</div></div>
            <div className="metric"><b>19</b><div className="muted small">Evrak bekliyor</div></div>
          </div>
          <table><tbody><tr><td>IM-2026-1842</td><td><span className="badge gold">Tescil</span></td></tr><tr><td>EX-2026-0771</td><td><span className="badge green">Kapanış</span></td></tr><tr><td>TR-2026-2190</td><td><span className="badge blue">Kontrol</span></td></tr></tbody></table>
        </div>
      </section>
      <section id="hizmetler" className="section">
        <h2>Hizmetler</h2>
        <div className="features">
          {[['İthalat Operasyonları','Beyanname, evrak, vergi ve süreç yönetimi.'],['İhracat Operasyonları','Beyanname, menşe, ATR, EUR.1 ve kapanış süreçleri.'],['Dijital Arşiv','Müşteriye özel dosya ve belge görüntüleme.'],['Süreç Bildirimleri','Aşama değişimlerinde e-posta/WhatsApp bilgilendirme.'],['Raporlama','Firma bazlı performans, masraf ve işlem raporları.'],['Entegrasyon','Evrim/CSV/API üzerinden veri aktarımı altyapısı.']].map((f,i)=><div className="feature" key={i}><h3>{f[0]}</h3><p className="muted">{f[1]}</p></div>)}
        </div>
      </section>
      <section id="portal" className="section card">
        <h2>Müşteri Portalı</h2><p className="lead">portal.orientgumruk.com.tr altında çalışacak yapı; kullanıcı girişi, firma bazlı yetkilendirme, dosya takibi ve evrak arşivi için hazırlanmıştır.</p>
      </section>
    </main>
    <footer id="iletisim" className="container footer">© 2026 Orient Gümrük Müşavirliği · info@orientgumruk.com.tr</footer>
  </>
}
