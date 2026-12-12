# Yapay zekâ kullanım raporu – taslak

Öğrenci, gerçek cihaz testleri ve kendi değişiklikleri alanlarını kendisi doldurmalıdır. Aşağıda yapılmış çalışma ve planlanan doğrulama ayrılmıştır.

| Başlık | Görev 2 – Aktivite paylaşma | Görev 3 – Kişisel rekorlar |
|---|---|---|
| Geliştirilen özellik | Aktivite özeti için yerel paylaşım menüsü | Dört kişisel rekorun ayrı ekranı |
| Kullanılan yapay zekâ aracı | ChatGPT | ChatGPT |
| Kullanılan prompt | İki laboratuvar belgesini aynen takip et, verilen şeftali paletini kullan, proje ve Windows komutlarını hazırla. | Aynı istek; Adım 42'deki iki zorunlu ek görev arasından Görev 3 seçildi. |
| Eklenen kütüphaneler | Yok; React Native Share | Yok; mevcut React Native ve Firebase Hook'ları |
| Değiştirilen dosyalar | `app/(main)/gecmis.js`, `utils/records.js` | `app/(main)/rekorlar.js`, `app/(main)/_layout.js`, `app/(main)/dashboard.js`, `constants/badges.js`, `utils/records.js` |
| Fonksiyonlar | `aktivitePaylasimMetni`: yalnızca özet alanları | `kisiselRekorlar`: maksimum süre, mesafe, günlük toplam adım, mevcut `enUzunSeri` |
| Karşılaşılan sorunlar | GPS ve kullanıcı verilerinin paylaşılmaması gerekli | Aynı gün birden fazla aktivite, ardışık günler ve boş veri durumu |
| Uygulanan çözümler | İzinli alanların açıkça seçilmesi; hata yakalama | Gün bazında toplama, mevcut seri fonksiyonunu dışa aktarma, boş sonuç için sıfır |
| Öğrencinin yaptığı değişiklikler | Öğrenci dolduracak | Öğrenci dolduracak |
| Gerçek cihaz test sonuçları | Henüz yapılmadı; paylaşım menüsünü açıp metni kontrol edin | Henüz yapılmadı; örnek verilerle dört sonucu karşılaştırın |
| Öğrenilen kavramlar | Öğrenci kendi deneyimini yazacak; Share API, veri minimizasyonu | Öğrenci kendi deneyimini yazacak; veri toplama, yeniden kullanım, Expo Router |

Otomatik testler: 5/5 geçti (hesaplama, Haversine, rozet, rekor ve paylaşım gizliliği). Bu testler gerçek cihaz testi yerine geçmez.
