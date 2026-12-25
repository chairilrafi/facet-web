import type { Lang } from "./i18n";

export type PostCategory = "operasional" | "pembayaran" | "pertumbuhan" | "produk" | "studi-kasus";

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "figure"; src: string; alt: string; caption: string };

export interface Post {
  slug: string;
  date: string;
  readingMinutes: number;
  category: PostCategory;
  cover: string;
  author?: string;
  featured?: boolean;
  title: Record<Lang, string>;
  excerpt: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  body: Record<Lang, PostBlock[]>;
}

const C = {
  court:
    "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1600&q=80&auto=format&fit=crop",
  net: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200&q=80&auto=format&fit=crop",
  reception:
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80&auto=format&fit=crop",
  studio:
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&q=80&auto=format&fit=crop",
  desk: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=80&auto=format&fit=crop",
  clinic:
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=80&auto=format&fit=crop",
} as const;

export const CATEGORY_LABEL: Record<PostCategory, Record<Lang, string>> = {
  operasional: { id: "Operasional", en: "Operations" },
  pembayaran: { id: "Pembayaran", en: "Payments" },
  pertumbuhan: { id: "Pertumbuhan", en: "Growth" },
  produk: { id: "Produk", en: "Product" },
  "studi-kasus": { id: "Studi kasus", en: "Case study" },
};

export const CATEGORIES: PostCategory[] = [
  "operasional",
  "pembayaran",
  "pertumbuhan",
  "produk",
  "studi-kasus",
];

export const POSTS: Post[] = [
  {
    slug: "holding-fee-12-menit",
    date: "2026-09-12",
    readingMinutes: 6,
    category: "operasional",
    cover: C.court,
    author: "Tim Facet",
    featured: true,
    title: {
      id: "Holding fee 12 menit: cara kami mematikan overbook di jam sibuk.",
      en: "The 12-minute hold: how we killed double bookings at peak hours.",
    },
    excerpt: {
      id: "Dua orang memilih slot yang sama dalam 3 detik. Tanpa penguncian, satu di antaranya pasti kecewa. Ini cara kami menyelesaikannya.",
      en: "Two people pick the same slot within 3 seconds. Without a lock, one of them is bound to be disappointed. Here is how we solved it.",
    },
    subtitle: {
      id: "Race condition pada booking lapangan itu nyata, dan solusinya bukan sekadar tombol disable.",
      en: "Race conditions in court booking are real — and the fix is not just a disabled button.",
    },
    body: {
      id: [
        { type: "p", text: "Jumat malam, 19:00. Dua puluh orang membuka halaman yang sama dalam rentang beberapa detik. Tiga di antara mereka memilih lapangan yang sama, di jam yang sama. Di sistem berbasis formulir biasa, ketiganya lolos ke halaman pembayaran — dan dua di antaranya baru sadar masalahnya saat sampai di lokasi." },
        { type: "h2", text: "Masalahnya bukan tombol, tapi urutan operasi" },
        { type: "p", text: "Men-disable tombol setelah diklik hanya mengunci satu sisi browser. Permintaan tetap bisa datang bersamaan dari perangkat berbeda. Yang benar-benar mengunci adalah operasi di sisi server, yang memastikan hanya satu penulis yang menang." },
        { type: "p", text: "Kami memakai dua lapis: kunci singkat di Redis untuk menahan permintaan serupa, lalu SELECT FOR UPDATE di basis data untuk memastikan transaksi berjalan berurutan pada baris slot yang sama." },
        { type: "quote", text: "Kunci yang benar bukan yang membuat tombol abu-abu, tapi yang membuat tepat satu orang menang." },
        {
          type: "list",
          ordered: true,
          items: [
            "Tamu memilih slot — server menandai hold 12 menit, bukan langsung menjual.",
            "Permintaan bersamaan pada slot sama diserialkan di basis data.",
            "Pembayaran selesai sebelum countdown habis; kalau tidak, hold dilepas otomatis.",
          ],
        },
        { type: "figure", src: C.net, alt: "Detail jaring lapangan padel", caption: "Slot yang di-hold tidak terlihat oleh tamu lain sampai countdown habis." },
        { type: "h2", text: "Kenapa 12 menit" },
        { type: "p", text: "Cukup lama untuk menyelesaikan QRIS atau virtual account, cukup pendek agar slot tidak tertahan sia-sia saat tamu berubah pikiran. Angka ini bisa diatur per tenant, dan kami menyarankan mengukurnya dari data pembayaran Anda sendiri, bukan mengikuti default." },
      ],
      en: [
        { type: "p", text: "Friday night, 7 PM. Twenty people open the same page within seconds. Three of them pick the same court, at the same hour. On a plain form-based system, all three reach checkout — and two only discover the problem when they arrive at the venue." },
        { type: "h2", text: "The problem is not the button, it is the order of operations" },
        { type: "p", text: "Disabling a button after a click only locks one browser. Requests can still arrive simultaneously from different devices. What actually locks is a server-side operation that guarantees only one writer wins." },
        { type: "p", text: "We use two layers: a short Redis lock to absorb duplicate requests, then SELECT FOR UPDATE in the database to serialize the transaction on the same slot row." },
        { type: "quote", text: "The right lock is not the one that greys out a button — it is the one that lets exactly one person win." },
        {
          type: "list",
          ordered: true,
          items: [
            "A guest picks a slot — the server places a 12-minute hold instead of selling it outright.",
            "Simultaneous requests on the same slot are serialized in the database.",
            "Payment completes before the countdown ends; otherwise the hold is released automatically.",
          ],
        },
        { type: "figure", src: C.net, alt: "Close-up of a padel court net", caption: "A held slot stays invisible to other guests until the countdown ends." },
        { type: "h2", text: "Why 12 minutes" },
        { type: "p", text: "Long enough to complete a QRIS or virtual account payment, short enough that a slot is not wasted when a guest changes their mind. The number is configurable per tenant, and we recommend measuring it from your own payment data rather than copying a default." },
      ],
    },
  },
  {
    slug: "dynamic-pricing-lapangan",
    date: "2026-09-03",
    readingMinutes: 5,
    category: "pertumbuhan",
    cover: C.desk,
    title: {
      id: "Dynamic pricing untuk lapangan: mulai dari mana.",
      en: "Dynamic pricing for courts: where to start.",
    },
    excerpt: {
      id: "Sebelum menaikkan harga jam sibuk, pastikan Anda tahu jam mana yang benar-benar sibuk — dan jam mana yang diam.",
      en: "Before raising peak-hour prices, make sure you know which hours are actually busy — and which sit empty.",
    },
    subtitle: {
      id: "Pricing bukan tebak-tebakan. Mulai dari data okupansi sederhana.",
      en: "Pricing is not guesswork. Start with simple occupancy data.",
    },
    body: {
      id: [
        { type: "p", text: "Sebagian besar operator lapangan menetapkan harga dari kebiasaan: malam lebih mahal, pagi lebih murah. Itu bukan strategi, itu dugaan yang kebetulan sering benar." },
        { type: "h2", text: "Mulai dari satu pertanyaan" },
        { type: "p", text: "Dari seluruh kapasitas yang Anda miliki minggu lalu, berapa persen yang benar-benar terjual di setiap jam? Angka itu saja sudah cukup untuk memisahkan jam yang menghasilkan dari jam yang hanya menempati kalender." },
        { type: "quote", text: "Jam yang paling mahal bukan jam yang paling sibuk, tapi jam yang paling sibuk dengan permintaan yang belum terpenuhi." },
        {
          type: "list",
          items: [
            "Tandai jam dengan okupansi di atas 80% — kandidat kenaikan.",
            "Tandai jam di bawah 30% — kandidat promo, bukan diskon permanen.",
            "Uji perubahan selama dua minggu, lalu bandingkan pendapatan per jam.",
          ],
        },
        { type: "figure", src: C.studio, alt: "Studio latihan dengan pencahayaan lembut", caption: "Okupansi per jam lebih berguna daripada total booking harian." },
        { type: "h2", text: "Jangan ubah semuanya sekaligus" },
        { type: "p", text: "Ubah satu blok jam, ukur, baru lanjutkan. Perubahan serentak membuat Anda tidak tahu apa yang berhasil dan apa yang kebetulan." },
      ],
      en: [
        { type: "p", text: "Most court operators set prices from habit: evenings cost more, mornings cost less. That is not a strategy — it is a guess that happens to be right often." },
        { type: "h2", text: "Start with one question" },
        { type: "p", text: "Of all the capacity you had last week, what percentage actually sold at each hour? That single number is enough to separate the hours that earn from the hours that merely occupy the calendar." },
        { type: "quote", text: "The most expensive hour is not the busiest one — it is the busiest one with demand you still cannot serve." },
        {
          type: "list",
          items: [
            "Flag hours above 80% occupancy as candidates for a price increase.",
            "Flag hours below 30% as candidates for a promo, not a permanent discount.",
            "Test the change for two weeks, then compare revenue per hour.",
          ],
        },
        { type: "figure", src: C.studio, alt: "Training studio with soft lighting", caption: "Hourly occupancy is more useful than a daily booking total." },
        { type: "h2", text: "Do not change everything at once" },
        { type: "p", text: "Change one block of hours, measure, then continue. Simultaneous changes leave you unable to tell what worked and what was coincidence." },
      ],
    },
  },
  {
    slug: "payment-gateway-sendiri",
    date: "2026-08-28",
    readingMinutes: 4,
    category: "pembayaran",
    cover: C.reception,
    title: {
      id: "Kenapa dana booking sebaiknya tidak lewat kami.",
      en: "Why booking funds should not pass through us.",
    },
    excerpt: {
      id: "Menampung dana merchant terdengar praktis sampai ada sengketa, keterlambatan pencairan, atau pemeriksaan.",
      en: "Holding merchant funds sounds convenient until there is a dispute, a delayed payout, or an audit.",
    },
    subtitle: {
      id: "Isolasi rekening bukan fitur kecil — itu fondasi kepercayaan.",
      en: "Account isolation is not a small feature — it is the foundation of trust.",
    },
    body: {
      id: [
        { type: "p", text: "Model paling umum adalah platform menampung seluruh pembayaran, lalu mencairkan ke merchant dalam periode tertentu. Praktis untuk pengguna, tapi menumpuk risiko di satu pihak." },
        { type: "h2", text: "Tiga risiko yang jarang dibahas" },
        { type: "p", text: "Pertama, keterlambatan pencairan menahan arus kas merchant. Kedua, satu sengketa bisa membekukan dana merchant lain bila rekeningnya sama. Ketiga, pemisahan dana antar merchant menjadi urusan manual yang rawan salah." },
        { type: "quote", text: "Uang yang bukan milik Anda sebaiknya tidak singgah lebih lama dari yang perlu di rekening Anda." },
        { type: "p", text: "Tapi menolak penampungan sepenuhnya juga bukan jawaban untuk semua orang. Merchant kecil tanpa PT tidak akan pernah bisa punya akun gateway sendiri — dan mereka tetap butuh pembayaran otomatis." },
        { type: "h2", text: "Karena itu ada tiga mode, bukan satu" },
        {
          type: "list",
          ordered: true,
          items: [
            "Direct — punya PT? Pakai akun merchant sendiri, dana langsung ke rekening Anda.",
            "Managed — belum punya PT? Kami tampung, catat di ledger, dan cairkan berkala.",
            "Manual — tak mau ditampung? Tamu transfer ke rekening Anda, Anda validasi sendiri.",
          ],
        },
        { type: "p", text: "Intinya bukan \"jangan pernah ditampung\", tapi dana tenant tidak boleh tercampur dan tidak boleh tak terlihat. Di mode managed, saldo tiap tenant tercatat terpisah dan bisa direkonsiliasi kapan pun." },
        { type: "figure", src: C.reception, alt: "Meja resepsionis venue dengan perangkat digital", caption: "Satu akun gateway per merchant memisahkan dana sejak titik pembayaran." },
        { type: "h2", text: "Yang tetap kami tangani" },
        { type: "p", text: "Rekonsiliasi status pembayaran, webhook, dan pemetaan ke booking tetap di sisi kami, di ketiga mode. Merchant hanya perlu menyiapkan instruksi bayar atau kredensial gateway-nya sekali." },
      ],
      en: [
        { type: "p", text: "The most common model has the platform holding every payment, then paying out to merchants on a schedule. Convenient for users, but it piles risk on one party." },
        { type: "h2", text: "Three risks rarely discussed" },
        { type: "p", text: "First, payout delays trap merchant cash flow. Second, a single dispute can freeze other merchants' funds when the account is shared. Third, separating funds between merchants becomes a manual, error-prone chore." },
        { type: "quote", text: "Money that is not yours should not linger in your account longer than it has to." },
        { type: "p", text: "But rejecting holding entirely is not the answer for everyone. A small merchant without a registered company can never get their own gateway account — yet they still need automatic payments." },
        { type: "h2", text: "So there are three modes, not one" },
        {
          type: "list",
          ordered: true,
          items: [
            "Direct — have a company entity? Use your own merchant account; funds land in your account.",
            "Managed — no entity yet? We hold funds, track them in a ledger, and pay out on schedule.",
            "Manual — do not want funds held? Guests transfer to your account and you verify it yourself.",
          ],
        },
        { type: "p", text: "The point is not that funds must never be held, but that tenant money must never be commingled or invisible. In managed mode, each tenant balance is tracked separately and can be reconciled at any time." },
        { type: "figure", src: C.reception, alt: "Venue reception desk with digital devices", caption: "One gateway account per merchant separates funds from the payment point onward." },
        { type: "h2", text: "What we still handle" },
        { type: "p", text: "Payment status reconciliation, webhooks, and mapping back to bookings all stay on our side, across all three modes. Merchants only need to set up payment instructions or gateway credentials once." },
      ],
    },
  },
  {
    slug: "multi-cabang-satu-dashboard",
    date: "2026-08-19",
    readingMinutes: 5,
    category: "operasional",
    cover: C.court,
    title: {
      id: "Mengelola tiga cabang tanpa tiga spreadsheet.",
      en: "Running three branches without three spreadsheets.",
    },
    excerpt: {
      id: "Satu cabang bisa dikelola dari kepala. Tiga cabang butuh struktur yang sama sejak awal.",
      en: "One branch can be run from memory. Three branches need the same structure from day one.",
    },
    subtitle: {
      id: "Multi-site bukan sekadar daftar lokasi — ini soal konsistensi harga dan jadwal.",
      en: "Multi-site is not just a list of locations — it is consistent pricing and scheduling.",
    },
    body: {
      id: [
        { type: "p", text: "Cabang kedua biasanya dibuka dengan semangat, lalu dikelola dengan cara yang berbeda dari cabang pertama. Dalam enam bulan, laporan tidak lagi bisa dibandingkan." },
        { type: "h2", text: "Standarkan lebih dulu, baru salin" },
        { type: "p", text: "Tetapkan struktur jam, kategori harga, dan aturan promo untuk satu cabang. Baru kemudian salin ke cabang berikutnya. Perbedaan antar cabang seharusnya disengaja, bukan hasil kebiasaan." },
        {
          type: "list",
          items: [
            "Jam operasional dan blok harga per cabang.",
            "Staf dan perannya terpisah per lokasi.",
            "Laporan omset bisa dibandingkan antar cabang, bukan digabung buta.",
          ],
        },
        { type: "quote", text: "Cabang yang tidak bisa dibandingkan bukan cabang — itu unit terpisah yang kebetulan berbagi nama." },
        { type: "figure", src: C.clinic, alt: "Ruang klinik yang tertata", caption: "Struktur yang sama membuat setiap lokasi tetap terdengar seperti satu merek." },
        { type: "h2", text: "Halaman publik per cabang" },
        { type: "p", text: "Setiap cabang tetap punya halaman sendiri dengan alamat dan jadwalnya. Yang dibagi adalah merek dan aturan dasarnya." },
      ],
      en: [
        { type: "p", text: "The second branch usually opens with enthusiasm, then gets managed differently from the first. Within six months, reports can no longer be compared." },
        { type: "h2", text: "Standardize first, duplicate second" },
        { type: "p", text: "Define hour structure, price categories, and promo rules for one branch. Only then copy them to the next. Differences between branches should be deliberate, not accidental." },
        {
          type: "list",
          items: [
            "Operating hours and price blocks per branch.",
            "Staff and their roles kept separate per location.",
            "Revenue reports that can be compared across branches, not blindly merged.",
          ],
        },
        { type: "quote", text: "A branch you cannot compare is not a branch — it is a separate unit that happens to share a name." },
        { type: "figure", src: C.clinic, alt: "An orderly clinic room", caption: "The same structure keeps every location sounding like one brand." },
        { type: "h2", text: "A public page per branch" },
        { type: "p", text: "Each branch keeps its own page with its own address and schedule. What is shared is the brand and its base rules." },
      ],
    },
  },
  {
    slug: "kapasitas-pilates-klinik",
    date: "2026-08-11",
    readingMinutes: 4,
    category: "produk",
    cover: C.studio,
    title: {
      id: "Kapasitas kelas dan jadwal dokter: satu model, dua rasa.",
      en: "Class capacity and doctor schedules: one model, two flavors.",
    },
    excerpt: {
      id: "Pilates menjual kursi dalam kelas. Klinik menjual menit bersama satu orang. Keduanya tetap slot dengan kapasitas.",
      en: "Pilates sells seats in a class. A clinic sells minutes with one person. Both are still slots with capacity.",
    },
    subtitle: {
      id: "Model generik yang sama melayani vertikal yang sangat berbeda.",
      en: "The same generic model serves very different verticals.",
    },
    body: {
      id: [
        { type: "p", text: "Di permukaan, studio pilates dan klinik dokter terlihat tidak berhubungan. Yang satu menjual kapasitas, yang lain menjual waktu pribadi. Tapi keduanya sama-sama menjadwalkan sumber daya yang terbatas." },
        { type: "h2", text: "Resource, slot, kapasitas" },
        { type: "p", text: "Kami menyusunnya menjadi tiga hal: resource (lapangan, matras, kursi dokter), slot (blok waktu), dan kapasitas (berapa orang masuk ke slot itu). Angka kapasitas 1 berarti janji temu pribadi; angka 12 berarti kelas." },
        { type: "quote", text: "Satu model yang jujur lebih berguna daripada lima model yang masing-masing setengah jadi." },
        {
          type: "list",
          items: [
            "Klinik: satu dokter, kapasitas 1, durasi 30 menit.",
            "Pilates: satu studio, kapasitas 12, durasi 60 menit.",
            "Padel: satu lapangan, kapasitas 4 pemain, durasi 60 menit.",
          ],
        },
        { type: "figure", src: C.clinic, alt: "Ruang perawatan klinik", caption: "Kapasitas 1 dan kapasitas 12 dilayani oleh mesin yang sama." },
        { type: "h2", text: "Konsekuensinya pada laporan" },
        { type: "p", text: "Karena kapasitas adalah angka, okupansi bisa dibandingkan lintas vertikal. Itu membuat laporan tetap masuk akal ketika satu tenant mengelola lebih dari satu jenis usaha." },
      ],
      en: [
        { type: "p", text: "On the surface, a pilates studio and a doctor's clinic look unrelated. One sells capacity, the other sells private time. But both are scheduling a limited resource." },
        { type: "h2", text: "Resource, slot, capacity" },
        { type: "p", text: "We reduce it to three things: resource (court, mat, doctor's chair), slot (a time block), and capacity (how many people fit in that slot). A capacity of 1 means a private appointment; 12 means a class." },
        { type: "quote", text: "One honest model is more useful than five models that are each half-finished." },
        {
          type: "list",
          items: [
            "Clinic: one doctor, capacity 1, 30-minute duration.",
            "Pilates: one studio, capacity 12, 60-minute duration.",
            "Padel: one court, capacity 4 players, 60-minute duration.",
          ],
        },
        { type: "figure", src: C.clinic, alt: "A clinic treatment room", caption: "Capacity 1 and capacity 12 are served by the same engine." },
        { type: "h2", text: "The consequence for reporting" },
        { type: "p", text: "Because capacity is a number, occupancy becomes comparable across verticals. That keeps reports sensible when a single tenant runs more than one kind of business." },
      ],
    },
  },
  {
    slug: "custom-domain-dan-seo-cabang",
    date: "2026-08-02",
    readingMinutes: 5,
    category: "studi-kasus",
    cover: C.desk,
    title: {
      id: "Custom domain per cabang, tanpa deploy per cabang.",
      en: "A custom domain per branch, without deploying per branch.",
    },
    excerpt: {
      id: "Satu deploy Next.js melayani apex, subdomain, dan domain kustom lewat middleware berbasis Host.",
      en: "One Next.js deploy serves the apex, subdomains, and custom domains through Host-based middleware.",
    },
    subtitle: {
      id: "Routing berbasis Host, resolver di lapisan aplikasi.",
      en: "Host-based routing with the resolver in the application layer.",
    },
    body: {
      id: [
        { type: "p", text: "Menyalakan satu instance per cabang itu mudah dipahami dan mahal dirawat. Setiap perbaikan harus disebar ke puluhan tempat, dan versi mulai berbeda antar cabang." },
        { type: "h2", text: "Satu deploy, banyak wajah" },
        { type: "p", text: "Middleware membaca header Host. Subdomain diarahkan ke halaman tenant, domain kustom diarahkan ke resolver, dan apex berjalan sebagai situs utama. Konten tetap diambil dari API berdasarkan tenant dan cabang." },
        { type: "quote", text: "Domain boleh berbeda. Kode yang melayaninya tidak perlu." },
        {
          type: "list",
          items: [
            "Apex untuk situs utama dan pendaftaran.",
            "Subdomain untuk halaman tenant tanpa konfigurasi DNS tambahan.",
            "Domain kustom untuk cabang yang ingin mereknya sendiri.",
          ],
        },
        { type: "figure", src: C.desk, alt: "Meja kerja dengan laptop", caption: "Resolver menerjemahkan domain menjadi tenant dan cabang di lapisan aplikasi." },
        { type: "h2", text: "Efeknya ke SEO" },
        { type: "p", text: "Karena tiap halaman cabang punya URL dan metadata sendiri, mesin pencari mengindeksnya terpisah. JSON-LD menyesuaikan jenis usaha, sehingga halaman klinik dan halaman lapangan tampil dengan penanda yang tepat." },
      ],
      en: [
        { type: "p", text: "Spinning up one instance per branch is easy to understand and expensive to maintain. Every fix must be rolled out to dozens of places, and versions start to diverge." },
        { type: "h2", text: "One deploy, many faces" },
        { type: "p", text: "Middleware reads the Host header. Subdomains route to tenant pages, custom domains route to a resolver, and the apex runs as the main site. Content is still fetched from the API by tenant and branch." },
        { type: "quote", text: "Domains can differ. The code serving them does not have to." },
        {
          type: "list",
          items: [
            "Apex for the main site and sign-up.",
            "Subdomains for tenant pages with no extra DNS setup.",
            "Custom domains for branches that want their own brand.",
          ],
        },
        { type: "figure", src: C.desk, alt: "A desk with a laptop", caption: "The resolver maps a domain to a tenant and branch in the application layer." },
        { type: "h2", text: "The SEO effect" },
        { type: "p", text: "Because each branch page has its own URL and metadata, search engines index it separately. JSON-LD adapts to the business type, so clinic pages and court pages surface with the right markers." },
      ],
    },
  },
];

export function getPosts(): Post[] {
  return [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getFeaturedPost(): Post {
  return getPosts().find((p) => p.featured) ?? getPosts()[0];
}

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): Post[] {
  const current = getPost(slug);
  if (!current) return getPosts().slice(0, limit);
  const sameCategory = getPosts().filter((p) => p.slug !== slug && p.category === current.category);
  const others = getPosts().filter((p) => p.slug !== slug && p.category !== current.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function getPostsByCategory(category: PostCategory | "semua"): Post[] {
  if (category === "semua") return getPosts();
  return getPosts().filter((p) => p.category === category);
}

export function formatPostDate(iso: string, lang: Lang): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}
