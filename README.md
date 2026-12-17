# AISEC Web

[AISEC](https://github.com/WHY-RERO) uzak bağlantı uygulamasının tanıtım ve satış sayfası. Android telefondan iş yerindeki Windows bilgisayara bağlanmayı anlatan, tek sayfalık, bağımlılıksız statik bir site.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)

## Özellikler

- Tamamen statik: derleme adımı ve harici kütüphane yok
- Mobil öncelikli, duyarlı tasarım
- WhatsApp ile iletişim butonları ve sık sorulan sorular bölümü
- Tüm iletişim ve satış bilgileri tek bir yapılandırma nesnesinde

## Yapılandırma

`main.js` dosyasının başındaki `CONFIG` nesnesini düzenleyin:

```js
const CONFIG = {
  price: "199 TL",                 // sayfada gösterilen kurulum ücreti
  whatsappNumber: "905000000000",  // ülke koduyla, boşluksuz
  whatsappMessage: "Merhaba, ...", // WhatsApp butonunun hazır mesajı
  seller: "RERO",
  email: "",                       // boş bırakılırsa e-posta satırı gizlenir
  demoSeconds: 30,
};
```

## Çalıştırma

`index.html` dosyasını tarayıcıda açmanız yeterli. Yerel sunucu ile:

```bash
npx serve .
# veya
python -m http.server 8080
```

Yayınlamak için klasörü GitHub Pages, Netlify, Vercel veya herhangi bir statik barındırmaya yükleyin.

## Dosyalar

```
index.html     sayfa yapısı
styles.css     tasarım
main.js        yapılandırma ve etkileşimler
assets/        logo ve favicon
```

## Geliştirici

**RERO** · Diyarbakır, Türkiye
GitHub: [@WHY-RERO](https://github.com/WHY-RERO) · Web: [why-reronuzzz.com](https://why-reronuzzz.com)
