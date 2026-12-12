# FitTrack – Fiziksel Aktivite Takip Uygulaması

Mobil Programlama laboratuvarı için React Native, Expo Router ve JavaScript ile geliştirilen Türkçe mobil uygulama. Firebase Authentication ve Cloud Firestore ile kullanıcıya özel veriler saklanır. GPS, kronometre, adım sayar, canlı sensör grafikleri, geçmiş CRUD, istatistikler, altı rozet, yerel bildirim ve profil ayarları laboratuvar föyündeki yapı ve veri modeliyle uygulanmıştır.

## Kurulum (Windows PowerShell)

Node.js 22 LTS veya daha yeni uyumlu LTS sürümü, npm, Git ve fiziksel cihazda Expo Go (SDK 58) gerekir. VS Code önerilir. Bu arşiv hazır kaynak kodudur; `create-expo-app` ile yeni bir uygulama oluşturmanız gerekmez.

```powershell
npm.cmd install
npx.cmd expo install --fix
npm.cmd test
npx.cmd expo-doctor
Copy-Item .env.example .env
notepad .env
```

### Firebase bağlantısı

1. https://console.firebase.google.com/ adresinde **FitTrack** projesini oluşturun.
2. Web uygulaması (`</>`) ekleyin; adı **FitTrack Mobile** olsun.
3. Web SDK'nın `firebaseConfig` nesnesindeki altı değeri `.env` dosyasındaki `EXPO_PUBLIC_FIREBASE_*` satırlarına yerleştirin (değişken adlarını değiştirmeyin).
4. Authentication → Sign-in method → Email/Password sağlayıcısını etkinleştirin.
5. Cloud Firestore → Create database → Standard → uygun Avrupa bölgesi → Production mode.
6. Firestore → Rules bölümüne `firestore.rules` dosyasının içeriğini yapıştırıp **Publish** edin. Alternatif olarak `npx.cmd firebase-tools login` ve `npx.cmd firebase-tools deploy --only firestore:rules --project PROJE_KIMLIGI` kullanabilirsiniz.
7. `npm.cmd start` veya `npx.cmd expo start --go --clear` komutunu çalıştırın. Telefon ve bilgisayar aynı ağda olmalıdır; gerekirse `npx.cmd expo start --go --tunnel` kullanın.

Firebase web yapılandırması istemciye açıktır; yönetici/service account anahtarları kullanılmamalıdır. `.env` Git tarafından izlenmez. Firebase API anahtarı erişim güvenliği yerine geçmez; kullanıcı izolasyonu `firestore.rules` ile sağlanır.

## Ekranlar ve mimari

- `app/(auth)`: giriş, kayıt, şifre sıfırlama.
- `app/(main)`: dashboard, aktivite, geçmiş, istatistik, sensörler, rozetler, profil ve rekorlar. Beş ana sekme korunur.
- `hooks/useWorkout.js`: ön planda GPS, Haversine, segment, süre, Pedometer ve duraklatma.
- `hooks/useFitTrack.js`: canlı Firestore abonelikleri.
- `services/`: Firestore CRUD, transaction ile rozet, günlük ve anlık yerel bildirimler.
- `components/`: ortak UI, dairesel hedef göstergesi ve harita.
- `constants/`: merkezi tema, altı rozet ve başarı koşulları.
- `utils/`: hesaplamalar, paylaşım metni ve kişisel rekorlar.

Firestore: `users/{uid}`, `users/{uid}/activities/{activityId}`, `users/{uid}/achievements/{badgeId}`. Aktivite alanları: `type`, `steps`, `stepSource`, `duration`, `distance`, `distanceSource`, `calories`, `speed`, `date`, `goalAtSave`, `route`, `createdAt`. Her kullanıcı yalnızca kendi verilerine erişebilir. Rozetler sabit kimlik ile bir kez oluşturulur. Eğitim amaçlı istemci tarafı hesaplamalar, hileye karşı koruma sağlamaz.

## Tasarım

Şeftali paleti: `#A15F49`, `#EAA18E`, `#F8C4B5`, `#FFF0E9`. Koyu metin ve kontrast için koyu kahverengi, nötr beyaz ve hata/başarı renkleri kullanılır. Marck Script başlıklarda, Andika Regular/Bold diğer metinlerde korunur. Mevcut tema anahtarları (lavender, blue, rose vb.) şeftali tonlarına eşlenmiştir; böylece kaynak ekranların kodu ve mimarisi korunur.

## Adım 42 – Ek geliştirmeler

1. **Görev 2 – Aktivite paylaşma:** Geçmiş ekranındaki `Aktiviteyi Paylaş` düğmesi React Native Share API ile tür, süre, mesafe, adım ve tahmini kalori özetini paylaşır. GPS koordinatları, UID ve e-posta paylaşılmaz.
2. **Görev 3 – Kişisel rekorlar:** Ana sayfadaki `Kişisel Rekorlar` düğmesi; en uzun süre, en uzun mesafe, en yüksek günlük toplam adım ve en uzun kesintisiz gün serisini gösterir. Mevcut `useActivities` ve rozet serisi fonksiyonu yeniden kullanılır; yeni Firestore alanı yoktur.

## Testler ve teslim

`npm.cmd test` ile hesaplama, Haversine, rozetler, rekorlar ve paylaşım gizliliği için otomatik testler çalışır. `TEST-CHECKLIST.md` laboratuvarın T01–T28 testlerini ve iki ek görev testini içerir. `AI-KULLANIM-RAPORU.md` yapay zekâ kullanım raporunun taslağıdır; öğrenci kendi değişikliklerini ve gerçek cihaz testlerini tamamlamalıdır. `TESLIM-KONTROL.md` Google Classroom için gerekli kanıtları içerir.

Laboratuvar örneği: yürüyüş 30 dk / 3000 adım / 2,10 km / 120 kcal; koşu 20 dk / 2500 adım / 1,75 km / 180 kcal; bisiklet 40 dk / 0 adım / 8 km / 240 kcal. Beklenen toplam: 5500 adım, 11,85 km, 90 dk, 540 kcal; en az İlk Adım ve Kaşif rozetleri.

### Teknik sınırlar ve doğrulama durumu

- Kaynak kodu iki laboratuvar belgesindeki kod bloklarından birleştirilmiş; Adım 30 ve 39 entegrasyonları uygulanmıştır.
- 27 JS dosyasının sözdizimi ve yerel import yolları kontrol edilmiş, 5 bağımsız birim testi geçmiştir.
- Bu ortamda npm registry erişimi olmadığı için paketler yüklenemedi; `package-lock.json` ilk `npm install` ile üretilecektir. Expo Doctor, Metro derlemesi, gerçek Firebase, GPS, sensör ve bildirim testleri henüz çalıştırılmamıştır.
- Android Expo Go Pedometer desteği cihazdan sürüme göre sınırlı olabilir; manuel adım alternatifi korunmuştur. GPS yalnızca ön planda çalışır; mesafe ve kalori tahminidir. Bildirim saatleri işletim sistemi tarafından geciktirilebilir.
- Föydeki karma hedef (`goalAtSave` aynı gün değiştiğinde) ve kısmi sensör kesintisi sınırlamaları korunmuştur. Firestore kuralları laboratuvarın kullanıcı izolasyonu modelidir, üretim seviyesinde alan doğrulaması değildir.

## GitHub

`git init`, `git add .`, `git commit -m "FitTrack mobile activity tracker"`, `git branch -M main`, ardından kendi `fittrack` deponuzu GitHub CLI veya web arayüzü ile oluşturup `git push -u origin main` çalıştırın. `package-lock.json` dosyasını dahil edin, `.env` ve özel test verilerini dahil etmeyin. Öğretmenin erişimini doğrulayın. Firebase bilgileri ve teslim ekran görüntülerini depoya koymadan ayrı güvenli bir yerde saklayın.
