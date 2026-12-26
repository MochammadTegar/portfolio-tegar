import {
  Geist,
  Geist_Mono,
  Great_Vibes,
  Oswald,
  Poppins,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
});

// Font tulisan raksasa "PORTFOLIO"
const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: "700",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/* ========================================
   JUDUL TAB, GOOGLE, DAN PREVIEW LINK
   - title & description: judul tab browser dan teks di Google
   - openGraph: kartu yang muncul saat link dikirim ke WhatsApp, LinkedIn, dll.
   - gambar kartunya otomatis diambil dari app/opengraph-image.jpg
   - verification: kode Google Search Console
   - canonical: alamat resmi, supaya alamat vercel.app tidak dianggap situs kedua
======================================== */
const SITE_URL = "https://mochammadtegar.my.id";
const TITLE = "Mochammad Tegar EB | Fullstack Developer & UI/UX Designer";
const DESCRIPTION =
  "Portfolio of Mochammad Tegar Efendi Bachtiar, a Fullstack Developer and UI/UX Designer. Explore projects, certificates, and the tools I use to design, build, and ship websites.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: "Mochammad Tegar Efendi Bachtiar", url: SITE_URL }],
  creator: "Mochammad Tegar Efendi Bachtiar",
  keywords: [
    "Mochammad Tegar",
    "Mochammad Tegar Efendi Bachtiar",
    "Fullstack Developer",
    "UI/UX Designer",
    "Web Developer Sukabumi",
    "Portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "EkcPmpRmZvBheHMd4OUZJUYHbWuCC5bYVMJbkei5LC0",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Mochammad Tegar",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

/* DATA UNTUK GOOGLE: memberi tahu bahwa ini situs pribadi Tegar
   (membantu saat orang mencari nama kamu) */
const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mochammad Tegar Efendi Bachtiar",
  alternateName: ["Mochammad Tegar", "Tegar"],
  url: SITE_URL,
  image: `${SITE_URL}/sopan.webp`,
  jobTitle: "Fullstack Developer & UI/UX Designer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sukabumi",
    addressCountry: "ID",
  },
  sameAs: [
    "https://www.linkedin.com/in/mochammad-tegar-efendi-b-2590b2217/",
    "https://github.com/MochammadTegar",
    "https://www.instagram.com/mchmmdtegar__",
  ],
};

// Warna bar browser di HP ikut gelap
export const viewport = {
  themeColor: "#0a0a0c",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${greatVibes.variable} ${oswald.variable} ${poppins.variable}`}
      style={{ backgroundColor: "#0a0a0c", colorScheme: "dark" }}
    >
      <body style={{ backgroundColor: "#0a0a0c", margin: 0 }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }}
        />
        {children}
      </body>
    </html>
  );
}