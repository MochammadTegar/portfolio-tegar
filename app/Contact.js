"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Contact.module.css";

/* ========================================
   CONTACT (bagian paling bawah)
   - judul mengetik, sama seperti section lain
   - kiri: status, email, lokasi, logo sosmed
   - kanan: form, pesan langsung terkirim ke email lewat /api/contact
   - footer kecil di paling bawah
======================================== */

// GANTI LINK DI SINI
const LINKS = {
  whatsapp: "https://wa.me/6281280224834",
  instagram: "https://www.instagram.com/mchmmdtegar__",
  tiktok: "https://www.tiktok.com/@Tgrrr",
  linkedin: "https://www.linkedin.com/in/mochammad-tegar-efendi-b-2590b2217/",
  github: "https://github.com/MochammadTegar",
  maps: "https://www.google.com/maps/search/?api=1&query=Sukabumi%2C+Indonesia",
};

const TEXT = {
  EN: {
    title: ["Contact", "Me"],
    lead: "Whether it's a job opportunity, a freelance project, or a collaboration, let's talk.",
    status: "Available for freelance, collaboration & full-time roles",
    intro:
      "Looking for a developer to join your team? I'm ready to start. I also take on freelance projects and love collaborating on new ideas. Send me a message through the form or reach me directly, I usually reply within 24 hours.",
    email: "Email",
    location: "Location",
    place: "Sukabumi, Indonesia · Open to remote",
    connect: "Connect with me",
    name: "Name",
    namePlaceholder: "Your name",
    mailPlaceholder: "you@email.com",
    message: "Message",
    messagePlaceholder: "Write your message here...",
    note: "I usually reply within 24 hours",
    send: "Send message",
    sending: "Sending...",
    sent: "Message sent",
    sentNote: "Thank you! I'll get back to you soon.",
    failed: "Failed to send. Please try again or email me directly.",
    hireDraft: "Hi Tegar, I'd like to discuss a job opportunity / project with you. ",
  },
  ID: {
    title: ["Hubungi", "Saya"],
    lead: "Baik untuk lowongan kerja, proyek freelance, maupun kolaborasi, mari berdiskusi.",
    status: "Terbuka untuk freelance, kolaborasi & lowongan kerja",
    intro:
      "Sedang mencari developer untuk bergabung di tim? Saya siap mulai. Saya juga menerima proyek freelance dan senang berkolaborasi di ide baru. Kirim pesan lewat form atau hubungi saya langsung, biasanya saya membalas dalam 24 jam.",
    email: "Email",
    location: "Lokasi",
    place: "Sukabumi, Indonesia · Bisa remote",
    connect: "Terhubung dengan saya",
    name: "Nama",
    namePlaceholder: "Nama kamu",
    mailPlaceholder: "kamu@email.com",
    message: "Pesan",
    messagePlaceholder: "Tulis pesan di sini...",
    note: "Biasanya saya membalas dalam 24 jam",
    send: "Kirim pesan",
    sending: "Mengirim...",
    sent: "Pesan terkirim",
    sentNote: "Terima kasih! Saya akan segera membalas.",
    failed: "Gagal terkirim. Coba lagi atau email saya langsung.",
    hireDraft: "Halo Tegar, saya ingin berdiskusi tentang lowongan kerja / proyek dengan Anda. ",
  },
};

/* LOGO SOSMED (satu warna, ikut warna teks) */
const ICONS = {
  whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
  instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  github: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
};

function Icon({ name }) {
  if (name === "linkedin") {
    // kotak dengan huruf "in" yang dilubangi
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fillRule="evenodd"
          fill="currentColor"
          d="M4 1.5h16A2.5 2.5 0 0 1 22.5 4v16a2.5 2.5 0 0 1-2.5 2.5H4A2.5 2.5 0 0 1 1.5 20V4A2.5 2.5 0 0 1 4 1.5ZM5.2 9.3v9.4h2.9V9.3Zm1.45-4.6a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Zm3.85 4.6v9.4h2.9v-4.8c0-1.3.3-2.5 1.9-2.5s1.6 1.5 1.6 2.6v4.7h2.9v-5.3c0-2.5-.5-4.4-3.4-4.4-1.5 0-2.6.7-3.1 1.6V9.3Z"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d={ICONS[name]} />
    </svg>
  );
}

const SOCIALS = [
  ["whatsapp", "WhatsApp"],
  ["instagram", "Instagram"],
  ["tiktok", "TikTok"],
  ["linkedin", "LinkedIn"],
  ["github", "GitHub"],
];

const ARROW = (
  <svg className={styles.arrow} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M7 17L17 7M9 7H17V15"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CHECK = (
  <svg className={styles.arrow} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 12.5L10 17.5L19 7"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const isCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* JUDUL MENGETIK (sama seperti section lain) */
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

export default function Contact({ language = "EN", email = "" }) {
  const t = TEXT[language] || TEXT.EN;
  const bodyRef = useRef(null);
  const infoRef = useRef(null);
  const locationRef = useRef(null);
  const socialsRef = useRef(null);
  const messageRef = useRef(null);
  const areaRef = useRef(null);
  const sendRef = useRef(null);
  const connectRef = useRef(null);
  const resetRef = useRef(null);
  const [status, setStatus] = useState("idle");

  // isi muncul berurutan saat terlihat, garis-garisnya digambar dari kiri
  useEffect(() => {
    const body = bodyRef.current;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) body.classList.add(styles.in);
        else if (entry.boundingClientRect.top > 0) body.classList.remove(styles.in);
      },
      { threshold: 0.2 }
    );
    watch.observe(body);
    return () => watch.disconnect();
  }, []);

  // KIRI-KANAN PRESISI (laptop): garis bawah Message segaris dengan garis bawah Location,
  // CONNECT WITH ME + logo sejajar dengan tombol kirim. Dihitung ulang saat ukuran / bahasa berubah.
  useEffect(() => {
    const area = areaRef.current;
    const send = sendRef.current;
    let frame = 0;

    // jarak naik-turun dari animasi muncul, supaya yang diukur posisi akhirnya
    function lift(el) {
      const move = getComputedStyle(el).transform;
      return move === "none" ? 0 : new DOMMatrix(move).m42;
    }

    function align() {
      frame = 0;
      const connect = connectRef.current;
      area.style.height = "";
      connect.style.marginTop = "";
      if (window.innerWidth <= 760) return; // di HP form ada di bawah, tidak perlu disejajarkan

      // 1. garis bawah Message segaris dengan garis bawah Location
      const location = locationRef.current;
      const lineLeft = location.getBoundingClientRect().bottom - lift(location);
      const lineRight = area.getBoundingClientRect().bottom - lift(messageRef.current);
      if (lineLeft > lineRight) area.style.height = `${area.offsetHeight + lineLeft - lineRight}px`;

      // 2. CONNECT WITH ME + logo, tengahnya sejajar dengan tengah tombol kirim
      connect.style.marginTop = "0px";
      const top = connect.getBoundingClientRect().top - lift(connect);
      const bottom = socialsRef.current.getBoundingClientRect().bottom;
      const button = send.querySelector("button").getBoundingClientRect();
      const middleButton = button.top - lift(send) + button.height / 2;
      connect.style.marginTop = `${Math.max(0, middleButton - (top + bottom) / 2)}px`;
    }

    function handle() {
      if (!frame) frame = requestAnimationFrame(align);
    }

    const watch = new ResizeObserver(handle);
    watch.observe(infoRef.current);
    window.addEventListener("resize", handle);
    document.fonts.ready.then(handle);
    handle();

    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      window.removeEventListener("resize", handle);
    };
  }, [language]);

  // FORM: pesan dikirim ke /api/contact, lalu diteruskan ke email lewat Resend
  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("send");

      form.reset();
      setStatus("sent");
      clearTimeout(resetRef.current);
      resetRef.current = setTimeout(() => setStatus("idle"), 6000);
    } catch {
      setStatus("error");
    }
  }

  useEffect(() => () => clearTimeout(resetRef.current), []);

  // TOMBOL HIRE ME (di navbar): isi awal pesan + kursor langsung di kolom yang masih kosong
  const draftRef = useRef(t.hireDraft);
  useEffect(() => {
    draftRef.current = t.hireDraft;
  }, [t.hireDraft]);
  useEffect(() => {
    function prepare() {
      const area = areaRef.current;
      const name = area.form.elements.namedItem("name");
      if (!area.value.trim()) area.value = draftRef.current;
      const target = name.value.trim() ? area : name;
      target.focus({ preventScroll: true });
      if (target === area) area.setSelectionRange(area.value.length, area.value.length);
    }
    window.addEventListener("portfolio:hire", prepare);
    return () => window.removeEventListener("portfolio:hire", prepare);
  }, []);

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.head}>
        <TypingTitle first={t.title[0]} second={t.title[1]} />
        <p className={styles.lead}>{t.lead}</p>
      </div>

      <div className={styles.body} ref={bodyRef}>
        {/* KIRI: info */}
        <div className={styles.info} ref={infoRef}>
          <p className={styles.status} style={{ "--d": 0 }}>
            <i aria-hidden="true" />
            {t.status}
          </p>
          <p className={styles.intro} style={{ "--d": 1 }}>
            {t.intro}
          </p>

          <a className={styles.row} href={`mailto:${email}`} style={{ "--d": 2 }}>
            <span className={styles.label}>{t.email}</span>
            <span className={styles.value}>{email}</span>
            {ARROW}
          </a>
          <a
            ref={locationRef}
            className={styles.row}
            href={LINKS.maps}
            target="_blank"
            rel="noopener noreferrer"
            style={{ "--d": 3 }}
          >
            <span className={styles.label}>{t.location}</span>
            <span className={styles.value}>{t.place}</span>
            {ARROW}
          </a>

          <span
            ref={connectRef}
            className={`${styles.label} ${styles.connect}`}
            style={{ "--d": 4 }}
          >
            {t.connect}
          </span>
          <div className={styles.socials} ref={socialsRef}>
            {SOCIALS.map(([key, label], i) => (
              <a
                key={key}
                href={LINKS[key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                style={{ "--d": 5 + i * 0.5 }}
              >
                <Icon name={key} />
              </a>
            ))}
          </div>
        </div>

        {/* KANAN: form */}
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.pair}>
            <label className={styles.field} style={{ "--d": 1 }}>
              <span className={styles.label}>{t.name}</span>
              <input name="name" type="text" maxLength={80} placeholder={t.namePlaceholder} required />
            </label>
            <label className={styles.field} style={{ "--d": 1.5 }}>
              <span className={styles.label}>Email</span>
              <input name="email" type="email" maxLength={120} placeholder={t.mailPlaceholder} required />
            </label>
          </div>
          <label className={styles.field} style={{ "--d": 2.5 }} ref={messageRef}>
            <span className={styles.label}>{t.message}</span>
            <textarea ref={areaRef} name="message" rows={4} maxLength={4000} placeholder={t.messagePlaceholder} required />
          </label>
          {/* jebakan bot: tidak terlihat oleh pengunjung */}
          <input
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className={styles.trap}
          />
          <div className={styles.send} style={{ "--d": 3.5 }} ref={sendRef}>
            <span className={status === "error" ? styles.noteError : undefined} aria-live="polite">
              {status === "sent" ? t.sentNote : status === "error" ? t.failed : t.note}
            </span>
            <button
              type="submit"
              className={`${styles.button} ${status === "sent" ? styles.done : ""}`}
              disabled={status === "sending"}
            >
              {status === "sending" ? t.sending : status === "sent" ? t.sent : t.send}
              {status === "sent" ? CHECK : status === "sending" ? null : ARROW}
            </button>
          </div>
        </form>
      </div>

      {/* FOOTER */}
      <footer className={styles.footer}>
        © 2026 Mochammad Tegar Efendi Bachtiar. All rights reserved.
      </footer>
    </section>
  );
}