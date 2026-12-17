const CONFIG = {
  price: "199 TL",
  whatsappNumber: "905000000000",
  whatsappMessage:
    "Merhaba, AISEC’in Android telefondan Windows bilgisayara nasıl bağlandığını görmek istiyorum. Ücretsiz demo için ne zaman görüşebiliriz?",
  seller: "RERO",
  email: "",
  demoSeconds: 30,
};

(() => {
  "use strict";

  document.querySelectorAll(".js-price").forEach((el) => (el.textContent = CONFIG.price));
  document.querySelectorAll(".js-seller").forEach((el) => (el.textContent = CONFIG.seller));
  document.querySelectorAll(".js-demo-seconds").forEach((el) => (el.textContent = CONFIG.demoSeconds));

  const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
  document.querySelectorAll(".js-wa").forEach((a) => (a.href = waUrl));

  const n = CONFIG.whatsappNumber;
  const pretty = n.startsWith("90") && n.length === 12
    ? `+90 ${n.slice(2, 5)} ${n.slice(5, 8)} ${n.slice(8, 10)} ${n.slice(10)}`
    : `+${n}`;
  document.querySelectorAll(".js-phone").forEach((el) => (el.textContent = pretty));

  if (CONFIG.email) {
    const row = document.querySelector(".js-email-row");
    const link = document.querySelector(".js-email");
    link.href = `mailto:${CONFIG.email}`;
    link.textContent = CONFIG.email;
    row.hidden = false;
  }

  const topbar = document.querySelector(".topbar");
  const onScroll = () => topbar.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const player = document.querySelector(".player");
  if (!player) return;

  const stage = player.querySelector(".player__stage");
  const cover = player.querySelector(".player__cover");
  const coverText = cover.querySelector(".player__cover-text");
  const coverHtml = coverText.innerHTML;
  const chapters = [...player.querySelectorAll(".chapters button")];
  const bars = [...player.querySelectorAll(".player__bars i")];
  const capN = player.querySelector(".caption__n");
  const capT = player.querySelector(".caption__t");
  const caption = player.querySelector(".caption");
  const captions = chapters.map((b) => b.textContent.replace(/^\d+/, "").trim());

  const total = CONFIG.demoSeconds * 1000;
  const seg = total / chapters.length;

  const timeline = [
    [0, { step: 0, hl: 0, toast: 0, phone: 0, tapgo: 0, connecting: 0, connected: 0, remote: 0, pinch: 0, zoom: 0, callout: 0, tapkill: 0, dialog: 0, tapok: 0, closed: 0 }],
    [0.15, { hl: 1 }],
    [0.4, { toast: 1 }],
    [1.0, { step: 1, phone: 1, toast: 0 }],
    [1.28, { tapgo: 1 }],
    [1.36, { connecting: 1 }],
    [1.62, { connected: 1 }],
    [1.8, { remote: 1, connecting: 0, tapgo: 0 }],
    [2.0, { step: 2 }],
    [2.1, { pinch: 1 }],
    [2.2, { zoom: 1 }],
    [2.42, { callout: 1, pinch: 0 }],
    [3.0, { step: 3, callout: 0, zoom: 0 }],
    [3.16, { tapkill: 1 }],
    [3.24, { dialog: 1 }],
    [3.5, { tapok: 1 }],
    [3.6, { dialog: 0, closed: 1, connected: 0, tapkill: 0 }],
  ];

  function stateAt(ms) {
    const s = {};
    for (const [t, patch] of timeline) if (t * seg <= ms) Object.assign(s, patch);
    return s;
  }

  let applied = "";
  let shownStep = -1;
  function render(ms, withCaption) {
    const s = stateAt(ms);
    const key = JSON.stringify(s);
    if (key !== applied) {
      applied = key;
      stage.dataset.step = s.step;
      for (const [k, v] of Object.entries(s)) if (k !== "step") stage.classList.toggle(`is-${k}`, !!v);
    }
    if (withCaption && s.step !== shownStep) {
      shownStep = s.step;
      capN.textContent = `${s.step + 1}/${chapters.length}`;
      capT.textContent = captions[s.step];
      caption.classList.remove("is-new");
      void caption.offsetWidth;
      caption.classList.add("is-new");
      chapters.forEach((b, k) => {
        b.classList.toggle("is-active", k === s.step);
        if (k === s.step) b.setAttribute("aria-current", "step");
        else b.removeAttribute("aria-current");
      });
    }
    bars.forEach((bar, i) => (bar.style.width = `${Math.min(1, Math.max(0, (ms - i * seg) / seg)) * 100}%`));
  }

  let elapsed = 0;
  let last = 0;
  let raf = 0;

  function tick(now) {
    elapsed += now - last;
    last = now;
    if (elapsed >= total) {
      render(total, true);
      player.dataset.state = "ended";
      coverText.textContent = "Tekrar izle";
      cover.setAttribute("aria-label", "Gösterimi tekrar oynat");
      return;
    }
    render(elapsed, true);
    raf = requestAnimationFrame(tick);
  }

  function play(from) {
    if (from !== undefined) elapsed = from;
    else if (player.dataset.state === "ended" || player.dataset.state === "idle") elapsed = 0;
    if (from !== undefined || elapsed === 0) { applied = ""; shownStep = -1; }
    coverText.innerHTML = coverHtml;
    player.dataset.state = "playing";
    cover.setAttribute("aria-label", "Gösterimi duraklat");
    last = performance.now();
    cancelAnimationFrame(raf);
    render(elapsed, true);
    raf = requestAnimationFrame(tick);
  }

  function pause() {
    cancelAnimationFrame(raf);
    player.dataset.state = "paused";
    cover.setAttribute("aria-label", "Gösterime devam et");
  }

  cover.addEventListener("click", (e) => {
    e.stopPropagation();
    play();
  });
  stage.addEventListener("click", () => {
    if (player.dataset.state === "playing") pause();
  });
  chapters.forEach((b, i) => b.addEventListener("click", () => play(i * seg + 1)));

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && player.dataset.state === "playing") pause();
    }, { threshold: 0.25 }).observe(stage);
  }

  render(seg * 2.6, false);
  bars.forEach((bar) => (bar.style.width = "0"));
})();

