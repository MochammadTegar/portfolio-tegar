import Link from "next/link";
import Pendaki from "./Pendaki";
import styles from "./not-found.module.css";

/* ========================================
   HALAMAN 404 (alamat tidak ditemukan)
   angka 404 berisi pemandangan gunung berkabut,
   pendaki kecil melangkah bolak-balik di atas angka 0 (Pendaki.js)
======================================== */
export const metadata = {
    title: "404 | Mochammad Tegar EB",
};

export default function NotFound() {
  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>Error 404</p>

      <div className={styles.stage}>
        <Pendaki className={styles.walker} />

        <h1 className={styles.big}>404</h1>
      </div>

      <div className={styles.content}>
        <h2 className={styles.title}>
          Page <span>not found</span>
        </h2>
        <p className={styles.text}>
          Looks like you wandered off the trail. The page you are looking for
          does not exist or has been moved.
        </p>

        <Link href="/" className={styles.button}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M19 12H5M11 6L5 12L11 18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Back to home
        </Link>
      </div>

      <footer className={styles.footer}>mochammadtegar.my.id</footer>
    </main>
  );
}