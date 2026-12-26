"use client";

import { useEffect, useRef } from "react";
import styles from "./Process.module.css";

/* ========================================
   CARA KERJA (di antara Portfolio dan Contact)
   - judul mengetik, sama seperti About dan Portfolio
   - tiga langkah di garis waktu yang terisi saat di-scroll: Design → Build → Ship
   - pita "Let's work together" sebagai jembatan ke Contact
======================================== */
const TEXT = {
  EN: {
    title: ["How I", "Work"],
    lead: "Design it. Build it. Ship it.",
    stepWord: "Step",
    steps: [
      {
        name: "Design",
        text: "I start by understanding the goal and the users, then turn it into wireframes and a clean interface in Figma before any code is written.",
        tools: "Figma",
      },
      {
        name: "Build",
        text: "I turn the design into a fast, responsive website, from the interface people use to the back end that runs behind it.",
        tools: "React · Next.js · Tailwind · Laravel",
      },
      {
        name: "Ship",
        text: "I connect the database, test every flow, and put the site online, then keep improving it after launch.",
        tools: "MySQL · Supabase · Git · GitHub",
      },
    ],
    band: "Let's work together",
    bandSmall: ["Available for work", "Fullstack Developer", "UI/UX Designer"],
  },
  ID: {
    title: ["Cara", "Kerja"],
    lead: "Rancang. Bangun. Rilis.",
    stepWord: "Langkah",
    steps: [
      {
        name: "Desain",
        text: "Saya mulai dengan memahami tujuan dan penggunanya, lalu menuangkannya ke wireframe dan tampilan yang rapi di Figma sebelum menulis kode.",
        tools: "Figma",
      },
      {
        name: "Bangun",
        text: "Saya mengubah desain menjadi website yang cepat dan responsif, dari tampilan yang dipakai pengguna sampai back end di baliknya.",
        tools: "React · Next.js · Tailwind · Laravel",
      },
      {
        name: "Rilis",
        text: "Saya menghubungkan database, menguji setiap alur, lalu menayangkan website, dan terus memperbaikinya setelah rilis.",
        tools: "MySQL · Supabase · Git · GitHub",
      },
    ],
    band: "Mari bekerja sama",
    bandSmall: ["Siap bekerja", "Fullstack Developer", "UI/UX Designer"],
  },
};

const isCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* JUDUL MENGETIK (sama seperti PORTFOLIO SHOWCASE) */
const TYPE_SPEED = 120; // jeda antar huruf (ms)

function TypingTitle({ first, second }) {
  const titleRef = useRef(null);
  const caretRef = useRef(null);

  useEffect(() => {
    const title = titleRef.current;
    const caret = caretRef.current;
    const letters = [...title.querySelectorAll("i")];
    const calm = isCalm();
    let frame = 0;
    let begin = 0;
    let shown = 0;
    let spots = [];

    // tinggi kursor = tinggi huruf kapital, diukur dari font-nya
    function measure() {
      const look = getComputedStyle(letters[0]);
      const ctx = document.createElement("canvas").getContext("2d");
      ctx.font = `${look.fontWeight} ${look.fontSize} ${look.fontFamily}`;
      const m = ctx.measureText("H");
      caret.style.top = `${m.fontBoundingBoxAscent - m.actualBoundingBoxAscent}px`;
      caret.style.height = `${m.actualBoundingBoxAscent}px`;

      const box = title.getBoundingClientRect();
      spots = letters.map((letter) => {
        const r = letter.getBoundingClientRect();
        return { left: r.left - box.left, right: r.right - box.left, top: r.top - box.top };
      });
    }

    function moveCaret(index, atStart) {
      const spot = spots[index];
      caret.style.transform = `translate3d(${atStart ? spot.left : spot.right}px, ${spot.top}px, 0)`;
    }

    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      shown = 0;
      letters.forEach((letter) => letter.classList.remove(styles.on));
      caret.className = styles.caret;
    }

    function tick(now) {
      if (!begin) begin = now;
      const next = Math.min(letters.length, Math.floor((now - begin) / TYPE_SPEED) + 1);
      if (next > shown) {
        for (let i = shown; i < next; i++) letters[i].classList.add(styles.on);
        shown = next;
        moveCaret(shown - 1, false);
      }
      if (shown < letters.length) frame = requestAnimationFrame(tick);
      else caret.classList.add(styles.caretFinish);
    }

    function start() {
      if (frame || shown) return;
      measure();
      caret.classList.add(styles.caretShow);
      if (calm) {
        letters.forEach((letter) => letter.classList.add(styles.on));
        shown = letters.length;
        moveCaret(shown - 1, false);
        return;
      }
      begin = 0;
      moveCaret(0, true);
      frame = requestAnimationFrame(tick);
    }

    function resize() {
      if (!shown) return;
      measure();
      moveCaret(shown - 1, false);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.6) start();
        else if (!entry.isIntersecting) clear();
      },
      { threshold: [0, 0.6] }
    );
    observer.observe(title);
    window.addEventListener("resize", resize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      clear();
    };
  }, [first, second]);

  const split = (text) => [...text].map((letter, i) => <i key={i}>{letter}</i>);

  return (
    <h2 ref={titleRef} className={styles.title} aria-label={`${first} ${second}`}>
      {split(`${first} `)}
      <span key={second}>{split(second)}</span>
      <b ref={caretRef} className={styles.caret} />
    </h2>
  );
}

/* PITA "LET'S WORK TOGETHER": berjalan pelan, melambat saat di-scroll */
const BAND_LOOP = 16; // detik per selebar layar, sama dengan PORTFOLIO di Home dan pita nama
const BAND_SLOW = 0.25;

function Band({ t }) {
  const bandRef = useRef(null);
  const bigRef = useRef(null);
  const smallRef = useRef(null);

  useEffect(() => {
    const band = bandRef.current;
    const big = bigRef.current;
    const small = smallRef.current;
    let x = 0;
    let rate = 1;
    let goal = 1;
    let last = 0;
    let frame = 0;
    let timer = 0;
    let widthBig = 0;
    let widthSmall = 0;

    // isi tiap baris ditulis dua kali, jadi cukup bergeser setengahnya lalu mengulang
    function measure() {
      widthBig = big.scrollWidth / 2;
      widthSmall = small.scrollWidth / 2;
    }

    function draw() {
      big.style.transform = `translate3d(${-(x % widthBig)}px, 0, 0)`;
      small.style.transform = `translate3d(${(x * 0.6) % widthSmall - widthSmall}px, 0, 0)`;
    }

    function tick(now) {
      const time = Math.min(0.05, (now - last) / 1000);
      last = now;
      rate += (goal - rate) * Math.min(1, time * 6);
      x += (window.innerWidth / BAND_LOOP) * rate * time;
      draw();
      frame = requestAnimationFrame(tick);
    }

    function run() {
      if (isCalm() || frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function handleScroll() {
      goal = BAND_SLOW;
      clearTimeout(timer);
      timer = setTimeout(() => (goal = 1), 180);
    }

    function refresh() {
      measure();
      draw();
    }

    const watch = new IntersectionObserver(([entry]) =>
      entry.isIntersecting ? run() : stop()
    );

    document.fonts.ready.then(refresh);
    refresh();
    watch.observe(band);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", refresh);

    return () => {
      stop();
      clearTimeout(timer);
      watch.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", refresh);
    };
  }, [t]);

  const repeat = (items, times) => {
    const once = Array.from({ length: times }, () => items).flat();
    return [...once, ...once].map((text, i) => <span key={i}>{text}</span>);
  };

  return (
    <div className={styles.band} ref={bandRef}>
      <div className={styles.bandMask} aria-hidden="true">
        <div className={styles.bandBig} ref={bigRef}>
          {repeat([t.band], 4)}
        </div>
      </div>
      <div className={styles.bandMask} aria-hidden="true">
        <div className={styles.bandSmall} ref={smallRef}>
          {repeat(t.bandSmall, 5)}
        </div>
      </div>
    </div>
  );
}

export default function Process({ language = "EN" }) {
  const t = TEXT[language] || TEXT.EN;
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const stickyRef = useRef(null);
  const stepsRef = useRef(null);

  // GARIS WAKTU: terisi mengikuti scroll, langkah menyala saat garis sampai di titiknya
  // laptop: section berhenti (menempel) sampai DESIGN → SHIP selesai, baru lanjut ke bawah
  // HP: garis tegak, terisi mengikuti bagian yang sedang dibaca
  useEffect(() => {
    const steps = stepsRef.current;
    const items = [...steps.children];
    let frame = 0;

    function update() {
      frame = 0;
      const box = steps.getBoundingClientRect();
      const vh = window.innerHeight;
      const tall = getComputedStyle(steps).gridTemplateColumns.split(" ").length === 1; // HP: garis tegak
      const pin = pinRef.current.getBoundingClientRect();
      const pinned = pin.height > vh + 10; // jarak menempel hanya ada di laptop

      let p;
      if (isCalm()) p = 1;
      else if (pinned) p = -pin.top / ((pin.height - vh) * 0.85); // penuh sedikit sebelum lepas
      else if (tall) p = (vh * 0.7 - box.top) / box.height; // mengikuti titik baca di 70% layar
      else p = (vh * 0.85 - box.top) / (vh * 0.45);
      p = Math.min(1, Math.max(0, p));

      steps.style.setProperty("--p", p.toFixed(4));

      // sisa ruang kosong di bawah langkah saat menempel (isi berada di tengah layar),
      // dipakai CSS supaya jarak ke pita LET'S WORK TOGETHER selalu sama di semua tinggi layar
      // diukur dari ukuran asli (tidak ikut berubah oleh efek geser), hanya diperbarui saat berubah
      const sticky = stickyRef.current;
      const rest = pinned
        ? Math.max(0, sticky.clientHeight - (steps.offsetTop + steps.offsetHeight))
        : 0;
      const value = `${Math.round(rest)}px`;
      if (sectionRef.current.style.getPropertyValue("--rest") !== value) {
        sectionRef.current.style.setProperty("--rest", value);
      }
      const length = tall ? box.height : box.width;
      items.forEach((item) => {
        const at = tall ? item.offsetTop : item.offsetLeft;
        item.classList.toggle(styles.on, p * length >= at + 2);
      });
    }

    function handle() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", handle, { passive: true });
    window.addEventListener("resize", handle);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handle);
      window.removeEventListener("resize", handle);
    };
  }, []);

  return (
    <section id="process" className={styles.process} ref={sectionRef}>
      {/* bagian yang menempel di layar selama garis waktu terisi */}
      <div className={styles.pin} ref={pinRef}>
        <div className={styles.sticky} ref={stickyRef}>
          <div className={styles.head}>
            <TypingTitle first={t.title[0]} second={t.title[1]} />
            <p className={styles.lead}>{t.lead}</p>
          </div>

          <ol className={styles.steps} ref={stepsRef}>
            {t.steps.map((step, i) => (
              <li key={i}>
                <span className={styles.dot} aria-hidden="true" />
                <span className={styles.num}>
                  {t.stepWord} {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
                <small>{step.tools}</small>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <Band t={t} />
    </section>
  );
}