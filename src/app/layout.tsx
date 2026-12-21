import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { siteUrl } from "./data";
import { jsonLdString } from "./jsonld";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const title = "Gantang Masimuja, M.T. | Konsultan Geofisika & Geoteknik";
const metaDescription =
  "Konsultan geofisika & geoteknik, Lab Fisika Bumi ITB: survei MASW, downhole, crosshole, geolistrik/ERT, pemodelan 3D, GPR untuk kelas situs, lereng, rongga, air tanah.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Gantang Masimuja" },
  description: metaDescription,
  applicationName: "Gantang Masimuja",
  keywords: [
    "konsultan geofisika",
    "jasa survei geofisika",
    "survei MASW",
    "seismic downhole",
    "seismic crosshole",
    "kelas situs SNI 1726:2019",
    "Vs30",
    "survei geolistrik",
    "ERT 2D",
    "pemodelan 3D geolistrik",
    "deteksi rongga",
    "sinkhole karst",
    "stabilitas lereng",
    "eksplorasi air tanah",
    "GPR",
    "geoteknik",
    "Laboratorium Fisika Bumi ITB",
    "geophysical survey Indonesia",
  ],
  authors: [{ name: "Gantang Masimuja", url: siteUrl }],
  creator: "Gantang Masimuja",
  category: "Geophysical and geotechnical engineering services",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Gantang Masimuja",
    title,
    description: metaDescription,
    firstName: "Gantang",
    lastName: "Masimuja",
  },
  twitter: { card: "summary_large_image", title, description: metaDescription },
  formatDetection: { telephone: false },
  other: { "geo.region": "ID" },
};

export const viewport: Viewport = {
  themeColor: "#f4f6f5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${archivo.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
        {children}
      </body>
    </html>
  );
}
