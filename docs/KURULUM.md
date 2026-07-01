# Kurulum Adımları

## 1. Supabase
1. supabase.com üzerinden yeni proje açın.
2. SQL Editor bölümüne girin.
3. `supabase/schema.sql` dosyasının içeriğini çalıştırın.
4. Project Settings > API bölümünden URL ve anon key bilgilerini alın.

## 2. Local Çalıştırma
```bash
npm install
cp .env.example .env.local
npm run dev
```

## 3. Vercel Yayınlama
1. GitHub'a bu projeyi yükleyin.
2. vercel.com üzerinden repo'yu import edin.
3. Environment Variables alanına .env değerlerini girin.
4. Deploy edin.

## 4. Domain Bağlama
Önerilen yapı:
- orientgumruk.com.tr: Kurumsal site
- portal.orientgumruk.com.tr: Müşteri portalı
- admin.orientgumruk.com.tr: Admin paneli

## 5. İlk Canlı Kullanım
Başlangıç için Evrim'den CSV/Excel raporu alın.
Daha sonra API/web servis ile otomatik aktarım yapılır.
