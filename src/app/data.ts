export const siteUrl = "https://portofoliogm.vercel.app";
export const lastUpdated = { iso: "2026-12-21", label: "Desember 2026" };

export const contact = {
  email: "gmasimuja@gmail.com",
  linkedin: "https://www.linkedin.com/in/gantangmasimuja/",
  github: "https://github.com/gmasimuja",
  cv: "/CV_Gantang_Masimuja.pdf",
  portfolioPdf:
    "https://drive.google.com/file/d/1Ldv6JTImdvt8BUOaXwKOI0rj4BSmcDyD/view?usp=sharing",
};

const rfqBody = [
  "Yth. Bapak Gantang Masimuja,",
  "",
  "Kami ingin meminta penawaran survei dengan rincian berikut:",
  "",
  "Perusahaan / instansi: ",
  "Nama proyek & lokasi: ",
  "Tujuan survei (mis. kelas situs, deteksi rongga, air tanah): ",
  "Perkiraan luas area / panjang lintasan: ",
  "Target kedalaman: ",
  "Jadwal yang diinginkan: ",
  "Dokumen pendukung (peta, layout, data bor) terlampir: ya / tidak",
  "",
  "Terima kasih.",
].join("\n");

export const rfqMailto = `mailto:${contact.email}?subject=${encodeURIComponent(
  "Permintaan penawaran survei geofisika",
)}&body=${encodeURIComponent(rfqBody)}`;

export type Service = {
  question: string;
  answer: string;
  methods: string[];
  deliverables: string;
  usedFor: string;
};

export const services: Service[] = [
  {
    question: "Berapa kelas situs dan parameter dinamik tanah di lokasi ini?",
    answer:
      "Profil kecepatan gelombang geser (Vs) dan gelombang P untuk analisis kegempaan, desain fondasi, dan analisis stabilitas lereng.",
    methods: [
      "MASW",
      "Seismic downhole",
      "Seismic crosshole",
      "Seismik refraksi",
      "Mikroseismik",
    ],
    deliverables:
      "Profil Vs terhadap kedalaman, Vs30 dan kelas situs (SNI 1726:2019), modulus dinamik",
    usedFor: "Gedung tinggi, bendungan, PLTN, jalan tol, lereng dan timbunan",
  },
  {
    question: "Apakah ada rongga, sinkhole, atau anomali di bawah tapak?",
    answer:
      "Pemetaan resistivitas 2D dan radar tanah untuk menemukan rongga karst, zona lemah, dan objek tertanam sebelum konstruksi.",
    methods: ["Geolistrik / ERT 2D", "GPR"],
    deliverables: "Penampang resistivitas & radargram terinterpretasi, peta zona anomali",
    usedFor: "Kawasan karst, fondasi pabrik dan gedung, jalan akses",
  },
  {
    question: "Seberapa luas sebaran lapisan dan anomali itu dalam tiga dimensi?",
    answer:
      "Hasil geolistrik dari banyak lintasan digabung menjadi satu model 3D, sehingga batas lapisan, akuifer, atau zona rongga terlihat utuh, bukan per penampang.",
    methods: ["Pemodelan 3D geolistrik"],
    deliverables:
      "Model blok 3D resistivitas, fence diagram antarlintasan, irisan horizontal per elevasi, isosurface zona anomali",
    usedFor: "Kawasan karst, eksplorasi air tanah, tapak industri dan tambang",
  },
  {
    question: "Di mana dan seberapa dalam sumber air tanahnya?",
    answer:
      "Identifikasi lapisan akuifer untuk menentukan titik dan kedalaman sumur bor yang paling menjanjikan.",
    methods: ["Geolistrik 1D & 2D", "ADMT"],
    deliverables: "Penampang akuifer, rekomendasi titik dan kedalaman bor",
    usedFor: "Kawasan industri, pelabuhan, pembangkit, permukiman",
  },
  {
    question: "Berapa resistivitas tanah untuk grounding dan kabel?",
    answer:
      "Pengukuran resistivitas listrik dan termal tanah sebagai input desain sistem pentanahan dan rating kabel.",
    methods: ["Geolistrik", "Thermal resistivity"],
    deliverables: "Nilai resistivitas listrik & termal per titik dan kedalaman",
    usedFor: "PLTS, gardu, kabel tanah dan kabel laut",
  },
  {
    question: "Bagaimana sifat tanah dan batuan langsung di lubang bor?",
    answer:
      "Uji in-situ dan logging di lubang bor untuk melengkapi data penyelidikan tanah konvensional.",
    methods: ["Pressuremeter (PMT)", "Logging gamma ray"],
    deliverables: "Kurva tekanan–deformasi, log litologi",
    usedFor: "Bendungan, terowongan, fondasi dalam",
  },
];

export type Project = {
  year: string;
  name: string;
  place: string;
  methods: string[];
  note?: string;
};

export type Sector = { sector: string; items: Project[] };

export const sectors: Sector[] = [
  {
    sector: "Energi dan pembangkit listrik",
    items: [
      {
        year: "2026",
        name: "Eksplorasi akuifer untuk proyek panas bumi Geo Dipa Energi",
        place: "Gunung Patuha, Jawa Barat",
        methods: ["Geolistrik"],
        note: "Koordinator lapangan, ERT 2D",
      },
      {
        year: "2024–2025",
        name: "Proyek panas bumi Star Energy",
        place: "Darajat & Gunung Salak, Jawa Barat",
        methods: ["Downhole"],
      },
      {
        year: "2025",
        name: "PLTS Pulau Bulan",
        place: "Kepulauan Riau",
        methods: ["Geolistrik", "Thermal resistivity"],
      },
      {
        year: "2024",
        name: "Proyek PLTN",
        place: "Kalimantan Barat",
        methods: ["Crosshole"],
      },
      {
        year: "2021",
        name: "Bendungan PLTA Tapanuli Selatan",
        place: "Sumatera Utara",
        methods: ["MASW", "Refraksi", "Logging"],
      },
    ],
  },
  {
    sector: "Gedung dan infrastruktur strategis",
    items: [
      {
        year: "2026",
        name: "Gedung DPR, DPD II, dan Otorita IKN",
        place: "Ibu Kota Nusantara, Kalimantan Timur",
        methods: ["MASW"],
      },
      {
        year: "2025",
        name: "Rumah Sakit Vertikal Riau & Jambi",
        place: "Riau dan Jambi",
        methods: ["MASW"],
      },
      {
        year: "2025",
        name: "Gedung Bank Indonesia",
        place: "",
        methods: ["Geolistrik", "GPR"],
      },
      {
        year: "2021",
        name: "Gedung Taspen Mandiri",
        place: "",
        methods: ["Downhole"],
      },
    ],
  },
  {
    sector: "Geohazard dan air tanah",
    items: [
      {
        year: "2026",
        name: "Deteksi rongga dan sinkhole di kawasan karst",
        place: "Baucau, Timor-Leste",
        methods: ["Geolistrik"],
        note: "ERT 2D, Wenner–Schlumberger",
      },
      {
        year: "2026",
        name: "Eksplorasi air tanah",
        place: "Cipada, Bandung",
        methods: ["Geolistrik", "ADMT"],
      },
    ],
  },
  {
    sector: "Riset dan pemodelan data",
    items: [
      {
        year: "2026",
        name: "Riset stabilitas lereng: survei MASW dua lintasan",
        place: "Cianjur, Jawa Barat",
        methods: ["MASW"],
        note: "Akuisisi dengan node seismik SmartSolo, pengolahan, dan laporan",
      },
      {
        year: "2026",
        name: "Hasil pemodelan 3D geolistrik",
        place: "Polewali, Sulawesi Tenggara",
        methods: ["Geolistrik", "Pemodelan 3D"],
        note: "Model 3D dari 8 lintasan ERT",
      },
    ],
  },
  {
    sector: "Transportasi dan sumber daya air",
    items: [
      {
        year: "2025",
        name: "Kabel laut PLN",
        place: "Sulawesi Tenggara",
        methods: ["Geolistrik"],
      },
      {
        year: "2021–2022",
        name: "Jalan Tol Semarang–Yogyakarta & Solo–Yogyakarta",
        place: "Jawa Tengah dan DIY",
        methods: ["Downhole", "MASW"],
      },
      {
        year: "2019–2022",
        name: "Bendungan Pulau Seram, Kebumen, Trenggalek, dan Tripa 3",
        place: "Maluku, Jawa, Aceh",
        methods: ["PMT", "Downhole", "Refraksi", "MASW"],
      },
    ],
  },
  {
    sector: "Industri dan pertambangan",
    items: [
      {
        year: "2024",
        name: "Timbunan PT Ceria",
        place: "Kolaka, Sulawesi Tenggara",
        methods: ["Downhole"],
      },
      {
        year: "2022",
        name: "Area PT Freeport Indonesia",
        place: "Tembagapura, Papua",
        methods: ["MASW"],
      },
      {
        year: "2022",
        name: "Kawasan Industri Batang",
        place: "Jawa Tengah",
        methods: ["Geolistrik"],
      },
      {
        year: "2019",
        name: "Smelter PT Antam",
        place: "Halmahera Timur, Maluku Utara",
        methods: ["Geolistrik", "Downhole"],
      },
    ],
  },
];

export const methodFilters = [
  "MASW",
  "Downhole",
  "Crosshole",
  "Refraksi",
  "Geolistrik",
  "Pemodelan 3D",
  "GPR",
  "Thermal resistivity",
  "PMT",
  "Logging",
  "ADMT",
];

export const steps = [
  {
    title: "Kebutuhan dan data awal",
    body: "Kita bahas tujuan survei, kondisi lapangan, dan data yang sudah ada (peta, layout, data bor) agar metode yang dipilih tepat sasaran.",
  },
  {
    title: "Proposal teknis dan biaya",
    body: "Rencana lintasan atau titik ukur, spesifikasi alat, jadwal, dan RAB yang rinci, siap untuk proses pengadaan.",
  },
  {
    title: "Akuisisi lapangan",
    body: "Pengukuran dengan kontrol kualitas data harian dan laporan progres, mengikuti aturan K3 di lokasi klien.",
  },
  {
    title: "Pengolahan dan interpretasi",
    body: "Inversi dan analisis data, lalu dikorelasikan dengan data geologi dan bor yang tersedia.",
  },
  {
    title: "Laporan dan presentasi",
    body: "Laporan teknis dengan penampang, tabel parameter, dan rekomendasi desain, dipresentasikan kepada tim proyek.",
  },
];

export const modelShowcase = {
  caption:
    "Contoh hasil pemodelan 3D geolistrik dari 8 lintasan ERT di Polewali, Sulawesi Tenggara: blok 3D dengan potongan sudut, fence diagram antarlintasan, dan irisan horizontal per elevasi. Skala resistivitas 1–500 Ohm.m, eksagerasi vertikal 1,5×. Klik gambar untuk ukuran penuh.",
  images: [
    {
      src: "/images/pemodelan-3d-geolistrik-polewali-blok-3d.webp",
      width: 1940,
      height: 1100,
      label: "Blok 3D resistivitas",
      alt: "Blok 3D model resistivitas hasil pemodelan geolistrik 8 lintasan ERT (L1–L8) di Polewali, Sulawesi Tenggara, dengan potongan sudut yang memperlihatkan zona resistivitas tinggi dan rendah hingga elevasi −44 m",
    },
    {
      src: "/images/pemodelan-3d-geolistrik-polewali-fence-diagram.webp",
      width: 1940,
      height: 1100,
      label: "Fence diagram 8 lintasan",
      alt: "Fence diagram penampang resistivitas 2D dari 8 lintasan ERT yang saling berpotongan, disusun dalam ruang 3D, Polewali, Sulawesi Tenggara",
    },
    {
      src: "/images/pemodelan-3d-geolistrik-polewali-irisan-elevasi.webp",
      width: 2000,
      height: 1040,
      label: "Irisan per elevasi",
      alt: "Delapan irisan horizontal model resistivitas 3D pada elevasi +5 m hingga −36 m dalam koordinat UTM, memperlihatkan sebaran lateral zona resistivitas, Polewali, Sulawesi Tenggara",
    },
  ],
};

export const publication = {
  authors: "G. Handayani & G. Masimuja",
  year: "2024",
  title: "MASW Measurements on Very Dense Fill of Freeport Mining",
  venue: "Journal of Physics: Conference Series 2734, 012016",
  doi: "10.1088/1742-6596/2734/1/012016",
  url: "https://doi.org/10.1088/1742-6596/2734/1/012016",
};

export const software = ["Res2DInv", "DEEPSOIL", "OpenQuake"];

export const faqs = [
  {
    q: "Apa itu survei MASW dan kapan dibutuhkan?",
    a: "MASW (Multichannel Analysis of Surface Waves) mengukur gelombang permukaan dari atas tanah untuk menghasilkan profil kecepatan gelombang geser (Vs) terhadap kedalaman. Hasilnya dipakai untuk menentukan Vs30 dan kelas situs sesuai SNI 1726:2019, menghitung parameter dinamik tanah, serta menjadi input analisis respons gempa dan stabilitas lereng. Metode ini tidak memerlukan lubang bor.",
  },
  {
    q: "Apa beda MASW, seismic downhole, dan seismic crosshole?",
    a: "MASW diukur sepenuhnya dari permukaan sehingga cepat dan mencakup lintasan panjang. Seismic downhole memakai satu lubang bor dengan sensor yang diturunkan per kedalaman, sehingga resolusi vertikalnya lebih tinggi. Seismic crosshole memakai dua lubang bor atau lebih dan mengukur gelombang yang merambat horizontal di antaranya, sehingga memberi nilai Vs dan Vp paling rinci per lapisan. Pilihan metode bergantung pada kebutuhan desain, ketersediaan lubang bor, dan anggaran.",
  },
  {
    q: "Bisakah geolistrik mendeteksi rongga atau sinkhole?",
    a: "Bisa. Survei geolistrik 2D (ERT) memetakan resistivitas bawah permukaan; rongga berisi udara biasanya tampak sebagai anomali resistivitas tinggi, sedangkan rongga berisi air atau lempung tampak rendah. Untuk rongga dangkal, geolistrik sering dikombinasikan dengan GPR, dan anomali penting sebaiknya dikonfirmasi dengan pengeboran.",
  },
  {
    q: "Apa itu pemodelan 3D geolistrik?",
    a: "Pemodelan 3D geolistrik menggabungkan hasil resistivitas dari banyak lintasan geolistrik menjadi satu volume tiga dimensi dalam koordinat sebenarnya. Dari model ini dibuat blok 3D, fence diagram antarlintasan, dan irisan horizontal per elevasi, sehingga sebaran lateral akuifer, zona lemah, atau rongga lebih mudah dipahami tim desain dibanding membaca penampang 2D satu per satu.",
  },
  {
    q: "Data apa yang perlu disiapkan untuk meminta penawaran survei?",
    a: "Lokasi proyek, tujuan survei (misalnya kelas situs, deteksi rongga, atau air tanah), perkiraan luas area atau panjang lintasan, target kedalaman, jadwal, serta data pendukung yang sudah ada seperti peta, layout, dan data bor. Dengan data itu proposal teknis dan biaya bisa disusun lebih tepat.",
  },
  {
    q: "Di wilayah mana layanan survei tersedia?",
    a: "Seluruh Indonesia dan luar negeri. Proyek yang pernah dikerjakan tersebar dari Aceh sampai Papua, termasuk Ibu Kota Nusantara, serta Baucau di Timor-Leste. Basis kerja di Jawa Tengah.",
  },
];

export const webProjects = [
  {
    title: "Ganesha Cendekia",
    desc: "Platform bimbingan belajar daring. Pendiri dan pengembang.",
    link: "https://ganeshacendekia.com",
  },
  {
    title: "Qurbanku Online",
    desc: "Pemesanan dan pengelolaan hewan kurban secara daring.",
    link: "https://qurbanku.online",
  },
  {
    title: "Solo Bangun Pratama",
    desc: "Company profile dan katalog layanan kontraktor konstruksi.",
    link: "https://solobangunpratama.com",
  },
  {
    title: "Otomasi asisten keuangan",
    desc: "Alur kerja n8n untuk rekonsiliasi data keuangan.",
    link: "",
  },
];
