# Vesta PMS - Otel Yönetim Paneli

Bu proje, modern bir Otel Yönetim Paneli (PMS) arayüz çalışmasıdır. Projede temel resepsiyon ve oda yönetim süreçlerinin yanı sıra, otel sektöründeki yasal zorunluluk olan **KBS (Kimlik Bildirim Sistemi)** akışı frontend üzerinde simüle edilmiştir. 

Geliştirme sürecinde kod mimarisi ve dosya düzeni için **Cursor AI** desteği kullanılmış, sektörel iş mantığı ve state yönetimi tarafımca kurgulanmıştır.

## 🚀 Canlı Önizleme
Projenin canlı uygulamasına buradan ulaşabilirsiniz: `[BURAYA_VERCEL_LINKINI_YAPISTIR]`

---

## ⚙️ Öne Çıkan Özellikler

* **Canlı Oda Matrisi (Resepsiyon):** Odaların durumuna göre (Boş, Dolu, Kirli, Bakımda) dinamik olarak güncellenen canlı resepsiyon paneli.
* **Hızlı Check-in / Check-out:** Oda durumlarını değiştiren ve merkezi durumu (global state) güncelleyen kullanıcı giriş/çıkış simülasyonu.
* **Dinamik KBS Modülü:** Check-in yapılan misafirlerin otomatik olarak listelendiği, "KBS'ye Gönder" butonu ile asenkron yüklenme (loading) durumu yaratarak onay kodu üreten sanal entegrasyon sistemi.
* **Merkezi Durum Yönetimi:** Dashboard, Resepsiyon ve KBS sayfalarının birbiriyle senkronize çalışmasını sağlayan React state mimarisi.
* **Cyber-Dark Arayüz Tasarımı:** Göz yormayan, Tailwind CSS ile geliştirilmiş modern koyu gri tabanlı ve glassmorphism (buzlu cam) efektli arayüz.

---

## 🛠️ Kullanılan Teknolojiler

* **React (Vite)** - Bileşen tabanlı frontend mimarisi
* **Tailwind CSS** - CSS framework ve responsive tasarım
* **Lucide React** - İkon kütüphanesi