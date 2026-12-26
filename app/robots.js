/* ========================================
   ROBOTS.TXT (otomatis jadi /robots.txt)
   izinkan Google membaca semua halaman, dan tunjukkan letak sitemap
======================================== */
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: "https://mochammadtegar.my.id/sitemap.xml",
    host: "https://mochammadtegar.my.id",
  };
}