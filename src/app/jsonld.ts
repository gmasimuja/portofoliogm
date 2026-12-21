import {
  contact,
  faqs,
  lastUpdated,
  modelShowcase,
  publication,
  services,
  siteUrl,
  software,
} from "./data";

const personId = `${siteUrl}/#person`;
const serviceId = `${siteUrl}/#layanan`;
const websiteId = `${siteUrl}/#website`;

export const description =
  "Konsultan geofisika dan geoteknik di Laboratorium Fisika Bumi ITB. Survei MASW, seismic downhole dan crosshole, geolistrik/ERT 2D, pemodelan 3D geolistrik, GPR, dan uji in-situ untuk kelas situs, stabilitas lereng, deteksi rongga, dan eksplorasi air tanah di seluruh Indonesia.";

const lab = {
  "@type": "ResearchOrganization",
  name: "Laboratorium Fisika Bumi, Institut Teknologi Bandung",
  parentOrganization: {
    "@type": "CollegeOrUniversity",
    name: "Institut Teknologi Bandung",
    url: "https://www.itb.ac.id",
  },
};

const knowsAbout = [
  "Geofisika teknik",
  "Geoteknik",
  "Multichannel Analysis of Surface Waves (MASW)",
  "Seismic downhole",
  "Seismic crosshole",
  "Seismik refraksi",
  "Electrical Resistivity Tomography (ERT)",
  "Geolistrik",
  "Pemodelan 3D geolistrik",
  "Ground Penetrating Radar (GPR)",
  "Pressuremeter test",
  "Thermal resistivity tanah",
  "Kelas situs SNI 1726:2019",
  "Stabilitas lereng",
  "Deteksi rongga dan sinkhole karst",
  "Eksplorasi air tanah",
  "Analisis respons situs",
  ...software,
];

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: "Gantang Masimuja, M.T. | Konsultan Geofisika & Geoteknik",
      description,
      inLanguage: "id-ID",
      dateModified: lastUpdated.iso,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      about: { "@id": serviceId },
      primaryImageOfPage: { "@id": `${siteUrl}/#gambar-pemodelan-3d` },
      image: modelShowcase.images.map((img, i) => ({
        "@type": "ImageObject",
        ...(i === 0 ? { "@id": `${siteUrl}/#gambar-pemodelan-3d` } : {}),
        contentUrl: `${siteUrl}${img.src}`,
        width: img.width,
        height: img.height,
        name: img.label,
        caption: img.alt,
        creator: { "@id": personId },
        contentLocation: { "@type": "Place", name: "Polewali, Sulawesi Tenggara, Indonesia" },
      })),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: "Gantang Masimuja",
      inLanguage: "id-ID",
      publisher: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: "Gantang Masimuja",
      alternateName: ["Gantang Masimuja, M.T.", "G. Masimuja"],
      honorificSuffix: "M.T.",
      jobTitle: "Konsultan Geofisika dan Geoteknik",
      description,
      url: siteUrl,
      email: `mailto:${contact.email}`,
      worksFor: lab,
      affiliation: lab,
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Institut Teknologi Bandung",
        url: "https://www.itb.ac.id",
      },
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: "Magister Teknik Sipil",
          dateCreated: "2025",
          recognizedBy: { "@type": "CollegeOrUniversity", name: "Institut Teknologi Bandung" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: "Sarjana Fisika",
          dateCreated: "2019",
          recognizedBy: { "@type": "CollegeOrUniversity", name: "Institut Teknologi Bandung" },
        },
      ],
      knowsAbout,
      knowsLanguage: ["id", "en", "ar"],
      address: {
        "@type": "PostalAddress",
        addressRegion: "Jawa Tengah",
        addressCountry: "ID",
      },
      sameAs: [contact.linkedin, contact.github],
    },
    {
      "@type": "ProfessionalService",
      "@id": serviceId,
      name: "Gantang Masimuja, Konsultan Geofisika dan Geoteknik",
      description,
      url: siteUrl,
      email: contact.email,
      founder: { "@id": personId },
      employee: { "@id": personId },
      address: {
        "@type": "PostalAddress",
        addressRegion: "Jawa Tengah",
        addressCountry: "ID",
      },
      areaServed: [
        { "@type": "Country", name: "Indonesia" },
        { "@type": "Country", name: "Timor-Leste" },
      ],
      knowsAbout,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Layanan survei geofisika dan geoteknik",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.methods.join(", "),
            description: `${s.question} ${s.answer} Hasil: ${s.deliverables}.`,
            serviceType: s.methods[0],
            provider: { "@id": personId },
            areaServed: "Indonesia",
          },
        })),
      },
    },
    {
      "@type": "ScholarlyArticle",
      "@id": publication.url,
      headline: publication.title,
      name: publication.title,
      datePublished: publication.year,
      author: [{ "@type": "Person", name: "G. Handayani" }, { "@id": personId }],
      isPartOf: {
        "@type": "Periodical",
        name: "Journal of Physics: Conference Series",
      },
      identifier: { "@type": "PropertyValue", propertyID: "DOI", value: publication.doi },
      url: publication.url,
      inLanguage: "en",
      about: ["MASW", "Timbunan sangat padat", "Tambang Freeport"],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#tanya-jawab`,
      inLanguage: "id-ID",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export const jsonLdString = JSON.stringify(jsonLd).replace(/</g, "\\u003c");
