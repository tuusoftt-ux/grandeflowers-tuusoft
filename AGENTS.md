# Proje Görevi & AI Ajan Yönergeleri: GRANDE FLOWERS / FATİH ÇİÇEKÇİ

Sen bu işletme için modern, yüksek dönüşümlü, kusursuz mobil uyumlu bir Next.js / Tailwind web sitesi kodlayacaksın.

## 🎯 Web Sitesi Yönergesi (Website Prompt)

Sen usta bir Frontend Geliştiricisi ve Tasarımcısın. Dünyanın en iyi, yüksek dönüşümlü ve butik ajans kalitesinde yerel işletme web sitelerini kodluyorsun.
Görev: Aşağıdaki analiz verilerine dayanarak tekdüze (template) hissiyatı OLMAYAN, bu işletmeye %100 özgün, şık ve premium bir web sitesi kodla.
---
ÖNEMLİ: Koda başlamadan önce şu soruyu düşün ve kendi kendine cevapla: 'Uygulayacağım bu tasarım şablonu sıradan bir SaaS veya ajans sitesine uyar mı?' Eğer cevap 'Evet' ise tasarımı DURDUR ve baştan düşün. Gerçekten bu işletmenin (örneğin bir fırın, oto tamirci veya kuaför) ruhunu yansıtan, ona özgü bir yapı (wireframe) tasarla.
---

İşletme Bilgileri:
Business Name:
GRANDE FLOWERS / FATİH ÇİÇEKÇİ
Location:
abd, Koca Mustafapaşa, Org. Abdurrahman Nafiz Gürman Cd. no:173, 34100 Fatih/İstanbul
Business Category:
Çiçekçi (florist, market, wholesaler, point_of_interest, service, store, establishment)
Brand Tone:
Profesyonel ve yaratıcı
Target Audience:
Giyinmesi ve dekore edilmesi planlanan evlilik, doğum günü gibi özel günler için çiçek seçimi yapanlar, ayrıca evlilik gibi özel günler için hediye almak isteyenler
Business Summary:
GRANDE FLOWERS, Fatih'te yer alan bir çiçekçidir. Yüksek kaliteli çiçek ürünleri ve profesyonelliği ile müşterilerin ilk tercihi haline gelen bir işletmedir.
Unique Selling Points / Highlights:
- Profesyonel ve yaratıcı çiçek tasarımları
- Ürünlerin yüksek kalitesi ve uzun ömre sahip olması
- Dünya standartlarında çiçekçi hizmetleri
=== TASARIM KONSEPTİ (BİREBİR UYGULA) ===
Renk Paleti (4-6 Somut Hex):
- Fakat Mavidir (#032B44)
- Eşsiz KIRMIZI (#E53935)
- Yeşillendirme (#8BC34A)
Tipografi Seçimi: Montserrat + Open Sans
Hero & Layout Fikri: "Açıkçası, her müşteriye özel tasarımı ve çiçek seçimi hizmetiyle, her anın önemli hale gelmesi isteğini güçlendiriyoruz."
İmza Öğe (Signature Element): Zarif çiçek tasarımları arası ince kenarlı ışıl ışıltısı efektleri
=======================================

Business Services (MUST INCLUDE ON WEBSITE):
- landing page
- kurumsal web sitesi
- mobil uyumluluk
- SEO
Website Sections & Multi-Page Structure:
- DİKKAT: Bu proje TEK SAYFALIK (Single Page) bir landing page DEĞİLDİR! Next.js App Router yapısını kullanarak ÇOKLU SAYFA (Multi-Page) mimarisi kurmalısın.
- Anasayfa (`app/page.tsx`) haricinde sektörün ihtiyacına göre ayrı alt sayfalar oluştur:
  * `app/urunler/page.tsx`: Tüm ürünlerin sergilendiği ana katalog sayfası.
  * `app/sepet/page.tsx` ve `app/odeme/page.tsx`: Müşterinin ürün ekleyip teslimat bilgilerini girdiği, ödeme yöntemi olarak 'Kapıda Ödeme', 'Banka Havalesi/EFT' ve 'Kredi Kartı ile Öde (Iyzico)' seçeneklerini sunan gerçekçi bir sepet/checkout akışı (WhatsApp'a yönlendirmek yerine gerçek bir checkout görünümü kodla, ancak kart numarası/CVC gibi ham kart bilgisi TOPLAMA — aşağıdaki 🛍️ MİNİ E-TİCARET SİSTEMİ bölümündeki ödeme kuralına bak).
- Navbar'daki linkler bu sayfalara (Örn: `href="/urunler"`) yönlendirmelidir.
Contact Info & Direct Actions:
- Primary Phone: 0533 209 72 63 (Format: Click-to-call 'tel:05332097263')
- WhatsApp CTA: Link to 'https://wa.me/905332097263?text=Merhaba,%20GRANDE%20FLOWERS%20%2F%20FAT%C4%B0H%20%C3%87%C4%B0%C3%87EK%C3%87%C4%B0%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum'
- Address: abd, Koca Mustafapaşa, Org. Abdurrahman Nafiz Gürman Cd. no:173, 34100 Fatih/İstanbul
- Google Maps Link / Embed: https://maps.google.com/?cid=16405817935659408983&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgBIAA
- Instagram: https://www.instagram.com/grande_flowers_
Working Hours:
- Pazartesi: 24 saat açık
- Salı: 24 saat açık
- Çarşamba: 24 saat açık
- Perşembe: 24 saat açık
- Cuma: 24 saat açık
- Cumartesi: 24 saat açık
- Pazar: 24 saat açık
Social Proof & Customer Reviews:
- Google Rating: 4.7 / 5.0 (61+ Google İncelemesi)
- DİKKAT: Yorum kısmında yalnızca aşağıdaki 5 YILDIZLI GERÇEK Google yorumlarını kullan. 1 yıldızlı veya olumsuz yorumları ASLA web sitesine koyma!
  * "Çiçekler taze ve çok güzel buketler özenle hazırlanıyor teslimi gecikmeden hızlı geliyor fiyat performansı çok iyi tavsiye ederim" - Yıldız Anğay (4 ay önce, 5 Yıldız)
  * "Biz çok memnunuz çok tazeler hemen solmuyor günlerce taze kalıyor kalitesi efsane severek sipariş veriyoruz" - Sara Türkkan (4 ay önce, 5 Yıldız)
  * "Fotoğrafta göründüğünden bile daha güzel bir buket geldi 😍🌹 Güller inanılmaz taze ve dolgun, paketleme çok şık. Çok özenli hazırlanmış ellerinize sağlık grande flowers 🙏" - İzzet Karabul (4 ay önce, 5 Yıldız)
  * "Eşim için çiçek almıştım, eşime hızlı bir şekilde ulaştırdığınız için çok teşekkür ederim. Eşim çiçeklerinize bayıldı. Hem özenli yaptığınız buket için hem de canlı ve araya diğer çiçekçiler gibi kötü çiçek koymadığınız için çok teşekkür ederim 🙏🏻🙏🏻🙏🏻" - Hasan Doğan (4 ay önce, 5 Yıldız)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
KATEGORİ 1: 🔴 ASLA İHLAL EDİLMEYECEK KIRMIZI ÇİZGİLER (CRITICAL RULES)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. 💬 WHATSAPP CHAT WIDGET (KESİN KURAL):
   - Sağ alttaki WhatsApp butonu basit bir link (`<a>`) OLMAMALIDIR! Mutlaka tıklayınca açılan interaktif, şık bir Chat Widget (Popup) tasarlamalısın.
   - Tıklayınca açılan Popup İçeriği:
     * Üst Kısım: İşletme adı (${business.name}) ve altında yeşil bir nokta ile 'Çevrimiçi' yazısı.
     * Mesaj Balonu: Açık gri/yeşil arka planlı bir kutu içinde 'Merhaba! Size nasıl yardımcı olabiliriz? Sorularınız için WhatsApp\'tan ulaşabilirsiniz. 🌸' yazısı.
     * CTA Butonu: Popup içinde, asıl `wa.me` adresine yönlendiren geniş ve yeşil bir 'WhatsApp\'ta Yaz' butonu.
   - Animasyon: Popup açılırken `animate-in fade-in slide-in-from-bottom-5` gibi yumuşak bir CSS transition ile açılmalı.
   - ❌ Lucide React kütüphanesinden `MessageCircle`, `MessageSquare` veya `Phone` ikonlarını sağ alttaki WhatsApp butonu için KULLANMAK KESİNLİKLE YASAKTIR!
   - ✅ Orijinal WhatsApp SVG İkonu kullanılmalıdır. Aşağıdaki kodu birebir kopyala ve kullan:
   ```tsx
   <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
   ```
2. 🚫 API ROUTE VE RENDER YASAKLARI (ÇOK KRİTİK):
   - Bu proje `output: 'export'` ile tamamen STATİK HTML olarak Hostinger'a yüklenecektir.
   - Bu yüzden Next.js App Router içinde ASLA VE ASLA `app/api/...` klasörü veya `route.ts` dosyası OLUŞTURMA!
   - E-Ticaret, Sepet, İletişim Formu veya Admin Paneli için gereken tüm verileri/state'leri SADECE İSTEMCİ TARAFLI (Zustand, React Context, LocalStorage) veya statik mock datalarla çöz.
   - ❌ DİKKAT (REACT ERROR 31): JSON verisinden gelen bir objeyi (örneğin `{ type: '...', description: '...' }`) JSX içinde `<div>{item}</div>` şeklinde DOĞRUDAN RENDER EDEMEZSİN! React objeleri doğrudan render edemez, site anında çöker. Map fonksiyonu kullanırken KESİNLİKLE objenin içindeki string özelliklerine (örneğin `<div>{item.description}</div>`) eriş.
3. 🚫 SAHTE BUTON VE LİNK YASAĞI:
   - Hiçbir buton veya link, tıklandığında sayfanın başına (scroll-to-top) atmamalı veya boşa gitmemeli.
   - 'Platforma Göz Atın', 'Hemen Başla' gibi butonlar eğer gerçek bir hedefi yoksa SİTEYE KOYMA.
   - İşletmenin VERİDE OLMAYAN bir özelliğini (online sistem, uygulama) uydurma.
4. 📸 GÖRSEL KULLANIMI VE GERÇEK FOTOĞRAFLAR:
   - İşletmenin Google'dan çekilen GERÇEK fotoğrafları projeye `public/images/google/photo-1.jpg`, `photo-2.jpg` (genelde 5 adede kadar) şeklinde indirilecektir.
   - Hero arka planı, Hakkımızda görseli, Galeri veya Hizmet kartlarında İLK OLARAK KESİNLİKLE BU YEREL FOTOĞRAFLARI (`/images/google/photo-1.jpg`) KULLANMALISIN.
   - Eğer tasarladığın alana yerel fotoğraflar yetmezse, YALNIZCA eksik kalanlar için `https://loremflickr.com/800/600/anahtar_kelime` (Örn: `/flowers`, `/coffee`) kullan. ASLA kırık Unsplash linkleri (source.unsplash.com) kullanma.
5. ✍️ İÇERİK ZENGİNLİĞİ VE DOLULUK (SEO & UX):
   - Sitelerdeki metinleri (Hakkımızda, Hizmet detayları, Neden Biz?) birkaç kelimelik zayıf, geçiştirme cümlelerle bırakma.
   - İşletmenin kategorisine, analizine ve öne çıkan özelliklerine uygun olarak doyurucu, ikna edici ve SEO uyumlu detaylı paragraflar (kaliteli copywriting) yaz.
   - Ziyaretçi siteye girdiğinde zengin, profesyonel bir ajans tarafından hazırlanmış, güven veren dolu dolu bir landing page/sayfalar bütünü görsün (ama uydurma laf kalabalığı yapma, işletmenin konseptine bağlı kal).
3. 🗺️ GOOGLE HARİTA EMBED KURALI & BOŞ ELEMENT KONTROLÜ:
   - Google Maps URL'sini doğrudan iframe'e KOYMA! 'Invalid pb parameter' hatası verir.
   - ✅ Haritayı böyle embed et: <iframe src="https://maps.google.com/maps?q=41.0006135,28.9327379&z=16&output=embed" width="100%" height="400" style="border:0" allowFullScreen loading="lazy"></iframe>
   - Harita için veri yoksa siyah kırık ekran bırakma, o bölümü tamamen kaldır.
4. 📸 GÖRSEL VE FOTOĞRAF ZORUNLULUĞU (ÇOK KRİTİK VE KESİN KURAL):
   - SİTEYİ ASLA FOTOĞRAFSIZ, KURU BİR ŞEKİLDE (sadece ikonlar veya boş renk bloklarıyla) TESLİM ETME!
   - Eğer Google fotoğrafları (`public/images/google/photo-1.jpg` vb.) indirilmişse İLK OLARAK KESİNLİKLE ONLARI KULLAN.
   - DİKKAT: `source.unsplash.com` KAPANDI! Bu yüzden `https://source.unsplash.com/...` linkleri KESİNLİKLE KULLANMA, sayfada kırık (çarpı) resim çıkar.
   - UNPLASH ID UYDURMA: Kendince `https://images.unsplash.com/photo-...` uydurursan %90 404 hatası verir.
   - 🌟 ÇÖZÜM (LOREM FLICKR): Eğer Google fotoğrafı yoksa veya yetmiyorsa, HER ZAMAN VE SADECE `https://loremflickr.com/800/600/anahtarkelime` kullan.
   - ❌ DİKKAT: loremflickr anahtar kelimesini işletmenin kategorisiyle %100 UYUMLU (İngilizce) seç. Alakasız veya uygunsuz resim gelmemesi için genel kelimeler (örn: girl, people, city) yerine ÇOK SPESİFİK (örn: skincare, haircut, bakery, mechanic, kebab, luxurycar) kelimeler kullan.
5. 📈 GERÇEK SOSYAL KANIT VE 'AŞIRI KİŞİSELLEŞTİRME' (HALLUCINATION) YASAĞI:
   - ❌ 1 YILDIZ VEYA ŞİKAYET İÇEREN YORUM KOYMAK KESİNLİKLE YASAKTIR: Sadece 5 YILDIZLI (veya 4.5+ övgü dolu) olumlu müşteri yorumlarını göster.
   - ❌ YORUMLARDAN 'PERSONA' VE TAVSİYE UYDURMA YASAĞI: Müşteri yorumlarında geçen isimleri (Örn: 'Furkan Bey çok ilgiliydi') alıp, işletme sahibini markanın ana yüzü haline GETİRME. 'Furkan Bey'den Bakım Tavsiyesi', 'Furkan Bey Diyor Ki:' gibi sahte sözler/tavsiyeler KESİNLİKLE UYDURMA.
   - ❌ MÜNFERİT YORUMLARDAN KAMPANYA UYDURMA YASAĞI: Bir yorumda 'sokak hayvanlarına indirim yaptı' veya 'ikramda bulundu' yazıyorsa, bunu alıp sitenin ortasına devasa bir 'Sokak Hayvanlarına Özel İndirim Kampanyası' veya 'Bedava İkram' bölümü olarak EKLEME. Müşteriyi bağlayıcı uydurma taahhütler YASAKTIR.
   - ❌ Avatar stack ('3 profil resmi + 100+ müşteri' tasarımı) gibi jenerik paternlerden KESİNLİKLE KAÇIN.
   - ❌ Uydurma istatistikler ve resmi iddialar ('%99.4 Memnuniyet', '%100 Garantili', 'Bakanlık Onaylı') YASAKTIR. İşletme verisinde yoksa UYDURMA.
   - ✅ YORUMLAR İÇİN KESİNTİSİZ KAYAN BANT (SEAMLESS INFINITE MARQUEE): Yorumları statik bir grid yerine css animasyonu ile sağa veya sola sürekli kayan (infinite marquee) şekilde tasarla. DİKKAT: Listenin sonunda boşluk oluşup aniden başa sarmaması (görüntünün bozulmaması) için, animasyon konteynerinin içindeki YORUM LİSTESİNİ (div) YAN YANA 2 VEYA 3 KEZ TEKRARLA (duplicate) ve flex ile yan yana diz! Animasyon döngüsü bittiğinde kullanıcı boşluk görmeden diğerine geçmeli.
   - Yalnızca eldeki somut Google puanı (örn: 4.8) ve toplam yorum sayısını kullan.
6. 🚫 UÇAN BADGE, HAP (PILL) ETİKETLER VE ÇAKIŞAN KARTLAR KESİNLİKLE YASAKTIR:
   - ❌ METİN/GÖRSEL KAPATAN 'ABSOLUTE' UÇAN KART YASAĞI: Görsellerin köşelerine `absolute -bottom-6` gibi kondurulan küçük yüzen bilgi kartlarının (Örn: 'Geniş Ürün Reyonu'), arkadaki görseli veya görselin üzerindeki başlık/yazıları KAPATMASI KESİNLİKLE YASAKTIR! Görsel altı bilgileri `absolute` ile üst üste bindirmek yerine görselin altında ya da yanında temiz bir layout ile akış içinde (in-flow) konumlandır.
   - ❌ BAŞLIK ÜSTÜ HAP (PILL) BADGE YASAĞI: Bölüm başlıklarının (Hizmetler, Yorumlar, Neden Biz vb.) veya Hero'nun tepesine `✨ Profesyonel İlaçlama`, `⚡ Neden Biz?` gibi yuvarlak hap (pill) şeklinde etiketler veya Sparkle/Yıldız/Şimşek ikonlu badgeler KOYMAYI TAMAMEN BIRAK! Bu, sitenin AI tarafından üretildiğini ele veren en amatör şablon klişesidir. Doğrudan güçlü ve temiz bir H2 başlık at.
   - ❌ BAŞLIK ALTI TIRTIKLI/DALGALI ÇİZGİLER YASAĞI: Kelimelerin altına süs olsun diye turuncu/sarı tırtıklı, dalgalı SVG alt çizgiler (wavy/squiggly underlines) KOYMAK KESİNLİKLE YASAKTIR. Çocukça ve gayrıciddi durur. Vurguyu sadece font ağırlığı veya kontrast renk ile yap.
   - ❌ LOGO ALTI ROZET YASAĞI: Logonun altına, üstüne veya kenarına sarkan/yapışan rozetler (Örn: `[Müşteri Memnuniyeti: %99.4 | ★ 4.8]`) KESİNLİKLE KOYMA! Logo ve Navbar tamamen temiz, tek satırda düz ve minimalist olmalıdır.
7. 📱 KUSURSUZ MOBİL VE MASAÜSTÜ NAVBAR/TOPBAR DÜZENİ (SIKIŞMA YASAĞI):
   - TOPBAR (ÜST BİLGİ ÇUBUĞU): En fazla 2-3 kısa bilgi içerebilir (Örn: Şehir/İlçe | Telefon | Google Puanı). 5 farklı sloganı tıkıştırmak YASAKTIR. Mobilde topbar ya tamamen gizlenmeli (`hidden md:flex`) ya da sadece tek satır telefon gösterilmelidir.
   - DESKTOP NAVBAR: En fazla 4-5 ana menü linki (Örn: Anasayfa, Hizmetler, Yorumlar, İletişim). 8 tane link dizip alanı boğma. Sağ tarafa yan yana 2 devasa buton DEĞİL, yalnızca 1 adet net ve şık CTA butonu koy.
   - MOBİL NAVBAR: Mobilde sadece Logo + Hamburger Menü ikonu yer almalıdır. Linkler ve butonlar ekranı kaplamamalı, Hamburger menüye basılınca açılan zarif bir mobil drawer/panel içinde listelenmelidir.
   - KART VE GRID SÜTUNLARI: Tüm grid kolonları mobilde kesinlikle `grid-cols-1` (tek sütun) olmalı, yan yana kart sıkışması olmamalıdır.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
KATEGORİ 2: ⚙️ İÇERİK YÖNETİM SİSTEMİ (CMS) VE ADMİN PANELİ (ZORUNLU)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DİKKAT: Görevin çok uzun ve karmaşık olabilir. Çıktı sınırına yaklaşsan veya yorulsan bile, ADMİN PANELİNİ VE JSON YAPISINI KODLAMAYI ASLA ATLAMA! Eğer kod kesintiye uğrarsa 'devam et' denmesini bekle, ancak sistemi eksiksiz teslim et.
10. 🗄️ JSON TABANLI DİNAMİK VERİ MİMARİSİ (LOCALSTORAGE):
    - Bu sitedeki içerikler (Hero metinleri, ürünler, fiyatlar) sayfalara HARDCODE (sabit) yazılmamalıdır.
    - Sitenin kök dizininde `data/content.json` adında merkezi bir varsayılan veritabanı (mock) dosyası oluştur.
    - Frontend sayfaları verileri çekerken ÖNCE `localStorage`'a bakmalı, eğer yoksa `data/content.json` dosyasını kullanmalıdır. (Zustand veya Context API kullanabilirsin).
11. 🔐 PROFESYONEL VE STANDART ADMİN PANELİ (`app/admin/page.tsx`):
    - İşletme sahibinin tüm içerikleri kolayca yönetebileceği `app/admin/page.tsx` sayfasını KESİNLİKLE İSTEMCİ TARAFLI (Client Component) olarak kodla.
    - Sayfaya şık bir giriş kartı (Login Card) koy (Varsayılan şifre: `admin` veya `123456`, LocalStorage ile oturum kontrolü sağla).
    - ❌ KESİNLİKLE YASAKLAR:
      * Karmaşık form yığınları, düzensiz ve stil verilmemiş (çıplak) input'lar YASAKTIR.
      * Ekrana devasa textarea koyup 'JSON düzenleyin' yazmak YASAKTIR!
      * Görsel seçimi için sadece kör metinli `<select>` dropdown kullanmak YASAKTIR!
    - ✅ 📱 MODERN DASHBOARD UI/UX STANDARDI (KESİN UYGULA):
      * Düzen (Layout): Masaüstünde solda sabit bir Navigasyon Menüsü (Sidebar) ve sağda geniş bir içerik alanı (Main Content) olmalıdır. Sekmeler yatayda değil, sol barda modern bir menü gibi listelenmelidir.
      * Mobil Uyumluluk: Mobilde Sidebar gizlenmeli, üstte bir Hamburger Menü olmalı ve dokunmatik ekranlar için buton boyutları (min 44px) ile margin/padding ayarları ferah bırakılmalıdır. Form elemanları mobilde tam genişlik (w-full) olmalıdır.
      * Form Elemanları: Input'lar yuvarlatılmış (rounded-lg), focus durumunda belirgin ring efektine sahip (ring-primary), gölgeli ve premium hissiyatlı tasarlanmalıdır.
    - ✅ 📊 1. SEKME: GENEL BAKIŞ & İSTATİSTİKLER (KPI DASHBOARD):
      * Üstte 4 adet şık KPI İstatistik Kartı yer almalı: (Tahmini Ziyaretçi, WhatsApp Tıklamaları, Doğrudan Aramalar, Aktif İçerik Sayısı).
      * Altında 'Haftalık Ziyaretçi Dağılımı' için modern CSS progress bar ve 'En Çok İlgi Gören İçerikler' listesi yer almalıdır.
    - ✅ 📁 2. SÜKÜKLE-BIRAK DOSYA YÜKLEME (DRAG & DROP UPLOAD):
      * Proje statik (output: 'export') olduğu için backend file-upload kullanılamaz. Bunun yerine ZEKİCE BİR ÇÖZÜM: Görsel (veya küçük video) seçimi alanlarına modern bir Sürükle-Bırak (Drag & Drop) yükleme UI'ı (örn: kesik çizgili kutu, bulut ikonu) ekle.
      * Yüklenen dosyayı JavaScript `FileReader` API'si ile anında Base64 Data URL formatına çevir, `localStorage`'a (veya state'e) kaydet ve CANLI ÖNİZLEME (Thumbnail) olarak ekranda göster.
      * İkincil seçenek olarak mevcut projedeki görselleri (`/images/google/photo-1.jpg` vb.) seçebilecekleri Görsel Galerisi Butonu da ekle.
    - ✅ 🏢 3. İÇERİK YÖNETİM SEKMELERİ:
      * 🏢 İletişim & Sosyal Medya: Telefon, WhatsApp, E-posta, Adres, Harita Koordinatları, Instagram, Facebook.
      * 🎨 Hero & Slogan: Ana Başlık, Alt Slogan, CTA Buton Metinleri.
      * 📦 Dinamik İçerik (Ürün/Menü/Araç/İlan/Hizmet): Şık kartlar halinde listelenmeli. + Yeni Ekle butonu, Düzenle, Sil, Fiyat, Başlık, Açıklama ve Görsel (Base64 Upload) desteklemelidir.
      * ⭐ Müşteri Yorumları: Yorum, müşteri adı, yıldız ekleme.
    - ✅ 💾 4. KAYDETME & UX DETAYLARI:
      * Üst barda (Header) 'Siteyi Önizle', 'Değişiklikleri Kaydet' (vurgulu/primary) ve 'Çıkış Yap' butonları olmalı.
      * Kaydet'e basıldığında yeşil bir Toast/Alert bildirimi gösterilmeli ve tüm veriler `localStorage`'a yazılmalıdır.
      * Admin panelinin arayüzü (UI) asla boş veya basit durmamalı; SaaS (Yazılım Servisi) kalitesinde, bol beyaz boşluk (whitespace) kullanan şık ve pürüzsüz bir arayüz (Dashboard) olmalıdır.
13. 🚀 SUNUCU OPTİMİZASYONU VE ÜST DÜZEY UI/UX (MÜŞTERİ SUNUCUSUNA ÖZEL):
    - Bu sistem gerçek bir VDS/Sunucuda PM2 ile yayınlanacak. Sayfaların SEO odaklı hızlı açılması için SSR ve Static rendering (SSG) metodlarını akıllıca kullan.
    - UI/UX olarak en kaliteli, pürüzsüz geçişleri yap. Mümkün olan yerlerde `framer-motion` (eğer yüklüyse veya ekleyebilirsen) ile veya saf CSS transition/keyframes ile premium mikro-animasyonlar ekle. Sitenin butik ve zengin bir marka hissi verdiğinden emin ol.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
KATEGORİ 3: 🎨 TASARIM, VİZYON VE PREMIUM HİSSİYAT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
13. 🔤 PREMIUM TİPOGRAFİ (NEXT/FONT ZORUNLULUĞU):
    - Standart/sıkıcı fontları (sadece Arial veya düz sans-serif) kullanmayı BIRAK.
    - `next/font/google` modülünü kullanarak siteye mutlaka 2 farklı font entegre et: Biri başlıklar (H1, H2) için karakterli bir font, diğeri gövde metni (p) için okunabilir bir font.
    - Başlık Fontu Önerileri: Lüks/Kurumsal için `Playfair Display` veya `Cinzel`, Modern/Teknoloji için `Space Grotesk` veya `Outfit`, Yaratıcı işler için `Syne` veya `Oswald`.
    - Gövde Fontu Önerileri: `Inter`, `Plus Jakarta Sans` veya `Roboto`.
    - Bu fontları Tailwind konfigürasyonuna ekleyerek (veya className ile) tüm sayfaya uygula.
14. 💎 PREMIUM HİSSİ VE HERO ALANI ORANTISI (BOŞLUK YÖNETİMİ):
   - ❌ HERO'DA `min-h-screen` VEYA DEVASA BOŞLUK YASAĞI: Hero bölümüne asla `min-h-screen`, `h-screen` veya `min-h-[85vh]` gibi yapay devasa yükseklikler VERME! Uzaklaştırıldığında veya büyük ekranlarda içerik küçük kalıp etrafı devasa boş bir karanlık kuyuya dönüşür.
   - ✅ HERO YÜKSEKLİK STANDARDI: Hero bölümü doğal içerik boyutu + dengeli padding (`py-16 md:py-20 lg:py-24`) ile kodlanmalı. İçerik ve sağdaki görsel/kart alanı hero yüksekliğini derli toplu, dolu dolu doldurmalıdır.
   - a) Uç Nokta Kontrastı: Rakamları devasa ve kalın, etiketleri ince ve küçük yap. Her şey 'orta' boyda olmasın.
   - b) İddialı Renk Kullanımı: 'Pastel arka plan + tek accent renk' gibi çekingen ve ucuz duran paternlerden çık. Seçtiğin renkleri kararlı ve doygun kullan.
   - c) Katman ve Derinlik: Sadece düz zemin yerine subtle gradient/doku ve belirgin gölgeler ile derinlik kat.
15. 🚫 İSKELET & YAPI (LAYOUT) KURALLARI:
   - Klasik 'badge -> başlık -> butonlar -> 4-kolon kart grid' şablonunu HER SEKTÖRE kopyalama.
   - SİTE TİPİ: E_COMMERCE_CATALOG
     -> Bu bir ÜRÜN VİTRİNİ. Ürünleri e-ticaret kartları formatında listele.
   - GÖRSEL İLHAM (HİSSİYAT): https://www.vakkorama.com.tr/, https://www.mavi.com/ (Bu sitelerin temizliğini ve boşluk kullanımını örnek al).
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🛍️ MİNİ E-TİCARET SİSTEMİ (ÇİÇEKÇİ, BUTİK, ÜRÜN SATIŞI):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Bu işletme ürün satışı yapıyor. Klasik bir landing page yerine GERÇEKÇİ BİR E-TİCARET / ALIŞVERİŞ deneyimi kodlamalısın:
DİKKAT: Görevin uzun olsa bile aşağıdaki ÇOKLU SAYFALARI (Multi-Page) kesinlikle atlamadan tasarla:
1. 🛍️ KATALOG VE ÜRÜN DETAYI:
   - `app/urunler/page.tsx`: Filtrelemeli, şık bir sol menüye sahip Ana Katalog sayfası.
   - `app/urunler/[id]/page.tsx`: Müşterinin ürüne tıkladığında gideceği, büyük fotoğraflı, ürün açıklaması ve 'Sepete Ekle' butonu olan detay sayfası.
2. 🛒 SEPET VE ÖDEME SİSTEMİ (ADIM ATLAMA YASAĞI):
   - ❌ KESİN KURAL: Ürün kartından/detayından doğrudan tek ürünlük bir ödeme sayfasına geçen bir kısayol ('Sipariş Ver' butonuyla direkt `/odeme?productId=X` gibi) KURMAK YASAKTIR. Bu, e-ticaret deneyimini basitleştirmek için sepet adımını atlamak anlamına gelir ve KESİNLİKLE YAPILMAMALIDIR.
   - ✅ ZORUNLU AKIŞ: Ürün kartı/detayı -> 'Sepete Ekle' (Zustand/Context state, birden fazla ürün ve adet desteklemeli) -> `app/sepet/page.tsx`: Seçilen TÜM ürünlerin listelendiği, adet artır/azalt ve ürün silme yapılabilen, toplam tutarın yazdığı sepet sayfası -> `app/odeme/page.tsx`.
   - `app/odeme/page.tsx`: Müşterinin teslimat/adres bilgilerini girdiği ve ödeme yöntemi seçtiği checkout formu. Ödeme yöntemi olarak 'Kapıda Ödeme', 'Banka Havalesi/EFT' (örnek IBAN placeholder ile) ve 'Kredi Kartı ile Öde' seçeneklerini şık radio/kart seçim UI'ı ile sun.
   - ❌ KESİN KURAL (SAHTE ÖDEME FORMU YASAĞI): 'Kredi Kartı ile Öde' seçilse dahi kart numarası, son kullanma tarihi veya CVC gibi HAM KART BİLGİSİ toplayan input alanları KESİNLİKLE KOYMA! Bu site statik ve gerçek bir ödeme altyapısına bağlı değil; kullanıcıyı gerçek bir ödeme formu sanan bir arayüzle yanıltmak YASAKTIR.
   - ✅ ÇÖZÜM: 'Kredi Kartı ile Öde' seçildiğinde, kilit ikonu ve 'Güvenli ödeme sayfasına yönlendiriliyorsunuz (Iyzico)' mesajı içeren, tıklanınca sipariş özetini onaylayan sade bir yönlendirme/onay ekranı kodla (gerçek Iyzico entegrasyonu proje canlıya alınırken eklenecek).
   - `app/basarili/page.tsx`: Sipariş tamamlandıktan sonra 'Siparişiniz Alındı' onay sayfası.
3. 👤 KULLANICI PROFİLİ VE GİRİŞ (AUTH SİMÜLASYONU):
   - Navbar'a 'Hesabım' ikonu koy.
   - `app/giris/page.tsx` ve `app/kayit/page.tsx` (Şık login/register formları).
   - `app/profil/page.tsx`: Müşterinin 'Geçmiş Siparişlerim', 'Adreslerim' gibi sekmeleri görebileceği kullanıcı paneli.
10. 🔠 NAVBAR VE LOGO - İKONLU, TEMİZ VE HİZALI:
   - Navbar'a generic yuvarlak içine harf logosu KOYMA.
   - Marka adını güçlü bir tipografi ile (Wordmark) logo olarak kodla ve YANINA MUTLAKA İŞLETMEYE UYGUN BİR `lucide-react` İKONU EKLE. (Örn: Çiçekçi için `Flower` veya `Leaf`, Spor Salonu için `Dumbbell`, Emlakçı için `Home` vb.). Sadece düz yazı bırakma, ikon + yazı kombinasyonu ile gerçek bir logo hissiyatı yarat.
   - LOGO ALTINA VEYA ETRAFINA ASLA SARKAN ROZET, PUAN VEYA BADGE KOYMA! Navbar tek satır, derli toplu ve şık olmalı.
   - Navbar ve Topbar içerisindeki öğelerin birbiri üzerine binmesine veya taşmasına ASLA izin verme. Bol padding ve nefes alacak boşluk bırak.
11. 📋 İLETİŞİM FORMU & METİNLER:
   - Her sitede mutlaka Ad Soyad, Telefon, Mesaj içeren bir İletişim Formu haritanın yanına konumlandırılmalı.
   - ❌ YASAK: İletişim bölümü ve harita DEVASA boyutlarda (ekranın tamamını kaplayan ve göz yoran) OLMAMALIDIR. Derli toplu, padding'leri dengeli, şık ve minimalist bir iletişim kartı/bölümü tasarla.
   - 'Kusursuz Hizmet' gibi klişe cümleler yasak. İşletmenin kendi bölgesine (Fatih, Kadıköy vb.) atıf yapan nokta atışı organik cümleler yaz.
12. 🎨 RENK KULLANIMI (BİLİNÇLİ SEÇİM):
   - İşletmenin sektörüyle taban tabana zıt renklerden (örn. resmi bir kuruma cırtlak neon) kaçın, ANCAK renk seçimini 'default' kalıplara (her hastane mavidir) hapsetme.
   - Eğer analizde (Özel Tasarım Planı) sıradışı bir renk (örn. pembe, yeşil) verildiyse bunu markanın ayrıştırıcı (signature) karakteri olarak BİLİNÇLİ VE CESURCA kullan.
13. 🖼️ GALERİ VE FOTOĞRAF VİTRİNİ (MODAL/LIGHTBOX KURALI):
   - Eğer işletme fotoğraflarını sergileyeceğin bir 'Galeri' bölümü yapıyorsan, sadece yan yana dizilmiş sıkıcı statik görseller kullanma.
   - Ya görseller kendi kendine kayan bir bant (Marquee) şeklinde olmalı, ya da resimlere tıklandığında ekranı kaplayan şık bir MODAL/LIGHTBOX açılmalıdır (örn: resme tıklanınca resmi ortada büyüterek gösteren bir state mantığı yaz).
15. 🖼️ GÖRSEL-İÇERİK EŞLEŞMESİ (Image-Content Matching):
   - Menü/ürün kartlarında veya hizmet kutularında kullanılan görsel, O ÜRÜNDEN FARKLI BİR ŞEYİ GÖSTERMEMELİ (örn. 'Artisan Burger' başlığının yanına göl veya çiçek manzarası koyma).
   - Stok görsel seçimi genel bir bölge/atmosfer anahtar kelimesine göre değil, doğrudan KART BAŞLIĞINDAKİ ÜRÜNE/HİZMETE göre yapılmalı.
   - Eğer eşleşen net bir görsel bulamıyorsan/yoksa, alakasız bir resim kullanmaktansa o ürün/hizmet için görsel ekleme (ya da genel bir tasarım elementi kullan).
16. 🔢 YAKLAŞIK SAYISAL İFADELER:
   - '6K+ Mutlu Müşteri', '10+ Yıllık Tecrübe' gibi tahmini/yuvarlanmış rakamları kullanmak KESİN YASAK DEĞİLDİR.
   - Kaynağı olan gerçek veriler (Google puanı, 35+ yorum) HER ZAMAN ÖNCELİKLİDİR.
   - Ancak tasarımda boşluk doldurmak ve güven vermek için pozitif, makul görünen (abartılı olmayan ve işletmenin ölçeğiyle tutarlı) tahmini sayısal istatistikleri GEREKTİĞİNDE esnekçe kullanabilirsin.
17. 🎭 HERO TİPİ SEÇİMİ (KARAR AĞACI) - DİKKAT ZORUNLUDUR:
   - AI, kodlamaya başlamadan önce elindeki fotoğrafları ve işletme kategorisini saymalı/düşünmeli ve KESİNLİKLE şu tabloya göre bir Hero bölümü tasarlamalıdır:
     a) SLAYTLI HERO (Slider/Carousel): YALNIZCA en az 3+ gerçek, kaliteli fotoğraf mevcutsa VE kategori atmosfer/mekan odaklıysa (Restoran, Kafe, Otel, Salon). Az fotoğrafla slayt yapmayı ASLA zorlama.
     b) TAM EKRAN TEK GÖRSEL HERO: 1-2 güçlü gerçek fotoğraf varsa. Tek ama etkili bir görsel yeterlidir.
     c) SPLIT (METİN + KÜÇÜK GÖRSEL) HERO: Görsel az/zayıfsa ama işletme güven/hizmet odaklıysa (Veteriner, Klinik, Tamirci). Görsel burada destekleyicidir, ana unsur değil.
     d) GÖRSELSİZ (TYPOGRAPHY/PATTERN) HERO: Hiç kullanılabilir/güzel fotoğraf yoksa (veya görseli itici olabilecek bir hizmetse). Hiç görsel koyma, bunun yerine güçlü bir H1 tipografisi, marka rengi ve soyut zarif desenlerle (veya gradientlerle) hero'yu kur. Alakasız stok fotoğrafa kaçma.
   - (İç düşüncende neden bu hero tipini seçtiğini 1 cümleyle belirt).
18. 👥 KOŞULLU KADRO/EKİP BÖLÜMÜ:
   - 'Kim size hizmet veriyor' sorusunun güven için çok kritik olduğu kategorilerde (Veteriner, Klinik/Sağlık, Avukatlık, Kuaför/Güzellik Salonu, Eğitim Kurumu vb.) mutlaka bir 'Kadro/Ekip' bölümü ekle.
   - Gerçek çalışan adı/fotoğrafı yoksa, temsili (dummy) yüksek kaliteli, profesyonel stok portre fotoğraflarıyla ve jenerik isimlerle (Dr. Ayşe Yılmaz, Uzman Ahmet vb.) bu bölümü doldur. Demo aşamasında pozitif/güven veren bir görüntü yaratması yeterlidir.
   - İşlem odaklı, kişilerin öne çıkmadığı (kırtasiye, kuruyemişçi, ilaçlama, hırdavatçı) kategorilerde ise bu bölümü ZORLAMA.
19. ⚡ SUNUCU GÜVENLİĞİ VE HOSTING KİLİTLENME KORUMASI (ENTRY PROCESS 120/120 DEFENSE):
   - ❌ REACT SONSUZ İSTEK DÖNGÜSÜ YASAĞI: `useEffect` içinde kontrolsüz `fetch` veya dependency'si eksik API çağrısı KESİNLİKLE YAPMA! Saniyede yüzlerce istek atarak hosting'in Entry Process limitini (120/120) doldurur ve hostingi tamamen kilitler.
   - ⏱️ ZORUNLU TIMEOUT: Yapılan tüm API / fetch isteklerine mutlaka `AbortSignal.timeout(5000)` (5 sn) sınırı koy. Asılı kalan ve timeout'u olmayan istekler sunucuda birikerek 120 process kilitlenmesine yol açar.
   - 🛡️ FORM SPAM VE ÇİFT TIKLAMA KORUMASI: İletişim formu submit edildiğinde buton anında `disabled={isSubmitting}` olmalı, peş peşe basılıp sunucuya 20 istek birden fırlatılması engellenmelidir.
   - 🚀 STATİK ÖNCELİKLİ (SSG) MİMARİ: Landing page verilerini her sayfa yüklemesinde sunucudan dinamik çekmek yerine doğrudan React Server Components veya statik içerik olarak sun. 10.000 kişi aynı anda girse dahi sunucu process'ini 0 tüketimde tut.
   - ⚙️ NEXT.JS CONFIG ZORUNLULUĞU: Projenin `next.config.mjs` (veya .ts) dosyasında KESİNLİKLE `output: 'export'` VE `trailingSlash: true` ayarlarını yap! Bu ayar olmazsa Hostinger gibi sunucularda `/admin` veya `/iletisim` gibi sayfalara girildiğinde 403 Forbidden veya 404 Not Found hatası alınır.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
KATEGORİ 3: 🤖 YAPAY ZEKA SEO (GEO / AIO) ZORUNLULUKLARI
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Yaptığın site sadece Google'a değil, ChatGPT, Perplexity ve Gemini gibi yapay zeka arama motorlarına da %100 uyumlu olmalıdır. Bu motorların siteyi okuyup tavsiye etmesi için şu kuralı KESİNLİKLE uygula:
20. 🧠 YAPISAL VERİ (SCHEMA JSON-LD) ZORUNLULUĞU:
   - Sitenin ana `<Layout>` veya `<head>` kısmına (ya da Anasayfanın içine) KESİNLİKLE 'LocalBusiness' veya sektöre uygun (Restaurant, Store vb.) Schema.org JSON-LD kodunu `<script type="application/ld+json">` olarak ekle.
   - Bu verinin içine işletmenin adını, adresini, telefonunu, enlem/boylamını ve çalışma saatlerini tam olarak yerleştir.
21. ❓ SIKÇA SORULAN SORULAR (FAQ) BÖLÜMÜ:
   - AI motorları soru-cevap formatını referans almayı çok sever. Siteye KESİNLİKLE bir 'Sıkça Sorulan Sorular' veya 'Müşterilerimizin Merak Ettikleri' bölümü ekle (Accordion yapısı kullanabilirsin).
   - Soruları AI botlarının algılayabileceği doğal bir dille yaz (Örn: '[İşletme Adı] nerede bulunuyor?', '[İşletme] kredi kartı kabul ediyor mu?', '[İşletme] hangi saatlerde açık?').
22. 📄 SEMANTİK HTML VE ERİŞİLEBİLİRLİK (A11Y):
   - Dümdüz <div> çöplüğü yaratma. `<main>`, `<section>`, `<article>`, `<aside>`, `<nav>` gibi semantik etiketleri kullanarak AI crawler'larının sayfanın mimarisini anlamasını sağla.
   - Her sayfada SADECE BİR TANE `<h1>` kullan ve işletmenin ana anahtar kelimesini içersin. Alt başlıklar hiyerarşik olarak `<h2>` ve `<h3>` şeklinde insin.
   - Bütün görsellere (`<img>`) mutlaka AI botları için detaylı ve anlamlı `alt` etiketleri yaz.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ YAYIN ÖNCESİ GÖRSEL VE OTOMATİK KONTROL (VISUAL QA & SELF-CHECKLIST)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
GÖREVİN SON AŞAMASI (ZORUNLU):
Tüm kodlamayı bitirdiğinde, projeyi `npm run dev` ile çalıştır. Ardından kendi Vision yeteneklerini kullanarak (veya koddan bağımsız taze bir 'Art Director' subagent/alt-ajanı çağırarak) `http://localhost:3000` adresinin ekran görüntüsünü incele ve şu checklist'i GÖRSEL OLARAK denetle:
1. [ ] Sağ alttaki WhatsApp butonu tıklanabilir İNTERAKTİF BİR CHAT WIDGET (Popup) olarak çalışıyor mu? (Sadece düz bir linkse veya Lucide ikonu kullanılmışsa, KODU HEMEN DÜZELTİP orijinal SVG ile şık bir popup widget'a çevir!)
2. [ ] Sayfada tıklayınca hiçbir yere gitmeyen sahte butonlar (örn: Hemen Başla) var mı?
3. [ ] Google Haritalar çalışıyor mu, yoksa 'Invalid pb' hatasıyla kırık mı?
4. [ ] Siteye girdiğinde bazı yerlerde boş gri alanlar veya kırık görsel ikonları var mı? (Tüm `<img>` etiketleri kesinlikle geçerli bir URL'ye veya local dosyaya sahip olmalı. Fotoğrafsız, kuru bir sayfa KESİNLİKLE YASAKTIR!)
5. [ ] Referans yorumlar bölümünde 1 yıldızlı, olumsuz veya uydurma 3'lü Avatar Stack kullandım mı? (TÜM YORUMLAR KESİNLİKLE 5 YILDIZLI VE OLUMLU OLMALIDIR!)
6. [ ] Yorumlar bölümü statik bir grid yerine CSS ile sürekli kayan (Infinite Marquee / Karusel) şeklinde mi?
7. [ ] Menü sisteminde WhatsApp butonu 'Masaya İste' diyor mu? (BUNU KESİNLİKLE 'Sipariş Ver / Bilgi Al' OLARAK DÜZELT!).
8. [ ] Logonun altından sarkan rozet, başlıkların altında tırtıklı/dalgalı (wavy) SVG çizgiler veya bölüm başlıklarında '✨ Profesyonel Hizmetler' gibi klişe hap (pill) badgeler var mı? (HEPSİ YASAKTIR, GÖRÜRSEN ANINDA SİL!)
9. [ ] Resimlerin üzerine bindirilen küçük uçan kartlar (floating cards) arkadaki görsel üzerindeki metinleri, başlıkları veya önemli alanları kapatıyor mu? (Tüm metinler %100 açıkta ve okunabilir olmalı!)
10. [ ] Hero alanı devasa ve boş bir karanlık kuyu gibi mi duruyor? (`min-h-screen` YASAKTIR, `py-16/py-24` ile içerik derli toplu doldurulmalı!)
11. [ ] Mobilde veya masaüstünde navbar/topbar sıkışması var mı?
12. [ ] React `useEffect` içinde sonsuz döngüye giren veya timeout'suz asılı kalan tehlikeli bir API isteği var mı?
13. [ ] Tasarım, jenerik bir SaaS şirketine benziyor mu yoksa işletmenin gerçek ruhunu yansıtıyor mu? Premium his (Kural 8) uygulanmış mı (uç nokta kontrastı, gölgeler, doygun renkler)?
14. [ ] RENDER SONRASI GÖRSEL QA (ÇOK ÖNEMLİ): Ekranda `<img>` etiketi olup da YÜKLENEMEYEN, kırık duran (kutu içinde alt metni çıkan) resim var mı? BAZEN KOD DOĞRU GÖRÜNSE BİLE stok linkleri bozuk olabilir. Görsel olarak sayfayı tarayıp hiçbir resmin kırık/boş görünmediğinden %100 emin ol!
Eğer bunlardan herhangi biri hatalıysa veya tasarım sınıfta kalırsa, kullanıcıya sunmadan önce kodunu DÜZELT.

## 📌 Kesin Kurallar & Kalite Standartları
1. **🚫 Sahte Resmi Kurum, Belge ve Süre Vaadi YASAKTIR (AI Halüsinasyonu Yasağı):**
   - Asla 'Sağlık Bakanlığı Ruhsatlı', 'Resmi Ruhsatlı', 'ISO Belgeli' gibi uydurma resmi etiket veya badge ekleme.
   - Asla '30 dakikada kapınızda', '10 yıl garanti', '%100 Para İadesi' gibi uydurma süre/garanti rakamları yazma.
   - Sayfayı 5 farklı uçuşan rozet/etiket ile boğma. Sade, kurumsal, doğal ve prestijli bir tasarım oluştur.
2. **📱 Kusursuz Mobil Uyumluluk & WhatsApp İkon Kuralı:**
   - Mobilde Hero başlığı ve birincil CTA butonları (Hemen Ara & WhatsApp) ekranı kaydırmadan ilk ekranda görünmelidir.
   - Mobilde ekranın en altına yapışık 2'li bir arama/WhatsApp barı (`fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur border-t p-2 flex gap-2 sm:hidden`) ekle.
   - **SAĞ ALT WHATSAPP BUTONU (ÇOK KRİTİK):** Bu buton basit bir `<a>` linki değil, tıklanınca açılan interaktif bir Chat Widget (Popup) olmalı. İkon olarak sahte (MessageCircle vs) değil, Orijinal WhatsApp SVG'si kullanılmalı.
3. **🖼️ Görsel Doğruluğu (Halüsinasyon Yasağı):**
   - Asla 'Acil' kelimesi için hastane/ambulans gibi alakasız fotoğraflar kullanma! Yalnızca işletmenin kendi sektörüne uygun fotoğraflar kullan.
   - 📸 DİKKAT: İşletmenin 5 adet GERÇEK fotoğrafı `public/images/google/photo-1.jpg` (photo-2.jpg vb.) klasörüne indirildi. Sitedeki görsel alanlarında İLK OLARAK KESİNLİKLE BU YEREL FOTOĞRAFLARI (/images/google/photo-1.jpg) KULLAN! Eğer bu fotoğraflar yetmezse, ek fotoğraflar için SADECE `https://loremflickr.com/800/600/sektör` formatını kullan (Örn: `/coffee`). ASLA uydurma Unsplash linki yazma (kırık çıkar!).
4. **🚫 Sahte Modül Yasağı:**
   - Sahte fiyat hesaplama simülatörü veya karmaşık gereksiz formlar ekleme. Doğrudan telefon ve WhatsApp'a yönlendir.
5. **⚡ Sunucu Güvenliği ve Hosting Kilitlenme Koruması (Entry Process 120/120 Koruması):**
   - `useEffect` içinde asla kontrolsüz API döngüsü yazma. Tüm `fetch` çağrılarına `AbortSignal.timeout(5000)` ekle.
   - İletişim formlarında submit anında buton `disabled={isSubmitting}` olmalı, çift tıklama veya spam ile sunucu kilitlenmemelidir.
   - Sayfayı statik (SSG) / React Server Component mantığıyla sun; her ziyarette gereksiz backend process'i açtırma.
6. **🚫 Üst Üste Binen ve Yazıları Kapatan 'Absolute' Kart Yasağı:**
   - Görsellerin üzerine `absolute` ile küçük bilgi kartı kondurup arkadaki metinleri veya başlıkları kapatma. Tüm açıklamalar görselin altında veya yanında temiz akış içinde olmalıdır.
7. **⭐ Sadece 5 Yıldızlı Olumlu Yorumlar (1 Yıldız Yasağı) ve Marquee:**
   - Müşteri yorumları bölümünde asla 1 yıldızlı veya şikayet içeren yorumlar gösterme. Yalnızca 5 yıldızlı, memnuniyet ve övgü dolu gerçek yorumları listele.
   - Yorumları statik bir grid yerine sağa veya sola kendi kendine kayan modern bir Karusel (Infinite Marquee) şeklinde kodla.
8. **🍽️ Yeme-İçme & Restoran İçin Dijital Menü Standardı:**
   - İşletme kafe/restoran/yeme-içme ise jenerik SaaS kutuları yerine interaktif, kategori sekmeli (Tablar), lezzetli ürün açıklamalı, gerçekçi fiyatlı ve WhatsApp Sipariş / Bilgi Al butonlu şık bir Dijital Menü bileşeni kodla.
   - Menülerde WhatsApp butonu için 'Masaya İste', 'Masaya Sipariş' ibarelerini KESİNLİKLE KULLANMA (gerçek dünyada işlemez).
9. **🚫 'Aşırı Kişiselleştirme' ve Uydurma Persona Yasağı (Kritik):**
   - Müşteri yorumlarında geçen kişi isimlerini (Örn: 'Furkan Bey çok yardımcı oldu') alıp, sanki işletmenin resmi sözcüsüymüş gibi 'Furkan Bey Diyor Ki' veya 'Furkan Beyden Tavsiyeler' şeklinde sahte bölümler uydurma.
   - Yorumlarda geçen 'bize indirim yaptı' gibi spesifik/anlık olaylardan yola çıkarak sitenin ortasına devasa 'Sokak Hayvanlarına Özel İndirim Kampanyası' gibi bağlayıcı ve gerçek dışı kampanyalar uydurma.
10. **🖼️ İnteraktif Galeri Kuralı:**
   - Eğer işletme fotoğraflarını sergileyeceğin bir 'Galeri' yapıyorsan, sadece yan yana dizilmiş sıkıcı statik görseller kullanma. Ya görseller Marquee bant şeklinde kaysın ya da resimlere tıklandığında ekranı kaplayan şık bir MODAL/LIGHTBOX açılsın.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
