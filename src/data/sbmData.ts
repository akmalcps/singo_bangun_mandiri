// =============================================================================
// PUSAT DATA & KONFIGURASI WEBSITE SBM KONTRAKTOR (CV. SINGO BANGUN MANDIRI)
// =============================================================================
// Panduan kustomisasi cepat:
// 1. Ganti nomor WhatsApp pada `SITE_CONFIG.whatsappNumber` & `whatsappDisplay`.
// 2. Simpan file logo asli klien ke `public/images/logo-sbm.png` (otomatis terbaca).
// 3. Perbarui URL media sosial (Instagram, Facebook, Threads) di `SITE_CONFIG.socials`.
// 4. Ganti URL foto placeholder Unsplash pada `heroImage` dan `servicesBgImage`
//    dengan foto asli di folder `public/images/` (misal: "/images/hero-rumah.jpg").
// =============================================================================

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  icon: "design" | "build" | "renovation";
  shortTitle: string;
  title: string;
  subtitle: string;
  highlights: string[];
  ctaLabel: string;
  featured?: boolean;
  badgeText?: string;
  whatsappMessage: string;
}

export interface AdvantageItem {
  id: string;
  icon: "budget" | "consult" | "design" | "integrated" | "team";
  title: string;
  description: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  // Identitas Brand & Legalitas
  brandName: "SBM Kontraktor",
  shortName: "SBM",
  legalName: "CV. Singo Bangun Mandiri",
  businessField: "Building Construction",
  tagline: "Partner Wujudkan Rumah Impian Sesuai Budget",
  previewBannerText: "Draft Preview Website untuk SBM Kontraktor",
  previewBannerSubtitle: "Konsep Demo CV. Singo Bangun Mandiri",
  copyrightYear: 2026,

  // ---------------------------------------------------------------------------
  // LOGO BRAND
  // Logo resmi tersimpan di: public/images/logo-sbm.jpg
  // Jika file tidak ditemukan, website otomatis fallback ke badge kotak merah "SBM".
  // ---------------------------------------------------------------------------
  logoPath: "/images/logo-sbm.jpg",

  // ---------------------------------------------------------------------------
  // KONTAK WHATSAPP
  // GANTI nomor di bawah ini dengan nomor WhatsApp resmi SBM Kontraktor.
  // Format wajib internasional tanpa tanda "+" atau spasi (contoh: "6281234567890").
  // ---------------------------------------------------------------------------
  whatsappNumber: "6282244704414",
  whatsappDisplay: "082244704414",
  defaultWhatsappMessage:
    "Halo Mimin SBM Kontraktor, saya ingin konsultasi terkait rencana bangun/renovasi rumah di area Malang Raya.",

  // Informasi Kantor & Area Layanan
  serviceArea: "Malang Raya & Sekitar (Kota Malang, Kab. Malang, Kota Batu)",
  officeAddress: "Jalan Jombang 1/63, Klojen, Kota Malang, Jawa Timur 65115",
  operationalHours: "Senin – Sabtu, 08.00 – 17.00 WIB",

  // Tautan Google Maps & Embed Iframe (pin resmi SINGO BANGUN MANDIRI tanpa kartu putih di pojok kiri atas)
  googleMapsUrl:
    "https://www.google.com/maps/place/SINGO+BANGUN+MANDIRI/@-7.9651194,112.6135359,18z/data=!3m1!4b1!4m6!3m5!1s0x2e7883001fc4b527:0x8c8a5082e04e7b5d!8m2!3d-7.9651194!4d112.6146471!16s%2Fg%2F11y54blz6q?entry=ttu",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d650!2d112.6146471!3d-7.9651194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid",

  // ---------------------------------------------------------------------------
  // MEDIA SOSIAL
  // GANTI tautan di bawah jika username atau halaman Facebook resmi berbeda.
  // ---------------------------------------------------------------------------
  socials: {
    instagram: {
      label: "Instagram",
      handle: "@sbmkontraktor",
      url: "https://www.instagram.com/sbmkontraktor/",
    },
    facebook: {
      label: "Facebook",
      handle: "CV. Singo Bangun Mandiri",
      // GANTI dengan URL halaman Facebook resmi CV. Singo Bangun Mandiri
      url: "https://www.facebook.com/search/top?q=CV.%20Singo%20Bangun%20Mandiri",
    },
    threads: {
      label: "Threads",
      handle: "@sbmkontraktor",
      url: "https://www.threads.net/@sbmkontraktor",
    },
  },

  // ---------------------------------------------------------------------------
  // FOTO HERO UTAMA
  // Ganti URL Unsplash di bawah dengan foto proyek unggulan asli klien,
  // contoh: "/images/hero-rumah.jpg"
  // ---------------------------------------------------------------------------
  heroImage:
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
  heroImageAlt:
    "Tampak depan rumah modern minimalis hasil pembangunan profesional SBM Kontraktor Malang",

  // ---------------------------------------------------------------------------
  // FOTO LATAR SECTION LAYANAN (VITRA GLASS BACKDROP)
  // Ganti URL Unsplash di bawah dengan foto arsitektur gelap/senja asli klien,
  // contoh: "/images/bg-layanan.jpg"
  // ---------------------------------------------------------------------------
  servicesBgImage:
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
  servicesBgAlt:
    "Latar arsitektur rumah modern untuk section layanan SBM Kontraktor",
} as const;

/**
 * Helper pembuat tautan WhatsApp (wa.me) dengan pesan otomatis (pre-filled text)
 * sesuai konteks tombol yang diklik oleh calon klien.
 */
export function getWhatsAppUrl(message?: string): string {
  const finalMessage = message?.trim() || SITE_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(finalMessage)}`;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Layanan", href: "#layanan" },
  { label: "Alur Kerja", href: "#alur-kerja" },
  { label: "FAQ", href: "#faq" },
  { label: "Lokasi", href: "#lokasi" },
];

export const HERO_TRUST_POINTS: string[] = [
  "Survey & Konsultasi 100% Gratis",
  "RAB Transparan Sesuai Budget",
  "Legalitas CV Resmi & Amanah",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "jasa-desain",
    icon: "design",
    shortTitle: "Desain",
    title: "Jasa Desain Bangunan",
    subtitle: "Jasa Desain Bangunan",
    highlights: [
      "Denah tata ruang fungsional sesuai ukuran lahan",
      "Visualisasi 3D fasad & eksterior realistis",
      "Gambar kerja lengkap (arsitektur, struktur & MEP) siap bangun",
      "Estimasi RAB detail menyesuaikan batas budget keluarga",
      "Sesi revisi desain terarah hingga benar-benar pas",
    ],
    ctaLabel: "Konsultasi Desain",
    featured: false,
    whatsappMessage:
      "Halo Mimin SBM Kontraktor, saya tertarik dengan layanan *Jasa Desain Bangunan*. Boleh minta info alur konsultasi dan kisaran biayanya?",
  },
  {
    id: "jasa-pembangunan",
    icon: "build",
    shortTitle: "Bangun Baru",
    title: "Jasa Pembangunan",
    subtitle: "Jasa Pembangunan Rumah",
    highlights: [
      "Spesifikasi material transparan sesuai kesepakatan RAB",
      "Tukang & mandor berpengalaman di area Malang Raya",
      "Laporan progres foto & video rutin setiap pekan via WA",
      "Kontrak kerja resmi (SPK) atas nama CV. Singo Bangun Mandiri",
      "Garansi pemeliharaan pasca serah terima kunci",
    ],
    ctaLabel: "Jadwalkan Survey",
    featured: true,
    badgeText: "Paling Diminati",
    whatsappMessage:
      "Halo Mimin SBM Kontraktor, saya berencana menggunakan *Jasa Pembangunan (Bangun Rumah Baru)* di area Malang Raya. Bisa jadwalkan konsultasi & survey gratis?",
  },
  {
    id: "jasa-renovasi",
    icon: "renovation",
    shortTitle: "Renovasi",
    title: "Jasa Renovasi",
    subtitle: "Jasa Renovasi Rumah",
    highlights: [
      "Survey langsung kondisi struktur lama sebelum menyusun RAB",
      "Melayani renovasi parsial, fasad, dapur hingga naik lantai",
      "Rincian biaya per item pekerjaan tanpa biaya tersembunyi",
      "Lingkungan proyek dijaga rapi & tertib bagi tetangga sekitar",
      "Laporan progres berkala & serah terima bersih siap huni",
    ],
    ctaLabel: "Konsultasi Renovasi",
    featured: false,
    whatsappMessage:
      "Halo Mimin SBM Kontraktor, saya ingin konsultasi terkait *Jasa Renovasi* rumah. Mohon informasi untuk jadwal survey lokasi gratisnya.",
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: "anggaran-terkontrol",
    icon: "budget",
    title: "Anggaran Terkontrol",
    description:
      "Setiap proyek dirancang menyesuaikan budget klien dengan perhitungan yang realistis dan transparan.",
  },
  {
    id: "konsultasi-terarah",
    icon: "consult",
    title: "Konsultasi Terarah",
    description:
      "Proses diskusi jelas dari awal, membantu klien memahami setiap tahapan pembangunan tanpa ribet.",
  },
  {
    id: "design-optimal",
    icon: "design",
    title: "Design Optimal",
    description:
      "Mengutamakan kenyamanan, fungsi ruang, dan tampilan yang tetap menarik sesuai kebutuhan.",
  },
  {
    id: "layanan-terintegrasi",
    icon: "integrated",
    title: "Layanan Terintegrasi",
    description:
      "Mulai dari perencanaan, pengawasan, hingga pelaksanaan ditangani dalam satu sistem kerja.",
  },
  {
    id: "tim-berpengalaman",
    icon: "team",
    title: "Tim Berpengalaman",
    description:
      "Didukung tenaga profesional yang terbiasa menangani berbagai skala dan karakter proyek.",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: "01",
    title: "Konsultasi & Budget",
    description:
      "Ceritakan kebutuhan ruang, gaya rumah impian, serta kisaran budget Anda bersama tim SBM via WhatsApp atau langsung di kantor kami di Klojen.",
  },
  {
    number: "02",
    title: "Survey Lokasi Gratis",
    description:
      "Tim teknis kami datang ke lokasi lahan atau rumah Anda di Malang Raya untuk pengukuran akurat, cek kontur/struktur, dan diskusi teknis gratis.",
  },
  {
    number: "03",
    title: "Desain & RAB Transparan",
    description:
      "Kami susun konsep desain beserta Rencana Anggaran Biaya (RAB) terperinci. Jika budget perlu disesuaikan, kita optimalkan bersama hingga benar-benar cocok.",
  },
  {
    number: "04",
    title: "Pengerjaan & Serah Terima",
    description:
      "Setelah kontrak kerja disepakati, proyek dikerjakan sesuai jadwal dengan laporan progres berkala hingga tahap finishing, pengecekan akhir, dan serah terima kunci.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Lebih baik menentukan budget dulu atau membuat desain dulu?",
    answer:
      "Sangat disarankan menyampaikan kisaran budget Anda di awal konsultasi. Dengan mengetahui batas anggaran sejak awal, tim desain SBM Kontraktor dapat merancang luasan bangunan, tata ruang, dan pemilihan spesifikasi material yang paling optimal, sehingga desain yang dibuat benar-benar bisa dibangun dan tidak sekadar bagus di gambar tapi over-budget saat eksekusi.",
  },
  {
    question: "Apakah layanan survey lokasi di Malang Raya benar-benar gratis?",
    answer:
      "Benar, 100% gratis tanpa biaya tersembunyi dan tanpa paksaan harus langsung deal. Tim kami siap datang melakukan survey dan pengukuran awal untuk wilayah Kota Malang, Kabupaten Malang, hingga Kota Batu agar estimasi kebutuhan dan RAB yang kami berikan akurat sesuai kondisi lapangan.",
  },
  {
    question: "Di mana saja jangkauan area layanan SBM Kontraktor?",
    answer:
      "Fokus utama layanan kami mencakup seluruh Malang Raya dan sekitarnya, meliputi Kota Malang (Klojen, Lowokwaru, Blimbing, Sukun, Kedungkandang), Kabupaten Malang (Dau, Karangploso, Singosari, Pakis, Kepanjen, Tumpang, dll.), serta Kota Batu. Untuk proyek di luar area tersebut, silakan diskusikan terlebih dahulu bersama tim kami.",
  },
  {
    question: "Bagaimana sistem kerja sama dan pembayaran termin agar aman?",
    answer:
      "Setiap proyek diikat dengan Surat Perjanjian Kerja (SPK) resmi atas nama CV. Singo Bangun Mandiri yang melampirkan gambar kerja, spesifikasi material, RAB, dan jadwal pelaksanaan. Pembayaran dilakukan bertahap (sistem termin) mengikuti persentase progres nyata di lapangan, bukan bayar penuh di muka, sehingga dana Anda tetap aman dan terkontrol.",
  },
  {
    question:
      "Saya sibuk bekerja atau tinggal di luar kota, bagaimana cara memantau progres proyek?",
    answer:
      "Banyak klien kami yang berdomisili di luar Malang atau sibuk bekerja. Anda tetap bisa memantau proyek dengan tenang karena pengawas lapangan SBM Kontraktor rutin mengirimkan laporan progres mingguan lengkap dengan foto, video detail pengerjaan, serta pembaruan persentase capaian melalui grup WhatsApp khusus proyek.",
  },
];
