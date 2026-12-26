"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import Image from "next/image";
import styles from "./Portfolio.module.css";

/* ========================================
   DAFTAR PROJECT
   Menambah project: salin satu blok { ... }, lalu ganti isinya.
   Gambar disimpan di folder public/portfolio.
   - title : tulisan raksasa di belakang gambar
   - laptop: screenshot laptop, yang pertama tampil di meja putar
   - phone : screenshot HP, yang pertama tampil di meja putar
   - project khusus HP: kosongkan laptop dengan []
======================================== */
const PROJECTS = [
  {
    title: { EN: "Almathbaah", ID: "Almathbaah" },
    name: { EN: "Almathbaah Publisher", ID: "Almathbaah Publisher" },
    text: {
      EN: "Bookstore and publisher website: catalog, cart, articles, and an admin dashboard.",
      ID: "Website toko dan penerbit buku: katalog, keranjang, artikel, dan dashboard admin.",
    },
    tools: "Laravel, React, Inertia.js, MySQL",
    url: "https://almathbaah.id",
    laptop: [
      ["almathbaah.webp", { EN: "Home", ID: "Beranda" }],
      ["almathbaah-2.webp", { EN: "Book catalog with filters", ID: "Katalog buku dengan filter" }],
      ["almathbaah-3.webp", { EN: "Admin dashboard", ID: "Dashboard admin" }],
    ],
    phone: [
      ["almathbaah-hp-1.webp", { EN: "Home", ID: "Beranda" }],
      ["almathbaah-hp-2.webp", { EN: "Book catalog", ID: "Katalog buku" }],
      ["almathbaah-hp-3.webp", { EN: "Articles", ID: "Artikel" }],
    ],
  },
  {
    title: { EN: "Siva Makeup", ID: "Siva Makeup" },
    name: { EN: "Siva Makeup", ID: "Siva Makeup" },
    text: {
      EN: "Website for a makeup studio in Sukabumi: services, gallery, and a booking page.",
      ID: "Website studio makeup di Sukabumi: layanan, galeri, dan halaman booking.",
    },
    tools: "HTML, CSS, JavaScript",
    url: "https://sivamakeup.vercel.app",
    laptop: [
      ["siva.webp", { EN: "Home", ID: "Beranda" }],
      ["siva-2.webp", { EN: "Makeup gallery", ID: "Galeri hasil makeup" }],
      ["siva-3.webp", { EN: "Booking form via WhatsApp", ID: "Form booking lewat WhatsApp" }],
    ],
    phone: [
      ["siva-hp-2.webp", { EN: "Makeup gallery", ID: "Galeri hasil makeup" }],
      ["siva-hp-1.webp", { EN: "Home", ID: "Beranda" }],
      ["siva-hp-3.webp", { EN: "Booking form", ID: "Form booking" }],
    ],
  },
  {
    title: { EN: "Pantesin", ID: "Pantesin" },
    name: { EN: "Pantesin", ID: "Pantesin" },
    text: {
      EN: "Website for a motorcycle and car wash service, with its own booking page.",
      ID: "Website jasa cuci motor dan mobil, lengkap dengan halaman booking.",
    },
    tools: "HTML, CSS, JavaScript",
    url: "https://pantesin.vercel.app",
    laptop: [
      ["pantesin.webp", { EN: "Home", ID: "Beranda" }],
      ["pantesin-2.webp", { EN: "Services and prices per vehicle", ID: "Layanan dan harga per kendaraan" }],
      ["pantesin-3.webp", { EN: "Booking form", ID: "Form booking" }],
    ],
    phone: [
      ["pantesin-hp-2.webp", { EN: "Services and prices", ID: "Layanan dan harga" }],
      ["pantesin-hp-1.webp", { EN: "Home", ID: "Beranda" }],
      ["pantesin-hp-3.webp", { EN: "Booking form", ID: "Form booking" }],
    ],
  },
  {
    title: { EN: "Invitation", ID: "Undangan" },
    name: { EN: "Digital Invitation", ID: "Undangan Digital" },
    text: {
      EN: "Wedding invitation with music, a venue map, RSVP, and guest wishes. Designed for phones only.",
      ID: "Undangan pernikahan dengan musik, peta lokasi, RSVP, dan ucapan tamu. Dirancang khusus untuk HP.",
    },
    tools: "HTML, CSS, JavaScript",
    url: "https://undangan-salma-rizki.vercel.app",
    laptop: [],
    phone: [
      ["undangan.webp", { EN: "Main page", ID: "Halaman utama" }],
      ["undangan-1.webp", { EN: "Wedding gift", ID: "Wedding gift" }],
      ["undangan-3.webp", { EN: "RSVP and wishes", ID: "RSVP dan ucapan" }],
    ],
  },
];

/* ========================================
   DAFTAR SERTIFIKAT
   Gambar juga disimpan di folder public/portfolio.
   size: ukuran asli gambar (lebar, tinggi)
   type & text: tampil di sisi belakang kartu
======================================== */
const CERTIFICATES = [
  {
    file: "sertifikat-magang.webp",
    size: [1326, 816],
    title: { EN: "IT Division Internship Certificate", ID: "Sertifikat Magang Divisi IT" },
    from: "PT Silga Perkasa",
    date: { EN: "Jul 2026", ID: "Jul 2026" },
    type: { EN: "Internship", ID: "Magang" },
    text: {
      EN: "Internship in the IT Division from 18 Feb to 2 Jul 2026, completed with a GOOD rating.",
      ID: "Magang di Divisi Teknologi & Informasi dari 18 Feb sampai 2 Jul 2026, dengan hasil BAIK.",
    },
  },
  {
    file: "sertifikat-workshop.webp",
    size: [2262, 1582],
    title: {
      EN: "Informatics Engineering Workshop: AI and DevOps",
      ID: "Workshop Teknik Informatika: AI dan DevOps",
    },
    from: "Universitas Nusa Putra",
    date: { EN: "Jun 2025", ID: "Jun 2025" },
    type: { EN: "Workshop", ID: "Workshop" },
    text: {
      EN: "A workshop on speeding up AI development with DevOps, bridging automation and artificial intelligence.",
      ID: "Workshop tentang mempercepat pengembangan AI dengan DevOps, menjembatani otomasi dan kecerdasan buatan.",
    },
  },
  {
    file: "sertifikat-growth.webp",
    size: [1566, 1108],
    title: {
      EN: "Growth Hub: Menjadi Milyarder dari UI/UX Design",
      ID: "Growth Hub: Menjadi Milyarder dari UI/UX Design",
    },
    from: "IDCloudHost",
    date: { EN: "Jan 2026", ID: "Jan 2026" },
    type: { EN: "Seminar", ID: "Seminar" },
    text: {
      EN: "A seminar on career and business opportunities in UI/UX design.",
      ID: "Seminar tentang peluang karier dan bisnis di bidang UI/UX design.",
    },
  },
  {
    file: "sertifikat-reality.webp",
    size: [1566, 1104],
    title: {
      EN: "Growth Hub: Reality Check, Skill Dunia Kerja IT",
      ID: "Growth Hub: Reality Check, Skill Dunia Kerja IT",
    },
    from: "IDCloudHost",
    date: { EN: "Dec 2025", ID: "Des 2025" },
    type: { EN: "Seminar", ID: "Seminar" },
    text: {
      EN: "A seminar on the IT workplace skills that are not taught on campus.",
      ID: "Seminar tentang skill dunia kerja IT yang tidak diajarkan di kampus.",
    },
  },
  {
    file: "sertifikat-sentimeter.webp",
    size: [2252, 1584],
    title: {
      EN: "SENTIMETER 2026: Ethical Hacking and Offensive AI",
      ID: "SENTIMETER 2026: Ethical Hacking and Offensive AI",
    },
    from: "Universitas Nusa Putra",
    date: { EN: "Jan 2026", ID: "Jan 2026" },
    type: { EN: "National seminar", ID: "Seminar nasional" },
    text: {
      EN: "A national seminar on security in a borderless world: ethical hacking and offensive AI.",
      ID: "Seminar nasional tentang keamanan di dunia tanpa batas: ethical hacking dan offensive AI.",
    },
  },
];

/* ========================================
   DAFTAR TECH STACK
   Tiga baris. Nama alat harus sama dengan di TECH_ICONS (paling bawah file ini)
======================================== */
const STACK = [
  {
    group: { EN: "Front end", ID: "Front end" },
    tools: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "Inertia.js"],
  },
  {
    group: { EN: "Back end & Database", ID: "Back end & Database" },
    tools: ["PHP", "Laravel", "MySQL", "Supabase"],
  },
  {
    group: { EN: "Tools & Design", ID: "Tools & Desain" },
    tools: ["Figma", "VS Code", "Laragon", "Git", "GitHub"],
  },
];

const TOOLS = STACK.flatMap((part) => part.tools);

const TEXT = {
  EN: {
    headline: ["Portfolio", "Showcase"],
    headlineSub: "Projects I have built, certificates I have earned, and the tools I use in every project.",
    back: "Back",
    project: "Projects",
    certificate: "Certificates",
    stack: "Tech Stack",
    projectCount: "projects",
    certificateCount: "certificates",
    stackCount: "tools",
    certificateLead: "Internship, workshops, and seminars I have taken part in.",
    certificateHint: "Click a card to see the details.",
    certificateTap: "Tap a card to see the details.",
    certificateFlip: "Click to see the certificate",
    prevCertificate: "Previous certificate",
    nextCertificate: "Next certificate",
    stackLead: "From design to deployment.",
    prev: "Previous project",
    next: "Next project",
    detail: "View details",
    site: "Website",
    visit: "Visit website",
    laptop: "Desktop",
    phone: "Mobile",
    view: "Choose a view",
    shots: "Project screenshots",
    prevShot: "Previous screenshot",
    nextShot: "Next screenshot",
    close: "Close details",
  },
  ID: {
    headline: ["Portfolio", "Showcase"],
    headlineSub: "Proyek yang sudah saya bangun, sertifikat yang saya raih, dan teknologi yang saya pakai di setiap proyek.",
    back: "Kembali",
    project: "Proyek",
    certificate: "Sertifikat",
    stack: "Tech Stack",
    projectCount: "proyek",
    certificateCount: "sertifikat",
    stackCount: "alat",
    certificateLead: "Pengalaman magang, workshop, dan seminar yang pernah saya ikuti.",
    certificateHint: "Klik kartu untuk melihat detailnya.",
    certificateTap: "Ketuk kartu untuk melihat detailnya.",
    certificateFlip: "Klik untuk melihat sertifikat",
    prevCertificate: "Sertifikat sebelumnya",
    nextCertificate: "Sertifikat berikutnya",
    stackLead: "Dari desain sampai rilis.",
    prev: "Proyek sebelumnya",
    next: "Proyek berikutnya",
    detail: "Lihat detail",
    site: "Website",
    visit: "Lihat website",
    laptop: "Desktop",
    phone: "Mobile",
    view: "Pilih tampilan",
    shots: "Screenshot proyek",
    prevShot: "Screenshot sebelumnya",
    nextShot: "Screenshot berikutnya",
    close: "Tutup detail",
  },
};

const LAPTOP = [1374, 859]; // ukuran asli screenshot laptop
const PHONE = [485, 950]; // ukuran asli screenshot HP
const COUNT = PROJECTS.length;
const TURN = Math.PI / 2; // jarak putar antar project
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";

const isCalm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isPhoneOnly = (project) => project.laptop.length === 0;

function Shot({ file, alt, phone }) {
  const [width, height] = phone ? PHONE : LAPTOP;

  return (
    <Image
      src={`/portfolio/${file}`}
      alt={alt}
      width={width}
      height={height}
      draggable={false}
      unoptimized
    />
  );
}

// ikon garis tipis, satu gaya dengan ikon di tombol Home
const ICONS = {
  left: "M19 12H5M11 6L5 12L11 18",
  right: "M5 12H19M13 6L19 12L13 18",
  out: "M7 17L17 7M9 7H17V15",
  close: "M6 6L18 18M18 6L6 18",
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={ICONS[name]}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ========================================
   ISI 1: PROJECT
======================================== */
function ProjectWheel({ lang }) {
  const t = TEXT[lang];

  const sectionRef = useRef(null);
  const titlesRef = useRef(null);
  const ringRef = useRef(null);
  const infoRef = useRef(null);
  const linkRef = useRef(null);
  const openRef = useRef(null);
  const dialogRef = useRef(null);
  const stripRef = useRef(null);
  const shotPrevRef = useRef(null);
  const shotNextRef = useRef(null);
  const wheel = useRef({});

  // project dan tampilan yang sedang dibuka di halaman detail
  const [view, setView] = useState(null);
  const opened = view ? PROJECTS[view.index] : null;

  useEffect(() => {
    const section = sectionRef.current;
    const titleBox = titlesRef.current;
    const titles = [...titleBox.children];
    const objects = [...ringRef.current.children];
    const infos = [...infoRef.current.children];
    const dialog = dialogRef.current;
    const strip = stripRef.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ========================================
       MEJA PUTAR
    ======================================== */
    let angle = 0;
    let speed = 0;
    let target = 0;
    let active = -1;
    let grab = null;
    let frame = 0;
    let last = 0;
    let visible = false;
    let radius = 0;
    let centerY = 0;
    let sizes = [];

    function measure() {
      const width = section.clientWidth;
      const height = section.clientHeight;
      const small = width <= 760;
      const laptop = small ? width * 0.8 : Math.min(width * 0.43, (height - 330) * 1.36);
      const phone = small ? width * 0.46 : Math.min(width * 0.17, (height - 310) * 0.44);

      section.style.setProperty("--laptop", `${laptop}px`);
      section.style.setProperty("--phone", `${phone}px`);

      sizes = PROJECTS.map((project) =>
        isPhoneOnly(project)
          ? [phone, ((phone - 14) * PHONE[1]) / PHONE[0] + 14]
          : [laptop, (laptop * LAPTOP[1]) / LAPTOP[0]]
      );
      radius = width * (small ? 0.62 : 0.4);
      centerY = height * (small ? 0.43 : 0.53);

      // tiap judul dibesarkan sampai pas selebar layar
      titles.forEach((title) => {
        const word = title.firstChild;
        title.style.fontSize = "100px";
        const fit = Math.min(
          (width * 0.94) / word.offsetWidth,
          (titleBox.clientHeight * 0.86) / 114
        );
        title.style.fontSize = `${100 * fit}px`;
      });
    }

    function setActive(index) {
      if (index === active) return;
      active = index;

      [objects, titles, infos].forEach((list) =>
        list.forEach((el, i) => el.classList.toggle(styles.on, i === index))
      );
      linkRef.current.href = PROJECTS[index].url;
    }

    // still = putaran sudah berhenti: posisi dibulatkan & gambar digambar ulang tajam
    function draw(still = false) {
      objects.forEach((el, i) => {
        let place = i + angle / TURN;
        place -= Math.round(place / COUNT) * COUNT;

        const a = Math.max(-2, Math.min(2, place)) * TURN;
        const depth = (Math.cos(a) + 1) / 2; // 1 = paling depan
        const scale = 0.34 + 0.66 * depth * depth;
        const [w, h] = sizes[i];
        let x = Math.sin(a) * radius - w / 2;
        let y = centerY - h / 2 - (1 - depth) * h * 0.05;

        if (still) {
          x = Math.round(x);
          y = Math.round(y);
        }

        el.style.willChange = still ? "auto" : "transform";
        el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${scale.toFixed(4)}) rotate(${(Math.sin(a) * 5).toFixed(2)}deg)`;
        el.style.zIndex = Math.round(depth * 100) + 1;
        el.style.opacity = Math.max(0, Math.min(1, (1.75 - Math.abs(place)) * 2.5));
        el.style.setProperty("--dark", ((1 - depth) * 0.9).toFixed(3));
      });

      setActive(((Math.round(-angle / TURN) % COUNT) + COUNT) % COUNT);
    }

    function loop(now) {
      let time = Math.min(0.05, (now - last) / 1000);
      last = now;

      while (time > 0) {
        const step = Math.min(time, 1 / 240);
        time -= step;
        speed += grab
          ? ((grab.to - angle) * 900 - speed * 56) * step
          : ((target - angle) * 52 - speed * 11.5) * step;
        angle += speed * step;
      }

      const still =
        !grab && Math.abs(speed) < 0.0006 && Math.abs(target - angle) < 0.0004;

      if (still) {
        angle = target;
        speed = 0;
      }

      draw(still);
      frame = still || !visible ? 0 : requestAnimationFrame(loop);
    }

    function run() {
      if (calm && !grab) {
        angle = target;
        speed = 0;
        draw(true);
      } else if (!frame && visible) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    }

    function move(step) {
      target = (Math.round(target / TURN) - step) * TURN;
      run();
    }

    function handleDown(event) {
      if (event.button || dialog.open || event.target.closest("a, button")) return;

      section.setPointerCapture(event.pointerId);
      grab = {
        id: event.pointerId,
        x: event.clientX,
        from: angle,
        to: angle,
        far: 0,
        el: document
          .elementsFromPoint(event.clientX, event.clientY)
          .find((el) => objects.includes(el)),
        trail: [[performance.now(), event.clientX]],
      };
      run();
    }

    function handleMove(event) {
      if (!grab || event.pointerId !== grab.id) return;

      const distance = event.clientX - grab.x;
      grab.to = grab.from + (distance / radius) * 1.15;
      grab.far = Math.max(grab.far, Math.abs(distance));
      grab.trail.push([performance.now(), event.clientX]);
      if (grab.trail.length > 6) grab.trail.shift();
    }

    function handleUp(event) {
      if (!grab || event.pointerId !== grab.id) return;

      const old = grab;
      grab = null;

      if (event.type === "pointercancel") {
        run();
        return;
      }

      const index = objects.indexOf(old.el);

      if (old.far < 6) {
        // diklik: yang di tengah dibuka, yang di samping diputar ke tengah
        if (index === active && Math.abs(target - angle) < 0.1) {
          openDetail();
        } else if (index >= 0) {
          let step = -index - angle / TURN;
          step -= Math.round(step / COUNT) * COUNT;
          target = Math.round(angle / TURN + step) * TURN;
        }
      } else {
        // digeser: berhenti di project terdekat sesuai kecepatan tangan
        const [time, x] = old.trail[0];
        const flick =
          (((event.clientX - x) / Math.max(12, performance.now() - time)) * 1000) /
          radius;
        const limit = TURN * 1.4;

        target =
          Math.round(
            (angle + Math.max(-limit, Math.min(limit, flick * 0.28))) / TURN
          ) * TURN;
        if (target === Math.round(old.from / TURN) * TURN && old.far > 50) {
          target += Math.sign(event.clientX - old.x) * TURN;
        }
      }
      run();
    }

    // panah keyboard, hanya saat Portfolio sedang dilihat
    function handleKey(event) {
      if (dialog.open || !visible || event.target.closest?.("input, textarea")) return;

      const box = section.getBoundingClientRect();
      const middle = window.innerHeight / 2;
      if (box.top > middle || box.bottom < middle) return;

      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    }

    /* ========================================
       HALAMAN DETAIL
    ======================================== */
    let shots = [];
    let current = 0;
    let busy = false;
    let mode = "laptop";
    let drag = null;
    let dragTimer = 0;

    const frameOf = (el) => el.querySelector("[data-screen]") || el;
    const fits = () => strip.classList.contains(styles.fits);

    function measureDetail() {
      const project = PROJECTS[active];
      const phone = mode === "phone";
      const width = dialog.clientWidth;
      const small = width <= 760;
      const free =
        dialog.clientHeight - (small ? (isPhoneOnly(project) ? 300 : 360) : 252);
      const size = phone
        ? Math.min((free * PHONE[0]) / PHONE[1], width * 0.62)
        : Math.min((free * LAPTOP[0]) / LAPTOP[1], width * (small ? 0.86 : 0.7));
      const gap = small ? 16 : phone ? 44 : 28;
      const all = phone && size * shots.length + gap * (shots.length - 1) < width * 0.9;

      strip.style.setProperty("--size", `${size}px`);
      strip.style.setProperty("--gap", `${gap}px`);
      strip.style.setProperty("--side", all ? "0px" : `${(width - size) / 2}px`);
      strip.classList.toggle(styles.fits, all);
      strip.classList.toggle(styles.phoneStrip, phone);
      shotPrevRef.current.hidden = all;
      shotNextRef.current.hidden = all;
    }

    function markShot() {
      if (!shots.length) return;

      const middle = strip.scrollLeft + strip.clientWidth / 2;
      const distance = (el) =>
        Math.abs(el.offsetLeft + el.offsetWidth / 2 - middle);

      current = shots.reduce(
        (best, el, i) => (distance(el) < distance(shots[best]) ? i : best),
        0
      );
      shots.forEach((el, i) => el.classList.toggle(styles.on, i === current));
    }

    function slide(index, instant) {
      const el = shots[Math.max(0, Math.min(shots.length - 1, index))];
      if (!el) return;

      strip.scrollTo({
        left: el.offsetLeft + el.offsetWidth / 2 - strip.clientWidth / 2,
        behavior: instant || calm ? "instant" : "smooth",
      });
    }

    // menyiapkan gambar, ditunggu sebentar supaya tidak muncul kosong
    async function fill(nextMode) {
      mode = nextMode;
      flushSync(() => setView({ index: active, mode }));
      shots = [...strip.children];

      const ready = [...strip.querySelectorAll("img")].map((img) => {
        img.loading = "eager";
        return img.decode().catch(() => {});
      });
      await Promise.race([
        Promise.all(ready),
        new Promise((done) => setTimeout(done, 700)),
      ]);
    }

    // salinan gambar yang bergerak dari satu tempat ke tempat lain
    function fly(source, from, to, duration) {
      const look = getComputedStyle(source);
      const copy = source.cloneNode(true);
      const image = copy.querySelector("img");
      const base = source.getBoundingClientRect();
      const at = (box) =>
        `translate(${box.left - base.left}px, ${box.top - base.top}px) scale(${box.width / base.width})`;

      copy.className = styles.fly;
      Object.assign(copy.style, {
        visibility: "visible",
        left: `${base.left}px`,
        top: `${base.top}px`,
        width: `${base.width}px`,
        height: `${base.height}px`,
        padding: look.padding,
        borderRadius: look.borderRadius,
        background: look.backgroundColor,
        outline: look.outline,
      });
      image.style.borderRadius = getComputedStyle(
        source.querySelector("img")
      ).borderRadius;
      dialog.append(copy);

      return copy
        .animate([{ transform: at(from) }, { transform: at(to) }], {
          duration,
          easing: EASE,
          fill: "both",
        })
        .finished.then(() => copy);
    }

    async function openDetail() {
      if (dialog.open || busy) return;
      busy = true;

      const object = objects[active];
      await fill(isPhoneOnly(PROJECTS[active]) ? "phone" : "laptop");

      dialog.showModal();
      measureDetail();
      slide(0, true);
      markShot();
      dialog.focus({ preventScroll: true });

      if (!calm) {
        const base = { duration: 500, easing: "ease-out", fill: "backwards" };
        const fade = [{ opacity: 0 }, { opacity: 1 }];

        dialog.querySelector("[data-back]").animate(fade, base);
        dialog.querySelector("header").animate(fade, { ...base, delay: 250 });
        dialog.querySelector("footer").animate(
          [
            { opacity: 0, transform: "translateY(16px)" },
            { opacity: 1, transform: "none" },
          ],
          { ...base, delay: 300 }
        );
        shots.slice(1).forEach((el, i) =>
          el.animate(
            [
              { opacity: 0, transform: "translateX(70px)" },
              { opacity: fits() ? 1 : 0.35, transform: "none" },
            ],
            { ...base, duration: 800, easing: EASE, delay: 260 + i * 90 }
          )
        );
        shots[0].lastChild.animate(fade, { ...base, delay: 500 });

        // gambar di meja putar membesar ke tempatnya
        const place = shots[0].firstChild;
        const from = frameOf(object).getBoundingClientRect();

        const flying = fly(place, from, place.getBoundingClientRect(), 750);
        place.style.visibility = "hidden";
        object.style.visibility = "hidden";
        const copy = await flying;
        place.style.visibility = "";
        object.style.visibility = "";
        copy.remove();
      }
      busy = false;
    }

    async function closeDetail() {
      if (!dialog.open || busy) return;
      busy = true;

      const object = objects[active];

      if (!calm) {
        const base = { duration: 420, easing: "ease-in-out", fill: "forwards" };
        const firstMode = isPhoneOnly(PROJECTS[active]) ? "phone" : "laptop";
        let flying = null;

        // kalau gambar pertama yang tampil, ia mengecil kembali ke meja putar
        if (mode === firstMode && (current === 0 || fits())) {
          const place = shots[0].firstChild;
          const to = frameOf(object).getBoundingClientRect();

          flying = fly(place, place.getBoundingClientRect(), to, 560);
          place.style.visibility = "hidden";
          object.style.visibility = "hidden";
        }

        const back = dialog
          .querySelector("[data-back]")
          .animate([{ opacity: 1 }, { opacity: 0 }], base);
        const body = dialog
          .querySelector("[data-body]")
          .animate([{ opacity: 1 }, { opacity: 0 }], { ...base, duration: 260 });

        const copy = await flying;
        await back.finished;
        object.style.visibility = "";
        copy?.remove();
        dialog.close();
        back.cancel();
        body.cancel();
      } else {
        dialog.close();
      }

      flushSync(() => setView(null));
      shots = [];
      busy = false;
      openRef.current?.focus({ preventScroll: true });
    }

    async function changeMode(nextMode) {
      if (busy || nextMode === mode) return;
      busy = true;

      if (!calm) {
        await strip.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 180,
          easing: "ease-in",
        }).finished;
      }
      strip.style.opacity = 0;
      await fill(nextMode);
      measureDetail();
      slide(0, true);
      markShot();
      strip.style.opacity = "";

      if (!calm) {
        shots.forEach((el, i) =>
          el.animate(
            [
              { opacity: 0, transform: "translateY(40px)" },
              { opacity: i === current || fits() ? 1 : 0.35, transform: "none" },
            ],
            { duration: 700, delay: i * 80, easing: EASE, fill: "backwards" }
          )
        );
      }
      busy = false;
    }

    function handleCancel(event) {
      event.preventDefault();
      closeDetail();
    }

    function handleDetailKey(event) {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        slide(current + (event.key === "ArrowRight" ? 1 : -1));
      } else if (
        ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(event.key) ||
        (event.key === " " && !event.target.closest("a, button"))
      ) {
        event.preventDefault(); // halaman di belakang tetap diam
      }
    }

    function handleDetailWheel(event) {
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) event.preventDefault();
    }

    function handleStripDown(event) {
      if (event.pointerType !== "mouse" || event.button || fits()) return;
      drag = { x: event.clientX, left: strip.scrollLeft, index: current, moved: 0 };
      strip.setPointerCapture(event.pointerId);
    }

    function handleStripMove(event) {
      if (!drag) return;
      drag.moved = event.clientX - drag.x;
      if (Math.abs(drag.moved) > 3) {
        clearTimeout(dragTimer);
        strip.classList.add(styles.dragging);
        strip.scrollLeft = drag.left - drag.moved;
      }
    }

    function handleStripUp() {
      if (!drag) return;
      const { moved, index } = drag;
      drag = null;
      if (Math.abs(moved) > 3) {
        slide(Math.abs(moved) > 50 ? index - Math.sign(moved) : index);
        dragTimer = setTimeout(() => strip.classList.remove(styles.dragging), 500);
      }
    }

    /* ========================================
       UKURAN LAYAR DAN SAAT TERLIHAT
    ======================================== */
    function refresh() {
      measure();
      draw();

      if (dialog.open && shots.length) {
        const index = current;
        measureDetail();
        slide(index, true);
      }
    }

    // setiap kali Portfolio didatangi, meja berputar masuk
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          visible = false;
          if (!calm && !dialog.open) {
            angle = target - 2.2;
            speed = 0;
            draw();
          }
        } else if (entry.intersectionRatio > 0.3 && !visible) {
          visible = true;
          run();
        }
      },
      { threshold: [0, 0.32] }
    );

    if (!calm) angle = target - 2.2;
    refresh();
    watch.observe(section);

    const resize = new ResizeObserver(refresh);
    resize.observe(section);

    let alive = true;
    document.fonts.ready.then(() => alive && refresh());

    const events = [
      [section, "pointerdown", handleDown],
      [section, "pointermove", handleMove],
      [section, "pointerup", handleUp],
      [section, "pointercancel", handleUp],
      [window, "keydown", handleKey],
      [window, "resize", refresh],
      [dialog, "cancel", handleCancel],
      [dialog, "keydown", handleDetailKey],
      [dialog, "wheel", handleDetailWheel, { passive: false }],
      [strip, "scroll", markShot, { passive: true }],
      [strip, "pointerdown", handleStripDown],
      [strip, "pointermove", handleStripMove],
      [strip, "pointerup", handleStripUp],
      [strip, "pointercancel", handleStripUp],
    ];
    events.forEach(([el, ...rest]) => el.addEventListener(...rest));

    wheel.current = {
      move,
      refresh,
      openDetail,
      closeDetail,
      changeMode,
      slideBy: (step) => slide(current + step),
    };

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      clearTimeout(dragTimer);
      watch.disconnect();
      resize.disconnect();
      events.forEach(([el, ...rest]) => el.removeEventListener(...rest));
    };
  }, []);

  // judul berbeda panjang di tiap bahasa, jadi ukurannya dihitung ulang
  useEffect(() => {
    wheel.current.refresh?.();
  }, [lang]);

  return (
    <div ref={sectionRef} className={styles.wheel}>
      {/* JUDUL RAKSASA */}
      <div className={styles.titles} ref={titlesRef} aria-hidden="true">
        {PROJECTS.map((project) => (
          <b key={project.url}>
            <span>{project.title[lang]}</span>
          </b>
        ))}
      </div>

      {/* MEJA PUTAR */}
      <div className={styles.ring} ref={ringRef}>
        {PROJECTS.map((project) =>
          isPhoneOnly(project) ? (
            <div key={project.url} className={`${styles.object} ${styles.phone}`}>
              <Shot
                phone
                file={project.phone[0][0]}
                alt={`${project.name[lang]}, ${t.phone}`}
              />
            </div>
          ) : (
            <div key={project.url} className={`${styles.object} ${styles.laptop}`}>
              <div className={styles.screen} data-screen>
                <Shot
                  file={project.laptop[0][0]}
                  alt={`${project.name[lang]}, ${t.laptop}`}
                />
              </div>
              {project.phone.length > 0 && (
                <div className={styles.mini}>
                  <Shot
                    phone
                    file={project.phone[0][0]}
                    alt={`${project.name[lang]}, ${t.phone}`}
                  />
                </div>
              )}
            </div>
          )
        )}
      </div>

      {/* KETERANGAN DAN TOMBOL */}
      <div className={styles.foot}>
        <div className={styles.info} ref={infoRef}>
          {PROJECTS.map((project) => (
            <div key={project.url}>
              <h3>{project.name[lang]}</h3>
              <p>{project.text[lang]}</p>
              <p className={styles.tools}>{project.tools}</p>
            </div>
          ))}
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.round}
            aria-label={t.prev}
            onClick={() => wheel.current.move(-1)}
          >
            <Icon name="left" />
          </button>
          <button
            type="button"
            className={styles.round}
            aria-label={t.next}
            onClick={() => wheel.current.move(1)}
          >
            <Icon name="right" />
          </button>
          <button
            type="button"
            ref={openRef}
            className={styles.main}
            onClick={() => wheel.current.openDetail()}
          >
            {t.detail}
          </button>
          <a
            ref={linkRef}
            href={PROJECTS[0].url}
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.site}
            <Icon name="out" />
          </a>
        </div>
      </div>

      {/* HALAMAN DETAIL */}
      <dialog
        ref={dialogRef}
        className={styles.detail}
        tabIndex={-1}
        aria-label={opened?.name[lang]}
      >
        <div className={styles.back} data-back />

        <div className={styles.body} data-body>
          <header>
            <h3>{opened?.name[lang]}</h3>

            {opened && !isPhoneOnly(opened) && opened.phone.length > 0 && (
              <div className={styles.switch} role="group" aria-label={t.view}>
                {["laptop", "phone"].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={view.mode === mode}
                    onClick={() => wheel.current.changeMode(mode)}
                  >
                    {t[mode]}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              className={styles.round}
              aria-label={t.close}
              onClick={() => wheel.current.closeDetail()}
            >
              <Icon name="close" />
            </button>
          </header>

          <div className={styles.strip} ref={stripRef} role="group" aria-label={t.shots}>
            {opened?.[view.mode].map(([file, caption]) => (
              <figure key={file}>
                <div className={styles.frame}>
                  <Shot
                    phone={view.mode === "phone"}
                    file={file}
                    alt={`${opened.name[lang]}: ${caption[lang]}`}
                  />
                </div>
                <figcaption>{caption[lang]}</figcaption>
              </figure>
            ))}
          </div>

          <footer>
            <div>
              <p>{opened?.text[lang]}</p>
              <p className={styles.tools}>{opened?.tools}</p>
            </div>

            <div className={styles.actions}>
              <button
                type="button"
                ref={shotPrevRef}
                className={styles.round}
                aria-label={t.prevShot}
                onClick={() => wheel.current.slideBy(-1)}
              >
                <Icon name="left" />
              </button>
              <button
                type="button"
                ref={shotNextRef}
                className={styles.round}
                aria-label={t.nextShot}
                onClick={() => wheel.current.slideBy(1)}
              >
                <Icon name="right" />
              </button>
              <a
                href={opened?.url}
                className={styles.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.visit}
                <Icon name="out" />
              </a>
            </div>
          </footer>
        </div>
      </dialog>
    </div>
  );
}

/* ========================================
   ISI 2: SERTIFIKAT (tumpukan kartu)
   - geser kartu depan / klik panah: ganti sertifikat
   - klik kartu depan: kartu berbalik, menampilkan detail
======================================== */
const pad = (n) => String(n).padStart(2, "0");

function Certificates({ lang }) {
  const t = TEXT[lang];
  const pileRef = useRef(null);
  const deck = useRef({});
  const [top, setTop] = useState(0); // sertifikat yang paling depan
  const total = CERTIFICATES.length;

  useEffect(() => {
    const pile = pileRef.current;
    const cards = [...pile.children];
    const calm = isCalm();

    let order = cards.map((_, i) => i); // order[0] = kartu paling depan
    let tilt = { x: 0, y: 0 };
    let drag = null;
    let busy = false;
    let timer = 0;

    // semua posisi kartu memakai urutan transform yang sama,
    // jadi browser bisa menggeser kartu dengan mulus (tidak melompat / miring aneh)
    function pose({ x = "0px", y = "0px", s = 1, r = 0, rx = 0, ry = 0 } = {}) {
      return `perspective(1400px) translate(${x}, ${y}) scale(${s}) rotate(${r}deg) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }

    function spot(k) {
      if (k === 0) return pose({ rx: tilt.y, ry: tilt.x });
      const side = k % 2 ? -1 : 1;
      return pose({
        x: `${side * k * 14}px`,
        y: `${-k * 22}px`,
        s: 1 - k * 0.05,
        r: side * (1.5 + k * 1.2),
      });
    }

    function place(skip) {
      order.forEach((index, k) => {
        const card = cards[index];
        if (card === skip) return;
        card.dataset.top = k === 0 ? "1" : "";
        card.style.zIndex = total - k;
        card.style.opacity = k > 3 ? 0 : 1;
        card.style.setProperty("--dark", (k * 0.22).toFixed(2));
        card.style.transform = spot(k);
      });
      setTop(order[0]);
    }

    function unflip() {
      cards.forEach((card) => (card.dataset.flipped = ""));
    }

    // kartu depan terlempar, kartu lain langsung maju bersamaan,
    // lalu kartu yang terlempar diam-diam pindah ke paling belakang
    function next(dir = 1) {
      if (busy) return;
      busy = !calm;

      const card = cards[order[0]];
      tilt = { x: 0, y: 0 };
      order.push(order.shift());

      if (calm) {
        unflip();
        place();
        return;
      }
      card.dataset.top = "";
      card.style.zIndex = total + 1;
      card.style.transform = pose({ x: `${dir * 125}%`, y: "8%", r: dir * 22 });
      card.style.opacity = 0;
      place(card);
      timer = setTimeout(() => {
        // sudah tidak terlihat: pindah ke belakang tanpa animasi
        card.dataset.drag = "1";
        card.dataset.flipped = "";
        place();
        card.getBoundingClientRect();
        card.dataset.drag = "";
        busy = false;
      }, 500);
    }

    // kartu paling belakang masuk lagi dari kiri
    function prev() {
      if (busy) return;
      unflip();
      tilt = { x: 0, y: 0 };
      order.unshift(order.pop());

      const card = cards[order[0]];
      if (!calm) {
        card.dataset.drag = "1";
        card.style.zIndex = total + 1;
        card.style.transform = pose({ x: "-125%", y: "8%", r: -22 });
        card.style.opacity = 0;
        card.getBoundingClientRect();
        card.dataset.drag = "";
      }
      place();
    }

    function flip() {
      const card = cards[order[0]];
      card.dataset.flipped = card.dataset.flipped ? "" : "1";
    }

    // miring sedikit mengikuti kursor
    function handleMove(event) {
      const card = cards[order[0]];

      if (drag) {
        drag.dx = event.clientX - drag.x;
        card.style.transform = pose({ x: `${drag.dx}px`, r: drag.dx / 16 });
        return;
      }
      if (event.pointerType !== "mouse" || busy || calm) return;

      const box = pile.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      tilt = { x: (x - 0.5) * 6, y: (0.5 - y) * 5 };
      card.dataset.hover = "1";
      card.style.transform = spot(0);
    }

    function handleLeave() {
      if (drag) return;
      tilt = { x: 0, y: 0 };
      cards[order[0]].dataset.hover = "";
      place();
    }

    function handleDown(event) {
      if (busy || event.button) return;
      drag = { x: event.clientX, dx: 0 };
      cards[order[0]].dataset.drag = "1";
      pile.setPointerCapture(event.pointerId);
    }

    function handleUp(event) {
      if (!drag) return;
      const { dx } = drag;
      drag = null;
      const card = cards[order[0]];
      card.dataset.drag = "";
      card.dataset.hover = "";
      tilt = { x: 0, y: 0 };

      if (event.type !== "pointercancel" && Math.abs(dx) > 90) {
        next(Math.sign(dx));
      } else {
        if (event.type !== "pointercancel" && Math.abs(dx) < 6) flip();
        place();
      }
    }

    // panah kiri/kanan, Enter/spasi untuk membalik
    function handleKey(event) {
      if (event.target.closest?.("input, textarea")) return;
      const box = pile.getBoundingClientRect();
      const middle = window.innerHeight / 2;
      if (box.top > middle || box.bottom < middle) return;

      if (event.key === "ArrowRight") next(1);
      if (event.key === "ArrowLeft") prev();
      if ((event.key === "Enter" || event.key === " ") && event.target === pile) {
        event.preventDefault();
        flip();
      }
    }

    const events = [
      [pile, "pointermove", handleMove],
      [pile, "pointerleave", handleLeave],
      [pile, "pointerdown", handleDown],
      [pile, "pointerup", handleUp],
      [pile, "pointercancel", handleUp],
      [window, "keydown", handleKey],
    ];
    events.forEach(([el, ...rest]) => el.addEventListener(...rest));
    deck.current = { next, prev };
    place();

    return () => {
      clearTimeout(timer);
      events.forEach(([el, ...rest]) => el.removeEventListener(...rest));
    };
  }, [total]);

  const item = CERTIFICATES[top];

  return (
    <div className={styles.deck}>
      <div className={styles.deckSide}>
        <h3 className={styles.heading}>{t.certificate}</h3>
        <p className={styles.hint}>
          {t.certificateLead}{" "}
          <span className={styles.forMouse}>{t.certificateHint}</span>
          <span className={styles.forTouch}>{t.certificateTap}</span>
        </p>

        <div className={styles.num} aria-hidden="true">
          <span className={styles.numNow}>
            <span key={top}>{pad(top + 1)}</span>
          </span>
          <span className={styles.numAll}>/ {pad(total)}</span>
        </div>
        <div className={styles.bars} aria-hidden="true">
          {CERTIFICATES.map((cert, i) => (
            <i key={cert.file} className={i <= top ? styles.on : ""} />
          ))}
        </div>

        <div className={styles.meta} aria-live="polite">
          <div key={top}>
            <b>{item.title[lang]}</b>
            <small>
              {item.from} · {item.date[lang]}
            </small>
          </div>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.round}
            aria-label={t.prevCertificate}
            onClick={() => deck.current.prev()}
          >
            <Icon name="left" />
          </button>
          <button
            type="button"
            className={styles.round}
            aria-label={t.nextCertificate}
            onClick={() => deck.current.next(1)}
          >
            <Icon name="right" />
          </button>
        </div>
      </div>

      <div className={styles.deckArea}>
        <div
          ref={pileRef}
          className={styles.deckPile}
          tabIndex={0}
          role="group"
          aria-label={`${item.title[lang]}, ${item.from}`}
        >
          {CERTIFICATES.map((cert, i) => (
            <div key={cert.file} className={styles.card}>
              <div className={styles.flip}>
                <div className={`${styles.face} ${styles.faceFront}`}>
                  <Image
                    src={`/portfolio/${cert.file}`}
                    alt={`${cert.title[lang]}, ${cert.from}`}
                    width={cert.size[0]}
                    height={cert.size[1]}
                    draggable={false}
                    unoptimized
                  />
                  <span className={styles.shade} />
                </div>
                <div className={`${styles.face} ${styles.faceBack}`}>
                  <div className={styles.backTop}>
                    <span className={styles.backNo}>{pad(i + 1)}</span>
                    <span className={styles.tag}>{cert.type[lang]}</span>
                  </div>
                  <b className={styles.backTitle}>{cert.title[lang]}</b>
                  <small className={styles.backFrom}>
                    {cert.from} · {cert.date[lang]}
                  </small>
                  <p className={styles.backText}>{cert.text[lang]}</p>
                  <span className={styles.backHint}>{t.certificateFlip}</span>
                  <span className={styles.shade} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ========================================
   ISI 3: TECH STACK (dinding pigura, tiga baris)
======================================== */
function TechStack({ lang }) {
  const t = TEXT[lang];
  let order = 0; // urutan muncul satu per satu

  return (
    <div className={styles.techStack}>
      <h3 className={styles.heading}>{t.stack}</h3>
      <p className={styles.techLead}>{t.stackLead}</p>

      <div className={styles.techWall}>
        {STACK.map((part) => (
          <section key={part.group.EN} className={styles.techGroup}>
            <h4>{part.group[lang]}</h4>
            <ul>
              {part.tools.map((name) => {
                const icon = TECH_ICONS[name];

                return (
                  <li key={name} style={{ "--wait": `${120 + order++ * 40}ms` }}>
                    <svg viewBox={icon.viewBox} aria-hidden="true">
                      <path d={icon.d} fillRule={icon.fillRule} />
                    </svg>
                    <span>{name}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

/* ========================================
   JUDUL DENGAN EFEK MENGETIK (sama seperti judul About)
======================================== */
const TYPE_SPEED = 120; // jeda antar huruf (ms)

function TypingHeading({ first, second }) {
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

    // posisi kursor dihitung sekali di awal
    // tinggi kursor = tinggi huruf kapital, diukur langsung dari font-nya
    function measure() {
      const look = getComputedStyle(letters[0]);
      const ctx = document.createElement("canvas").getContext("2d");
      ctx.font = `${look.fontWeight} ${look.fontSize} ${look.fontFamily}`;
      const m = ctx.measureText("H");
      const cap = m.actualBoundingBoxAscent;
      caret.style.top = `${m.fontBoundingBoxAscent - cap}px`;
      caret.style.height = `${cap}px`;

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
      const next = Math.min(letters.length, Math.floor((now - begin) / TYPE_SPEED) + 1);

      if (next > shown) {
        for (let i = shown; i < next; i++) letters[i].classList.add(styles.on);
        shown = next;
        moveCaret(shown - 1, false);
      }

      if (shown < letters.length) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        caret.classList.add(styles.caretFinish);
      }
    }

    function start() {
      if (frame || shown) return;
      measure();

      if (calm) {
        letters.forEach((letter) => letter.classList.add(styles.on));
        shown = letters.length;
        moveCaret(shown - 1, false);
        caret.classList.add(styles.caretShow);
        return;
      }

      begin = 0;
      moveCaret(0, true);
      caret.classList.add(styles.caretShow);
      frame = requestAnimationFrame(tick);
    }

    // ukuran layar berubah: kursor tetap menempel di huruf terakhir
    function resize() {
      if (!shown) return;
      measure();
      moveCaret(shown - 1, false);
    }

    // mengetik lagi setiap kali Portfolio didatangi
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

  const split = (text) => [...text].map((letter, index) => <i key={index}>{letter}</i>);

  return (
    <h2
      ref={titleRef}
      className={`${styles.heading} ${styles.typing}`}
      aria-label={`${first} ${second}`}
    >
      {split(`${first} `)}
      <span key={second}>{split(second)}</span>
      <b ref={caretRef} className={styles.caret} />
    </h2>
  );
}

/* ========================================
   TIGA MAP
======================================== */
const FOLDERS = [
  {
    id: "project",
    count: PROJECTS.length,
    papers: ["almathbaah.webp", "siva.webp", "siva-hp-2.webp"],
  },
  {
    id: "certificate",
    count: CERTIFICATES.length,
    papers: ["sertifikat-sentimeter.webp", "sertifikat-growth.webp", "sertifikat-magang.webp"],
  },
  { id: "stack", count: TOOLS.length, words: ["React", "MySQL", "Laravel"] },
];

const CONTENT = {
  project: ProjectWheel,
  certificate: Certificates,
  stack: TechStack,
};

function Folders({ lang, onOpen, focus }) {
  const t = TEXT[lang];
  const rootRef = useRef(null);
  const busy = useRef(false);

  // judul dan map muncul berurutan setiap kali terlihat
  useEffect(() => {
    const root = rootRef.current;
    const folders = [...root.querySelectorAll("[data-folder]")];

    if (focus) {
      folders
        .find((el) => el.dataset.folder === focus)
        ?.focus({ preventScroll: true });
    }
    if (isCalm()) return;

    root.classList.add(styles.waiting);

    function enter() {
      root.classList.remove(styles.waiting);
      root.querySelector("[data-intro]").animate(
        [
          { opacity: 0, transform: "translateY(18px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 800, easing: EASE_OUT }
      );
      folders.forEach((folder, i) => {
        folder.animate(
          [
            { opacity: 0, transform: "translateY(60px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 950, delay: 80 + i * 90, easing: EASE_OUT, fill: "backwards" }
        );
        folder.querySelectorAll("[data-paper]").forEach((paper, k) =>
          paper.animate([{ transform: "translateY(60%) rotate(0deg)" }, {}], {
            duration: 900,
            delay: 380 + i * 90 + k * 60,
            easing: "cubic-bezier(0.2, 1.3, 0.4, 1)",
            fill: "backwards",
          })
        );
      });
    }

    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          root.classList.add(styles.waiting);
        } else if (
          entry.intersectionRatio > 0.2 &&
          root.classList.contains(styles.waiting)
        ) {
          enter();
        }
      },
      { threshold: [0, 0.22] }
    );
    watch.observe(root);

    return () => watch.disconnect();
  }, [focus]);

  // kertas keluar dari map yang diklik, map lain menyingkir
  async function open(event, id) {
    if (busy.current) return;
    busy.current = true;

    if (!isCalm()) {
      const root = rootRef.current;
      const picked = event.currentTarget;
      const all = [];

      root.querySelectorAll("[data-folder]").forEach((folder) => {
        all.push(
          folder === picked
            ? folder.animate(
                [{}, { opacity: 0, transform: "translateY(60px) scale(1.04)" }],
                { duration: 420, delay: 160, easing: "ease-in", fill: "forwards" }
              )
            : folder.animate([{}, { opacity: 0, transform: "translateY(24px)" }], {
                duration: 300,
                easing: "ease-in",
                fill: "forwards",
              })
        );
      });
      picked.querySelectorAll("[data-paper]").forEach((paper, i) => {
        const side = [-1, 1, 0][i];
        all.push(
          paper.animate(
            [{}, { transform: `translate(${side * 30}%, -75%) rotate(${side * 16}deg)` }],
            { duration: 520, easing: "cubic-bezier(0.3, 0, 0.3, 1)", fill: "forwards" }
          )
        );
      });
      all.push(
        root
          .querySelector("[data-intro]")
          .animate([{}, { opacity: 0 }], { duration: 260, fill: "forwards" })
      );
      await Promise.all(all.map((item) => item.finished.catch(() => {})));
    }
    onOpen(id);
  }

  return (
    <div className={styles.folders} ref={rootRef}>
      <div className={styles.intro} data-intro>
        <TypingHeading first={t.headline[0]} second={t.headline[1]} />
        <p>{t.headlineSub}</p>
      </div>

      <div className={styles.row}>
        {FOLDERS.map(({ id, count, papers, words }) => (
          <button
            key={id}
            type="button"
            data-folder={id}
            className={`${styles.folder} ${styles[id]}`}
            onClick={(event) => open(event, id)}
          >
            <span className={styles.behind} />

            {(papers || words).map((item, i) =>
              papers ? (
                <span key={item} data-paper className={`${styles.paper} ${styles[`paper${i + 1}`]}`}>
                  <Image
                    src={`/portfolio/${item}`}
                    alt=""
                    width={item.includes("-hp-") ? PHONE[0] : 783}
                    height={item.includes("-hp-") ? PHONE[1] : 500}
                    draggable={false}
                    unoptimized
                  />
                </span>
              ) : (
                <span
                  key={item}
                  data-paper
                  aria-hidden="true"
                  className={`${styles.paper} ${styles.word} ${styles[`paper${i + 1}`]}`}
                >
                  {item}
                </span>
              )
            )}

            <span className={styles.front} />
            <svg
              className={styles.edge}
              viewBox="0 0 336 174"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M22 .5H132C156 .5 154 40 180 40H314A21.5 21.5 0 0 1 335.5 62V152A21.5 21.5 0 0 1 314 173.5H22A21.5 21.5 0 0 1 .5 152V22A21.5 21.5 0 0 1 22 .5Z"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.16"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <span className={styles.label}>
              <small>
                {count} {t[`${id}Count`]}
              </small>
              <b>{t[id]}</b>
            </span>
            <span className={styles.arrow}>
              <Icon name="right" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ========================================
   SECTION PORTFOLIO
======================================== */
export default function Portfolio({ language = "EN" }) {
  const lang = TEXT[language] ? language : "EN";
  const t = TEXT[lang];

  const sectionRef = useRef(null);
  const layerRef = useRef(null);
  const pushed = useRef(false); // apakah tombol back browser/HP sudah disiapkan
  const [page, setPage] = useState(null); // null = tiga map
  const [from, setFrom] = useState(null); // map yang terakhir dibuka
  const [round, setRound] = useState(0); // dipakai untuk memunculkan ulang tiga map
  const [closing, setClosing] = useState(false);

  const Content = CONTENT[page];

  // BUKA: isi map tampil di layar penuh, seperti halaman sendiri
  function open(next) {
    setPage(next);
    setFrom(next);
    // tombol back browser/HP menutup halaman ini, bukan keluar dari website
    window.history.pushState({ portfolioPage: next }, "");
    pushed.current = true;
  }

  // TUTUP: memudar, lalu kembali ke tiga map di posisi yang sama
  function finish() {
    setClosing(false);
    setPage(null);
    setRound((n) => n + 1);
  }

  function close({ fromHistory = false, instant = false } = {}) {
    if (!page || closing) return;

    if (pushed.current && !fromHistory) {
      pushed.current = false;
      window.history.back(); // membersihkan riwayat yang tadi ditambahkan
    }
    pushed.current = false;

    if (instant || isCalm()) {
      finish();
      return;
    }
    setClosing(true);
    layerRef.current
      ?.animate([{}, { opacity: 0, transform: "translateY(16px)" }], {
        duration: 320,
        easing: "ease-in",
        fill: "forwards",
      })
      .finished.then(finish, finish);
  }

  // selama terbuka: halaman di belakang dikunci, Esc dan tombol back menutup
  useEffect(() => {
    if (!page) return;

    const root = document.documentElement;
    root.style.overflow = "hidden";
    layerRef.current.scrollTop = 0;
    layerRef.current.querySelector("[data-return]").focus({ preventScroll: true });

    function handleKey(event) {
      if (event.key === "Escape" && !document.querySelector("dialog[open]")) close();
    }

    function handleBack() {
      close({ fromHistory: true });
    }

    // klik menu di navbar: tutup langsung, lalu menu bekerja seperti biasa
    function handleMenu(event) {
      if (event.target.closest?.('header a[href^="#"]')) {
        pushed.current = false;
        close({ fromHistory: true, instant: true });
      }
    }

    window.addEventListener("keydown", handleKey);
    window.addEventListener("popstate", handleBack);
    document.addEventListener("click", handleMenu, true);

    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("popstate", handleBack);
      document.removeEventListener("click", handleMenu, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, closing]);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className={styles.portfolio}
      aria-label="Portfolio"
    >
      <Folders key={round} lang={lang} focus={round ? from : null} onOpen={open} />

      {/* HALAMAN ISI MAP: layar penuh di atas website */}
      {Content &&
        createPortal(
          <div
            ref={layerRef}
            className={`${styles.portfolio} ${styles.layer}`}
            role="dialog"
            aria-modal="true"
            aria-label={t[page] ?? "Portfolio"}
          >
            <button
              type="button"
              className={styles.return}
              data-return
              onClick={() => close()}
            >
              <Icon name="left" />
              {t.back}
            </button>
            <div data-content>
              <Content lang={lang} />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

/* ========================================
   LOGO TECH STACK
   Bentuk logo (SVG) untuk tiap alat di bagian Tech Stack.
   Sumber: Simple Icons, kecuali VS Code (Devicon).
   Menambah alat: tambahkan namanya di sini dan di STACK (di atas)
======================================== */
const TECH_ICONS = {
  "HTML": {
    viewBox: "0 0 24 24",
    d: "M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z",
  },
  "CSS": {
    viewBox: "0 0 24 24",
    d: "M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63",
  },
  "JavaScript": {
    viewBox: "0 0 24 24",
    d: "M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z",
  },
  "React": {
    viewBox: "0 0 24 24",
    d: "M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z",
  },
  "Next.js": {
    viewBox: "0 0 24 24",
    d: "M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z",
  },
  "Tailwind CSS": {
    viewBox: "0 0 24 24",
    d: "M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z",
  },
  "Inertia.js": {
    viewBox: "0 0 24 24",
    d: "M6.901 5.331H0L6.669 12 0 18.669h6.901L13.571 12 6.9 5.331zm10.43 0H10.43L17.099 12l-6.67 6.669h6.902L24 12l-6.669-6.669z",
  },
  "PHP": {
    viewBox: "0 0 24 24",
    d: "M7.01 10.207h-.944l-.515 2.648h.838c.556 0 .97-.105 1.242-.314.272-.21.455-.559.55-1.049.092-.47.05-.802-.124-.995-.175-.193-.523-.29-1.047-.29zM12 5.688C5.373 5.688 0 8.514 0 12s5.373 6.313 12 6.313S24 15.486 24 12c0-3.486-5.373-6.312-12-6.312zm-3.26 7.451c-.261.25-.575.438-.917.551-.336.108-.765.164-1.285.164H5.357l-.327 1.681H3.652l1.23-6.326h2.65c.797 0 1.378.209 1.744.628.366.418.476 1.002.33 1.752a2.836 2.836 0 0 1-.305.847c-.143.255-.33.49-.561.703zm4.024.715l.543-2.799c.063-.318.039-.536-.068-.651-.107-.116-.336-.174-.687-.174H11.46l-.704 3.625H9.388l1.23-6.327h1.367l-.327 1.682h1.218c.767 0 1.295.134 1.586.401s.378.7.263 1.299l-.572 2.944h-1.389zm7.597-2.265a2.782 2.782 0 0 1-.305.847c-.143.255-.33.49-.561.703a2.44 2.44 0 0 1-.917.551c-.336.108-.765.164-1.286.164h-1.18l-.327 1.682h-1.378l1.23-6.326h2.649c.797 0 1.378.209 1.744.628.366.417.477 1.001.331 1.751zM17.766 10.207h-.943l-.516 2.648h.838c.557 0 .971-.105 1.242-.314.272-.21.455-.559.551-1.049.092-.47.049-.802-.125-.995s-.524-.29-1.047-.29z",
  },
  "Laravel": {
    viewBox: "0 0 24 24",
    d: "M23.642 5.43a.364.364 0 01.014.1v5.149c0 .135-.073.26-.189.326l-4.323 2.49v4.934a.378.378 0 01-.188.326L9.93 23.949a.316.316 0 01-.066.027c-.008.002-.016.008-.024.01a.348.348 0 01-.192 0c-.011-.002-.02-.008-.03-.012-.02-.008-.042-.014-.062-.025L.533 18.755a.376.376 0 01-.189-.326V2.974c0-.033.005-.066.014-.098.003-.012.01-.02.014-.032a.369.369 0 01.023-.058c.004-.013.015-.022.023-.033l.033-.045c.012-.01.025-.018.037-.027.014-.012.027-.024.041-.034H.53L5.043.05a.375.375 0 01.375 0L9.93 2.647h.002c.015.01.027.021.04.033l.038.027c.013.014.02.03.033.045.008.011.02.021.025.033.01.02.017.038.024.058.003.011.01.021.013.032.01.031.014.064.014.098v9.652l3.76-2.164V5.527c0-.033.004-.066.013-.098.003-.01.01-.02.013-.032a.487.487 0 01.024-.059c.007-.012.018-.02.025-.033.012-.015.021-.03.033-.043.012-.012.025-.02.037-.028.014-.01.026-.023.041-.032h.001l4.513-2.598a.375.375 0 01.375 0l4.513 2.598c.016.01.027.021.042.031.012.01.025.018.036.028.013.014.022.03.034.044.008.012.019.021.024.033.011.02.018.04.024.06.006.01.012.021.015.032zm-.74 5.032V6.179l-1.578.908-2.182 1.256v4.283zm-4.51 7.75v-4.287l-2.147 1.225-6.126 3.498v4.325zM1.093 3.624v14.588l8.273 4.761v-4.325l-4.322-2.445-.002-.003H5.04c-.014-.01-.025-.021-.04-.031-.011-.01-.024-.018-.035-.027l-.001-.002c-.013-.012-.021-.025-.031-.04-.01-.011-.021-.022-.028-.036h-.002c-.008-.014-.013-.031-.02-.047-.006-.016-.014-.027-.018-.043a.49.49 0 01-.008-.057c-.002-.014-.006-.027-.006-.041V5.789l-2.18-1.257zM5.23.81L1.47 2.974l3.76 2.164 3.758-2.164zm1.956 13.505l2.182-1.256V3.624l-1.58.91-2.182 1.255v9.435zm11.581-10.95l-3.76 2.163 3.76 2.163 3.759-2.164zm-.376 4.978L16.21 7.087 14.63 6.18v4.283l2.182 1.256 1.58.908zm-8.65 9.654l5.514-3.148 2.756-1.572-3.757-2.163-4.323 2.489-3.941 2.27z",
  },
  "MySQL": {
    viewBox: "0 0 24 24",
    d: "M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z",
  },
  "Supabase": {
    viewBox: "0 0 24 24",
    d: "M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z",
  },
  "Figma": {
    viewBox: "0 0 24 24",
    d: "M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z",
  },
  "VS Code": {
    viewBox: "0 0 128 128",
    fillRule: "evenodd",
    d: "M90.767 127.126a7.968 7.968 0 0 0 6.35-.244l26.353-12.681a8 8 0 0 0 4.53-7.209V21.009a8 8 0 0 0-4.53-7.21L97.117 1.12a7.97 7.97 0 0 0-9.093 1.548l-50.45 46.026L15.6 32.013a5.328 5.328 0 0 0-6.807.302l-7.048 6.411a5.335 5.335 0 0 0-.006 7.888L20.796 64 1.74 81.387a5.336 5.336 0 0 0 .006 7.887l7.048 6.411a5.327 5.327 0 0 0 6.807.303l21.974-16.68 50.45 46.025a7.96 7.96 0 0 0 2.743 1.793Zm5.252-92.183L57.74 64l38.28 29.058V34.943Z",
  },
  "Laragon": {
    viewBox: "0 0 24 24",
    d: "M12.843.979c-2.12-.096-3.477 1.439-3.477 1.439C2.52 2.5.791 8.429.75 8.552l-.248.74c-2.268 8.78 3.889 12.22 3.889 12.22.188.091.375-.066.375-.066.5-.31.252-.53.252-.53-1.43-1.742-1.595-5.864-1.596-5.899-.64-.532-1.248-1.318-1.111-2.342 0 0 .084-.51.584-.197 0 0 1.186.644 2.123.83-.001 0 .476.043.5.177 0 0 .374 1.752-.78 2.32.745.437 1.465.85 1.465.85.124 1.263.81 5.32.81 5.32.064.797.906.954.906.954.483.172 4.12.062 4.12.062 1.014-.044 1.062-.953 1.062-.953.015-.545.03-3.62.03-3.62.096-.575.766-.5.766-.5.703-.03.688.454.688.454-.017.515.045 3.496.045 3.496.03.858.781 1.125.781 1.125.488 0 .828-.004 1.365 0 .252.002 1.473 0 1.473 0 .55-.307 1.377-.969 1.377-.969 5.868-4.91 4.135-11.9 4.135-11.9C22.93 5.88 17.792 5.1 17.792 5.1c-.582-1.811-1.643-2.682-1.643-2.682-1.222-1.015-2.343-1.396-3.306-1.44zm5.006 4.273s1.845 3.08-1.727 7.86c.001.001-2.94 4.116-8.232 1.223 1.084.523 5.536 2.312 8.375-1.98 0 0 2.632-3.437 1.584-7.103zM6.703 8.868s1.296.036 1.341 1.82c0 0-1.02-2.668-3.271-.2 0 0 .404-1.729 1.93-1.62z",
  },
  "Git": {
    viewBox: "0 0 24 24",
    d: "M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z",
  },
  "GitHub": {
    viewBox: "0 0 24 24",
    d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
};