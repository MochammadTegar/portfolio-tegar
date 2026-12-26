"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Syne } from "next/font/google";
import styles from "./page.module.css";
import About from "./About";
import Portfolio from "./Portfolio";
import Process from "./Process";
import Contact from "./Contact";

// huruf untuk logo "Tegar"
const logoFont = Syne({ subsets: ["latin"], weight: "700" });

// GANTI DENGAN ALAMAT EMAIL KAMU (tampil di bagian Contact)
const EMAIL = "tegarefendi98@gmail.com";

/* ========================================
   OPENING: "Hello Everyone" → "I'm ..." → "Welcome to my Portfolio Website"
   - tiap kalimat muncul huruf per huruf dari buram, lalu memudar
   - muncul sekali per kunjungan (tab baru = muncul lagi)
   - dilewati kalau pengunjung mematikan animasi di perangkatnya
======================================== */
// at = kapan kalimat mulai muncul, out = kapan mulai hilang (ms)
const INTRO_LINES = [
  { text: ["Hello Everyone"], size: "introBig", at: 150, out: 1350 },
  { text: ["I'm Mochammad Tegar Efendi B"], size: "introSmall", at: 1800, out: 3200 },
  { text: ["Welcome to my", "Portfolio Website"], size: "introMid", at: 3750 },
];
const LETTER_IN = 22; // jeda antar huruf saat muncul (ms)
const LETTER_OUT = 8; // jeda antar huruf saat hilang (ms)
const INTRO_HOLD = 5150; // lama opening sebelum tirai naik (ms)
const INTRO_LIFT = 700; // lama tirai naik (ms), samakan dengan .introCurtain

function Intro({ onReveal, onDone }) {
  const [lifting, setLifting] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden"; // halaman belum bisa di-scroll

    const reveal = setTimeout(() => {
      setLifting(true);
      onReveal(); // animasi masuk Home mulai bersamaan dengan tirai naik
    }, INTRO_HOLD);

    const done = setTimeout(() => {
      document.documentElement.style.overflow = "";
      onDone();
    }, INTRO_HOLD + INTRO_LIFT + 100);

    return () => {
      clearTimeout(reveal);
      clearTimeout(done);
      document.documentElement.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`${styles.intro} ${lifting ? styles.introOut : ""}`} aria-hidden="true">
      <div className={styles.introCurtain}>
        {INTRO_LINES.map((line, n) => {
          let count = 0; // urutan huruf di kalimat ini

          return (
            <p key={n} className={`${styles.introLine} ${styles[line.size]}`}>
              {line.text.map((row) => (
                <span key={row} className={styles.introRow}>
                  {[...row].map((letter, i) => {
                    const k = count++;
                    return (
                      <span
                        key={i}
                        className={line.out ? styles.introLetterGo : styles.introLetter}
                        style={{
                          "--in": `${line.at + k * LETTER_IN}ms`,
                          "--out": `${(line.out ?? 0) + k * LETTER_OUT}ms`,
                        }}
                      >
                        {letter === " " ? "\u00a0" : letter}
                      </span>
                    );
                  })}
                </span>
              ))}
            </p>
          );
        })}
      </div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  // OPENING: "wait" = tirai hitam menunggu, "play" = opening jalan, "off" = selesai / dilewati
  const [intro, setIntro] = useState("wait");
  const [revealed, setRevealed] = useState(false); // animasi masuk Home boleh mulai
  const [language, setLanguage] = useState("EN");
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const headerRef = useRef(null);
  const heroRef = useRef(null);
  const bigMoveRef = useRef(null);
  const photoMoveRef = useRef(null);
  const photoShadeRef = useRef(null);
  const titleLeftRef = useRef(null);
  const titleRightRef = useRef(null);
  const heroLabelRef = useRef(null);

  // TEKS BAHASA
  const translations = {
    EN: {
      menuOpen: "Open menu",
      menuClose: "Close menu",
      chooseLanguage: "Choose language",

      home: "Home",
      about: "About",
      portfolio: "Portfolio",
      contact: "Contact",

      // Judul hero di kiri bawah, deskripsi di kanan bawah
      heroTitle: ["Fullstack", "Developer"],
      heroLabel: "Mochammad Tegar Efendi B",
      heroDescription:
        "I design and build complete websites, from the interface to the back end.",
      hireMe: "Hire Me",

      photoAlt: "Photo of Mochammad Tegar",
    },

    ID: {
      menuOpen: "Buka menu",
      menuClose: "Tutup menu",
      chooseLanguage: "Pilih bahasa",

      home: "Beranda",
      about: "Tentang",
      portfolio: "Portofolio",
      contact: "Kontak",

      heroTitle: ["Fullstack", "Developer"],
      heroLabel: "Mochammad Tegar Efendi B",
      heroDescription:
        "Saya merancang dan membangun website utuh, dari tampilan sampai back end.",
      hireMe: "Hire Saya",

      photoAlt: "Foto Mochammad Tegar",
    },
  };

  const t = translations[language];

  // PENGATURAN LATAR BELAKANG DAN BAHASA
  useEffect(() => {
    document.body.style.backgroundColor = "#0a0a0c";

    const savedLanguage = localStorage.getItem("portfolio-language");

    if (savedLanguage === "EN" || savedLanguage === "ID") {
      setLanguage(savedLanguage);
    }

    return () => {
      document.body.style.backgroundColor = "";
    };
  }, []);

  // EFEK NAVBAR SAAT SCROLL
  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // MENDETEKSI MENU AKTIF BERDASARKAN POSISI SCROLL
  useEffect(() => {
    function handleActiveSection() {
      // bagian terakhir yang sudah melewati batas ini dianggap aktif
      const limit = window.innerHeight * 0.4;
      let current = "home";

      ["about", "portfolio", "contact"].forEach((id) => {
        const section = document.getElementById(id);

        if (section && section.getBoundingClientRect().top <= limit) {
          current = id;
        }
      });

      setActiveSection(current);
    }

    handleActiveSection();

    window.addEventListener("scroll", handleActiveSection, { passive: true });
    window.addEventListener("resize", handleActiveSection);

    return () => {
      window.removeEventListener("scroll", handleActiveSection);
      window.removeEventListener("resize", handleActiveSection);
    };
  }, []);

  // MENUTUP MENU HAMBURGER JIKA MENGEKLIK AREA LUAR
  useEffect(() => {
    function handleOutsideClick(event) {
      // klik di luar navbar menutup menu hamburger
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // KUNCI SCROLL SAAT MENU HAMBURGER TERBUKA
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // TUTUP MENU JIKA LAYAR MELEBAR (keluar dari mode mobile)
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 600) setMenuOpen(false);
    }

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // EFEK SCROLL HOME KE ABOUT:
  // foto tertinggal sambil mengecil dan meredup, judul membelah, nama naik.
  // Browser modern: dijalankan CSS (animation-timeline di page.module.css) supaya mulus di HP.
  // Browser lama: dihitung di sini setiap frame.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (CSS.supports("animation-timeline: view()")) return;

    let frame = 0;

    function update() {
      frame = 0;
      const hero = heroRef.current;
      if (!hero) return;

      const y = window.scrollY;
      const height = hero.offsetHeight;
      if (y > height * 1.2) return; // Home sudah jauh lewat, tidak perlu dihitung

      const p = Math.min(1, Math.max(0, y / height)); // 0 = paling atas, 1 = Home lewat
      const split = p * window.innerWidth * 0.45;

      photoMoveRef.current.style.transform = `translateY(${y * 0.3}px) scale(${1 - p * 0.18})`;
      // meredup pakai lapisan gelap (lebih ringan dari filter, jadi scroll tetap mulus)
      photoShadeRef.current.style.opacity = (p * 0.6).toFixed(3);
      bigMoveRef.current.style.transform = `translateY(${-y * 0.12}px)`;
      bigMoveRef.current.style.opacity = 1 - p * 0.9;
      titleLeftRef.current.style.transform = `translateX(${-split}px)`;
      titleRightRef.current.style.transform = `translateX(${split}px)`;
      titleLeftRef.current.style.opacity = 1 - p * 1.4;
      titleRightRef.current.style.opacity = 1 - p * 1.4;
      heroLabelRef.current.style.transform = `translateY(${-p * 90}px)`;
      heroLabelRef.current.style.opacity = 1 - p * 1.8;
    }

    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // EFEK PORTFOLIO KE CARA KERJA (bahasa gerak sama dengan Home ke About):
  // judul naik dan memudar, tiga folder membelah (kiri, tengah turun, kanan) sambil meredup,
  // section Cara Kerja naik menutupinya. About dan Contact cukup muncul memudar (sudah ada di section-nya).
  // Browser modern: dijalankan CSS (bagian paling bawah page.module.css) supaya mulus di HP.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (CSS.supports("timeline-scope: --process")) return;

    const portfolio = document.getElementById("portfolio");
    const next = document.getElementById("process");
    if (!portfolio || !next) return;

    const intro = portfolio.querySelector("[data-intro]");
    const folders = ["project", "certificate", "stack"].map((id) =>
      portfolio.querySelector(`[data-folder="${id}"]`)
    );
    let frame = 0;

    function update() {
      frame = 0;
      const screen = window.innerHeight;
      // 0 = Cara Kerja baru muncul di bawah layar, 1 = sudah menutupi layar
      const top = next.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (screen - top) / screen));
      const mobile = window.innerWidth <= 760;
      const width = window.innerWidth;

      if (intro) {
        intro.style.translate = p ? `0 ${(-p * 90).toFixed(1)}px` : "";
        intro.style.opacity = p ? (1 - p * 1.6).toFixed(3) : "";
      }

      folders.forEach((folder, i) => {
        if (!folder) return;
        if (!p) {
          folder.style.translate = "";
          folder.style.opacity = "";
          return;
        }
        // laptop: kiri - tengah turun - kanan. HP (bertumpuk): kiri - kanan - kiri
        const side = mobile ? (i % 2 ? 1 : -1) : i - 1;
        const x = side * p * width * (mobile ? 0.35 : 0.22);
        const y = (mobile ? 0.1 : side === 0 ? 0.25 : 0.12) * p * screen;
        folder.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
        folder.style.opacity = (1 - p * 1.1).toFixed(3);
      });
    }

    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // OPENING: hanya tampil di kunjungan pertama
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("introSeen") === "1";
    } catch {}

    if (calm || seen) {
      setIntro("off");
      setRevealed(true);
    } else {
      setIntro("play");
    }
  }, []);

  // MENGUBAH DAN MENYIMPAN PILIHAN BAHASA
  function changeLanguage(selectedLanguage) {
    setLanguage(selectedLanguage);

    localStorage.setItem("portfolio-language", selectedLanguage);
  }

  // MENUTUP MENU MOBILE
  function closeMenu() {
    setMenuOpen(false);
  }

  // TOMBOL HIRE ME: meluncur ke form Contact, lalu form siap diketik
  function handleHireClick(event) {
    event.preventDefault();
    setMenuOpen(false);
    setActiveSection("contact");

    const form = document.querySelector("#contact form");
    if (!form) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    form.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" });
    window.dispatchEvent(new Event("portfolio:hire"));
  }

  // MEMILIH MENU
  function selectSection(section) {
    setActiveSection(section);
    closeMenu();
  }

  return (
    <main className={styles.home}>
      {/* LATAR REDUP SAAT MENU MOBILE TERBUKA */}
      <div
        className={`${styles.backdrop} ${
          menuOpen ? styles.backdropOpen : ""
        }`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* OPENING */}
      {intro === "wait" && <div className={styles.intro} aria-hidden="true"><div className={styles.introCurtain} /></div>}
      {intro === "play" && (
        <Intro
          onReveal={() => setRevealed(true)}
          onDone={() => {
            // ditandai sudah dilihat setelah opening selesai
            try {
              sessionStorage.setItem("introSeen", "1");
            } catch {}
            setIntro("off");
          }}
        />
      )}

      {/* NAVBAR */}
      <header
        ref={headerRef}
        className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${
          revealed ? styles.headerIn : ""
        }`}
      >
        {/* LOGO */}
        <a
          href="#home"
          className={`${styles.brand} ${logoFont.className}`}
          onClick={() => selectSection("home")}
          aria-label="Mochammad Tegar"
        >
          Tegar
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? t.menuClose : t.menuOpen}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
        >
          <span />
          <span />
          <span />
        </button>

        {/* NAVIGATION */}
        <nav
          id="main-nav"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
        >
          <a
            href="#home"
            className={activeSection === "home" ? styles.active : ""}
            aria-current={activeSection === "home" ? "location" : undefined}
            onClick={() => selectSection("home")}
          >
            {t.home}
          </a>

          <a
            href="#about"
            className={activeSection === "about" ? styles.active : ""}
            aria-current={activeSection === "about" ? "location" : undefined}
            onClick={() => selectSection("about")}
          >
            {t.about}
          </a>

          <a
            href="#portfolio"
            className={activeSection === "portfolio" ? styles.active : ""}
            aria-current={
              activeSection === "portfolio" ? "location" : undefined
            }
            onClick={() => selectSection("portfolio")}
          >
            {t.portfolio}
          </a>

          <a
            href="#contact"
            className={activeSection === "contact" ? styles.active : ""}
            aria-current={activeSection === "contact" ? "location" : undefined}
            onClick={() => selectSection("contact")}
          >
            {t.contact}
          </a>
        </nav>

        {/* HIRE ME */}
        <a
          href="#contact"
          onClick={handleHireClick}
          className={styles.hire}
        >
          {t.hireMe}
        </a>

        {/* LANGUAGE SWITCH: EN di kiri, ID di kanan, bulatannya bendera */}
        <button
          type="button"
          role="switch"
          aria-checked={language === "ID"}
          aria-label={t.chooseLanguage}
          className={`${styles.languageSwitch} ${
            language === "ID" ? styles.languageSwitchId : ""
          }`}
          onClick={() => changeLanguage(language === "EN" ? "ID" : "EN")}
        >
          <span className={styles.switchText} aria-hidden="true">
            {language === "EN" ? "ID" : "EN"}
          </span>
          <span className={styles.switchKnob} aria-hidden="true">
            {language}
          </span>
        </button>
      </header>

      {/* HOME SECTION */}
      <section
        ref={heroRef}
        className={`${styles.hero} ${revealed ? styles.heroEntrance : ""}`}
        id="home"
      >
        <div className={styles.stage}>
          {/* cahaya lembut di belakang badan */}
          <div className={styles.glow} aria-hidden="true" />

          {/* TEKS RAKSASA DI BELAKANG FOTO */}
          <div className={styles.bigMove} ref={bigMoveRef} aria-hidden="true">
            <div className={styles.big}>PORTFOLIO</div>
          </div>

          {/* FOTO */}
          <div className={styles.photoFrame}>
            <div className={styles.photoMove} ref={photoMoveRef}>
              <Image
                src="/sopan.webp"
                alt={t.photoAlt}
                fill
                priority
                sizes="(max-width: 600px) 90vw, 560px"
                className={styles.photo}
                unoptimized
              />
              {/* lapisan gelap berbentuk badan, untuk efek meredup saat scroll */}
              <div className={styles.photoShade} ref={photoShadeRef} aria-hidden="true" />
            </div>
          </div>

          {/* JUDUL (KIRI) */}
          <h1 className={styles.front}>
            {/* tiap huruf naik dari balik garis dasar; di desktop FULLSTACK dari kiri, DEVELOPER dari kanan, bareng */}
            <span className={styles.titleLeft} ref={titleLeftRef}>
              {[...t.heroTitle[0]].map((letter, i) => (
                <span
                  key={i}
                  className={styles.heroLetter}
                  style={{
                    "--i": i,
                    "--m": i / Math.max(t.heroTitle[0].length - 1, 1),
                  }}
                >
                  {letter}
                </span>
              ))}
            </span>
            <br />
            <span className={styles.titleRight} ref={titleRightRef}>
              {[...t.heroTitle[1]].map((letter, i) => (
                <span
                  key={i}
                  className={styles.heroLetter}
                  style={{
                    "--i": t.heroTitle[0].length + i,
                    "--m":
                      (t.heroTitle[1].length - 1 - i) /
                      Math.max(t.heroTitle[1].length - 1, 1),
                  }}
                >
                  {letter}
                </span>
              ))}
            </span>
          </h1>

          {/* DESKRIPSI (KANAN) */}
          <p className={styles.heroDesc}>{t.heroDescription}</p>
        </div>

        {/* BARIS BAWAH: NAMA */}
        <div className={styles.heroActions}>
          <span className={styles.heroLabel} ref={heroLabelRef}>
            {t.heroLabel}
          </span>
        </div>

        {/* bawah foto memudar ke hitam, menyambung ke pita nama */}
        <div className={styles.heroFade} aria-hidden="true" />
      </section>

      {/* ABOUT SECTION */}
      <About language={language} />

      {/* PORTFOLIO SECTION */}
      <Portfolio language={language} />

      {/* CARA KERJA */}
      <Process language={language} />

      {/* CONTACT + FOOTER */}
      <Contact language={language} email={EMAIL} />
    </main>
  );
}