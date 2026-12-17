<div align="center">

<img src="assets/logo.png" alt="AISEC" width="110">

# AISEC Web

### Tanıtım ve Satış Sayfası

[AISEC](https://github.com/WHY-RERO/aisec) uzak bağlantı uygulamasının tanıtım sayfası.
Android telefondan iş yerindeki Windows bilgisayara bağlanmayı anlatan, tek sayfalık ve bağımlılıksız statik bir site.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

---

## ✨ Özellikler

- ⚡ Tamamen statik: derleme adımı ve harici kütüphane yok
- 📱 Mobil öncelikli, duyarlı tasarım
- 💬 WhatsApp iletişim butonları ve sık sorulan sorular bölümü
- 🧩 Tüm iletişim ve satış bilgileri tek bir yapılandırma nesnesinde

## ⚙️ Yapılandırma

`main.js` dosyasının başındaki `CONFIG` nesnesini düzenleyin:

```js
const CONFIG = {
  price: "199 TL",
  whatsappNumber: "905000000000",
  whatsappMessage: "Merhaba, ...",
  seller: "RERO",
  email: "",
  demoSeconds: 30,
};
```

| Alan | Açıklama |
|---|---|
| `price` | Sayfada gösterilen kurulum ücreti |
| `whatsappNumber` | Ülke koduyla, boşluksuz numara |
| `whatsappMessage` | WhatsApp butonunun hazır mesajı |
| `email` | Boş bırakılırsa e-posta satırı gizlenir |

## 🚀 Çalıştırma

`index.html` dosyasını tarayıcıda açmanız yeterli. Yerel sunucu ile:

```bash
npx serve .
```

Yayınlamak için klasörü GitHub Pages, Netlify, Vercel veya herhangi bir statik barındırmaya yükleyin.

## 📁 Proje Yapısı

```
├── index.html     sayfa yapısı
├── styles.css     tasarım
├── main.js        yapılandırma ve etkileşimler
└── assets/        logo ve favicon
```

## 📄 Lisans

Tüm hakları saklıdır. Bu depo yalnızca inceleme ve portfolyo amacıyla yayınlanmıştır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakın.

---

<div align="center">

**RERO** · Diyarbakır, Türkiye

[![GitHub](https://img.shields.io/badge/GitHub-WHY--RERO-181717?style=flat-square&logo=github)](https://github.com/WHY-RERO)
[![Web](https://img.shields.io/badge/Web-why--reronuzzz.com-0A66C2?style=flat-square&logo=googlechrome&logoColor=white)](https://why-reronuzzz.com)

</div>
