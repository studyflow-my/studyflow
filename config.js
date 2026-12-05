/* ======================================================
   StudyFlow – Konfigurasi akaun e-mel & penyegerakan
   ------------------------------------------------------
   Biarkan kosong  → aplikasi berjalan dalam "mod peranti ini" (tiada log masuk).
   Isi dua nilai   → log masuk e-mel & penyegerakan merentas peranti aktif.

   Nilai ini diambil dari Supabase: Project Settings → API
     supabaseUrl     = "Project URL"
     supabaseAnonKey = kunci "anon public"  (kunci AWAM, selamat diletak di sini
                        kerana data dilindungi oleh Row Level Security)
   JANGAN sekali-kali letak kunci "service_role" di sini.
   ====================================================== */
window.STUDYFLOW_CONFIG = {
  supabaseUrl: "sb_publishable_0yjyVWLwtUYi5vdflnssoA_u5_qLKxZ",
  supabaseAnonKey: "sb_publishable_0yjyVWLwtUYi5vdflnssoA_u5_qLKxZ"
};
