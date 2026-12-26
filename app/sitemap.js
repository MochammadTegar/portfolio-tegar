/* ========================================
   SITEMAP (otomatis jadi /sitemap.xml)
   daftar halaman untuk dikirim di Google Search Console
======================================== */
export default function sitemap() {
  return [
    {
      url: "https://mochammadtegar.my.id",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}