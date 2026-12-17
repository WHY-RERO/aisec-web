<div align="center">

<img src="assets/logo.png" alt="AISEC" width="110">

# AISEC Web

### Product Landing Page

Landing page for the [AISEC](https://github.com/WHY-RERO/aisec) remote connection app.
A single-page, dependency-free static site explaining how to connect from an Android phone to a Windows PC at work.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

---

## ✨ Features

- ⚡ Fully static: no build step and no external libraries
- 📱 Mobile-first, responsive design
- 💬 WhatsApp contact buttons and an FAQ section
- 🧩 All contact and sales details in a single configuration object

## ⚙️ Configuration

Edit the `CONFIG` object at the top of `main.js`:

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

| Field | Description |
|---|---|
| `price` | Setup price shown on the page |
| `whatsappNumber` | Number with country code, no spaces |
| `whatsappMessage` | Pre-filled message for the WhatsApp button |
| `email` | The email line is hidden when left empty |

## 🚀 Running

Just open `index.html` in a browser, or serve it locally:

```bash
npx serve .
```

To publish, upload the folder to GitHub Pages, Netlify, Vercel or any static host.

## 📁 Project Structure

```
├── index.html     page structure
├── styles.css     styles
├── main.js        configuration and interactions
└── assets/        logo and favicon
```

## 📄 License

All rights reserved. This repository is published for viewing and portfolio purposes only. See [LICENSE](LICENSE) for details.

---

<div align="center">

**RERO** · Diyarbakır, Türkiye

[![GitHub](https://img.shields.io/badge/GitHub-WHY--RERO-181717?style=flat-square&logo=github)](https://github.com/WHY-RERO)
[![Web](https://img.shields.io/badge/Web-why--reronuzzz.com-0A66C2?style=flat-square&logo=googlechrome&logoColor=white)](https://why-reronuzzz.com)

</div>
