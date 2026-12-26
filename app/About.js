"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./About.module.css";

// TEKS BAGIAN ABOUT (ubah di sini)
const TEXT = {
  EN: {
    title: ["About", "Me"],
    tagline: "One person, design to database.",
    body: "Hi, I'm Mochammad Tegar Efendi Bachtiar, a Fullstack Developer and UI/UX Designer focused on clean, modern, user-centered digital experiences. I handle the whole process, from design in Figma to the interface, back end, and database, with performance in mind, while always learning the latest technology and design trends.",
    historyTitle: "Experience & Education",
    history: [
      {
        role: "Fullstack Developer Intern",
        place: "CV Almathbaah Publisher",
        date: "Sep 2026 – Jan 2027",
      },
      {
        role: "IT Division Intern",
        place: "PT Silga Perkasa",
        date: "Feb 2026 – Jun 2026",
      },
      {
        role: "S1 Informatics Engineering",
        place: "Nusa Putra University",
        date: "2023 – Present",
      },
    ],
    cv: "DOWNLOAD CV",
    card: "ID card of Mochammad Tegar, Fullstack Developer",
  },
  ID: {
    title: ["Tentang", "Saya"],
    tagline: "Satu orang, desain sampai database.",
    body: "Halo, saya Mochammad Tegar Efendi Bachtiar, Fullstack Developer dan UI/UX Designer yang fokus membuat pengalaman digital yang bersih, modern, dan nyaman dipakai. Saya mengerjakan semuanya dari desain di Figma, tampilan, sistem back end, sampai database, dengan mengutamakan performa, dan terus belajar teknologi serta tren desain terbaru.",
    historyTitle: "Pengalaman & Pendidikan",
    history: [
      {
        role: "Magang Fullstack Developer",
        place: "CV Almathbaah Publisher",
        date: "Sep 2026 – Jan 2027",
      },
      {
        role: "Magang Divisi IT",
        place: "PT Silga Perkasa",
        date: "Feb 2026 – Jun 2026",
      },
      {
        role: "S1 Teknik Informatika",
        place: "Universitas Nusa Putra",
        date: "2023 – Sekarang",
      },
    ],
    cv: "UNDUH CV",
    card: "Kartu ID Mochammad Tegar, Fullstack Developer",
  },
};

// Lebar garis barcode (hiasan): [posisi, tebal]
const BARS = [
  [0, 2], [4, 1], [6, 3], [11, 1], [14, 1], [16, 2], [20, 3], [24, 1],
  [27, 2], [30, 1], [33, 3], [38, 1], [40, 1], [43, 2], [47, 1], [49, 3],
  [54, 2], [57, 1], [60, 1], [62, 3], [67, 2], [70, 1], [73, 1], [75, 2],
  [79, 3], [83, 1], [86, 2], [90, 1], [92, 3], [97, 1],
];

// Tulisan di tali, diulang sepanjang tali
const STRAP_TEXT = "MTEGAR / ".repeat(10);

// EFEK MENGETIK JUDUL
const SPEED = 125; // jeda antar huruf (ms), makin besar makin pelan
const LINE_PAUSE = 0; // jeda sebelum mengetik baris kedua (ms)
const REPEAT = true; // true = mengetik lagi tiap kali kembali ke About

// JUDUL DENGAN EFEK MENGETIK
function TypingTitle({ lines }) {
  const titleRef = useRef(null);
  const caretRef = useRef(null);
  const [first, second] = lines;

  // Gerakan diatur langsung ke elemen mengikuti layar (requestAnimationFrame),
  // jadi React tidak perlu menggambar ulang di setiap huruf.
  useEffect(() => {
    const title = titleRef.current;
    const caret = caretRef.current;
    const letters = [...title.querySelectorAll("i")];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    let begin = 0;
    let shown = 0;
    let spots = [];

    // posisi kursor dihitung sekali di awal, bukan di setiap huruf
    function measure() {
      const box = title.getBoundingClientRect();
      spots = letters.map((letter) => {
        const r = letter.getBoundingClientRect();
        return { left: r.left - box.left, right: r.right - box.left, top: r.top - box.top };
      });
    }

    function moveCaret(index, atStart) {
      const spot = spots[index];
      const x = atStart ? spot.left : spot.right;
      caret.style.transform = `translate3d(${x}px, ${spot.top}px, 0)`;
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

      const time = now - begin;
      const firstEnd = first.length * SPEED;
      const target =
        time < firstEnd + LINE_PAUSE
          ? Math.min(first.length, Math.floor(time / SPEED))
          : first.length + Math.floor((time - firstEnd - LINE_PAUSE) / SPEED) + 1;
      const next = Math.min(letters.length, target);

      if (next > shown) {
        for (let i = shown; i < next; i++) letters[i].classList.add(styles.on);

        // pindah baris: kursor langsung lompat, tidak meluncur menyilang
        const newLine = shown <= first.length && next > first.length;
        caret.classList.toggle(styles.jump, newLine);
        shown = next;
        moveCaret(shown - 1, false);
      }

      if (shown < letters.length) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        caret.classList.add(styles.finish);
      }
    }

    function start() {
      if (frame || shown) return;

      if (calm) {
        letters.forEach((letter) => letter.classList.add(styles.on));
        shown = letters.length;
        measure();
        moveCaret(shown - 1, false);
        caret.classList.add(styles.show);
        return;
      }

      measure();
      begin = 0;
      moveCaret(0, true);
      caret.classList.add(styles.show);
      frame = requestAnimationFrame(tick);
    }

    // ukuran layar berubah: kursor tetap menempel di huruf terakhir
    function resize() {
      if (!shown) return;
      measure();
      moveCaret(shown - 1, false);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.6) start();
        else if (!entry.isIntersecting && REPEAT) clear();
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

  const split = (text) =>
    [...text].map((letter, index) => <i key={index}>{letter}</i>);

  return (
    <h2 ref={titleRef} className={styles.title} aria-label={`${first} ${second}`}>
      {split(`${first} `)}
      <span key={second}>{split(second)}</span>
      <b ref={caretRef} className={styles.caret} />
    </h2>
  );
}

// ANIMASI MASUK: paragraf, alat, dan riwayat muncul berurutan
const STAGGER = 110; // jeda antar bagian (ms), makin besar makin pelan

function useReveal(sectionRef) {
  useEffect(() => {
    const section = sectionRef.current;
    const items = [...section.querySelectorAll("[data-reveal]")];
    let next = 0; // kapan bagian berikutnya boleh mulai

    // tiap bagian muncul saat terlihat di layar
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting || target.classList.contains(styles.in)) return;

          const now = performance.now();
          next = Math.max(next, now);
          target.style.setProperty("--wait", `${Math.round(next - now)}ms`);
          target.classList.add(styles.in);
          next += STAGGER;
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );

    // keluar dari About: disiapkan lagi untuk kunjungan berikutnya
    const leave = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        items.forEach((item) => reveal.observe(item));
      } else {
        reveal.disconnect();
        if (REPEAT) items.forEach((item) => item.classList.remove(styles.in));
      }
    }, { rootMargin: "-2px" });

    leave.observe(section);

    return () => {
      reveal.disconnect();
      leave.disconnect();
    };
  }, [sectionRef]);
}

/* ========================================
   PITA TULISAN BERJALAN (di antara Home dan About)
   - baris atas ke kiri, baris bawah ke kanan
   - melambat saat halaman di-scroll, lalu kembali normal
======================================== */
const BAND_TOP = ["Hi I'm Tegar"];
const BAND_BOTTOM = ["Fullstack Developer", "UI/UX Designer"];
// kecepatan mengikuti tulisan PORTFOLIO di Home:
// di sana satu putaran (selebar layar) butuh 16 detik
const BAND_LOOP = 16; // detik per selebar layar, samakan dengan bigMarquee di page.module.css
const BAND_SLOW = 0.25; // saat di-scroll, kecepatan tinggal 25%

function NameBand() {
  const bandRef = useRef(null);
  const topRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    const band = bandRef.current;
    const top = topRef.current;
    const bottom = bottomRef.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let x = 0;
    let rate = 1;
    let goal = 1;
    let last = 0;
    let frame = 0;
    let timer = 0;
    let widthTop = 0;
    let widthBottom = 0;

    // isi tiap baris ditulis dua kali, jadi cukup bergeser setengahnya lalu mengulang
    function measure() {
      widthTop = top.scrollWidth / 2;
      widthBottom = bottom.scrollWidth / 2;
    }

    function draw() {
      top.style.transform = `translate3d(${-(x % widthTop)}px, 0, 0)`;
      bottom.style.transform = `translate3d(${(x % widthBottom) - widthBottom}px, 0, 0)`;
    }

    function tick(now) {
      const time = Math.min(0.05, (now - last) / 1000);
      last = now;
      rate += (goal - rate) * Math.min(1, time * 6); // berubah pelan, tidak tersentak
      x += (window.innerWidth / BAND_LOOP) * rate * time;
      draw();
      frame = requestAnimationFrame(tick);
    }

    function run() {
      if (calm || frame) return;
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

    // hanya bergerak saat terlihat, supaya tidak membebani
    const watch = new IntersectionObserver(([entry]) =>
      entry.isIntersecting ? run() : stop()
    );

    function refresh() {
      measure();
      draw();
    }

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
  }, []);

  const row = (items) => {
    const once = Array.from({ length: 8 }, () => items).flat();
    return [...once, ...once].map((text, index) => <span key={index}>{text}</span>);
  };

  return (
    <div className={styles.band} ref={bandRef} aria-hidden="true">
      <div className={styles.bandLine} ref={topRef}>
        {row(BAND_TOP)}
      </div>
      <div className={styles.bandLine} ref={bottomRef}>
        {row(BAND_BOTTOM)}
      </div>
    </div>
  );
}

export default function About({ language = "EN" }) {
  const t = TEXT[language] || TEXT.EN;

  const sectionRef = useRef(null);
  const anchorRef = useRef(null);
  const bodyRef = useRef(null);
  const spinRef = useRef(null);
  const strapRef = useRef(null);
  const clipRef = useRef(null);

  useReveal(sectionRef);

  // GERAKAN KARTU: tali, ayunan, putaran, dan tarikan
  useEffect(() => {
    const section = sectionRef.current;
    const body = bodyRef.current;
    const spin = spinRef.current;
    const strap = strapRef.current.querySelectorAll("[data-strap]");
    const ruler = strapRef.current.querySelector("[data-ruler]");
    const letters = [...strapRef.current.querySelectorAll("[data-letter]")];
    let places = []; // jarak tiap huruf dari ujung atas tali
    const metal = Object.fromEntries(
      [...clipRef.current.querySelectorAll("[data-part]")].map((el) => [el.dataset.part, el])
    );
    const shines = body.querySelectorAll("[data-shine]");
    const shades = body.querySelectorAll("[data-shade]");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const N = 10; // jumlah ruas tali
    const STEP = 1 / 120;
    const CARD_WIDTH = 264;

    let scale, cardScale, anchorX, anchorY, restLength, cardLength, length;
    const hook = strapRef.current.querySelector("[data-hook]");
    let points = []; // hitungan gerak
    let view = []; // posisi yang digambar
    let oldYaw = 0;
    let drawnYaw = null;
    let still = 0;
    let visible = false;
    let grab = null;
    let moved = 0;
    let yaw = 0;
    let yawSpeed = 0;
    let tilt = 0;
    let frame = 0;
    let last = 0;
    let rest = 0;

    // jarak antar huruf mengikuti font aslinya
    function measureLetters() {
      places = letters.map((el) => {
        const box = ruler.getSubStringLength(0, Number(el.dataset.letter) + 1);
        const own = ruler.getSubStringLength(Number(el.dataset.letter), 1);
        return 16 + box - own / 2;
      });
    }

    function measure() {
      const mobile = window.innerWidth <= 600;
      const box = anchorRef.current.getBoundingClientRect();
      const area = section.getBoundingClientRect();

      anchorX = box.left - area.left + box.width / 2;
      scale = mobile ? 0.8 : Math.min(1, window.innerHeight / 712, box.width / 300);
      cardScale = scale * (mobile ? 0.85 : 0.78); // kartu sedikit lebih kecil dari tali
      // titik gantung (pengait): di laptop turun ke bawah navbar supaya paku terlihat
      anchorY = (mobile ? 40 : 108) * scale; // di HP turun sedikit supaya paku tidak terpotong
      cardLength = 446 * cardScale;
      // sisa ruang dari kartu yang mengecil dipakai untuk tali
      // di laptop kartu turun 73px lagi, jadi talinya tetap panjang
      restLength =
        (mobile ? 7 : 13.5) * scale -
        (anchorY + 14) / N +
        (446 * scale - cardLength) / N +
        (mobile ? 24 : 73) * scale / N; // kartu ikut turun, jadi panjang tali tetap

      // pengait perak di ujung atas tali
      hook.setAttribute(
        "transform",
        `translate(${anchorX.toFixed(1)} ${anchorY.toFixed(1)}) scale(${scale.toFixed(3)})`
      );
    }

    // Posisi awal: kartu jatuh dari samping
    function reset() {
      measure();
      length = restLength;
      grab = null;
      points = [];

      const dx = calm ? 0 : 0.8;
      const dy = calm ? 1 : 0.5;

      for (let i = 0; i <= N; i++) {
        points.push({ x: anchorX + i * length * dx, y: anchorY + i * length * dy });
      }

      const end = points[N];
      points.push({ x: end.x + cardLength * dx, y: end.y + cardLength * dy });
      points.forEach((p) => {
        p.px = p.x;
        p.py = p.y;
      });

      yaw = calm ? 0 : -2.4;
      yawSpeed = calm ? 0 : 5;
      tilt = 0;
      oldYaw = yaw;
      still = 0;
    }

    function step() {
      const gravity = 2500 * STEP * STEP;
      oldYaw = yaw;

      // tali melar saat ditarik, lalu kembali memendek
      if (grab) {
        const reach = Math.hypot(grab.x - anchorX, grab.y - anchorY);
        length = Math.max(restLength, (reach - cardLength * grab.t) / N);
      } else {
        length += (restLength - length) * (1 - Math.exp(-STEP * 9));
      }

      // makin pelan makin cepat tenang, jadi tidak bergetar lama saat hampir diam
      const tail = points[N + 1];
      const pace = Math.hypot(tail.x - tail.px, tail.y - tail.py) / STEP;
      const calming = grab ? 0 : Math.max(0, 1 - pace / 45);
      const drag =
        length > restLength * 1.05 && !grab ? 0.975 : 0.9935 - calming * 0.008;

      for (let i = 1; i < points.length; i++) {
        const p = points[i];
        const vx = (p.x - p.px) * drag;
        const vy = (p.y - p.py) * drag;

        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + gravity;
      }

      for (let k = 0; k < 40; k++) {
        points[0].x = anchorX;
        points[0].y = anchorY;

        for (let i = 0; i <= N; i++) {
          const a = points[i];
          const b = points[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1;
          const wa = i === 0 ? 0 : i === N ? 0.85 : 0.5;
          const e = (d - (i === N ? cardLength : length)) / d;

          a.x += dx * e * wa;
          a.y += dy * e * wa;
          b.x -= dx * e * (1 - wa);
          b.y -= dy * e * (1 - wa);
        }

        if (grab) {
          const a = points[N];
          const b = points[N + 1];
          const dx = (grab.x - a.x - (b.x - a.x) * grab.t) * 0.5;
          const dy = (grab.y - a.y - (b.y - a.y) * grab.t) * 0.5;

          a.x += dx;
          a.y += dy;
          b.x += dx;
          b.y += dy;
        }
      }

      const tip = points[N + 1];
      const speedX = (tip.x - tip.px) / STEP;
      const speedY = (tip.y - tip.py) / STEP;

      yawSpeed +=
        (-9 * Math.sin(yaw) -
          (grab ? 3.2 : 0.85 + 2.4 * Math.max(0, 1 - Math.abs(yawSpeed) / 0.8) * (Math.cos(yaw) > 0.9 ? 1 : 0)) * yawSpeed +
          (calm ? 0 : speedX * (grab ? 0.012 : 0.0035))) *
        STEP;
      yaw += yawSpeed * STEP;
      tilt += (speedY * -0.012 - tilt) * STEP * 8;

      const quiet =
        !grab &&
        Math.hypot(speedX, speedY) < 1.5 &&
        Math.abs(yawSpeed) < 0.02 &&
        Math.abs(Math.sin(yaw)) < 0.02;
      still = quiet ? still + 1 : 0;
    }

    function draw(mix = 1) {
      // posisi dihaluskan di antara dua hitungan, agar rata di semua layar
      view = points.map((p) => ({
        x: p.px + (p.x - p.px) * mix,
        y: p.py + (p.y - p.py) * mix,
      }));
      const turn = oldYaw + (yaw - oldYaw) * mix;

      const a = view[N];
      const b = view[N + 1];
      const angle = Math.atan2(b.y - a.y, b.x - a.x) - Math.PI / 2;
      const lean = Math.max(-14, Math.min(14, tilt));

      body.style.transform = `translate(${a.x - CARD_WIDTH / 2}px, ${a.y}px) rotate(${angle}rad) scale(${cardScale})`;
      body.style.visibility = "visible";
      spin.style.transform = `rotateX(${lean}deg) rotateY(${turn}rad)`;

      const shine = 50 + ((((turn + angle * 1.6) / Math.PI) * 70) % 200);
      const shade = (1 - Math.abs(Math.cos(turn))) * 0.6;

      shines.forEach((el) => (el.style.backgroundPosition = `${shine}% 0`));
      shades.forEach((el) => (el.style.opacity = shade));

      drawStrap(a, turn);

      // besi hanya digambar ulang kalau memang berputar
      if (drawnYaw === null || Math.abs(turn - drawnYaw) > 0.004) {
        drawnYaw = turn;
        drawMetal(turn);
      }
    }

    // Tali: pita yang ujung bawahnya ikut terpelintir saat kartu berputar
    function drawStrap(end, yaw) {
      const line = [[view[0].x, view[0].y]];
      let [x, y] = line[0];

      for (let i = 1; i < N; i++) {
        const p = view[i];
        const q = view[i + 1];
        const ex = (p.x + q.x) / 2;
        const ey = (p.y + q.y) / 2;

        for (let t = 0.25; t <= 1; t += 0.25) {
          const u = 1 - t;
          line.push([
            u * u * x + 2 * u * t * p.x + t * t * ex,
            u * u * y + 2 * u * t * p.y + t * t * ey,
          ]);
        }
        x = ex;
        y = ey;
      }
      line.push([end.x, end.y]);

      const width = 26 * scale * Math.max(0.6, Math.sqrt(restLength / length));
      const turn = Math.max(0.3, Math.abs(Math.cos(yaw)));
      const twist = 105 * scale; // panjang bagian yang terpelintir
      const left = [];
      const right = [];
      const widths = [];
      let far = 0;

      for (let i = line.length - 1; i >= 0; i--) {
        const p = line[i];
        const before = line[Math.max(0, i - 1)];
        const after = line[Math.min(line.length - 1, i + 1)];
        const dx = after[0] - before[0];
        const dy = after[1] - before[1];
        const d = Math.hypot(dx, dy) || 1;

        if (i < line.length - 1) far += Math.hypot(after[0] - p[0], after[1] - p[1]);
        const k = Math.min(1, far / twist);
        widths[i] = turn + (1 - turn) * k * k * (3 - 2 * k);
        const half = (width / 2) * widths[i];

        left.push(`${(p[0] - (dy / d) * half).toFixed(2)} ${(p[1] + (dx / d) * half).toFixed(2)}`);
        right.unshift(`${(p[0] + (dy / d) * half).toFixed(2)} ${(p[1] - (dx / d) * half).toFixed(2)}`);
      }

      const shape = `M${left.join("L")}L${right.join("L")}Z`;
      strap.forEach((path) => path.setAttribute("d", shape));

      // tiap huruf menempel di tali: ikut miring dan ikut menyempit
      let n = 0;
      let from = 0;
      for (let i = 1; i < line.length; i++) {
        const [ax, ay] = line[i - 1];
        const [bx, by] = line[i];
        const d = Math.hypot(bx - ax, by - ay) || 1;
        const angle = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;

        while (n < places.length && places[n] <= from + d) {
          const t = (places[n] - from) / d;
          const w = widths[i - 1] + (widths[i] - widths[i - 1]) * t;
          const el = letters[n];

          el.setAttribute(
            "transform",
            `translate(${(ax + (bx - ax) * t).toFixed(2)} ${(ay + (by - ay) * t).toFixed(2)}) rotate(${angle.toFixed(2)}) scale(1 ${w.toFixed(3)})`
          );
          el.setAttribute("opacity", Math.min(1, 0.25 + w * 0.75).toFixed(2));
          n++;
        }
        from += d;
      }
      for (; n < letters.length; n++) letters[n].setAttribute("opacity", "0");
    }

    // Kait logam: bentuknya dihitung dari sudut putar kartu
    function drawMetal(yaw) {
      const c = Math.cos(yaw);
      const s = Math.sin(yaw);
      const at = (x) => (22 + (x - 22) * c).toFixed(2);
      const bar = (el, x, w) => {
        el.setAttribute("x", x.toFixed(2));
        el.setAttribute("width", Math.max(0, w).toFixed(2));
      };

      // penjepit: balok setebal 11, terlihat sisi depan dan sampingnya
      const face = 16 * Math.abs(c);
      const all = face + 5.5 * Math.abs(s);
      const middle = 22 + 5.5 * s * Math.sign(c || 1);
      bar(metal.side, 22 - all, all * 2);
      bar(metal.face, middle - face, face * 2);
      bar(metal.groove1, middle - face * 0.75, face * 1.5);
      bar(metal.groove2, middle - face * 0.75, face * 1.5);

      // cincin: satu sisi di depan kartu, masuk ke lubang, sisi lain di belakang
      const left = `M${at(22)} 26C${at(14)} 26 ${at(11)} 32 ${at(11)} 39V58C${at(11)} 65 ${at(15)} 70 ${at(22)} 70`;
      const right = `M${at(33)} 39V58C${at(33)} 65 ${at(29)} 70 ${at(22)} 70`;
      const front = c >= 0 ? left : right;
      const rear = c >= 0 ? right : left;

      metal.front.setAttribute("d", front);
      metal.glint.setAttribute("d", `M${at(c >= 0 ? 11 : 33)} 40V60`);
      metal.depth.setAttribute("x2", (23 + 11 * Math.abs(c)).toFixed(2));
      metal.rear.setAttribute("d", rear);
      metal.dim.setAttribute("d", rear);
      metal.ghost.setAttribute("d", rear);

      // bagian plastik di atas lubang menutupi sisi belakang cincin
      const skew = 2.2 * s * Math.sign(c || 1);
      metal.above.setAttribute("height", (62 + skew).toFixed(2));
      metal.hole.setAttribute("y", (67 + skew).toFixed(2));
      metal.gate.setAttribute("d", `M${at(22)} 26C${at(28)} 26 ${at(32)} 30 ${at(33)} 36`);

      // kilau logam bergeser mengikuti putaran
      metal.shine.setAttribute("gradientTransform", `translate(${(yaw * 14).toFixed(2)} 0)`);
    }

    function loop(now) {
      rest += Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;

      while (rest >= STEP) {
        step();
        rest -= STEP;
      }

      // sudah tenang: berhenti total, jalan lagi saat disentuh
      if (still > 40) {
        yaw = oldYaw = Math.round(yaw / Math.PI) * Math.PI;
        yawSpeed = 0;
        draw();
        frame = 0;
        return;
      }

      draw(rest / STEP);
      frame = requestAnimationFrame(loop);
    }

    function start() {
      still = 0;
      if (frame || !visible) return;
      last = performance.now();
      rest = 0;
      frame = requestAnimationFrame(loop);
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    // TARIKAN MOUSE / JARI
    function pointer(event) {
      const area = section.getBoundingClientRect();
      return [event.clientX - area.left, event.clientY - area.top];
    }

    function handleDown(event) {
      const [x, y] = pointer(event);
      const a = points[N];
      const dx = points[N + 1].x - a.x;
      const dy = points[N + 1].y - a.y;
      const t =
        ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy);

      grab = { t: Math.max(0.05, Math.min(1, t)), x, y };
      moved = 0;
      body.setPointerCapture(event.pointerId);
      start();
    }

    function handleMove(event) {
      if (!grab) return;
      const [x, y] = pointer(event);

      moved += Math.abs(x - grab.x) + Math.abs(y - grab.y);
      grab.x = x;
      grab.y = y;
    }

    function handleUp(event) {
      if (!grab) return;
      grab = null;
      // klik tanpa menarik: kartu berputar memperlihatkan sisi belakang
      if (event.type === "pointerup" && moved < 6) yawSpeed += 7.5;
      start();
    }

    // Kartu jatuh saat About pertama terlihat, dan berhenti dihitung saat tidak terlihat
    let seen = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) {
          stop();
          return;
        }
        if (!seen) {
          seen = true;
          reset();
        }
        start();
      },
      { threshold: 0.2 }
    );

    let lastWidth = window.innerWidth;
    function handleResize() {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      if (!seen) return;
      reset();
      start();
    }

    measureLetters();
    document.fonts?.ready.then(() => {
      measureLetters();
      if (visible) start();
    });

    observer.observe(section);
    window.addEventListener("resize", handleResize);
    body.addEventListener("pointerdown", handleDown);
    body.addEventListener("pointermove", handleMove);
    body.addEventListener("pointerup", handleUp);
    body.addEventListener("pointercancel", handleUp);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      body.removeEventListener("pointerdown", handleDown);
      body.removeEventListener("pointermove", handleMove);
      body.removeEventListener("pointerup", handleUp);
      body.removeEventListener("pointercancel", handleUp);
    };
  }, []);

  return (
    <>
    <NameBand />
    <section className={styles.about} id="about" ref={sectionRef}>
      {/* TALI */}
      <svg className={styles.strap} ref={strapRef} aria-hidden="true">
        <path data-strap="" fill="#17171a" stroke="#3a3a41" strokeLinejoin="round" />
        <text className={styles.strapText} data-ruler="" visibility="hidden">
          {STRAP_TEXT}
        </text>
        {[...STRAP_TEXT].map((letter, index) =>
          letter === " " ? null : (
            <text
              key={index}
              className={styles.strapText}
              data-letter={index}
              y="4.5"
              textAnchor="middle"
              opacity="0"
            >
              {letter}
            </text>
          )
        )}

        {/* PENGAIT: klip logam di ujung tali, tergantung di paku bulat */}
        <defs>
          <linearGradient id="hookMetal" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#6b6b72" />
            <stop offset=".3" stopColor="#f4f4f6" />
            <stop offset=".55" stopColor="#97979f" />
            <stop offset=".8" stopColor="#e4e4e6" />
            <stop offset="1" stopColor="#6b6b72" />
          </linearGradient>
          <radialGradient id="hookPin" cx=".35" cy=".35" r=".7">
            <stop stopColor="#f4f4f6" />
            <stop offset=".6" stopColor="#97979f" />
            <stop offset="1" stopColor="#4a4a51" />
          </radialGradient>
        </defs>
        <g data-hook="">
          {/* paku */}
          <circle cx="0" cy="-22" r="6" fill="#000" opacity=".4" transform="translate(1 2)" />
          <circle cx="0" cy="-22" r="6" fill="url(#hookPin)" />
          {/* mata rantai dari paku ke klip */}
          <rect x="-5" y="-26" width="10" height="24" rx="5" fill="none" stroke="url(#hookMetal)" strokeWidth="2.4" />
          {/* klip yang menjepit tali */}
          <rect x="-15" y="-4" width="30" height="16" rx="3" fill="url(#hookMetal)" />
          <path d="M-11 0H11M-11 4H11M-11 8H11" stroke="#5a5a61" strokeWidth="1" />
        </g>
      </svg>

      {/* KARTU (KIRI) */}
      <div className={styles.cardArea} ref={anchorRef} />

      <div
        className={styles.body}
        ref={bodyRef}
        role="img"
        aria-label={t.card}
      >
        {/* kait logam */}
        <svg className={styles.clip} ref={clipRef} viewBox="0 0 44 78" aria-hidden="true">
          <defs>
            <linearGradient
              id="about-metal"
              data-part="shine"
              gradientUnits="userSpaceOnUse"
              spreadMethod="repeat"
              x1="6"
              x2="38"
            >
              <stop stopColor="#6b6b72" />
              <stop offset=".3" stopColor="#f4f4f6" />
              <stop offset=".55" stopColor="#97979f" />
              <stop offset=".8" stopColor="#e4e4e6" />
              <stop offset="1" stopColor="#6b6b72" />
            </linearGradient>
          </defs>
          <defs>
            <linearGradient
              id="about-depth"
              data-part="depth"
              gradientUnits="userSpaceOnUse"
              x1="22"
              x2="34"
            >
              <stop stopColor="#0a0a0c" stopOpacity="0" />
              <stop offset="1" stopColor="#0a0a0c" stopOpacity=".5" />
            </linearGradient>
          </defs>
          <rect data-part="side" height="17" rx="3" fill="#6f6f77" />
          <rect data-part="face" height="17" rx="3.5" fill="url(#about-metal)" />
          <rect data-part="groove1" y="5" height="2" rx="1" fill="#55555c" />
          <rect data-part="groove2" y="10" height="2" rx="1" fill="#55555c" />
          <rect x="18" y="17" width="8" height="9" rx="2" fill="url(#about-metal)" />
          <clipPath id="about-ring-rear">
            <rect data-part="above" x="-4" y="-4" width="52" height="64" />
            <rect data-part="hole" x="-4" y="67" width="52" height="12" />
          </clipPath>
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path data-part="ghost" stroke="#c9c9d0" strokeWidth="5" opacity=".13" />
            <g clipPath="url(#about-ring-rear)">
              <path data-part="rear" stroke="url(#about-metal)" strokeWidth="5" />
              <path data-part="dim" stroke="url(#about-depth)" strokeWidth="5.4" />
            </g>
            <path data-part="front" stroke="url(#about-metal)" strokeWidth="5" />
            <path data-part="glint" stroke="#ffffff" strokeWidth="1.1" opacity=".4" />
            <path data-part="gate" stroke="#8d8d95" strokeWidth="3.4" />
          </g>
        </svg>

        <div className={styles.scene}>
          <div className={styles.spin} ref={spinRef}>
            {/* ketebalan kartu */}
            {[-2, -1, 0, 1, 2].map((z) => (
              <div
                key={z}
                className={styles.edge}
                style={{ transform: `translateZ(${z}px)` }}
              />
            ))}

            {/* sisi depan */}
            <div className={`${styles.side} ${styles.front}`}>
              <div className={styles.paper}>
                <div className={styles.picture}>
                  <Image
                    src="/kartu.webp"
                    alt=""
                    width={240}
                    height={288}
                    className={styles.photo}
                    draggable={false}
                    unoptimized
                  />
                  <div className={styles.cardWord}>Fullstack</div>
                </div>
                <div className={styles.cardFoot}>
                  <div>
                    <b>Mochammad Tegar EB</b>
                    <small>Fullstack Developer</small>
                  </div>
                  <svg
                    width="58"
                    height="26"
                    viewBox="0 0 98 26"
                    preserveAspectRatio="none"
                    fill="#e4e4e6"
                  >
                    {BARS.map(([x, w]) => (
                      <rect key={x} x={x} width={w} height="26" />
                    ))}
                  </svg>
                </div>
              </div>
              <div className={styles.shine} data-shine />
              <div className={styles.shade} data-shade />
            </div>

            {/* sisi belakang */}
            <div className={`${styles.side} ${styles.back}`}>
              <div className={styles.paper}>
                <i>MTEGAR</i>
                <Image
                  src="/logo.webp"
                  alt=""
                  width={150}
                  height={56}
                  className={styles.cardLogo}
                  draggable={false}
                  unoptimized
                />
                <p>
                  Design it.
                  <br />
                  Build it.
                  <br />
                  Ship it.
                </p>
                <i>MTEGAR</i>
              </div>
              <div className={styles.shine} data-shine />
              <div className={styles.shade} data-shade />
            </div>
          </div>
        </div>
      </div>

      {/* TEKS (KANAN) */}
      <div className={styles.content}>
        <TypingTitle lines={t.title} />
        <p className={styles.tagline} data-reveal>
          {t.tagline}
        </p>
        <p data-reveal>{t.body}</p>

        {/* pengalaman & pendidikan */}
        <h3 className={styles.label} data-reveal>
          {t.historyTitle}
        </h3>
        <ul className={styles.history}>
          {t.history.map((item, index) => (
            <li key={index} data-reveal>
              <div>
                <strong>{item.role}</strong>
                <span>{item.place}</span>
              </div>
              <time>{item.date}</time>
            </li>
          ))}
        </ul>

        {/* DOWNLOAD CV */}
        <a
          href="/CV-M_Tegar_EB.pdf"
          download="CV-Mochammad-Tegar.pdf"
          className={styles.cv}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 4V15M8 11L12 15L16 11M6 17V19C6 19.55 6.45 20 7 20H17C17.55 20 18 19.55 18 19V17"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {t.cv}
        </a>
      </div>
    </section>
    </>
  );
}