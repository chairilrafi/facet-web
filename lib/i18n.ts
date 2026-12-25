export type Lang = "id" | "en";

export interface LegalSection {
  heading: string;
  body?: string;
  items?: string[];
}

export interface LegalDoc {
  title: string;
  intro: string;
  sections: LegalSection[];
}

export const LANGS: Lang[] = ["id", "en"];
export const DEFAULT_LANG: Lang = "id";
export const LANG_STORAGE_KEY = "booking.lang";

export interface PageMeta {
  title: string;
  description: string;
}

export interface Copy {
  /** Metadata per halaman main-site (judul + deskripsi sesuai bahasa aktif). */
  meta: {
    home: PageMeta;
    features: PageMeta;
    about: PageMeta;
    contact: PageMeta;
    trial: PageMeta;
    privacy: PageMeta;
    terms: PageMeta;
    security: PageMeta;
    blog: PageMeta;
  };
  nav: {
    features: string;
    pricing: string;
    demo: string;
    blog: string;
    about: string;
    contact: string;
    cta: string;
  };
  articles: {
    label: string;
    title: string;
    link: string;
  };
  faq: {
    label: string;
    title: string;
    body: string;
    cta: string;
    items: { q: string; a: string }[];
  };
  blog: {
    label: string;
    title: string;
    body: string;
    featured: string;
    readMore: string;
    all: string;
    categories: string;
    backToAll: string;
    onThisPage: string;
    share: string;
    shareWhatsapp: string;
    shareX: string;
    shareCopy: string;
    related: string;
    readTime: string;
    by: string;
    notFound: string;
    notFoundBody: string;
    backHome: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaDemo: string;
    ctaGhost: string;
    proofs: { label: string; value: string; note: string }[];
    showcase: {
      tabsLabel: string;
      openLiveSite: string;
      availableLabel: string;
      selectedSlotLabel: string;
      items: {
        id: "padel-bali" | "yoga-bali";
        href: string;
        template: "sporty" | "wellness";
        tab: string;
        styleTag: string;
        domain: string;
        brand: string;
        badge: string;
        headline: string;
        subline: string;
        location: string;
        cta: string;
        photo: string;
        dateLabel: string;
        slots: {
          time: string;
          label: string;
          meta: string;
          price: string;
          state: "full" | "open";
        }[];
      }[];
    };
  };
  trust: {
    label: string;
    title: string;
    paymentTitle: string;
    paymentBody: string;
    verticalTitle: string;
    verticals: { name: string; note: string }[];
  };
  modules: {
    label: string;
    title: string;
    body: string;
    link: string;
    items: { title: string; body: string; size: "lg" | "md" | "sm" }[];
  };
  payments: {
    label: string;
    title: string;
    body: string;
    link: string;
    note: string;
    modes: {
      id: "direct" | "managed" | "manual";
      name: string;
      tagline: string;
      holder: string;
      speed: string;
      who: string;
      steps: { title: string; body: string }[];
      tradeoff: string;
    }[];
    summary: { holder: string; speed: string; who: string };
  };
  compare: {
    label: string;
    title: string;
    body: string;
    badge: string;
    featured: number;
    featureLabel: string;
    columns: { name: string; tagline: string }[];
    rows: { label: string; values: string[] }[];
    note: string;
    cta: string;
  };
  pwa: {
    label: string;
    title: string;
    body: string;
    cta: string;
    points: string[];
    browser: string;
    domainLabel: string;
    mock: {
      venue: string;
      slot: string;
      price: string;
      pay: string;
      capacity: string;
    };
  };
  appShowcase: {
    label: string;
    title: string;
    body: string;
    tabs: { overview: string; calendar: string; checkin: string };
    chrome: { tenant: string; search: string };
    sidebar: string[];
    kpi: { label: string; value: string; note: string }[];
    chart: { title: string; days: string[]; values: number[]; caption: string };
    recent: { title: string; rows: { time: string; name: string; unit: string; status: string; ok: boolean }[] };
    calendar: { title: string; legend: { open: string; full: string }; rows: { resource: string; slots: ("open" | "full")[] }[] };
    checkin: { title: string; subtitle: string; scan: string; result: string; resultName: string; resultUnit: string; done: string };
    note: string;
  };
  theme: {
    label: string;
    title: string;
    body: string;
    cta: string;
    browser: string;
    domainLabel: string;
    hint: string;
    items: {
      chip: string;
      badge: string;
      desc: string;
      template: "sporty" | "wellness" | "clinical";
      venue: string;
      caption: string;
      kind: "slots" | "classes" | "appointments";
      days: string[];
      activeDay: number;
      slots: { label: string; state: "open" | "selected" | "full" }[];
      rows: { label: string; note: string; state?: "open" | "full" }[];
      priceLabel: string;
      price: string;
      pay: string;
    }[];
  };
  sites: {
    label: string;
    title: string;
    body: string;
    link: string;
    stats: { value: string; label: string }[];
    branches: { name: string; city: string; status: string }[];
  };
  pricing: {
    label: string;
    title: string;
    body: string;
    per: string;
    cta: string;
    ctaEnterprise: string;
    popular: string;
    featureLink: string;
    plans: {
      name: string;
      price: string;
      custom?: boolean;
      tagline: string;
      feats: string[];
    }[];
    note: string;
  };
  features: {
    label: string;
    title: string;
    body: string;
    backHome: string;
    cta: string;
    compareTitle: string;
    compareBody: string;
    planRowLabel: string;
    included: string;
    excluded: string;
    categoryTitle: string;
    categories: { name: string; items: { name: string; values: (boolean | string)[] }[] }[];
    note: string;
  };
  closing: {
    quote: string;
    author: string;
    role: string;
    title: string;
    body: string;
    cta: string;
    trust: string;
  };
  reviews: {
    label: string;
    title: string;
    body: string;
    metricLabel: string;
    metricValue: string;
    items: { quote: string; author: string; role: string; photo: string }[];
  };
  trial: {
    label: string;
    title: string;
    body: string;
    backHome: string;
    benefits: string[];
    stepsTitle: string;
    steps: { title: string; body: string }[];
    ctaTitle: string;
    ctaBody: string;
    cta: string;
    ctaNote: string;
    trust: string;
  };
  about: {
    label: string;
    title: string;
    body: string;
    backHome: string;
    missionLabel: string;
    missionTitle: string;
    missionBody: string;
    valuesTitle: string;
    values: { title: string; body: string }[];
    stats: { value: string; label: string }[];
    ctaTitle: string;
    ctaBody: string;
    cta: string;
  };
  contact: {
    label: string;
    title: string;
    body: string;
    backHome: string;
    channels: { label: string; value: string; note: string; href: string }[];
    hoursLabel: string;
    hours: string;
    ctaTitle: string;
    ctaBody: string;
    cta: string;
  };
  legal: {
    backHome: string;
    updatedLabel: string;
    updated: string;
    privacy: LegalDoc;
    terms: LegalDoc;
    security: LegalDoc;
  };
  footer: {
    tagline: string;
    product: string;
    company: string;
    legal: string;
    rights: string;
    about: string;
    contact: string;
    privacy: string;
    terms: string;
    security: string;
    /** "Part of Chairil Raffi Purnama" (tidak diterjemahkan ke ID). */
    partOf: string;
  };
  /** String UI/aksesibilitas yang dipakai lintas section main-site. */
  ui: {
    prev: string;
    next: string;
    menuOpen: string;
    menuClose: string;
    language: string;
    weekdaysShort: string[];
  };
}

export const dict: Record<Lang, Copy> = {
  id: {
    meta: {
      home: {
        title: "Facet — Platform booking online multi-vertikal",
        description:
          "Facet untuk padel, futsal, pilates, dan klinik. Pembayaran langsung lewat gateway sendiri, multi-cabang, situs booking mandiri, dan custom domain.",
      },
      features: {
        title: "Fitur & Perbandingan Paket — Facet",
        description:
          "Bandingkan fitur Facet di setiap paket: jadwal & booking, pembayaran, cabang & tim, pelanggan, branding, laporan, dan dukungan.",
      },
      about: {
        title: "Tentang — Facet",
        description:
          "Facet adalah software booking untuk venue yang hidup dari jadwal: lapangan, studio, dan klinik. Dibuat oleh Chairil Raffi Purnama.",
      },
      contact: {
        title: "Kontak — Facet",
        description:
          "Hubungi tim Facet. Pertanyaan seputar onboarding, integrasi pembayaran, atau paket enterprise — kami balas di hari kerja.",
      },
      trial: {
        title: "Mulai trial 14 hari gratis — Facet",
        description:
          "Daftar trial Facet: nama usaha, vertikal, email, dan WhatsApp. Tenant, situs booking, dan preset konten langsung jadi.",
      },
      privacy: {
        title: "Kebijakan Privasi — Facet",
        description:
          "Data apa yang dikumpulkan Facet, mengapa kami mengumpulkannya, bagaimana dibagikan, dan hak Anda atasnya. Dioperasikan oleh Chairil Raffi Purnama.",
      },
      terms: {
        title: "Syarat Layanan — Facet",
        description:
          "Syarat penggunaan Facet: akun, trial dan langganan, mode pembayaran, kewajiban, ketersediaan layanan, dan tanggung jawab.",
      },
      security: {
        title: "Keamanan — Facet",
        description:
          "Cara Facet melindungi data booking dan pelanggan: enkripsi, kontrol akses, penanganan pembayaran, infrastruktur, dan respons insiden.",
      },
      blog: {
        title: "Blog — Facet",
        description:
          "Catatan lapangan, panduan operator, dan kabar produk Facet. Tips operasional venue, strategi pricing, dan update fitur.",
      },
    },
    nav: {
      features: "Fitur",
      pricing: "Harga",
      demo: "Demo",
      blog: "Blog",
      about: "Tentang",
      contact: "Kontak",
      cta: "Coba gratis",
    },
    articles: {
      label: "Artikel",
      title: "Catatan lapangan & panduan operator.",
      link: "Semua artikel",
    },
    faq: {
      label: "FAQ",
      title: "Pertanyaan yang sering muncul.",
      body: "Belum ketemu jawabannya? Tim kami siap membantu lewat WhatsApp.",
      cta: "Hubungi kami",
      items: [
        {
          q: "Berapa biaya berlangganannya?",
          a: "Basic Rp149rb/bulan dan Pro Rp349rb/bulan. Keduanya termasuk trial 14 hari tanpa kartu kredit, dan bisa di-upgrade kapan saja.",
        },
        {
          q: "Apakah dana booking masuk ke rekening kalian?",
          a: "Tergantung mode. Mode Direct dan Manual: dana langsung ke rekening Anda. Mode Managed: dana ditampung platform lalu dicairkan berkala, dengan ledger yang bisa diaudit.",
        },
        {
          q: "Bagaimana cara kerja integrasi pembayarannya?",
          a: "Ada tiga mode. Direct: Anda mendaftarkan akun merchant sendiri lewat payment hub, butuh legalitas PT dan approval sekitar 7 hari. Managed: tanpa legalitas, dana ditampung lalu dicairkan berkala. Manual: tamu transfer ke QRIS/rekening Anda dan Anda validasi sendiri — uang cair di hari yang sama.",
        },
        {
          q: "Bisa kelola beberapa cabang sekaligus?",
          a: "Bisa. Satu akun dapat menampung banyak cabang, masing-masing dengan jadwal, harga, resource, staf, dan halaman publiknya sendiri. Paket Pro tidak membatasi jumlah cabang.",
        },
        {
          q: "Apakah bisa pakai custom domain sendiri?",
          a: "Bisa. Paket Basic mencakup 1 custom domain, paket Pro tanpa batas. Setiap cabang juga tetap mendapat alamat subdomain tanpa konfigurasi DNS tambahan.",
        },
        {
          q: "Berapa lama masa trial dan apakah perlu kartu kredit?",
          a: "Trial berjalan 14 hari dan tidak memerlukan kartu kredit. Anda hanya perlu nama usaha, jenis vertikal, email, dan nomor WhatsApp.",
        },
        {
          q: "Bagaimana kalau saya mau pindah dari sistem lain?",
          a: "Tim kami membantu memindahkan data pelanggan dan jadwal yang berjalan. Hubungi kami lewat email untuk menjadwalkan proses migrasi.",
        },
      ],
    },
    blog: {
      label: "Blog",
      title: "Catatan lapangan, panduan operator, dan kabar produk.",
      body: "Tips operasional venue, strategi pricing, dan update fitur Facet.",
      featured: "Artikel utama",
      readMore: "Baca artikel",
      all: "Semua",
      categories: "Kategori",
      backToAll: "Kembali ke semua artikel",
      onThisPage: "Di halaman ini",
      share: "Bagikan",
      shareWhatsapp: "WhatsApp",
      shareX: "X",
      shareCopy: "Salin tautan",
      related: "Artikel terkait",
      readTime: "menit baca",
      by: "oleh",
      notFound: "Artikel tidak ditemukan.",
      notFoundBody: "Tautan yang Anda buka mungkin sudah dipindahkan atau dihapus.",
      backHome: "Kembali ke beranda",
    },
    hero: {
      eyebrow: "Platform booking multi-vertikal",
      title: "Satu sistem booking untuk lapangan, studio, dan klinik",
      subtitle:
        "Situs self-booking dengan identitas brand sendiri, jadwal dan kapasitas real-time, tiga mode pencairan dana, hingga tiket QR check-in.",
      ctaPrimary: "Coba gratis 14 hari",
      ctaDemo: "Buka demo live",
      ctaGhost: "Lihat harga",
      proofs: [
        {
          label: "Pencairan dana",
          value: "Direct, Managed, Manual",
          note: "Rekening PT atau mulai tanpa PT",
        },
        {
          label: "Situs sendiri",
          value: "namamu.facet.app",
          note: "Mendukung custom domain penuh",
        },
        {
          label: "Operasional",
          value: "Hold slot & QR check-in",
          note: "Kapasitas terkunci otomatis",
        },
      ],
      showcase: {
        tabsLabel: "Pilih preview situs booking tenant",
        openLiveSite: "Buka situs asli",
        availableLabel: "Pilih jadwal hari ini",
        selectedSlotLabel: "Slot dipilih",
        items: [
          {
            id: "padel-bali",
            href: "/padel-bali",
            template: "sporty",
            tab: "Padel Bali",
            styleTag: "Tema Sporty",
            domain: "padel-bali.facet.app",
            brand: "Padel Bali",
            badge: "PB",
            headline: "Book Court. Play Now.",
            subline: "Lapangan panoramic indoor & outdoor di Canggu dan Seminyak.",
            location: "Canggu, Bali",
            cta: "Pesan Court",
            photo:
              "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1800&q=80&auto=format&fit=crop",
            dateLabel: "Hari ini · WIB",
            slots: [
              { time: "17:00", label: "Court 1", meta: "Penuh", price: "Rp320.000", state: "full" },
              { time: "18:00", label: "Court 2", meta: "Tersedia", price: "Rp350.000", state: "open" },
              { time: "19:00", label: "Court 1", meta: "Tersedia", price: "Rp350.000", state: "open" },
              { time: "20:00", label: "Court 3", meta: "Tersedia", price: "Rp320.000", state: "open" },
            ],
          },
          {
            id: "yoga-bali",
            href: "/yoga-bali",
            template: "wellness",
            tab: "Yoga Bali",
            styleTag: "Tema Wellness",
            domain: "yoga-bali.facet.app",
            brand: "Yoga Bali",
            badge: "YB",
            headline: "Ruang tenang untuk napas dan gerak.",
            subline: "Kelas vinyasa, reformer, dan sound bath berkapasitas kecil di Ubud.",
            location: "Ubud, Bali",
            cta: "Pesan Kelas",
            photo:
              "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1800&q=80&auto=format&fit=crop",
            dateLabel: "Hari ini · WITA",
            slots: [
              { time: "15:30", label: "Hatha Flow", meta: "Penuh", price: "Rp185.000", state: "full" },
              { time: "17:00", label: "Vinyasa Sunset", meta: "Sisa 2", price: "Rp210.000", state: "open" },
              { time: "18:30", label: "Yin & Sound", meta: "Sisa 5", price: "Rp225.000", state: "open" },
              { time: "20:00", label: "Breathwork", meta: "Sisa 6", price: "Rp175.000", state: "open" },
            ],
          },
        ],
      },
    },
    trust: {
      label: "Dipercaya merchant lintas vertikal",
      title: "Uang Anda, aturan Anda.",
      paymentTitle: "Tiga cara terima dana, satu platform",
      paymentBody:
        "Punya PT? Pakai akun merchant sendiri. Belum punya? Kami tampung lalu cairkan berkala. Tak mau ditampung? Validasi transfer manual sendiri — uang cair hari itu juga.",
      verticalTitle: "Satu engine, semua vertikal",
      verticals: [
        { name: "Padel", note: "Lapangan per jam" },
        { name: "Futsal", note: "Multi-lapangan" },
        { name: "Pilates", note: "Kelas berkapasitas" },
        { name: "Klinik", note: "Jadwal per dokter" },
      ],
    },
    modules: {
      label: "Modul lengkap",
      title: "Semua yang merchant butuh, tanpa add-on aneh.",
      body: "Calendar, staff, promo, membership, sampai laporan omset — dalam satu dashboard.",
      link: "Lihat semua fitur",
      items: [
        { title: "Calendar & kapasitas live", body: "Slot per resource, kapasitas per jam, status buka/tutup.", size: "lg" },
        { title: "Staff & peran", body: "Superadmin, owner, staff check-in.", size: "md" },
        { title: "Promo & voucher", body: "Kode diskon, kuota, masa berlaku.", size: "md" },
        { title: "Client & customer", body: "Riwayat booking, kontak, catatan.", size: "md" },
        { title: "Membership & paket", body: "Paket sesi, kuota, perpanjangan.", size: "md" },
        { title: "QR check-in", body: "Scan di lokasi, status otomatis.", size: "sm" },
        { title: "Reminder WA", body: "Pengingat H-1 otomatis.", size: "sm" },
        { title: "Laporan omset", body: "Per cabang, per periode.", size: "sm" },
      ],
    },
    payments: {
      label: "Pembayaran",
      title: "Uang Anda, aturan Anda. Tiga cara terima dana.",
      body: "Punya PT? Pakai akun merchant sendiri. Belum punya? Kami tampung lalu cairkan berkala. Tak mau ditampung? Verifikasi transfer manual.",
      link: "Lihat cara kerjanya",
      note: "Mode dipilih per cabang dan bisa diganti kapan saja.",
      modes: [
        {
          id: "direct",
          name: "Direct",
          tagline: "Akun merchant sendiri",
          holder: "Dana langsung ke rekening Anda",
          speed: "Cair seketika",
          who: "Punya PT, akta, dan izin usaha",
          steps: [
            { title: "Ajukan merchant di ifortepay", body: "Unggah legalitas: PT, akta, dan izin usaha." },
            { title: "Approval ±7 hari", body: "Tim gateway memverifikasi dan mengaktifkan akun Anda." },
            { title: "Dana langsung masuk", body: "Tamu bayar QRIS/VA, dana masuk rekening tenant. Isolasi penuh." },
          ],
          tradeoff: "Butuh legalitas dan waktu approval paling lama.",
        },
        {
          id: "managed",
          name: "Managed",
          tagline: "Ditampung, cair berkala",
          holder: "Dana ditampung platform",
          speed: "Cair berkala",
          who: "Belum punya PT tapi mau otomatis",
          steps: [
            { title: "Aktifkan mode managed", body: "Tanpa legalitas, tanpa menunggu approval." },
            { title: "Tamu bayar otomatis", body: "QRIS/VA diproses, booking langsung terkonfirmasi." },
            { title: "Pencairan terjadwal", body: "Saldo Anda dicatat di ledger dan dicairkan berkala." },
          ],
          tradeoff: "Dana sempat ditampung, dan ada fee platform.",
        },
        {
          id: "manual",
          name: "Manual",
          tagline: "Verifikasi sendiri",
          holder: "Dana langsung ke rekening Anda",
          speed: "Cair di hari yang sama",
          who: "Skala kecil atau tak mau dana ditampung",
          steps: [
            { title: "Tampilkan QRIS & rekening", body: "Owner memasang instruksi bayar miliknya sendiri." },
            { title: "Tamu transfer & unggah bukti", body: "Slot ditahan 60 menit sementara bukti masuk." },
            { title: "Owner validasi", body: "Setuju → QR terbit. Tolak → slot dilepas." },
          ],
          tradeoff: "Perlu validasi manual, tapi uang cepat dan tanpa fee.",
        },
      ],
      summary: { holder: "Siapa pegang dana", speed: "Kecepatan cair", who: "Cocok untuk" },
    },
    compare: {
      label: "Perbandingan",
      title: "Pilih mode yang paling pas dengan bisnis Anda.",
      body: "Ketiganya bisa dipakai bersamaan di cabang berbeda. Ganti kapan saja tanpa mengubah data booking yang sudah ada.",
      badge: "Paling cepat mulai",
      featured: 0,
      featureLabel: "Fitur",
      columns: [
        { name: "Manual", tagline: "Tanpa legalitas, dana cair hari itu" },
        { name: "Direct", tagline: "Akun merchant sendiri, isolasi penuh" },
        { name: "Managed", tagline: "Kami tampung, cair berkala" },
      ],
      rows: [
        { label: "Cocok untuk", values: ["Skala kecil / workshop", "Punya PT, akta, izin", "Belum punya PT"] },
        { label: "Siapa pegang dana", values: ["Rekening Anda", "Rekening Anda", "Rekening platform"] },
        { label: "Onboarding", values: ["Instan", "±7 hari", "Cepat"] },
        { label: "Perlu legalitas PT", values: ["Tidak", "Ya", "Tidak"] },
        { label: "Verifikasi pembayaran", values: ["Manual oleh owner", "Otomatis", "Otomatis"] },
        { label: "Kecepatan cair", values: ["Hari yang sama", "Seketika", "Berkala"] },
        { label: "Hold slot", values: ["60 menit", "12 menit", "12 menit"] },
        { label: "Ledger & payout", values: ["—", "—", "Termasuk"] },
        { label: "Fee platform", values: ["Tidak ada", "Tidak ada", "Berlaku"] },
      ],
      note: "Mode diatur per cabang dan bisa diganti kapan saja.",
      cta: "Mulai dengan trial",
    },
    pwa: {
      label: "Self-booking PWA",
      title: "Website booking milik tenant, bukan halaman sewaan.",
      body: "Tiap tenant dapat situs self-booking sendiri, terintegrasi penuh, dan bisa pakai custom domain sesuai paket.",
      cta: "Buat situs booking saya",
      points: [
        "Alamat sendiri: namamu.facet.app",
        "Custom domain sesuai pricing",
        "PWA — bisa dipasang ke home screen",
        "Mobile-first, tanpa app store",
      ],
      browser: "namamu.facet.app",
      domainLabel: "Custom domain",
      mock: {
        venue: "Padel Kuningan",
        slot: "Hari ini · 19:00 — 20:00",
        price: "Rp250.000",
        pay: "Bayar QRIS",
        capacity: "Sisa 2 dari 4",
      },
    },
    appShowcase: {
      label: "Dashboard",
      title: "Semua operasional, satu layar.",
      body: "Kelola jadwal, booking, dan check-in dari dashboard yang sama.",
      tabs: { overview: "Ringkasan", calendar: "Kalender", checkin: "Check-in" },
      chrome: { tenant: "Padel Kuningan", search: "Cari booking…" },
      sidebar: [
        "Ringkasan",
        "Kalender",
        "Booking",
        "Check-in",
        "Cabang",
        "Jadwal",
        "Resources",
        "Konten & Theme",
        "Domains",
        "Users",
      ],
      kpi: [
        { label: "Booking hari ini", value: "24", note: "+12% vs kemarin" },
        { label: "Okupansi", value: "82%", note: "Puncak 100%" },
        { label: "Omset hari ini", value: "Rp4,8jt", note: "QRIS & Transfer" },
        { label: "Cabang aktif", value: "3", note: "Kuningan · BSD · Senopati" },
      ],
      chart: {
        title: "Okupansi 7 hari",
        days: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
        values: [65, 72, 80, 75, 92, 96, 88],
        caption: "Rata-rata 81%",
      },
      recent: {
        title: "Booking terbaru",
        rows: [
          { time: "19:00 — 20:00", name: "Budi Pratama", unit: "Lapangan 1", status: "Lunas", ok: true },
          { time: "19:30 — 21:00", name: "Siti Rahma", unit: "Lapangan 2", status: "Lunas", ok: true },
          { time: "20:00 — 21:00", name: "David Tan", unit: "Lapangan 1", status: "Pending", ok: false },
          { time: "20:30 — 21:30", name: "Kevin Wijaya", unit: "Studio Pilates A", status: "Lunas", ok: true },
        ],
      },
      calendar: {
        title: "Kalender · pekan ini",
        legend: { open: "Tersedia", full: "Penuh" },
        rows: [
          { resource: "Lapangan 1", slots: ["open", "full", "open", "open", "full", "open"] },
          { resource: "Lapangan 2", slots: ["open", "open", "full", "open", "open", "full"] },
          { resource: "Lapangan 3", slots: ["full", "open", "open", "full", "open", "open"] },
        ],
      },
      checkin: {
        title: "Check-in",
        subtitle: "Pindai QR tamu untuk memverifikasi booking.",
        scan: "Arahkan kamera ke QR",
        result: "Booking terverifikasi",
        resultName: "Budi Pratama",
        resultUnit: "Lapangan 1 · 19:00 — 20:00",
        done: "Tandai sudah masuk",
      },
      note: "Tampilan dashboard versi ringkas. Versi lengkap ada di dashboard merchant.",
    },
    theme: {
      label: "Tema",
      title: "Situs booking Anda. Tema sesuai merek Anda.",
      body: "Bukan sekadar ganti warna. Tiap tema punya tipografi, bentuk, dan ritme sendiri.",
      cta: "Atur tema di dashboard",
      browser: "namamu.facet.app",
      domainLabel: "Custom domain",
      hint: "Contoh situs self-booking dengan tiga tema berbeda.",
      items: [
        {
          chip: "Padel",
          badge: "Sporty",
          template: "sporty",
          desc: "Grotesk tegas, sudut tajam, padat",
          venue: "Padel Kuningan",
          caption: "Lapangan tersedia hari ini",
          kind: "slots",
          days: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab"],
          activeDay: 3,
          slots: [
            { label: "17:00", state: "open" },
            { label: "18:00", state: "selected" },
            { label: "19:00", state: "open" },
            { label: "20:00", state: "open" },
            { label: "21:00", state: "full" },
            { label: "22:00", state: "full" },
          ],
          rows: [],
          priceLabel: "Sisa 2 dari 4",
          price: "Rp250.000",
          pay: "Bayar QRIS",
        },
        {
          chip: "Pilates",
          badge: "Wellness",
          template: "wellness",
          desc: "Serif anggun, lembut, lapang",
          venue: "Studio Pilates Senopati",
          caption: "Kelas Reformer Flow",
          kind: "classes",
          days: [],
          activeDay: 0,
          slots: [],
          rows: [
            { label: "07:00 · Reformer Flow", note: "8/12 kursi" },
            { label: "09:00 · Mat Basic", note: "12/12 kursi", state: "full" },
            { label: "18:00 · Reformer Flow", note: "5/12 kursi" },
          ],
          priceLabel: "Paket 5 sesi",
          price: "Rp1.250.000",
          pay: "Booking Kelas",
        },
        {
          chip: "Klinik",
          badge: "Clinical",
          template: "clinical",
          desc: "Sans presisi, rapi, terstruktur",
          venue: "Klinik Sehat Bersama",
          caption: "Pilih dokter & jam",
          kind: "appointments",
          days: [],
          activeDay: 0,
          slots: [],
          rows: [
            { label: "dr. Andini · 09:30", note: "30 menit" },
            { label: "dr. Bagus · 10:00", note: "30 menit" },
          ],
          priceLabel: "Konsultasi umum",
          price: "Rp150.000",
          pay: "Buat janji",
        },
      ],
    },
    sites: {
      label: "Multi-cabang",
      title: "Satu dashboard, semua cabang.",
      body: "Kelola banyak lokasi dari satu akun. Tiap cabang punya jadwal, harga, dan halaman publiknya sendiri.",
      link: "Tambah cabang",
      stats: [
        { value: "3", label: "Cabang aktif" },
        { value: "12", label: "Resource" },
        { value: "24/7", label: "Booking masuk" },
      ],
      branches: [
        { name: "Kuningan", city: "Jakarta Selatan", status: "Buka" },
        { name: "Senopati", city: "Jakarta Selatan", status: "Buka" },
        { name: "BSD", city: "Tangerang", status: "Segera" },
      ],
    },
    pricing: {
      label: "Harga",
      title: "Mulai dari secangkir kopi per hari.",
      body: "Trial 14 hari, tanpa kartu kredit. Upgrade atau turun kapan saja.",
      per: "/bln",
      cta: "Coba gratis",
      ctaEnterprise: "Hubungi kami",
      popular: "Paling populer",
      featureLink: "Lihat semua fitur",
      plans: [
        {
          name: "Basic",
          price: "Rp149rb",
          tagline: "Untuk satu lokasi yang baru mulai.",
          feats: [
            "1 tenant, 2 cabang",
            "Slot & booking unlimited",
            "QR check-in",
            "1 custom domain",
            "Reminder WA dasar",
          ],
        },
        {
          name: "Pro",
          price: "Rp349rb",
          tagline: "Untuk operator yang mulai berkembang.",
          feats: [
            "Unlimited cabang",
            "Laporan omset per cabang",
            "Reminder H-1 WA",
            "Custom domain tanpa batas",
            "Promo & voucher",
            "Client & membership",
          ],
        },
        {
          name: "Business",
          price: "Rp749rb",
          tagline: "Untuk jaringan cabang serius.",
          feats: [
            "Semua di Pro",
            "Mode pembayaran direct (merchant ifortepay)",
            "Ledger & payout otomatis",
            "Paket & membership lanjutan",
            "Roles & permission granular",
            "API & webhook",
            "Support prioritas + onboarding",
          ],
        },
        {
          name: "Enterprise",
          price: "Custom",
          custom: true,
          tagline: "Untuk tim besar & kebutuhan khusus.",
          feats: [
            "Semua di Business",
            "White-label & domain platform sendiri",
            "SLA tertulis",
            "Account manager khusus",
            "Integrasi kustom & migrasi data",
            "Pelatihan tim",
          ],
        },
      ],
      note: "Harga belum termasuk biaya gateway. Mode Direct, Managed, dan Manual punya struktur biaya masing-masing.",
    },
    features: {
      label: "Fitur",
      title: "Semua fitur, semua tier, dalam satu tabel.",
      body: "Bandingkan apa yang Anda dapat di tiap paket. Tidak ada fitur tersembunyi, tidak ada add-on kejutan.",
      backHome: "Kembali ke beranda",
      cta: "Coba gratis 14 hari",
      compareTitle: "Bandingkan paket",
      compareBody: "Empat paket, satu engine. Naik tier kapan saja tanpa kehilangan data.",
      planRowLabel: "Paket",
      included: "Termasuk",
      excluded: "Tidak termasuk",
      categoryTitle: "Rincian per kategori",
      categories: [
        {
          name: "Jadwal & Booking",
          items: [
            { name: "Slot & kapasitas unlimited", values: [true, true, true, true] },
            { name: "Multi-resource per cabang", values: [true, true, true, true] },
            { name: "Generate jadwal massal", values: [true, true, true, true] },
            { name: "Hold slot anti-overbook", values: ["12 menit", "12 menit", "12–60 menit", "12–60 menit"] },
            { name: "QR check-in", values: [true, true, true, true] },
          ],
        },
        {
          name: "Pembayaran",
          items: [
            { name: "Mode manual (QRIS & transfer)", values: [true, true, true, true] },
            { name: "Mode managed (ditampung)", values: [true, true, true, true] },
            { name: "Mode direct (merchant sendiri)", values: [false, false, true, true] },
            { name: "Ledger & payout otomatis", values: [false, false, true, true] },
            { name: "Bukti bayar & validasi owner", values: [true, true, true, true] },
          ],
        },
        {
          name: "Cabang & Tim",
          items: [
            { name: "Jumlah cabang", values: ["2", "Unlimited", "Unlimited", "Unlimited"] },
            { name: "Staff & role", values: ["Dasar", "Dasar", "Granular", "Granular"] },
            { name: "Per-cabang pengaturan", values: [false, true, true, true] },
            { name: "Impersonate & audit log", values: [false, false, true, true] },
          ],
        },
        {
          name: "Pelanggan & Pertumbuhan",
          items: [
            { name: "Database pelanggan", values: [true, true, true, true] },
            { name: "Promo & voucher", values: [false, true, true, true] },
            { name: "Membership & paket sesi", values: [false, true, true, true] },
            { name: "Reminder WhatsApp", values: ["Dasar", "H-1 otomatis", "H-1 + kustom", "H-1 + kustom"] },
            { name: "Kampanye & segmentasi", values: [false, false, true, true] },
          ],
        },
        {
          name: "Branding & Domain",
          items: [
            { name: "Subdomain facet.app", values: [true, true, true, true] },
            { name: "Custom domain", values: ["1", "Unlimited", "Unlimited", "Unlimited"] },
            { name: "Tema situs booking", values: ["3 tema", "3 tema", "3 tema + kustom", "3 tema + kustom"] },
            { name: "White-label", values: [false, false, false, true] },
          ],
        },
        {
          name: "Laporan",
          items: [
            { name: "Laporan omset", values: ["Dasar", "Per cabang", "Per cabang", "Per cabang"] },
            { name: "Okupansi & utilisasi", values: [false, true, true, true] },
            { name: "Export CSV & Excel", values: [false, true, true, true] },
            { name: "API & webhook", values: [false, false, true, true] },
          ],
        },
        {
          name: "Dukungan",
          items: [
            { name: "Support", values: ["Email", "Prioritas", "Prioritas", "Dedicated"] },
            { name: "Onboarding", values: ["Mandiri", "Panduan", "Dibantu", "Dibantu"] },
            { name: "SLA tertulis", values: [false, false, false, true] },
            { name: "Account manager", values: [false, false, false, true] },
          ],
        },
      ],
      note: "Semua paket termasuk trial 14 hari tanpa kartu kredit. Fitur bertanda “Mode direct” memerlukan legalitas PT dan approval ±7 hari.",
    },
    reviews: {
      label: "Review pelanggan",
      title: "Mereka sudah pindah dari cara lama.",
      body: "Operator lapangan, studio, dan klinik yang menghentikan booking manual dan beralih ke satu sistem.",
      metricLabel: "Ulasan operator",
      metricValue: "4,8 dari 5",
      items: [
        {
          quote:
            "Dulu booking lapangan kami lewat WhatsApp dan catatan manual. Sekarang tamu pilih jam sendiri dan bayar di muka — no-show turun banyak.",
          author: "Rangga",
          role: "Owner, Padel Kuningan",
          photo:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&auto=format&fit=crop",
        },
        {
          quote:
            "Kelas Reformer kami penuh tiap minggu dan daftar tunggunya tertata rapi. Kapasitas 12 kursi tidak pernah lagi terlewat atau dobel.",
          author: "Maya",
          role: "Founder, Studio Pilates Senopati",
          photo:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80&auto=format&fit=crop",
        },
        {
          quote:
            "Jadwal tiga cabang akhirnya bisa dibandingkan dalam satu laporan. Sebelumnya tiap cabang punya spreadsheet sendiri.",
          author: "Bayu",
          role: "Ops Manager, Arena Futsal BSD",
          photo:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80&auto=format&fit=crop",
        },
        {
          quote:
            "Pasien pilih jam dokter sendiri dan bayar di muka. Resepsionis kami akhirnya sempat mengurus hal lain.",
          author: "dr. Andini",
          role: "Klinik Sehat Bersama",
          photo:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80&auto=format&fit=crop",
        },
      ],
    },
    closing: {
      quote:
        "Dulu booking lapangan kami lewat WhatsApp dan catatan manual. Sekarang tamu pilih jam sendiri dan bayar di muka — no-show turun banyak.",
      author: "Rangga",
      role: "Owner, padel Kuningan",
      title: "Siap mulai? Butuh 5 menit.",
      body: "Buat akun trial, dapat landing + situs booking sendiri hari ini.",
      cta: "Coba gratis 14 hari",
      trust: "Tanpa kartu kredit · Batalkan kapan saja · Dana langsung ke rekening Anda",
    },
    trial: {
      label: "Trial gratis",
      title: "Siapkan situs booking Anda dalam 5 menit.",
      body: "Daftar di dashboard Facet dengan email atau Google. Kami langsung membuat tenant, situs booking, dan preset konten — siap dipakai.",
      backHome: "Kembali ke beranda",
      benefits: [
        "Situs self-booking siap pakai",
        "Preset konten + tema per vertikal",
        "Pembayaran QRIS tanpa setup",
      ],
      stepsTitle: "Tiga langkah",
      steps: [
        { title: "Daftar akun", body: "Pakai email atau akun Google di dashboard Facet." },
        { title: "Isi detail usaha", body: "Nama usaha dan vertikal menentukan tema otomatis." },
        { title: "Bagikan situs", body: "Tamu pilih slot, bayar, dan check-in sendiri." },
      ],
      ctaTitle: "Mulai trial 14 hari",
      ctaBody: "Tanpa kartu kredit. Bisa dibatalkan kapan saja.",
      cta: "Buat akun trial",
      ctaNote: "Anda akan diarahkan ke dashboard Facet.",
      trust: "Tanpa kartu kredit · Batalkan kapan saja",
    },
    about: {
      label: "Tentang Facet",
      title: "Perangkat lunak booking untuk venue yang hidup dari jadwal.",
      body: "Facet membantu lapangan, studio, dan klinik mengganti WhatsApp dan buku catatan dengan satu sistem: jadwal, pembayaran, dan check-in di tempat yang sama.",
      backHome: "Kembali ke beranda",
      missionLabel: "Misi",
      missionTitle: "Booking seharusnya tidak butuh admin.",
      missionBody:
        "Setiap venue yang menjual waktu menghadapi masalah yang sama: slot kosong, tamu tidak datang, dan dana yang lambat cair. Facet dibuat oleh Chairil Raffi Purnama untuk menutup celah itu — pasien, pemain, dan anggota memilih jadwalnya sendiri, membayar di muka, dan Anda menerima dananya tanpa mengejar siapa pun.",
      valuesTitle: "Cara kami bekerja",
      values: [
        {
          title: "Uang Anda, aturan Anda",
          body: "Dana bisa langsung ke rekening Anda atau ditampung platform. Mode pembayaran mengikuti legalitas bisnis, bukan sebaliknya.",
        },
        {
          title: "Satu sistem, banyak cabang",
          body: "Setiap cabang punya halaman publiknya sendiri, jadwal sendiri, dan tetap terlihat sebagai satu merek.",
        },
        {
          title: "Tanpa kunci vendor",
          body: "Data booking dan pelanggan milik Anda. Ekspor kapan saja, pakai gateway pembayaran Anda sendiri bila sudah siap.",
        },
      ],
      stats: [
        { value: "5 menit", label: "dari daftar sampai situs booking aktif" },
        { value: "3", label: "mode penerimaan dana" },
        { value: "14 hari", label: "trial penuh tanpa kartu kredit" },
      ],
      ctaTitle: "Lihat sendiri dengan data demo.",
      ctaBody: "Buat tenant trial dan lihat landing, jadwal, dan alur pembayaran Anda sendiri.",
      cta: "Mulai trial 14 hari",
    },
    contact: {
      label: "Kontak",
      title: "Bicara dengan tim kami.",
      body: "Pertanyaan soal onboarding, integrasi pembayaran, atau paket enterprise — kami balas pada hari kerja.",
      backHome: "Kembali ke beranda",
      channels: [
        {
          label: "Email",
          value: "chairilraffi@gmail.com",
          note: "Untuk penawaran & kemitraan",
          href: "mailto:chairilraffi@gmail.com",
        },
      ],
      hoursLabel: "Jam operasional",
      hours: "Senin–Jumat, 09.00–18.00 WIB",
      ctaTitle: "Lebih cepat lihat langsung?",
      ctaBody: "Buat trial 14 hari dan jelajahi semua fitur dengan data contoh.",
      cta: "Mulai trial 14 hari",
    },
    legal: {
      backHome: "Kembali ke beranda",
      updatedLabel: "Terakhir diperbarui",
      updated: "17 September 2026",
      privacy: {
        title: "Kebijakan Privasi",
        intro:
          "Kebijakan ini menjelaskan data apa yang dikumpulkan Facet, mengapa kami mengumpulkannya, dan hak Anda atas data tersebut. Facet dioperasikan oleh Chairil Raffi Purnama.",
        sections: [
          {
            heading: "Data yang kami kumpulkan",
            items: [
              "Data akun: nama usaha, email, nomor WhatsApp, dan vertikal bisnis.",
              "Data booking: jadwal, nama tamu, nomor kontak, dan status pembayaran.",
              "Data teknis: alamat IP, jenis perangkat, dan log akses untuk keamanan.",
            ],
          },
          {
            heading: "Dasar dan tujuan pemrosesan",
            body: "Kami memproses data untuk menyediakan layanan booking, memproses pembayaran, mencegah penyalahgunaan, dan mengirim pemberitahuan terkait layanan. Kami tidak menjual data pelanggan Anda.",
          },
          {
            heading: "Berbagi dengan pihak ketiga",
            body: "Data dapat dibagikan kepada penyedia pembayaran (mis. iFortepay), penyedia infrastruktur cloud, dan otoritas bila diwajibkan hukum. Setiap mitra terikat kewajiban kerahasiaan.",
          },
          {
            heading: "Penyimpanan dan retensi",
            body: "Data disimpan selama akun aktif dan selama diperlukan untuk kewajiban pembukuan. Setelah itu data dihapus atau dianonimkan.",
          },
          {
            heading: "Hak Anda",
            items: [
              "Meminta salinan data pribadi Anda.",
              "Meminta koreksi data yang tidak akurat.",
              "Meminta penghapusan data, dengan batasan kewajiban hukum.",
            ],
          },
          {
            heading: "Keamanan",
            body: "Kami mengenkripsi data saat transit, membatasi akses internal, dan mencatat aktivitas administratif. Rincian ada di halaman Keamanan.",
          },
          {
            heading: "Kontak",
            body: "Pertanyaan tentang privasi dapat dikirim ke chairilraffi@gmail.com.",
          },
        ],
      },
      terms: {
        title: "Syarat Layanan",
        intro:
          "Dengan membuat akun atau menggunakan Facet, Anda menyetujui syarat berikut. Bacalah dengan saksama sebelum memulai trial.",
        sections: [
          {
            heading: "Akun dan kelayakan",
            body: "Anda bertanggung jawab atas keakuratan data pendaftaran dan menjaga kerahasiaan kredensial akun. Akun ditujukan untuk pelaku usaha, bukan konsumen pribadi.",
          },
          {
            heading: "Masa trial dan langganan",
            body: "Trial berlangsung 14 hari tanpa kartu kredit. Setelahnya, langganan berlanjut sesuai paket yang dipilih dan dapat diubah atau dihentikan kapan saja.",
          },
          {
            heading: "Pembayaran dan dana",
            body: "Mode pembayaran menentukan siapa yang memegang dana. Pada mode direct, dana masuk ke akun merchant Anda. Pada mode managed, dana ditampung platform dan dicairkan berkala sesuai jadwal.",
          },
          {
            heading: "Kewajiban Anda",
            items: [
              "Mematuhi hukum yang berlaku, termasuk peraturan perlindungan data dan pajak.",
              "Tidak menggunakan layanan untuk aktivitas penipuan atau konten terlarang.",
              "Menjaga keakuratan informasi jadwal dan harga yang ditampilkan ke pelanggan.",
            ],
          },
          {
            heading: "Ketersediaan layanan",
            body: "Kami menargetkan ketersediaan tinggi dan melakukan pemeliharaan terjadwal. Kami tidak menjamin layanan bebas gangguan sepenuhnya.",
          },
          {
            heading: "Penghentian",
            body: "Anda dapat berhenti kapan saja. Kami dapat menangguhkan akun yang melanggar syarat ini setelah pemberitahuan yang wajar.",
          },
          {
            heading: "Batasan tanggung jawab",
            body: "Sejauh diizinkan hukum, tanggung jawab kami dibatasi pada biaya langganan yang Anda bayarkan dalam periode berjalan.",
          },
          {
            heading: "Perubahan syarat",
            body: "Perubahan material akan diberitahukan melalui email atau di dalam aplikasi sebelum berlaku.",
          },
        ],
      },
      security: {
        title: "Keamanan",
        intro:
          "Keamanan data booking dan pelanggan adalah bagian dari cara kami membangun produk, bukan tambahan belakangan.",
        sections: [
          {
            heading: "Enkripsi",
            body: "Semua lalu lintas data dienkripsi saat transit. Data sensitif dienkripsi saat disimpan.",
          },
          {
            heading: "Kontrol akses",
            body: "Akses internal memakai prinsip hak paling rendah. Perubahan data administratif dicatat dalam log audit.",
          },
          {
            heading: "Pembayaran",
            body: "Kami tidak menyimpan nomor kartu utuh. Pemrosesan pembayaran ditangani mitra gateway bersertifikasi.",
          },
          {
            heading: "Infrastruktur",
            body: "Layanan berjalan di infrastruktur cloud dengan pencadangan rutin dan pemantauan ketersediaan.",
          },
          {
            heading: "Respons insiden",
            body: "Bila terjadi insiden yang berdampak pada data Anda, kami memberi tahu pengguna terdampak sesuai kewajiban hukum yang berlaku.",
          },
          {
            heading: "Melaporkan kerentanan",
            body: "Temukan celah keamanan? Laporkan secara bertanggung jawab ke chairilraffi@gmail.com. Kami menghargai laporan yang tidak dipublikasikan sebelum diperbaiki.",
          },
        ],
      },
    },
    footer: {
      tagline: "Platform booking untuk padel, futsal, pilates, dan klinik.",
      product: "Produk",
      company: "Perusahaan",
      legal: "Legal",
      rights: "Semua hak dilindungi.",
      about: "Tentang",
      contact: "Kontak",
      privacy: "Kebijakan Privasi",
      terms: "Syarat Layanan",
      security: "Keamanan",
      partOf: "Dibuat oleh Chairil Raffi Purnama",
    },
    ui: {
      prev: "Sebelumnya",
      next: "Berikutnya",
      menuOpen: "Buka menu",
      menuClose: "Tutup menu",
      language: "Bahasa",
      weekdaysShort: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab"],
    },  },
  en: {
    meta: {
      home: {
        title: "Facet — Multi-vertical online booking platform",
        description:
          "Facet for padel, futsal, pilates, and clinics. Self payment gateway via iFortepay, multi-branch, self-booking PWA sites, and custom domains.",
      },
      features: {
        title: "Features & Plan Comparison — Facet",
        description:
          "Compare Facet features across every plan: scheduling & booking, payments, branches & team, customers, branding, reports, and support.",
      },
      about: {
        title: "About — Facet",
        description:
          "Facet is booking software for venues that live by the schedule: courts, studios, and clinics. Built by Chairil Raffi Purnama.",
      },
      contact: {
        title: "Contact — Facet",
        description:
          "Talk to the Facet team. Questions about onboarding, payment integration, or enterprise plans — we reply on business days.",
      },
      trial: {
        title: "Start a 14-day free trial — Facet",
        description:
          "Sign up for a Facet trial: business name, vertical, email, and WhatsApp. Tenant, booking site, and preset content are created instantly.",
      },
      privacy: {
        title: "Privacy Policy — Facet",
        description:
          "What data Facet collects, why we collect it, how it is shared, and your rights over it. Operated by Chairil Raffi Purnama.",
      },
      terms: {
        title: "Terms of Service — Facet",
        description:
          "Terms for using Facet: accounts, trial and subscription, payment modes, obligations, availability, and liability.",
      },
      security: {
        title: "Security — Facet",
        description:
          "How Facet protects booking and customer data: encryption, access control, payment handling, infrastructure, and incident response.",
      },
      blog: {
        title: "Blog — Facet",
        description:
          "Field notes, operator playbooks, and Facet product news. Venue operations tips, pricing strategy, and feature updates.",
      },
    },
    nav: {
      features: "Features",
      pricing: "Pricing",
      demo: "Demo",
      blog: "Blog",
      about: "About",
      contact: "Contact",
      cta: "Try free",
    },
    articles: {
      label: "Articles",
      title: "Field notes & operator playbooks.",
      link: "All articles",
    },
    faq: {
      label: "FAQ",
      title: "Questions we hear often.",
      body: "Still not answered? Our team is a WhatsApp message away.",
      cta: "Talk to us",
      items: [
        {
          q: "How much does it cost?",
          a: "Basic is Rp149k/month and Pro is Rp349k/month. Both include a 14-day trial with no credit card, and you can upgrade anytime.",
        },
        {
          q: "Do booking funds land in your account?",
          a: "Depends on the mode. Direct and Manual: funds go straight to your account. Managed: funds are held by the platform and paid out on schedule, with an auditable ledger.",
        },
        {
          q: "How does payment integration work?",
          a: "There are three modes. Direct: you register your own ifortepay merchant account — needs company documents and about 7 days approval. Managed: no legal documents, funds are held and paid out on schedule. Manual: guests transfer to your QRIS/bank and you verify it yourself — money settles the same day.",
        },
        {
          q: "Can I manage several branches at once?",
          a: "Yes. One account can hold many branches, each with its own schedule, pricing, resources, staff, and public page. The Pro plan does not cap the number of branches.",
        },
        {
          q: "Can I use my own custom domain?",
          a: "Yes. Basic includes 1 custom domain, Pro is unlimited. Every branch also gets a subdomain address with no extra DNS setup.",
        },
        {
          q: "How long is the trial and do I need a credit card?",
          a: "The trial runs 14 days and requires no credit card. You only need a business name, vertical, email, and WhatsApp number.",
        },
        {
          q: "What if I want to migrate from another system?",
          a: "Our team helps move your customer data and live schedules. Email us to schedule the migration.",
        },
      ],
    },
    blog: {
      label: "Blog",
      title: "Field notes, operator playbooks, and product news.",
      body: "Venue operations tips, pricing strategy, and Facet feature updates.",
      featured: "Featured",
      readMore: "Read article",
      all: "All",
      categories: "Categories",
      backToAll: "Back to all articles",
      onThisPage: "On this page",
      share: "Share",
      shareWhatsapp: "WhatsApp",
      shareX: "X",
      shareCopy: "Copy link",
      related: "Related articles",
      readTime: "min read",
      by: "by",
      notFound: "Article not found.",
      notFoundBody: "The link you opened may have been moved or removed.",
      backHome: "Back to home",
    },
    hero: {
      eyebrow: "Multi-vertical booking platform",
      title: "One booking system for courts, studios, and clinics",
      subtitle:
        "Your own branded self-booking site, live schedules and capacity, three payout modes, and instant QR check-in.",
      ctaPrimary: "Start 14-day free trial",
      ctaDemo: "Open live demo",
      ctaGhost: "See pricing",
      proofs: [
        {
          label: "Payout modes",
          value: "Direct, Managed, Manual",
          note: "Own merchant account or no legal entity",
        },
        {
          label: "Your own site",
          value: "yourname.facet.app",
          note: "Full custom domain support",
        },
        {
          label: "Operations",
          value: "Slot hold & QR check-in",
          note: "Automatic real-time quota lock",
        },
      ],
      showcase: {
        tabsLabel: "Select tenant booking site preview",
        openLiveSite: "Open live site",
        availableLabel: "Pick a slot today",
        selectedSlotLabel: "Selected slot",
        items: [
          {
            id: "padel-bali",
            href: "/padel-bali",
            template: "sporty",
            tab: "Padel Bali",
            styleTag: "Sporty theme",
            domain: "padel-bali.facet.app",
            brand: "Padel Bali",
            badge: "PB",
            headline: "Book Court. Play Now.",
            subline: "Panoramic indoor and outdoor courts in Canggu and Seminyak.",
            location: "Canggu, Bali",
            cta: "Book Court",
            photo:
              "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1800&q=80&auto=format&fit=crop",
            dateLabel: "Today · WIB",
            slots: [
              { time: "17:00", label: "Court 1", meta: "Full", price: "Rp320.000", state: "full" },
              { time: "18:00", label: "Court 2", meta: "Open", price: "Rp350.000", state: "open" },
              { time: "19:00", label: "Court 1", meta: "Open", price: "Rp350.000", state: "open" },
              { time: "20:00", label: "Court 3", meta: "Open", price: "Rp320.000", state: "open" },
            ],
          },
          {
            id: "yoga-bali",
            href: "/yoga-bali",
            template: "wellness",
            tab: "Yoga Bali",
            styleTag: "Wellness theme",
            domain: "yoga-bali.facet.app",
            brand: "Yoga Bali",
            badge: "YB",
            headline: "A calm space for breath and movement.",
            subline: "Small-group vinyasa, reformer, and sound bath sessions in Ubud.",
            location: "Ubud, Bali",
            cta: "Book Class",
            photo:
              "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1800&q=80&auto=format&fit=crop",
            dateLabel: "Today · WITA",
            slots: [
              { time: "15:30", label: "Hatha Flow", meta: "Full", price: "Rp185.000", state: "full" },
              { time: "17:00", label: "Vinyasa Sunset", meta: "2 left", price: "Rp210.000", state: "open" },
              { time: "18:30", label: "Yin & Sound", meta: "5 left", price: "Rp225.000", state: "open" },
              { time: "20:00", label: "Breathwork", meta: "6 left", price: "Rp175.000", state: "open" },
            ],
          },
        ],
      },
    },
    trust: {
      label: "Trusted by merchants across verticals",
      title: "Your money, your rules.",
      paymentTitle: "Three ways to get paid, one platform",
      paymentBody:
        "Registered business? Use your own merchant account. No entity yet? We hold funds and pay out on schedule. Prefer to verify it yourself? Manual transfer, settled the same day.",
      verticalTitle: "One engine, every vertical",
      verticals: [
        { name: "Padel", note: "Courts by the hour" },
        { name: "Futsal", note: "Multiple pitches" },
        { name: "Pilates", note: "Capacity-based classes" },
        { name: "Clinic", note: "Per-doctor schedules" },
      ],
    },
    modules: {
      label: "Complete modules",
      title: "Everything a merchant needs, no weird add-ons.",
      body: "Calendar, staff, promos, membership, and revenue reports — in one dashboard.",
      link: "See all features",
      items: [
        { title: "Live calendar & capacity", body: "Slots per resource, hourly capacity, open/closed status.", size: "lg" },
        { title: "Staff & roles", body: "Superadmin, owner, check-in staff.", size: "md" },
        { title: "Promos & vouchers", body: "Discount codes, quotas, expiry.", size: "md" },
        { title: "Clients & customers", body: "Booking history, contacts, notes.", size: "md" },
        { title: "Memberships & packages", body: "Session packs, quotas, renewals.", size: "md" },
        { title: "QR check-in", body: "Scan on site, status updates itself.", size: "sm" },
        { title: "WhatsApp reminders", body: "Automatic day-before nudge.", size: "sm" },
        { title: "Revenue reports", body: "Per branch, per period.", size: "sm" },
      ],
    },
    payments: {
      label: "Payments",
      title: "Your money, your rules. Three ways to get paid.",
      body: "Have a company entity? Use your own merchant account. Not yet? We hold funds and pay out on schedule. Don't want that? Verify bank transfers yourself.",
      link: "See how it works",
      note: "Mode is set per branch and can be changed anytime.",
      modes: [
        {
          id: "direct",
          name: "Direct",
          tagline: "Your own merchant account",
          holder: "Funds land in your account",
          speed: "Settles instantly",
          who: "Has a registered company and permits",
          steps: [
            { title: "Apply as an ifortepay merchant", body: "Upload your company documents and business permits." },
            { title: "Approval in ±7 days", body: "The gateway team verifies and activates your account." },
            { title: "Funds land directly", body: "Guest pays QRIS/VA, money goes to the tenant account. Fully isolated." },
          ],
          tradeoff: "Requires legal documents and the longest approval.",
        },
        {
          id: "managed",
          name: "Managed",
          tagline: "Held, paid out on schedule",
          holder: "Funds held by the platform",
          speed: "Settles periodically",
          who: "No company yet, wants it automatic",
          steps: [
            { title: "Enable managed mode", body: "No legal documents, no approval wait." },
            { title: "Guest pays automatically", body: "QRIS/VA is processed and the booking confirms itself." },
            { title: "Scheduled payouts", body: "Your balance is tracked in a ledger and paid out on schedule." },
          ],
          tradeoff: "Funds are held temporarily, and a platform fee applies.",
        },
        {
          id: "manual",
          name: "Manual",
          tagline: "You verify it yourself",
          holder: "Funds land in your account",
          speed: "Settles same day",
          who: "Small scale, or won't let funds be held",
          steps: [
            { title: "Show your QRIS & bank details", body: "The owner posts their own payment instructions." },
            { title: "Guest transfers & uploads proof", body: "The slot is held for 60 minutes while proof arrives." },
            { title: "Owner verifies", body: "Approve → QR is issued. Reject → the slot is released." },
          ],
          tradeoff: "Needs manual review, but money is fast and fee-free.",
        },
      ],
      summary: { holder: "Who holds funds", speed: "Settlement", who: "Best for" },
    },
    compare: {
      label: "Comparison",
      title: "Pick the mode that fits your business.",
      body: "All three can run side by side across different branches. Switch anytime without touching existing bookings.",
      badge: "Fastest to start",
      featured: 0,
      featureLabel: "Feature",
      columns: [
        { name: "Manual", tagline: "No legal docs, settles same day" },
        { name: "Direct", tagline: "Your own merchant account, isolated" },
        { name: "Managed", tagline: "We hold funds, pay out on schedule" },
      ],
      rows: [
        { label: "Best for", values: ["Small scale / workshops", "Registered business", "No company yet"] },
        { label: "Who holds funds", values: ["Your account", "Your account", "Platform account"] },
        { label: "Onboarding", values: ["Instant", "±7 days", "Fast"] },
        { label: "Needs company docs", values: ["No", "Yes", "No"] },
        { label: "Payment verification", values: ["Manual by owner", "Automatic", "Automatic"] },
        { label: "Settlement", values: ["Same day", "Instant", "Scheduled"] },
        { label: "Slot hold", values: ["60 minutes", "12 minutes", "12 minutes"] },
        { label: "Ledger & payouts", values: ["—", "—", "Included"] },
        { label: "Platform fee", values: ["None", "None", "Applies"] },
      ],
      note: "Mode is set per branch and can be changed anytime.",
      cta: "Start with a trial",
    },
    pwa: {
      label: "Self-booking PWA",
      title: "A booking site the tenant owns, not a rented page.",
      body: "Every tenant gets their own self-booking site, fully integrated, with a custom domain on eligible plans.",
      cta: "Build my booking site",
      points: [
        "Own address: yourname.facet.app",
        "Custom domain by plan",
        "PWA — installable to home screen",
        "Mobile-first, no app store",
      ],
      browser: "yourname.facet.app",
      domainLabel: "Custom domain",
      mock: {
        venue: "Padel Kuningan",
        slot: "Today · 7:00 — 8:00 PM",
        price: "Rp250,000",
        pay: "Pay with QRIS",
        capacity: "2 of 4 left",
      },
    },
    appShowcase: {
      label: "Dashboard",
      title: "Every operation, one screen.",
      body: "Manage schedule, bookings, and check-in from the same dashboard.",
      tabs: { overview: "Overview", calendar: "Calendar", checkin: "Check-in" },
      chrome: { tenant: "Padel Kuningan", search: "Search bookings…" },
      sidebar: [
        "Overview",
        "Calendar",
        "Bookings",
        "Check-in",
        "Branches",
        "Schedule",
        "Resources",
        "Content & Theme",
        "Domains",
        "Users",
      ],
      kpi: [
        { label: "Bookings today", value: "24", note: "+12% vs yesterday" },
        { label: "Occupancy", value: "82%", note: "Peak 100%" },
        { label: "Revenue today", value: "Rp4.8m", note: "QRIS & Transfer" },
        { label: "Active branches", value: "3", note: "Kuningan · BSD · Senopati" },
      ],
      chart: {
        title: "Occupancy, 7 days",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        values: [65, 72, 80, 75, 92, 96, 88],
        caption: "Average 81%",
      },
      recent: {
        title: "Recent bookings",
        rows: [
          { time: "7:00 — 8:00 PM", name: "Budi Pratama", unit: "Court 1", status: "Paid", ok: true },
          { time: "7:30 — 9:00 PM", name: "Siti Rahma", unit: "Court 2", status: "Paid", ok: true },
          { time: "8:00 — 9:00 PM", name: "David Tan", unit: "Court 1", status: "Pending", ok: false },
          { time: "8:30 — 9:30 PM", name: "Kevin Wijaya", unit: "Pilates Studio A", status: "Paid", ok: true },
        ],
      },
      calendar: {
        title: "Calendar · this week",
        legend: { open: "Available", full: "Full" },
        rows: [
          { resource: "Court 1", slots: ["open", "full", "open", "open", "full", "open"] },
          { resource: "Court 2", slots: ["open", "open", "full", "open", "open", "full"] },
          { resource: "Court 3", slots: ["full", "open", "open", "full", "open", "open"] },
        ],
      },
      checkin: {
        title: "Check-in",
        subtitle: "Scan the guest QR to verify a booking.",
        scan: "Point the camera at the QR",
        result: "Booking verified",
        resultName: "Budi Pratama",
        resultUnit: "Court 1 · 7:00 — 8:00 PM",
        done: "Mark as arrived",
      },
      note: "Condensed dashboard preview. The full version lives in the merchant dashboard.",
    },
    theme: {
      label: "Themes",
      title: "Your booking site. Themed to your brand.",
      body: "Not just a color swap. Each theme carries its own typography, shapes, and rhythm.",
      cta: "Manage themes in dashboard",
      browser: "yourname.facet.app",
      domainLabel: "Custom domain",
      hint: "Sample self-booking site shown in three different themes.",
      items: [
        {
          chip: "Padel",
          badge: "Sporty",
          template: "sporty",
          desc: "Bold grotesk, sharp edges, dense",
          venue: "Padel Kuningan",
          caption: "Courts available today",
          kind: "slots",
          days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          activeDay: 3,
          slots: [
            { label: "5:00 PM", state: "open" },
            { label: "6:00 PM", state: "selected" },
            { label: "7:00 PM", state: "open" },
            { label: "8:00 PM", state: "open" },
            { label: "9:00 PM", state: "full" },
            { label: "10:00 PM", state: "full" },
          ],
          rows: [],
          priceLabel: "2 of 4 left",
          price: "Rp250,000",
          pay: "Pay with QRIS",
        },
        {
          chip: "Pilates",
          badge: "Wellness",
          template: "wellness",
          desc: "Elegant serif, soft, airy",
          venue: "Studio Pilates Senopati",
          caption: "Reformer Flow class",
          kind: "classes",
          days: [],
          activeDay: 0,
          slots: [],
          rows: [
            { label: "7:00 AM · Reformer Flow", note: "8/12 seats" },
            { label: "9:00 AM · Mat Basic", note: "12/12 seats", state: "full" },
            { label: "6:00 PM · Reformer Flow", note: "5/12 seats" },
          ],
          priceLabel: "5-session pack",
          price: "Rp1,250,000",
          pay: "Book a class",
        },
        {
          chip: "Clinic",
          badge: "Clinical",
          template: "clinical",
          desc: "Precise sans, tidy, structured",
          venue: "Klinik Sehat Bersama",
          caption: "Pick a doctor and time",
          kind: "appointments",
          days: [],
          activeDay: 0,
          slots: [],
          rows: [
            { label: "dr. Andini · 9:30 AM", note: "30 minutes" },
            { label: "dr. Bagus · 10:00 AM", note: "30 minutes" },
          ],
          priceLabel: "General consult",
          price: "Rp150,000",
          pay: "Make an appointment",
        },
      ],
    },
    sites: {
      label: "Multi-branch",
      title: "One dashboard, every branch.",
      body: "Run many locations from a single account. Each branch keeps its own schedule, pricing, and public page.",
      link: "Add a branch",
      stats: [
        { value: "3", label: "Active branches" },
        { value: "12", label: "Resources" },
        { value: "24/7", label: "Bookings in" },
      ],
      branches: [
        { name: "Kuningan", city: "South Jakarta", status: "Open" },
        { name: "Senopati", city: "South Jakarta", status: "Open" },
        { name: "BSD", city: "Tangerang", status: "Soon" },
      ],
    },
    pricing: {
      label: "Pricing",
      title: "Starts at the price of a daily coffee.",
      body: "14-day trial, no credit card. Upgrade or downgrade anytime.",
      per: "/mo",
      cta: "Start free",
      ctaEnterprise: "Contact us",
      popular: "Most popular",
      featureLink: "See all features",
      plans: [
        {
          name: "Basic",
          price: "Rp149k",
          tagline: "For a single venue just getting started.",
          feats: [
            "1 tenant, 2 branches",
            "Unlimited slots & bookings",
            "QR check-in",
            "1 custom domain",
            "Basic WhatsApp reminders",
          ],
        },
        {
          name: "Pro",
          price: "Rp349k",
          tagline: "For operators starting to scale.",
          feats: [
            "Unlimited branches",
            "Revenue reports per branch",
            "Day-before WhatsApp reminders",
            "Unlimited custom domains",
            "Promos & vouchers",
            "Clients & memberships",
          ],
        },
        {
          name: "Business",
          price: "Rp749k",
          tagline: "For serious branch networks.",
          feats: [
            "Everything in Pro",
            "Direct payment mode (own ifortepay merchant)",
            "Ledger & automated payouts",
            "Advanced packages & memberships",
            "Granular roles & permissions",
            "API & webhooks",
            "Priority support + onboarding",
          ],
        },
        {
          name: "Enterprise",
          price: "Custom",
          custom: true,
          tagline: "For large teams & custom needs.",
          feats: [
            "Everything in Business",
            "White-label & your own platform domain",
            "Written SLA",
            "Dedicated account manager",
            "Custom integrations & data migration",
            "Team training",
          ],
        },
      ],
      note: "Prices exclude gateway fees. Direct, Managed, and Manual each carry their own fee structure.",
    },
    features: {
      label: "Features",
      title: "Every feature, every tier, in one table.",
      body: "Compare exactly what you get on each plan. No hidden features, no surprise add-ons.",
      backHome: "Back to home",
      cta: "Start 14-day free trial",
      compareTitle: "Compare plans",
      compareBody: "Four plans, one engine. Move up a tier anytime without losing data.",
      planRowLabel: "Plan",
      included: "Included",
      excluded: "Not included",
      categoryTitle: "Breakdown by category",
      categories: [
        {
          name: "Scheduling & Booking",
          items: [
            { name: "Unlimited slots & capacity", values: [true, true, true, true] },
            { name: "Multi-resource per branch", values: [true, true, true, true] },
            { name: "Bulk schedule generation", values: [true, true, true, true] },
            { name: "Anti-overbook slot hold", values: ["12 min", "12 min", "12–60 min", "12–60 min"] },
            { name: "QR check-in", values: [true, true, true, true] },
          ],
        },
        {
          name: "Payments",
          items: [
            { name: "Manual mode (QRIS & transfer)", values: [true, true, true, true] },
            { name: "Managed mode (funds held)", values: [true, true, true, true] },
            { name: "Direct mode (own merchant)", values: [false, false, true, true] },
            { name: "Ledger & automated payouts", values: [false, false, true, true] },
            { name: "Payment proof & owner verification", values: [true, true, true, true] },
          ],
        },
        {
          name: "Branches & Team",
          items: [
            { name: "Number of branches", values: ["2", "Unlimited", "Unlimited", "Unlimited"] },
            { name: "Staff & roles", values: ["Basic", "Basic", "Granular", "Granular"] },
            { name: "Per-branch settings", values: [false, true, true, true] },
            { name: "Impersonation & audit log", values: [false, false, true, true] },
          ],
        },
        {
          name: "Customers & Growth",
          items: [
            { name: "Customer database", values: [true, true, true, true] },
            { name: "Promos & vouchers", values: [false, true, true, true] },
            { name: "Memberships & session packs", values: [false, true, true, true] },
            { name: "WhatsApp reminders", values: ["Basic", "Auto day-before", "Day-before + custom", "Day-before + custom"] },
            { name: "Campaigns & segmentation", values: [false, false, true, true] },
          ],
        },
        {
          name: "Branding & Domain",
          items: [
            { name: "facet.app subdomain", values: [true, true, true, true] },
            { name: "Custom domains", values: ["1", "Unlimited", "Unlimited", "Unlimited"] },
            { name: "Booking site themes", values: ["3 themes", "3 themes", "3 themes + custom", "3 themes + custom"] },
            { name: "White-label", values: [false, false, false, true] },
          ],
        },
        {
          name: "Reporting",
          items: [
            { name: "Revenue reports", values: ["Basic", "Per branch", "Per branch", "Per branch"] },
            { name: "Occupancy & utilization", values: [false, true, true, true] },
            { name: "CSV & Excel export", values: [false, true, true, true] },
            { name: "API & webhooks", values: [false, false, true, true] },
          ],
        },
        {
          name: "Support",
          items: [
            { name: "Support", values: ["Email", "Priority", "Priority", "Dedicated"] },
            { name: "Onboarding", values: ["Self-serve", "Guided", "Assisted", "Assisted"] },
            { name: "Written SLA", values: [false, false, false, true] },
            { name: "Account manager", values: [false, false, false, true] },
          ],
        },
      ],
      note: "Every plan includes a 14-day trial with no credit card. Items marked “Direct mode” require company documents and about 7 days approval.",
    },
    reviews: {
      label: "Customer reviews",
      title: "They already left the old way behind.",
      body: "Court operators, studios, and clinics that dropped manual booking and moved to one system.",
      metricLabel: "Operator rating",
      metricValue: "4.8 out of 5",
      items: [
        {
          quote:
            "We used to take court bookings over WhatsApp and a paper log. Now guests pick a slot and pay upfront — no-shows dropped hard.",
          author: "Rangga",
          role: "Owner, Padel Kuningan",
          photo:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&auto=format&fit=crop",
        },
        {
          quote:
            "Our Reformer classes fill up every week and the waitlist stays tidy. A 12-seat capacity never gets overbooked or missed again.",
          author: "Maya",
          role: "Founder, Studio Pilates Senopati",
          photo:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80&auto=format&fit=crop",
        },
        {
          quote:
            "Three branches finally show up in one report. Before, every branch kept its own spreadsheet.",
          author: "Bayu",
          role: "Ops Manager, Arena Futsal BSD",
          photo:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80&auto=format&fit=crop",
        },
        {
          quote:
            "Patients pick a doctor's slot and pay upfront. Our front desk finally has time for everything else.",
          author: "dr. Andini",
          role: "Klinik Sehat Bersama",
          photo:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80&auto=format&fit=crop",
        },
      ],
    },
    closing: {
      quote:
        "We used to take court bookings over WhatsApp and a paper log. Now guests pick a slot and pay upfront — no-shows dropped hard.",
      author: "Rangga",
      role: "Owner, Padel Kuningan",
      title: "Ready to start? It takes 5 minutes.",
      body: "Create a trial account and get your landing page plus booking site today.",
      cta: "Start 14-day free trial",
      trust: "No credit card · Cancel anytime · Funds go straight to your account",
    },
    trial: {
      label: "Free trial",
      title: "Get your booking site ready in 5 minutes.",
      body: "Sign up in the Facet dashboard with email or Google. We instantly create the tenant, booking site, and preset content — ready to use.",
      backHome: "Back to home",
      benefits: [
        "Ready-to-use self-booking site",
        "Preset content + theme per vertical",
        "QRIS payments, no setup",
      ],
      stepsTitle: "Three steps",
      steps: [
        { title: "Create an account", body: "Use email or Google in the Facet dashboard." },
        { title: "Enter business details", body: "Name and vertical pick the theme automatically." },
        { title: "Share your site", body: "Guests pick a slot, pay, and check in themselves." },
      ],
      ctaTitle: "Start your 14-day trial",
      ctaBody: "No credit card. Cancel anytime.",
      cta: "Create trial account",
      ctaNote: "You will be redirected to the Facet dashboard.",
      trust: "No credit card · Cancel anytime",
    },
    about: {
      label: "About Facet",
      title: "Booking software for venues that live by the schedule.",
      body: "Facet helps courts, studios, and clinics replace WhatsApp and paper logs with one system: schedule, payments, and check-in in the same place.",
      backHome: "Back to home",
      missionLabel: "Mission",
      missionTitle: "Booking should not need an admin.",
      missionBody:
        "Every venue that sells time faces the same problem: empty slots, no-shows, and slow settlement. Facet is built by Chairil Raffi Purnama to close that gap — players, patients, and members pick their own slot, pay upfront, and you get the funds without chasing anyone.",
      valuesTitle: "How we work",
      values: [
        {
          title: "Your money, your rules",
          body: "Funds can land straight in your account or be held by the platform. The payment mode follows your legal setup, not the other way around.",
        },
        {
          title: "One system, many branches",
          body: "Each branch gets its own public page and schedule while still reading as one brand.",
        },
        {
          title: "No vendor lock-in",
          body: "Your booking and customer data belongs to you. Export anytime, or bring your own payment gateway when you are ready.",
        },
      ],
      stats: [
        { value: "5 min", label: "from signup to a live booking site" },
        { value: "3", label: "ways to receive funds" },
        { value: "14 days", label: "full trial, no credit card" },
      ],
      ctaTitle: "See it for yourself with demo data.",
      ctaBody: "Spin up a trial tenant and explore your own landing, schedule, and payment flow.",
      cta: "Start 14-day free trial",
    },
    contact: {
      label: "Contact",
      title: "Talk to our team.",
      body: "Questions about onboarding, payment integration, or enterprise plans — we reply on business days.",
      backHome: "Back to home",
      channels: [
        {
          label: "Email",
          value: "chairilraffi@gmail.com",
          note: "For quotes & partnerships",
          href: "mailto:chairilraffi@gmail.com",
        },
      ],
      hoursLabel: "Operating hours",
      hours: "Monday–Friday, 09:00–18:00 (GMT+7)",
      ctaTitle: "Want to see it sooner?",
      ctaBody: "Create a 14-day trial and explore every feature with sample data.",
      cta: "Start 14-day free trial",
    },
    legal: {
      backHome: "Back to home",
      updatedLabel: "Last updated",
      updated: "September 17, 2026",
      privacy: {
        title: "Privacy Policy",
        intro:
          "This policy explains what data Facet collects, why we collect it, and your rights over it. Facet is operated by Chairil Raffi Purnama.",
        sections: [
          {
            heading: "Data we collect",
            items: [
              "Account data: business name, email, WhatsApp number, and business vertical.",
              "Booking data: schedules, guest names, contact numbers, and payment status.",
              "Technical data: IP address, device type, and access logs for security.",
            ],
          },
          {
            heading: "Why we process it",
            body: "We process data to provide the booking service, handle payments, prevent abuse, and send service-related notices. We do not sell your customer data.",
          },
          {
            heading: "Sharing with third parties",
            body: "Data may be shared with payment providers (e.g. iFortepay), cloud infrastructure providers, and authorities where legally required. Each partner is bound by confidentiality obligations.",
          },
          {
            heading: "Storage and retention",
            body: "Data is stored while the account is active and as long as required for bookkeeping obligations. After that it is deleted or anonymized.",
          },
          {
            heading: "Your rights",
            items: [
              "Request a copy of your personal data.",
              "Request correction of inaccurate data.",
              "Request deletion, subject to legal obligations.",
            ],
          },
          {
            heading: "Security",
            body: "We encrypt data in transit, limit internal access, and log administrative activity. Details are on the Security page.",
          },
          {
            heading: "Contact",
            body: "Privacy questions can be sent to chairilraffi@gmail.com.",
          },
        ],
      },
      terms: {
        title: "Terms of Service",
        intro:
          "By creating an account or using Facet, you agree to the terms below. Please read them carefully before starting a trial.",
        sections: [
          {
            heading: "Account and eligibility",
            body: "You are responsible for the accuracy of your registration data and for keeping your account credentials confidential. Accounts are intended for businesses, not individual consumers.",
          },
          {
            heading: "Trial and subscription",
            body: "The trial runs 14 days with no credit card. After that, your subscription continues on the plan you chose and can be changed or cancelled anytime.",
          },
          {
            heading: "Payments and funds",
            body: "The payment mode determines who holds the funds. In direct mode, funds go to your merchant account. In managed mode, funds are held by the platform and paid out on a schedule.",
          },
          {
            heading: "Your obligations",
            items: [
              "Comply with applicable laws, including data protection and tax rules.",
              "Do not use the service for fraud or prohibited content.",
              "Keep the schedule and pricing you show customers accurate.",
            ],
          },
          {
            heading: "Service availability",
            body: "We target high availability and perform scheduled maintenance. We do not guarantee a completely uninterrupted service.",
          },
          {
            heading: "Termination",
            body: "You may stop anytime. We may suspend accounts that violate these terms after reasonable notice.",
          },
          {
            heading: "Limitation of liability",
            body: "To the extent permitted by law, our liability is limited to the subscription fees you paid in the current period.",
          },
          {
            heading: "Changes to these terms",
            body: "Material changes will be announced by email or in-app before they take effect.",
          },
        ],
      },
      security: {
        title: "Security",
        intro:
          "The security of booking and customer data is part of how we build the product, not an afterthought.",
        sections: [
          {
            heading: "Encryption",
            body: "All data traffic is encrypted in transit. Sensitive data is encrypted at rest.",
          },
          {
            heading: "Access control",
            body: "Internal access follows least privilege. Administrative data changes are recorded in an audit log.",
          },
          {
            heading: "Payments",
            body: "We do not store full card numbers. Payment processing is handled by certified gateway partners.",
          },
          {
            heading: "Infrastructure",
            body: "The service runs on cloud infrastructure with regular backups and availability monitoring.",
          },
          {
            heading: "Incident response",
            body: "If an incident affects your data, we notify affected users as required by applicable law.",
          },
          {
            heading: "Reporting a vulnerability",
            body: "Found a security issue? Report it responsibly to chairilraffi@gmail.com. We appreciate reports kept private until resolved.",
          },
        ],
      },
    },
    footer: {
      tagline: "Booking platform for padel, futsal, pilates, and clinics.",
      product: "Product",
      company: "Company",
      legal: "Legal",
      rights: "All rights reserved.",
      about: "About",
      contact: "Contact",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      security: "Security",
      partOf: "Built by Chairil Raffi Purnama",
    },
    ui: {
      prev: "Previous",
      next: "Next",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      language: "Language",
      weekdaysShort: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    },  },
};

export function getCopy(lang: Lang): Copy {
  return dict[lang] ?? dict[DEFAULT_LANG];
}
