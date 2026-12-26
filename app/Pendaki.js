"use client";

import { useEffect, useRef } from "react";

/* ========================================
   PENDAKI KECIL DI HALAMAN 404
   jalan bolak-balik dengan langkah kaki sungguhan:
   ayunan kaki dihitung dari jarak yang ditempuh,
   jadi kakinya tidak pernah terlihat meluncur
======================================== */

/* ukuran tubuh dalam satuan gambar (tinggi pendaki = 100) */
const HIP = { x: 47, y: 54 };
const LEG = 23; // panjang paha = panjang betis
const SHOULDER = { x: 51, y: 25 };

export default function Pendaki({ className }) {
  const boxRef = useRef(null);
  const flipRef = useRef(null);
  const bodyRef = useRef(null);
  const armRef = useRef(null);
  const legRefs = useRef([]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const SWING = 24; // ayunan paha (derajat)
    const KNEE = 38; // tekukan lutut saat kaki diayun
    const SPEED = 0.3; // kecepatan jalan (x tinggi pendaki per detik)
    const PAUSE = 1.4; // berhenti sebentar di ujung (detik)
    const START = 1.6; // mulai jalan setelah pendaki muncul (detik)

    const setLeg = (leg, thigh, knee) => {
      if (!leg) return;
      leg.thigh.setAttribute("transform", `rotate(${thigh} ${HIP.x} ${HIP.y})`);
      leg.shin.setAttribute("transform", `rotate(${knee} ${HIP.x} ${HIP.y + LEG})`);
    };

    let frame = 0;
    let begin = 0;

    const draw = (now) => {
      if (!begin) begin = now;
      const height = box.offsetHeight;
      const range = height * 0.36; // jarak ke kiri dan kanan dari tengah
      const trip = range * 2;
      const tripTime = trip / (SPEED * height);
      const cycle = (tripTime + PAUSE) * 2;

      /* panjang satu langkah penuh dibulatkan supaya
         di ujung perjalanan kedua kaki pas berdiri rapat */
      const steps = Math.max(2, Math.round(trip / (height * 0.31)));
      const stride = (trip / steps) * 2;

      let t = (now - begin) / 1000 - START;
      let x = -range;
      let facing = 1;
      let travelled = 0;
      let pace = 0;

      if (t > 0) {
        t %= cycle;
        const half = cycle / 2;
        const back = t >= half;
        const local = back ? t - half : t;
        const k = Math.min(1, local / tripTime);
        /* mulai dan berhenti pelan */
        const eased = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const speedFactor = local < tripTime ? 1 - Math.abs(1 - 2 * k) : 0;

        travelled = eased * trip;
        x = back ? range - travelled : -range + travelled;
        facing = back ? -1 : 1;
        pace = Math.min(1, speedFactor * 2.2);
      }

      const phase = (travelled / stride) * Math.PI * 2;
      const legs = legRefs.current;

      [0, Math.PI].forEach((offset, i) => {
        const p = phase + offset;
        const thigh = -SWING * Math.sin(p);
        const knee = KNEE * Math.max(0, Math.cos(p)) * pace;
        setLeg(legs[i], thigh, knee);
      });

      /* badan naik turun sedikit, tangan ikut mengayun */
      const bob = -1.6 * Math.abs(Math.cos(phase)) * pace;
      bodyRef.current?.setAttribute("transform", `translate(0 ${bob})`);
      armRef.current?.setAttribute(
        "transform",
        `rotate(${SWING * 0.45 * Math.sin(phase)} ${SHOULDER.x} ${SHOULDER.y})`
      );

      box.style.translate = `${x}px 0`;
      flipRef.current.style.transform = facing < 0 ? "scaleX(-1)" : "none";

      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  const leg = (i, color) => (
    <g
      ref={(el) => {
        if (el) {
          legRefs.current[i] = {
            thigh: el,
            shin: el.querySelector("[data-shin]"),
          };
        }
      }}
      stroke={color}
    >
      <line x1={HIP.x} y1={HIP.y} x2={HIP.x} y2={HIP.y + LEG} />
      <g data-shin="">
        <line x1={HIP.x} y1={HIP.y + LEG} x2={HIP.x} y2={HIP.y + LEG * 2 - 4} />
        {/* sepatu */}
        <line
          x1={HIP.x - 1}
          y1={HIP.y + LEG * 2 - 3}
          x2={HIP.x + 7}
          y2={HIP.y + LEG * 2 - 3}
          strokeWidth="7"
        />
      </g>
    </g>
  );

  return (
    <div ref={boxRef} className={className} aria-hidden="true">
      <div ref={flipRef} style={{ width: "100%", height: "100%" }}>
        <svg
          viewBox="0 0 100 100"
          width="100%"
          height="100%"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="10"
          overflow="visible"
        >
          {/* kaki belakang (lebih gelap) */}
          {leg(1, "#8a8a90")}

          <g ref={bodyRef}>
            {/* tas carrier */}
            <rect x="29" y="20" width="15" height="29" rx="5" fill="#c9c9cd" />
            <rect x="30.5" y="15.5" width="12" height="6" rx="3" fill="#c9c9cd" />
            {/* badan */}
            <line x1="50" y1="24" x2="47" y2="51" stroke="#c9c9cd" strokeWidth="13" />
            {/* kepala */}
            <circle cx="53" cy="9" r="7.5" fill="#c9c9cd" />
            {/* tangan depan + tongkat */}
            <g ref={armRef}>
              <line x1={SHOULDER.x} y1={SHOULDER.y} x2="61" y2="43" stroke="#c9c9cd" strokeWidth="8" />
              <line x1="62" y1="35" x2="66" y2="98" stroke="#c9c9cd" strokeWidth="3.5" />
            </g>
          </g>

          {/* kaki depan */}
          {leg(0, "#c9c9cd")}
        </svg>
      </div>
    </div>
  );
}