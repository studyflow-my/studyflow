# StudyFlow: Cara Aktifkan Log Masuk E-mel & Penyegerakan

Tanpa langkah ini, StudyFlow tetap berfungsi seperti biasa dalam **mod peranti ini**. Data disimpan dalam pelayar sahaja.
Ikut langkah di bawah untuk aktifkan **Daftar / Log Masuk dengan e-mel** dan **jadual yang diselaraskan antara laptop dan phone**.

Backend yang digunakan ialah **Supabase** (percuma untuk projek kecil).

---

## 1. Cipta projek Supabase
1. Pergi ke **https://supabase.com** → **Start your project** → log masuk (boleh guna akaun GitHub).
2. Tekan **New project**.
   - Name: `studyflow`
   - Database Password: cipta kata laluan yang kuat dan simpan di tempat selamat (tidak perlu diletak dalam kod).
   - Region: **Southeast Asia (Singapore)**.
3. Tekan **Create new project** dan tunggu 1–2 minit.

## 2. Cipta jadual data
1. Di menu kiri, buka **SQL Editor** → **New query**.
2. Buka fail **`supabase-setup.sql`**, salin semua kandungannya, dan tampal di situ.
3. Tekan **Run**. Mesej "Success" akan keluar.

Fail ini mencipta jadual `studyflow_data` dengan **Row Level Security**, iaitu setiap akaun hanya boleh membaca dan mengubah datanya sendiri. Ia juga mencipta fungsi `sf_save`, yang menolak simpanan versi lama supaya data baharu tidak tertindih.

## 3. Tetapan log masuk e-mel
1. Menu kiri: **Authentication** → **Sign In / Providers** → pastikan **Email** dihidupkan.
   - **Confirm email**: biarkan **ON**. Pengguna perlu tekan pautan dalam e-mel sebelum boleh log masuk.
2. **Authentication** → **URL Configuration**:
   - **Site URL**: `https://studyflow-my.github.io/studyflow/`
   - **Redirect URLs**: tambah `https://studyflow-my.github.io/studyflow/`

   (Ini supaya pautan pengesahan dan pautan set semula kata laluan dalam e-mel membuka laman StudyFlow.)

## 4. Masukkan kunci dalam `config.js`
1. Menu kiri: **Project Settings** (ikon gear) → **API** (atau **Data API**).
2. Salin:
   - **Project URL**, contohnya `https://abcdxyz.supabase.co`
   - Kunci **anon public** (rentetan panjang yang bermula dengan `eyJ...`, atau `sb_publishable_...`)
3. Buka **`config.js`** dan isi:
   ```js
   window.STUDYFLOW_CONFIG = {
     supabaseUrl: "https://abcdxyz.supabase.co",
     supabaseAnonKey: "eyJhbGciOi...kunci-anon-public..."
   };
   ```
4. Upload `config.js` ke GitHub (bersama fail-fail lain), kemudian Commit.

> ✅ Kunci **anon public** memang selamat diletak dalam laman web kerana data dilindungi oleh Row Level Security.
> ❌ **JANGAN** letak kunci **service_role** atau kata laluan pangkalan data dalam mana-mana fail.

## 5. Uji
1. Buka laman → tekan **☁️ Log Masuk** di atas → tab **Daftar Akaun Baharu**.
2. Semak e-mel (dan folder spam) → tekan pautan pengesahan.
3. Kembali ke StudyFlow → **Log Masuk**. Cip di atas akan bertukar kepada **✅ Terselaras**.
4. Buka laman yang sama di phone → log masuk dengan e-mel yang sama → jadual akan muncul.

---

## Cara penyegerakan berfungsi (ringkas)
- Setiap perubahan data menyimpan masa kemas kini (`updatedAt`).
- Bila log masuk, apabila kembali ke tab, setiap 2 minit, atau bila tekan **🔄 Segerak Sekarang**, StudyFlow membandingkan `updatedAt` di peranti dengan di awan:
  - Awan lebih baharu → data peranti dikemas kini (jadual, peringatan dan kalendar dipapar semula).
  - Peranti lebih baharu → data dihantar ke awan.
- Pelayan hanya menerima versi **yang lebih baharu** (fungsi `sf_save`), jadi peranti lama tidak boleh menindih jadual terkini.
- Perubahan dihantar sendiri kira-kira 5–30 saat selepas kamu mengubah sesuatu.
- Data setiap akaun disimpan berasingan di peranti (`studyflow-v2:u:<id akaun>`). Bila log keluar, data akaun dibuang dari peranti itu (salinannya kekal di awan).
- Kata laluan **tidak pernah** disimpan oleh StudyFlow. Supabase menguruskannya dengan selamat. Yang disimpan di pelayar hanyalah token sesi log masuk.
- Jika dua peranti diubah semasa **kedua-duanya offline**, versi yang diubah paling akhir akan digunakan.

## Nota had pelan percuma
- E-mel bawaan Supabase dihadkan kepada beberapa e-mel sejam. Untuk pertandingan atau ramai pengguna, sambungkan SMTP sendiri di **Authentication → Emails → SMTP Settings** (contoh: Resend, Brevo).
- Projek percuma yang tidak digunakan selama seminggu akan "berehat" (paused). Tekan **Restore** di papan pemuka Supabase untuk aktifkan semula.

## Tukar ke Firebase (pilihan)
Semua komunikasi dengan pelayan berada dalam satu tempat sahaja, iaitu fungsi `supabaseAdapter()` dalam `script.js`.
Untuk guna Firebase, tulis penyesuai baharu dengan fungsi yang sama: `init`, `onChange`, `signUp`, `signIn`, `signOut`, `resetPassword`, `updatePassword`, `fetchDoc`, `saveDoc`. Kod UI dan penyegerakan tidak perlu diubah.
