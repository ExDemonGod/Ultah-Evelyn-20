(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const music = $("#bgMusic");
  const musicToggle = $("#musicToggle");
  const TARGET_VOLUME = 0.6;

  /* ---------- 1. MUSIK LATAR ---------- */
  function fadeInVolume() {
    if (!music) return;
    music.volume = 0;
    music.play().then(() => {
      let v = 0;
      const timer = setInterval(() => {
        v = Math.min(TARGET_VOLUME, v + 0.05);
        music.volume = v;
        if (v >= TARGET_VOLUME) clearInterval(timer);
      }, 150);
      updateMusicIcon();
    }).catch(() => {});
  }

  function updateMusicIcon() {
    musicToggle.classList.toggle("playing", !music.paused);
  }

  function toggleMusic() {
    if (!music) return;
    if (music.paused) {
      music.play().catch(() => {});
    } else {
      music.pause();
    }
    updateMusicIcon();
  }

  // Coba autoplay langsung
  if (music) {
    music.volume = TARGET_VOLUME;
    music.play().then(updateMusicIcon).catch(() => {
      // Browser memblokir autoplay bersuara: tunggu sentuhan/klik pertama
      const unlock = () => {
        fadeInVolume();
        document.removeEventListener("pointerdown", unlock);
        document.removeEventListener("keydown", unlock);
      };
      document.addEventListener("pointerdown", unlock);
      document.addEventListener("keydown", unlock);
    });
  }
  musicToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMusic();
  });

  /* ---------- 2. DEKORASI: KELOPAK & HATI & SPARKLE ---------- */
  function spawnFallingItems() {
    const count = window.innerWidth < 600 ? 14 : 22;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      const isHeart = Math.random() < 0.35;
      el.className = isHeart ? "heart-particle" : "petal";
      if (isHeart) el.textContent = "♥";
      el.style.left = Math.random() * 100 + "vw";
      el.style.animationDuration = 9 + Math.random() * 10 + "s";
      el.style.animationDelay = -Math.random() * 15 + "s";
      document.body.appendChild(el);
    }
  }

  function spawnSparkles() {
    const sides = [0.04, 0.09, 0.14, 0.86, 0.91, 0.96];
    sides.forEach((x) => {
      const s = document.createElement("div");
      s.className = "sparkle";
      s.style.left = x * 100 + "vw";
      s.style.top = 15 + Math.random() * 70 + "vh";
      s.style.animationDelay = Math.random() * 3 + "s";
      document.body.appendChild(s);
    });
  }

  /* ---------- 3. KONFETI ---------- */
  function confettiBurst(count = 90) {
    const colors = ["#f5c6d3", "#c9967a", "#fbe3ea", "#f3a6bb", "#f7e1c8", "#ffffff"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti";
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.setProperty("--dx", (Math.random() - 0.5) * 200 + "px");
      piece.style.animationDuration = 2 + Math.random() * 2 + "s";
      piece.style.animationDelay = Math.random() * 0.4 + "s";
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 4500);
    }
  }

  /* ---------- 4. LAYAR PEMBUKA ---------- */
  $("#openBtn").addEventListener("click", () => {
    confettiBurst(60);
    $("#intro").classList.add("leaving");
    const main = $("#main");
    main.classList.remove("hidden");
    main.classList.add("fade-in");
    setTimeout(() => {
      $("#intro").style.display = "none";
      typeWriter();
    }, 700);
  });

  /* ---------- 5. EFEK MENGETIK ---------- */
  function typeText(el, text, speed) {
    return new Promise((resolve) => {
      el.classList.add("caret");
      let i = 0;
      const tick = () => {
        el.textContent = text.slice(0, i++);
        if (i <= text.length) {
          setTimeout(tick, speed);
        } else {
          el.classList.remove("caret");
          resolve();
        }
      };
      tick();
    });
  }

  function typeWriter() {
    typeText($("#typeTitle"), "Selamat Ulang Tahun, sayanggg❤️!", 80).then(() =>
      typeText($("#typeMsg"), "Semoga panjangg umurr, sehatt dan bahagia selaluuu❤️", 45)
    );
  }

  /* ---------- 6. SLIDER FOTO ---------- */
  const slides = $("#slides");
  const slideEls = $$(".slide");
  const dotsWrap = $("#dots");
  let current = 0;

  slideEls.forEach((_, i) => {
    const b = document.createElement("button");
    b.className = "dot" + (i === 0 ? " active" : "");
    b.setAttribute("aria-label", "Foto " + (i + 1));
    b.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(b);
  });

  function goTo(index) {
    current = (index + slideEls.length) % slideEls.length;
    slides.style.transform = `translateX(-${current * 100}%)`;
    $$(".dot").forEach((d, i) => d.classList.toggle("active", i === current));
  }

  $("#prevBtn").addEventListener("click", () => goTo(current - 1));
  $("#nextBtn").addEventListener("click", () => goTo(current + 1));

  // Swipe (sentuh & mouse)
  let startX = 0;
  let dragging = false;
  const sliderEl = $("#slider");
  sliderEl.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
    dragging = true;
  });
  sliderEl.addEventListener("pointerup", (e) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 40) goTo(dx < 0 ? current + 1 : current - 1);
  });
  sliderEl.addEventListener("pointerleave", () => (dragging = false));

  // Keyboard
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") goTo(current - 1);
    if (e.key === "ArrowRight") goTo(current + 1);
  });

  /* ---------- 7. KUTIPAN ACAK ---------- */
  const quotes = [
    "Karena kamu selalu menjadi penyemangat ku",
    "Karena kamu merupakan orang yg aku paling sayangiiii❤️",
    "Karena senyum dan suaramu membuat ku mleyotttt",
  ];
  let lastQuote = -1;
  $("#reasonBtn").addEventListener("click", () => {
    let idx;
    do {
      idx = Math.floor(Math.random() * quotes.length);
    } while (quotes.length > 1 && idx === lastQuote);
    lastQuote = idx;
    const q = $("#quote");
    q.style.animation = "none";
    void q.offsetWidth; // restart animasi fade-in
    q.style.animation = "";
    q.textContent = quotes[idx];
  });

  /* ---------- 8. KUE & LILIN ---------- */
  const cake = $("#cake");
  const cakeHTML = `
    <div class="cake-layer layer-top"></div>
    <div class="cake-layer layer-bottom"></div>
    <div class="candles">
      ${[0, 1, 2].map(() => `<button class="candle" aria-label="Padamkan lilin"><span class="flame"></span></button>`).join("")}
    </div>`;

  $("#cakeBtn").addEventListener("click", () => {
    $("#cakeBtn").classList.add("hidden");
    $("#cakeArea").classList.remove("hidden");
    cake.innerHTML = cakeHTML;
    // Lilin: klik untuk memadamkan
    cake.querySelectorAll(".candle").forEach((c) => {
      c.addEventListener("click", () => {
        if (c.classList.contains("out")) return;
        c.classList.add("out");
        const left = cake.querySelectorAll(".candle:not(.out)").length;
        if (left === 0) {
          confettiBurst(140);
          typeText($("#closing"), "Semoga tahun ini menjadi tahun yang menyenangkan buat kamuu", 40);
        }
      });
    });
  });

  /* ---------- 9. SALIN PESAN HADIAH ---------- */
  $("#copyBtn").addEventListener("click", async () => {
    const text = "Scan barcode DANA ini ya, sayang. Anggap jajan dari aku!";
    const note = $("#copyNote");
    try {
      await navigator.clipboard.writeText(text);
      note.textContent = "Pesan tersalin. Kamu bisa screenshot QR-nya juga ya.";
    } catch (err) {
      note.textContent = "Tidak bisa menyalin otomatis. Silakan screenshot QR di atas.";
    }
  });

  /* ---------- INIT ---------- */
  spawnFallingItems();
  spawnSparkles();
})();
