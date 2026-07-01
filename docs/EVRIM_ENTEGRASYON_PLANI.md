# Evrim Entegrasyon Planı

## Hedef
Orient müşteri portalındaki dosya durumu bilgilerinin Evrim Yazılım veya Evrim'den alınan rapor/veri çıktısı üzerinden güncellenmesi.

## Seçenek 1: Evrim API / Web Servis
En sağlıklı yoldur. Evrim'den API/web servis dokümanı ve erişim bilgileri alınır.

Gerekli alanlar:
- Firma kodu / vergi no
- Dosya no
- Beyanname no
- İşlem tipi
- Dosya aşaması
- Eksik evrak
- Son güncelleme tarihi
- Evrak bağlantısı veya evrak dosyası

## Seçenek 2: CSV / Excel Aktarımı
Başlangıç için önerilir. Evrim'den periyodik rapor alınır ve admin panelinden yüklenir.

Örnek kolonlar:
company_tax_no,file_no,declaration_no,operation_type,status,missing_documents,last_update

## Seçenek 3: RPA
Son çaredir. Ekran okuma veya robotla veri çekme bakım maliyeti yüksek olabilir.

## Güvenlik Notları
- Müşteri verisi firma bazlı ayrılmalı.
- Her müşteri sadece kendi dosyasını görmeli.
- Admin işlemleri loglanmalı.
- KVKK metni ve açık rıza/onay akışı eklenmeli.
