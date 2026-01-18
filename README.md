# RFM Segmentasyon Arayüzü

React, Next.js ve TypeScript kullanılarak geliştirilmiş RFM (Recency, Frequency, Monetary) segmentasyon arayüzü. Müşteri verilerini RFM skorlarına göre 5x5 grid'de görselleştirir, filtreler ve seçim yapmanıza olanak sağlar.

## 📋 İçindekiler

- [Proje Hakkında](#proje-hakkında)
- [Özellikler](#özellikler)
- [Teknoloji Stack](#teknoloji-stack)
- [Kurulum](#kurulum)
- [Kullanım](#kullanım)
- [Proje Yapısı](#proje-yapısı)
- [API Dokümantasyonu](#api-dokümantasyonu)
- [RFM Segmentasyonu Nedir?](#rfm-segmentasyonu-nedir)

## 🎯 Proje Hakkında

Bu proje, müşteri verilerini RFM analizine göre segmentlere ayıran ve görselleştiren bir arayüzdür. 

- **Recency (R)**: Son alışverişten bu yana geçen gün sayısı
- **Frequency (F)**: Toplam alışveriş sayısı (1-5 arası score'a normalize edilir)
- **Monetary (M)**: Toplam harcama miktarı (1-5 arası score'a normalize edilir)

Müşteriler, Frequency ve Monetary skorlarına göre 5x5 bir grid'de gösterilir.

## ✨ Özellikler

- ✅ **5x5 Grid Görselleştirme**: Frequency (X ekseni) ve Monetary (Y ekseni) skorlarına göre müşteri segmentasyonu
- ✅ **Filtreleme**: Recency, Frequency ve Monetary değerlerine göre filtreleme
- ✅ **Seçilebilirlik**: Filtrelenmiş müşterileri seçme ve toplu işlem yapma
- ✅ **API Entegrasyonu**: Seçilen müşteri ID'lerini POST endpoint'e gönderme
- ✅ **Modern UI/UX**: Tailwind CSS ile modern ve responsive tasarım
- ✅ **Type Safety**: TypeScript ile tip güvenliği

## 🛠 Teknoloji Stack

- **Framework**: Next.js 16.1.3 (App Router)
- **UI Library**: React 19.3
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Build Tool**: Next.js Built-in

## 📦 Kurulum

### Gereksinimler

- Node.js 18+ 
- npm veya yarn veya pnpm

### Adımlar

1. **Repository'yi klonlayın** (veya projeyi indirin)
   ```bash
   git clone <repository-url>
   cd fe-case
   ```

2. **Bağımlılıkları yükleyin**
   ```bash
   npm install
   # veya
   yarn install
   # veya
   pnpm install
   ```

3. **Development server'ı başlatın**
   ```bash
   npm run dev
   # veya
   yarn dev
   # veya
   pnpm dev
   ```

4. **Tarayıcıda açın**
   ```
   http://localhost:3000
   ```

## 🚀 Kullanım

### 1. Grid Görüntüleme

Ana sayfada, müşteriler Frequency ve Monetary skorlarına göre 5x5 grid'de gösterilir:

- **X Ekseni (Frequency)**: Müşteri alışveriş sıklığı (1-5)
- **Y Ekseni (Monetary)**: Müşteri harcama miktarı (1-5)

Her hücre, o segmentteki müşteri sayısını gösterir.

### 2. Filtreleme

Sol taraftaki filtre panelinden:

- **Recency**: Son alışverişten bu yana geçen gün sayısı (Min-Max)
- **Frequency**: Alışveriş sayısı (Min-Max)
- **Monetary**: Harcama miktarı (Min-Max TL)

Filtreleri değiştirdiğinizde, grid'de yalnızca filtrelere uyan müşteriler vurgulanır.

### 3. Müşteri Seçimi

- Filtrelenmiş müşteriler için checkbox'lar görünür
- Checkbox'lara tıklayarak müşterileri seçebilir/kaldırabilirsiniz
- "Tümünü Seç" butonu ile tüm filtrelenmiş müşterileri seçebilirsiniz
- Seçilen müşteri sayısı üst panelde görüntülenir

### 4. API'ye Gönderme

1. İstediğiniz müşterileri seçin
2. "Seçilenleri Gönder" butonuna tıklayın
3. Seçilen ID'ler POST `/api/selected-ids` endpoint'ine gönderilir
4. Başarı/hata mesajı ekranda gösterilir

## 📁 Proje Yapısı

```
fe-case/
├── app/
│   ├── api/
│   │   └── selected-ids/
│   │       └── route.ts          # POST endpoint - Seçilen ID'leri alır
│   ├── components/
│   │   ├── RFMGrid.tsx           # 5x5 Grid component'i
│   │   └── RFMFilters.tsx        # Filtre component'i
│   ├── globals.css               # Global stiller
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Ana sayfa
├── data/
│   └── data.json                 # Müşteri verileri (100+ satır)
├── types/
│   └── index.ts                  # TypeScript tipleri
├── utils/
│   └── calculateScores.ts        # RFM score hesaplama fonksiyonları
├── package.json
├── tsconfig.json
└── README.md
```

## 📡 API Dokümantasyonu

### POST `/api/selected-ids`

Seçilen müşteri ID'lerini alır ve işler.

**Request Body:**
```json
{
  "ids": [1, 5, 12, 34, 56]
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Müşteriler başarıyla gönderildi.",
  "ids": [1, 5, 12, 34, 56],
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "error": "Invalid request: ids must be an array"
}
```

**Response (Error - 500):**
```json
{
  "success": false,
  "error": "Internal server error",
  "message": "Error details"
}
```

### Örnek Kullanım

```javascript
const response = await fetch('/api/selected-ids', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    ids: [1, 5, 12, 34, 56]
  }),
});

const data = await response.json();
console.log(data);
```

## 📊 RFM Segmentasyonu Nedir?

RFM (Recency, Frequency, Monetary) analizi, müşterileri davranışlarına göre segmentlere ayıran bir yöntemdir:

- **Recency (R)**: Müşterinin son alışverişinden bu yana geçen süre
- **Frequency (F)**: Müşterinin toplam alışveriş sayısı
- **Monetary (M)**: Müşterinin toplam harcama miktarı

### Normalizasyon

Frequency ve Monetary değerleri, quantile (yüzdelik dilim) yöntemiyle 1-5 arası skorlara normalize edilir:

- **1**: En düşük %20 (0-20%)
- **2**: %20-40
- **3**: %40-60
- **4**: %60-80
- **5**: En yüksek %20 (80-100%)

Bu projede, X ekseni = Frequency Score, Y ekseni = Monetary Score olarak gösterilir.

## 🎨 Veri Formatı

`data/data.json` dosyası şu formatta veri içerir:

```json
[
  {
    "id": 1,
    "recency": 15,
    "frequency": 8,
    "monetary": 450.50
  },
  {
    "id": 2,
    "recency": 120,
    "frequency": 3,
    "monetary": 280.00
  }
]
```

- **id**: Müşteri ID'si (unique)
- **recency**: Son alışverişten bu yana geçen gün sayısı (0-365)
- **frequency**: Toplam alışveriş sayısı (1-50+)
- **monetary**: Toplam harcama miktarı (TL)

## 🧪 Test

### Development Mode
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run start
```

### Linting
```bash
npm run lint
```

## 📝 Notlar

- Bu proje bir case study için geliştirilmiştir
- Mock API kullanılmaktadır (gerçek veritabanı entegrasyonu yoktur)
- Veriler `data/data.json` dosyasından yüklenir
- Minimum 100 satırlık veri seti kullanılmaktadır

## 🤖 Yapay Zeka'dan Faydalandığım Kısımlar

Bu projede geliştirme sürecinde yapay zeka (AI) araçlarından faydalanılmıştır. AI desteği aşağıdaki alanlarda kullanılmıştır:

### 1. Case Açıklaması
- Task gereksinimlerinin detaylı analizi ve açıklanması
- RFM segmentasyonu konseptinin öğrenilmesi ve uygulanması

### 2. Kod Dokümantasyonu
- Fonksiyonlara detaylı JSDoc yorum satırlarının eklenmesi
- Kod açıklamaları ve teknik dokümantasyon
- Best practice önerileri ve kod yorumları

### 3. Sahte Veri Oluşturulması
- 100+ satırlık müşteri verisi üretilmesi
- Veri formatının belirlenmesi ve yapılandırılması
- Gerçekçi RFM verilerinin oluşturulması (`data/data.json`)

### 4. README Dokümantasyonu
- Proje dokümantasyonunun yapılandırılması
- Kullanım kılavuzunun hazırlanması
- API dokümantasyonu ve teknik detayların yazılması
- Kurulum adımları ve proje yapısının açıklanması

### 5. Arayüz Tasarımı Oluşturulması
- Daha iyi bir kullanıcı deneyimi için arayüz tasarımının kurgulanması

**Not**: Yapay zeka araçları, geliştiriciyi desteklemek ve rehberlik etmek amacıyla kullanılmıştır. Tüm kod ve kararlar geliştirici tarafından gözden geçirilmiş ve onaylanmıştır.

## 🤝 Katkıda Bulunma

Bu bir case study projesidir. Ancak önerileriniz için issue açabilirsiniz.

## 📄 Lisans

Bu proje eğitim/portfolio amaçlı geliştirilmiştir.

---

**Geliştirici**: Eyüp Ömer Odabaşı  
**Tarih**: Ocak 2026  
**Case**: RFM Segmentasyon Arayüzü
