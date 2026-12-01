// Single source of truth for the add-ons shown in the package dialog.
// Package name/price come from the "Pilih Paket" buttons in index.html
// (data-package-open / data-package-name / data-package-price).

export const WA_NUMBER = "6282115451424";

/**
 * @typedef {Object} Addon
 * @property {string} id
 * @property {string} name
 * @property {number} price      price in Rupiah (per unit when `unit` is set)
 * @property {string} tip        plain-language explanation shown in the ⓘ tooltip
 * @property {string} [unit]     makes the add-on countable (e.g. "halaman")
 * @property {string[]} [packages] only offered for these package ids
 */

/** @type {Addon[]} */
export const ADDONS = [
  {
    id: "dark-mode",
    name: "Dark Mode",
    price: 150000,
    tip: "Pilihan tampilan gelap yang bisa diaktifkan pengunjung, lebih nyaman di mata saat malam hari.",
  },
  {
    id: "loading-animation",
    name: "Loading Animation",
    price: 100000,
    tip: "Animasi singkat yang tampil saat website sedang dimuat, membuat kesan pertama lebih profesional.",
  },
  {
    id: "custom-cursor",
    name: "Custom Cursor",
    price: 75000,
    tip: "Kursor mouse dengan bentuk dan efek khusus sesuai gaya brand Anda (tampil di perangkat desktop).",
  },
  {
    id: "google-analytics",
    name: "Google Analytics 4",
    price: 100000,
    tip: "Alat dari Google untuk melihat jumlah pengunjung, asal pengunjung, dan halaman yang paling sering dibuka.",
  },
  {
    id: "ai-chatbot",
    name: "AI Chatbot",
    price: 500000,
    tip: "Asisten chat otomatis berbasis AI yang menjawab pertanyaan pengunjung kapan saja berdasarkan informasi bisnis Anda.",
  },
  {
    id: "payment-gateway",
    name: "Payment Gateway",
    price: 300000,
    tip: "Sistem pembayaran online (seperti transfer bank, e-wallet, atau QRIS) langsung dari website. Biaya per transaksi mengikuti ketentuan penyedia layanan.",
  },
  {
    id: "multi-language",
    name: "Multi-language",
    price: 200000,
    tip: "Website tersedia dalam lebih dari satu bahasa, misalnya Indonesia dan Inggris, yang bisa dipilih pengunjung.",
  },
  {
    id: "cms",
    name: "CMS",
    price: 250000,
    tip: "CMS (Content Management System) adalah panel admin untuk mengubah teks, gambar, atau artikel sendiri tanpa perlu coding.",
  },
  {
    id: "extra-page",
    name: "Tambah Halaman",
    price: 150000,
    unit: "halaman",
    packages: ["company-profile"],
    tip: "Halaman tambahan di luar batas 5 halaman paket Company Profile, misalnya halaman Karier atau Galeri.",
  },
  {
    id: "domain-com",
    name: "Domain .com",
    price: 200000,
    tip: "Upgrade dari domain .my.id ke domain .com (contoh: namabisnis.com) untuk 1 tahun.",
  },
  {
    id: "design",
    name: "Jasa Desain Eksklusif",
    price: 200000,
    tip: "Konsep desain orisinal dibuat dari nol khusus untuk brand Anda, lengkap dengan mockup tampilan untuk Anda setujui sebelum website dibuat. Tanpa add-on ini, desain mengikuti referensi yang Anda berikan.",
  },
];

export const formatRp = (n) => "Rp" + n.toLocaleString("id-ID");
