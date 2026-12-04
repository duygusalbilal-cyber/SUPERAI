<p align="center"><img src="icons/logo.webp" width="180" alt="SÜPER Aİ"></p>

# SÜPER Aİ 👑

**18 modül · 180 özellik** — HTML5, CSS3 ve saf JavaScript ile yazılmış, yapay zekâ destekli dijital yaşam platformu (PWA).

🔗 **Canlı:** https://duygusalbilal-cyber.github.io/SUPERAI/

## Öne çıkanlar
- Tek dosya prototip: `index.html` (framework yok)
- Veriler **IndexedDB**'de (yoksa LocalStorage yedeği); sayfa yenilense de kaybolmaz
- **Gemini API isteğe bağlı**: Ayarlar → Yapay Zekâ. API yokken diğer her şey çalışır, bazı AI araçları yerel moda geçer
- Anahtar **kaynak koda yazılmaz**. İki seçenek: cihazda saklama veya önerilen **güvenli proxy** (`proxy/cloudflare-worker.js`)
- Evrensel arama (Ctrl/⌘+K): özellikler, modüller ve kendi kayıtların
- Favoriler, son kullanılanlar, "Sana Özel" ilgi alanı bölümü, düzenlenebilir ana ekran
- Modül bazında ayarlar (gizle, sırala, dışa aktar, temizle)
- JSON yedekleme/geri yükleme, çevrimdışı çalışma (service worker), PWA kurulumu
- Koyu/açık/sistem tema, 4 vurgu rengi, açılış ekranı ve logolu yükleme animasyonu
- Güvenlik: AES-256 şifre kasası, TOTP 2FA, PIN uygulama kilidi, Çocuk Modu (ebeveyn PIN'i)

## Gemini bağlantısı
1. **Önerilen — proxy:** `proxy/cloudflare-worker.js` dosyasını Cloudflare Workers'a yükle, `GEMINI_API_KEY` (secret) ve `ALLOWED_ORIGIN` değişkenlerini tanımla, worker adresini uygulamada "Güvenli proxy" alanına yaz.
2. **Hızlı — cihazda anahtar:** Anahtar yalnızca kendi cihazındaki IndexedDB'de durur, `x-goog-api-key` başlığıyla doğrudan Google'a gider, yedeğe varsayılan olarak dahil edilmez.

## Demo olarak işaretli özellikler
Kullanıcılar arası iletişim gerektirenler (Akış, Sohbetler, Grup sohbetleri, Arkadaşlar, bulut hesabı) şu an tamamen yerel çalışır ve uygulamada **"Demo · sunucu gerekli"** etiketi taşır. Veri katmanı (`Store`) sunucu senkronizasyonuna tek noktadan geçilecek şekilde tasarlandı.

## Özellik listesi

### 1. Yapay Zekâ Merkezi
- **Süper Sohbet** — Gemini ile sohbet et; konuşmalar cihazında saklanır · 🤖 Gemini
- **Metin Özetleyici** — Uzun metinleri madde madde özetle (AI yoksa yerel özet) · 🤖 AI destekli (yerel yedekli)
- **Akıllı Çevirmen** — Metni 12 dile doğal üslupla çevir · 🤖 Gemini
- **Metin Düzenleyici** — Yazını daha profesyonel, kısa veya akıcı hâle getir · 🤖 Gemini
- **Kod Asistanı** — Kod yaz, açıkla veya hata ayıkla · 🤖 Gemini
- **E-posta Yazarı** — Konu ve amacı yaz, hazır e-posta al · 🤖 AI destekli (yerel yedekli)
- **Fikir Üretici** — İş, proje, hediye veya içerik fikirleri üret · 🤖 Gemini
- **Prompt Kütüphanesi** — Sık kullandığın AI komutlarını kaydet ve sohbete gönder
- **Basit Anlatıcı** — Karmaşık konuları seviyene göre anlatır · 🤖 Gemini
- **AI Arşivi** — AI araçlarından kaydettiğin tüm çıktılar

### 2. Yaratıcı Stüdyo
- **Renk Paleti Üretici** — Uyumlu renk paletleri üret, kilitle, kaydet
- **Gradyan Oluşturucu** — CSS gradyanları tasarla ve kodunu kopyala
- **Çizim Tuvali** — Parmak veya fareyle çiz, PNG olarak indir
- **Hikâye Yazarı** — Tür ve karakterlerle özgün kısa hikâye yaz · 🤖 Gemini
- **Şiir Atölyesi** — Konu ve duyguya göre özgün şiir üret · 🤖 Gemini
- **Marka & İsim Üretici** — Anahtar kelimelerden marka/kanal adı üret · 🤖 AI destekli (yerel yedekli)
- **Yazı Önizleyici** — Metnini farklı yazı stillerinde gör ve Unicode stilini kopyala
- **Fikir Panosu** — Fikirlerini renkli kartlarla topla
- **Desen Oluşturucu** — Duvar kâğıdı için SVG desen üret ve indir
- **Görsel Prompt Üretici** — AI görsel araçları için detaylı prompt oluştur

### 3. Sosyal Medya
- **Akış** — Gönderi paylaş, beğen, yorum yap (yerel akış) · 🧪 Demo (sunucu gerekli)
- **Gönderi Açıklaması Yazarı** — Instagram/TikTok için dikkat çekici açıklama · 🤖 Gemini
- **Hashtag Üretici** — Anahtar kelimelerden etiket setleri oluştur
- **İçerik Takvimi** — Paylaşımlarını tarih ve platforma göre planla
- **Karakter Sayacı** — Platform limitlerine göre metin uzunluğunu kontrol et
- **Bio Oluşturucu** — Profil biyografisi için hazır öneriler · 🤖 AI destekli (yerel yedekli)
- **Profil Kartı** — Paylaşılabilir dijital kartvizit oluştur
- **Arkadaşlar** — Arkadaş listeni ve sosyal hesaplarını yönet · 🧪 Demo (sunucu gerekli)
- **Anket Oluşturucu** — Anket hazırla, oyları say, sonucu gör
- **Gönderi İstatistikleri** — Akış ve içerik takvimi performans özeti

### 4. Mesajlaşma
- **Sohbetler** — Kişi bazlı mesaj geçmişi (yerel sohbet kutusu) · 🧪 Demo (sunucu gerekli)
- **Kendime Notlar** — Kendine mesaj at: link, fikir, hatırlatma
- **Hazır Mesaj Şablonları** — Sık yazdığın mesajları tek dokunuşla kopyala
- **Mesaj Hatırlatıcı** — Belirli saatte göndermen gereken mesajları hatırlatır
- **Kişiler Rehberi** — Kişilerini etiketle, ara ve tek dokunuşla ara/mesaj at
- **Grup Sohbetleri** — Grup oluştur, üyeleri ve duyuruları yönet · 🧪 Demo (sunucu gerekli)
- **Sesli Mesaj Kaydedici** — Ses kaydet, dinle, indir (cihazda saklanır)
- **Şifreli Mesaj** — AES-256 ile mesaj şifrele/çöz, güvenle paylaş
- **Emoji & Sembol Klavyesi** — Emoji ve özel sembolleri bul, birleştir, kopyala
- **Akıllı Yanıt Önerisi** — Gelen mesaja uygun yanıt seçenekleri · 🤖 AI destekli (yerel yedekli)

### 5. Oyun Merkezi
- **XOX** — Yapay zekâya karşı veya iki kişilik XOX
- **Hafıza Kartları** — Eşleri bul, en az hamlede bitir
- **2048** — Kaydır, birleştir, 2048'e ulaş
- **Yılan** — Klasik yılan oyunu, dokunmatik kontrollü
- **Refleks Testi** — Ekran yeşile dönünce dokun; tepki süreni ölç
- **Sayı Tahmin** — 1–100 arası gizli sayıyı en az denemede bul
- **Zar & Yazı-Tura** — Zar at, yazı-tura, çark çevir
- **Oyun Kütüphanem** — Oynadığın, bitirdiğin ve istediğin oyunları takip et
- **Skor Tablosu** — Tüm mini oyunlardaki rekorların
- **Hassasiyet Dönüştürücü** — Oyunlar arası fare hassasiyeti ve cm/360 hesabı

### 6. Bilgisayar & FPS
- **FPS Tahmin Aracı** — Ekran kartı, işlemci, oyun ve ayara göre FPS tahmini
- **Darboğaz Hesaplayıcı** — İşlemci ve ekran kartı uyumunu kontrol et
- **PSU Watt Hesaplayıcı** — Sistemin için gereken güç kaynağını hesapla
- **Sistem Toplama Listesi** — Parça listeni oluştur, toplam bütçeyi gör
- **Donanım Karşılaştırma** — İki ekran kartını veya işlemciyi kıyasla
- **FPS ↔ ms Dönüştürücü** — Kare süresi, yenileme hızı ve gecikme hesapları
- **Ekran PPI Hesaplayıcı** — Ekran boyutu ve çözünürlükten piksel yoğunluğu
- **İndirme Süresi Hesaplayıcı** — Oyun/dosya boyutuna göre indirme süresi
- **Tarayıcı Benchmark** — Cihazının işlem gücünü test et ve geçmişini gör
- **Cihaz Bilgisi** — Tarayıcının görebildiği donanım ve ekran bilgileri

### 7. Film & Eğlence
- **İzleme Listesi** — Film ve dizileri listele, puanla, filtrele
- **Ne İzlesem?** — İzleme listenden veya türe göre rastgele seçim
- **Film Günlüğü** — İzlediğin her şeyi tarih ve yorumla kaydet
- **Dizi Bölüm Takibi** — Hangi sezon ve bölümde kaldığını unutma
- **Sinema Bilgi Yarışması** — Film ve sinema dünyası hakkında test
- **Çalma Listesi Planlayıcı** — Ruh haline göre şarkı listeleri oluştur
- **Okuma Listesi** — Kitaplarını ve okuma ilerlemeni takip et
- **Geri Sayım** — Vizyon, konser, maç, tatil… gün gün geri say
- **Bilmece & Espriler** — Aileyle eğlenceli bilmeceler ve espriler
- **AI Film & Dizi Önerisi** — Zevkine göre kişisel öneri listesi · 🤖 Gemini

### 8. Alışveriş
- **Alışveriş Listesi** — Market listesi: işaretle, kategorile, toplamı gör
- **İstek Listesi** — Almak istediklerin ve hedef fiyatları
- **İndirim Hesaplayıcı** — İndirimli fiyat, tasarruf ve ek indirim
- **Birim Fiyat Karşılaştırma** — Hangi paket daha ucuz? kg/litre başına fiyat
- **KDV Hesaplayıcı** — KDV dahil/hariç fiyat hesapla
- **Taksit Hesaplayıcı** — Vade farkıyla aylık taksit ve toplam maliyet
- **Fiş & Fatura Arşivi** — Fişlerin fotoğrafını sakla, garanti süresini takip et
- **Fiyat Takibi** — Ürün fiyatlarını zaman içinde kaydet, değişimi gör
- **Kupon Cüzdanı** — İndirim kodlarını son kullanma tarihiyle sakla
- **Alışveriş Danışmanı** — Bütçene ve ihtiyacına göre ürün seçme rehberi · 🤖 Gemini

### 9. Finans
- **Gelir-Gider Takibi** — Harcamalarını kaydet, aylık özet ve kategori dağılımı
- **Bütçe Planlayıcı (50/30/20)** — Gelirini ihtiyaç, istek ve birikime böl
- **Kredi Hesaplayıcı** — Aylık taksit, toplam faiz ve ödeme planı
- **Birikim & Bileşik Faiz** — Düzenli birikimin zamanla ne kadar büyür?
- **Döviz Çevirici** — Kurları kendin güncelle, çevrimdışı çevir
- **Abonelik Takibi** — Netflix, Spotify, telefon… aylık/yıllık toplam
- **Birikim Hedefleri** — Hedef belirle, ilerlemeni takip et
- **Borç / Alacak Defteri** — Kime ne kadar borçlusun, kim sana borçlu?
- **Hesap Bölüşme** — Restoran hesabını kişi başı ve bahşişle böl
- **Enflasyon & Alım Gücü** — Paranın gelecekteki/geçmişteki değerini hesapla

### 10. Üretkenlik
- **Notlar** — Etiketli, sabitlenebilir, aranabilir notlar
- **Görevler** — Öncelik ve son tarihli yapılacaklar listesi
- **Pomodoro Zamanlayıcı** — 25 dk odak, 5 dk mola; tamamlanan seansları say
- **Alışkanlık Takibi** — Günlük alışkanlıklar, seri ve 5 haftalık ısı haritası
- **Etkinlik Takvimi** — Aylık takvim görünümü ve etkinlikler
- **Kanban Pano** — Yapılacak · Yapılıyor · Bitti panosu
- **Kronometre & Sayaç** — Turlu kronometre ve geri sayım
- **Kelime Sayacı & Okuma Süresi** — Kelime, cümle, paragraf ve okuma süresi
- **Günlük** — Her güne bir sayfa: ruh hali ve şükür notları
- **Odak Sesleri** — Beyaz/kahverengi gürültü, yağmur ve dalga sesleri

### 11. Seyahat & Navigasyon
- **Şehirler Arası Mesafe** — 40 il arasında kuş uçuşu ve tahmini yol mesafesi
- **Yakıt Maliyeti** — Yolculuğun yakıt tutarı ve kişi başı maliyet
- **Gezi Planlayıcı** — Gün gün gezi programı: yer, saat, not
- **Bavul Listesi** — Hazır şablonlarla eksiksiz bavul hazırla
- **Dünya Saatleri** — Dünyanın büyük şehirlerinde şu an saat kaç?
- **Konumum** — Koordinatını bul, paylaş ve haritada aç
- **Favori Yerler** — Sevdiğin mekânları koordinatlarıyla kaydet
- **Seyahat Bütçesi** — Konaklama, ulaşım, yemek: kişi başı toplam
- **Seyahat Sözlüğü** — Türkçe → İngilizce, Almanca, Arapça, İspanyolca temel ifadeler
- **Harita** — OpenStreetMap ile yer ara ve haritada gez · 🌐 İnternet

### 12. Akıllı Araçlar
- **Birim Çevirici** — Uzunluk, ağırlık, hacim, sıcaklık, veri ve daha fazlası
- **Şifre Üretici** — Güçlü, rastgele şifre ve akılda kalır parola üret
- **Kura & Rastgele Seçici** — Listeden kişi seç, takım böl, sıra belirle
- **Bilimsel Hesap Makinesi** — Trigonometri, üs, kök, log ve geçmiş
- **Kodlayıcı & Hash** — Base64, URL, HTML kodla/çöz; SHA-1/256/512 özet üret
- **JSON Biçimlendirici** — JSON doğrula, güzelleştir, küçült
- **Renk Dönüştürücü** — HEX, RGB, HSL dönüşümü ve kontrast kontrolü
- **Tarih Hesaplayıcı** — Yaş, iki tarih arası gün, tarihe gün ekle
- **Yüzde Hesaplayıcı** — Yüzdesi, artış/azalış ve oran hesapları
- **Metin Dönüştürücü** — BÜYÜK/küçük harf, başlık, slug, tekrarları temizle

### 13. Dil & Eğitim
- **Kelime Defteri** — Öğrendiğin kelimeleri anlamı ve örnekle kaydet
- **Kelime Kartları** — Defterindeki kelimelerle çevir-öğren kart çalışması
- **Genel Kültür Testi** — Tarih, bilim, coğrafya karışık test
- **Matematik Pratiği** — Seviyene göre zamanlı dört işlem soruları
- **Klavye Hız Testi** — Dakikadaki kelime (KPM) ve doğruluk ölçümü
- **AI Öğretmen** — Herhangi bir dersi adım adım öğren, soru çöz · 🤖 Gemini
- **Dil Bilgisi Kontrolü** — Yazım ve dil bilgisi hatalarını açıklamalı düzelt · 🤖 AI destekli (yerel yedekli)
- **Not Ortalaması Hesaplayıcı** — Ders kredisi ve notuyla ortalama (AGNO) hesapla
- **Ders Programı** — Haftalık ders/çalışma programı
- **Formül Rehberi** — Matematik, fizik ve geometri temel formülleri

### 14. Yaşam & Spor
- **Vücut Kitle İndeksi** — Boy ve kiloya göre VKİ ve sağlıklı aralık
- **Su Takibi** — Günlük su hedefin ve bardak sayacı
- **Antrenman Günlüğü** — Hareket, set, tekrar ve ağırlık kaydı
- **Günlük Enerji İhtiyacı** — Bazal metabolizma (BMR) ve günlük kalori ihtiyacı
- **Uyku Döngüsü Hesaplayıcı** — 90 dakikalık döngülere göre ideal yatış/kalkış saati
- **Ruh Hali Günlüğü** — Her gün nasıl hissettiğini kaydet, eğilimi gör
- **Nefes Egzersizi** — Kutu nefes ve 4-7-8 tekniğiyle rahatla
- **İlaç & Vitamin Hatırlatıcı** — Günlük saatli hatırlatmalar ve alındı işareti
- **Interval (HIIT) Zamanlayıcı** — Çalışma/dinlenme turlu antrenman sayacı
- **Tarif Defteri** — Kendi tariflerini malzemeleriyle kaydet

### 15. Kontrol & Güvenlik
- **Şifre Kasası** — Ana parolayla AES-256 şifreli şifre kasası
- **Şifre Güç Analizi** — Şifrenin ne kadar güçlü olduğunu ve kırılma süresini gör
- **Gizlilik Kontrol Listesi** — Dijital güvenlik puanını hesapla ve iyileştir
- **Veri Yönetimi** — Hangi modül ne kadar yer kaplıyor? Temizle
- **Yedekle & Geri Yükle** — Tüm verilerini JSON olarak dışa/içe aktar
- **Uygulama Kilidi** — Açılışta PIN iste; otomatik kilit süresi
- **2FA Kod Üretici** — Google Authenticator uyumlu TOTP doğrulama kodları
- **Etkinlik Günlüğü** — Uygulamada yapılan önemli işlemlerin kaydı
- **İzin Durumu** — Bildirim, konum, mikrofon ve depolama izinlerini gör
- **Profil & Hesap** — Profil bilgilerin; bulut hesabı ve senkronizasyon · 🧪 Demo (sunucu gerekli)

### 16. Çocuk Dünyası
- **Çizgi Film Rehberi** — Çocuğunun sevdiği çizgi filmler: yaş, kanal, ebeveyn onayı
- **Sesli Masallar** — Özgün uyku masalları: oku ya da sesli dinle
- **Boyama Kitabı** — Rengi seç, şekle dokun, boya! Resmini kaydet
- **Harfleri Öğren** — Türk alfabesinin 29 harfi: resimli ve sesli
- **Sayı Sayma Oyunu** — Nesneleri say, doğru sayıya dokun
- **Hayvanlar ve Sesleri** — Hayvana dokun, adını ve sesini öğren
- **Renk & Şekil Oyunu** — Söylenen renkteki şekli bul
- **Ekran Süresi** — Çocuğun günlük ekran süresini başlat/durdur ve sınırla
- **Yıldız Ödül Tablosu** — Görevleri tamamla, yıldız topla, ödül kazan
- **Masal Üretici** — Çocuğunun adıyla kişiye özel masal yaz · 🤖 AI destekli (yerel yedekli)

### 17. Moda & Güzellik
- **Dijital Gardırop** — Kıyafetlerini fotoğraf, renk ve mevsimle kaydet
- **Kombin Oluşturucu** — Gardırobundan renk uyumlu kombin öner ve kaydet
- **Cilt Bakım Rutini** — Sabah/akşam adımlarını işaretle, seri tut
- **Kozmetik Envanteri** — Ürünlerini ve son kullanma tarihlerini takip et
- **Döngü Takvimi** — Adet döngünü kaydet, bir sonraki tarihi tahmin et
- **Renk Uyumu Rehberi** — Bir renge uyan tamamlayıcı, analog ve nötr renkler
- **Saç Bakım Günlüğü** — Bakım, boya, kesim ve ürünlerin kaydı
- **El İşi & Hobi Projeleri** — Örgü, takı, dikiş… projelerin ve malzemelerin
- **Özel Günler & Hediye Fikirleri** — Doğum günü, yıl dönümü ve hediye planı
- **AI Stil Danışmanı** — Etkinliğe, vücut tipine ve bütçeye göre stil önerisi · 🤖 Gemini

### 18. Hobi, Spor & Otomobil
- **Araç Bakım Takibi** — Yağ, lastik, muayene, sigorta: km ve tarihe göre
- **Yakıt Defteri** — Depo dolumlarından gerçek tüketim (L/100 km)
- **Maç Takibi** — Takımının maçlarını ve skorlarını kaydet, form durumu
- **Halı Saha Takım Kurucu** — Oyuncu güçlerine göre dengeli takımlar kur
- **Balık & Doğa Günlüğü** — Av, kamp ve doğa yürüyüşü kayıtları
- **Mangal & Et Pişirme Rehberi** — Pişme derecesi, iç sıcaklık ve zamanlayıcı
- **Usta Hesapları** — Boya, fayans, parke ve duvar kâğıdı miktarı
- **Lastik Ebat Karşılaştırma** — İki lastik ebadını kıyasla, hız göstergesi sapması
- **Maksimum Kaldırış (1RM)** — Kaldırdığın ağırlık ve tekrardan 1RM ve antrenman yüzdeleri
- **Usta & Hobi Danışmanı** — Araba arızası, tamir, alet seçimi, hobi tavsiyesi · 🤖 Gemini

## Dosyalar
| Dosya | Görev |
|---|---|
| `index.html` | Uygulamanın tamamı (CSS + JS gömülü) |
| `sw.js` | Çevrimdışı önbellek |
| `manifest.json` | PWA tanımı ve kısayollar |
| `icons/` | Logo, uygulama ikonları |
| `proxy/cloudflare-worker.js` | Gemini için güvenli sunucu proxy'si |
