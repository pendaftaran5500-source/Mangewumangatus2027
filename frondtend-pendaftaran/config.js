/**
 * Konfigurasi Global Frontend — Event Mangewumangatus 2027
 * CATATAN KEAMANAN:
 * - JANGAN PERNAH menaruh SUPABASE_SERVICE_ROLE_KEY, ADMIN_PIN,
 *   atau token WhatsApp API di file ini.
 */

window.EVENT_CONFIG = {
  // Nama event & branding default (nanti tetap bisa di-override dari database/admin)
  EVENT_NAME: "Mangewumangatus 2027 - Surabaya",
  EVENT_YEAR: 2027,
  TIMEZONE: "Asia/Jakarta",

  // URL 1 Backend Terpusat (Cloudflare Workers)
  // Saat development lokal biasanya: "http://127.0.0.1:8787"
  // Saat production: "https://api.eventmm.id"
  API_BASE_URL: window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? "http://127.0.0.1:8787"
    : "https://api.eventmm.id",

  // Endpoint API terpusat
  ENDPOINTS: {
    CONFIG: "/api/config",               // GET: kategori aktif, harga, kuota, jadwal, checkpoints
    REGISTER: "/api/register",           // POST: pendaftaran reguler & summit
    CEK_EBIB: "/api/ebib",               // GET: cek status & E-Bib (?q=...)
    MERCH_ORDER: "/api/merch/order",     // POST: order jersey reguler & summit merch
    CHECKIN_LOOKUP: "/api/checkin/lookup", // GET: cek peserta & kategori dari BIB / reg_id
    CHECKIN_CLAIM: "/api/checkin/claim",   // POST: klaim/hubungkan BIB fisik
    CHECKIN_LOG: "/api/checkin/log",       // POST: catat start/cp1/cp2/cp3/finish/dnf + GPS
    CHECKIN_SOS: "/api/checkin/sos",       // POST: kirim sinyal darurat SOS
    UPLOAD_GPX: "/api/checkin/gpx",        // POST: upload file GPX 500KM
    ADMIN_PREFIX: "/api/admin"             // Endpoint khusus panel admin (wajib token login)
  },

  // URL Publik Antar Aplikasi (untuk tombol navigasi silang)
  APPS: {
    PENDAFTARAN: "https://daftar.eventmm.id",
    JERSEY: "https://jersey.eventmm.id",
    SUMMIT: "https://summit.eventmm.id",
    CHECKIN: "https://checkin.eventmm.id",
    ADMIN: "https://admin.eventmm.id"
  },

  // Batas upload sisi client (validasi akhir tetap dicek ulang di backend)
  UPLOAD: {
    MAX_IMAGE_MB: 5,
    MAX_GPX_MB: 10,
    ALLOWED_PROOF_TYPES: ["image/jpeg", "image/png", "application/pdf"],
    ALLOWED_GPX_EXT: [".gpx"]
  },

  // Opsional: hanya dipakai jika halaman Admin menggunakan Supabase Auth langsung
  // (Gunakan ANON_KEY, BUKAN service_role key)
  SUPABASE_PUBLIC: {
    URL: "https://YOUR_PROJECT_ID.supabase.co",
    ANON_KEY: "YOUR_SUPABASE_ANON_KEY"
  }
};

/**
 * Helper URL penuh untuk memanggil backend API
 * Contoh pemakaian: apiUrl(EVENT_CONFIG.ENDPOINTS.CONFIG)
 */
window.apiUrl = function (path) {
  const base = String(window.EVENT_CONFIG.API_BASE_URL || "").replace(/\/+$/, "");
  const cleanPath = String(path || "").startsWith("/") ? path : "/" + path;
  return base + cleanPath;
};

/**
 * Helper deteksi in-app browser (Instagram / WhatsApp / TikTok / FB)
 * Berguna untuk fallback modal preview gambar E-Bib
 */
window.isInAppBrowser = function () {
  return /Instagram|FBAN|FBAV|Line|WhatsApp|TikTok/i.test(navigator.userAgent || "");
};
