/* ======================================================
   StudyFlow – logik aplikasi (JavaScript biasa, tiada pustaka)
   ====================================================== */
(() => {
  "use strict";

  /* ---------------- DATA TETAP ---------------- */
  /* Katalog subjek (KSSM). id lama (mat, sai, sej, …) dikekalkan supaya tugasan tersimpan tidak rosak. */
  const SUBJECTS = {
    bm:      { name: "Bahasa Melayu",          tag: "BM",          emoji: "✏️", c: "#ff9f2e", cd: "#d97a0b" },
    bi:      { name: "Bahasa Inggeris",        tag: "BI",          emoji: "🔤", c: "#14b8a6", cd: "#0f8f81" },
    mat:     { name: "Matematik",              tag: "Matematik",   emoji: "🧮", c: "#3d7bff", cd: "#2556c9" },
    sai:     { name: "Sains",                  tag: "Sains",       emoji: "🧪", c: "#a259ff", cd: "#7b35d6" },
    sej:     { name: "Sejarah",                tag: "Sejarah",     emoji: "📜", c: "#ff5a6a", cd: "#d63848" },
    pi:      { name: "Pendidikan Islam",       tag: "P. Islam",    emoji: "🕌", c: "#22a06b", cd: "#167a50" },
    pm:      { name: "Pendidikan Moral",       tag: "P. Moral",    emoji: "🤝", c: "#ec4899", cd: "#be2f77" },
    pjpk:    { name: "Pendidikan Jasmani dan Pendidikan Kesihatan (PJPK)", tag: "PJPK", emoji: "⚽", c: "#f97316", cd: "#c2560c" },
    rbt:     { name: "Reka Bentuk dan Teknologi (RBT)", tag: "RBT",  emoji: "🛠️", c: "#64748b", cd: "#475569" },
    ask:     { name: "Asas Sains Komputer (ASK)", tag: "ASK",       emoji: "💻", c: "#0891b2", cd: "#0e6f8a" },
    geo:     { name: "Geografi",               tag: "Geografi",    emoji: "🌏", c: "#0ea5e9", cd: "#0a7fb5" },
    psv:     { name: "Pendidikan Seni Visual", tag: "PSV",         emoji: "🎨", c: "#e879f9", cd: "#b54bc8" },
    muzik:   { name: "Pendidikan Muzik",       tag: "Muzik",       emoji: "🎵", c: "#8b5cf6", cd: "#5b30c9" },
    arab:    { name: "Bahasa Arab",            tag: "B. Arab",     emoji: "🌙", c: "#059669", cd: "#04704f" },
    antara:  { name: "Bahasa Antarabangsa (Cina / Tamil / lain-lain)", tag: "B. Antarabangsa", emoji: "🗣️", c: "#f43f5e", cd: "#c22a46" },
    fiz:     { name: "Fizik",                  tag: "Fizik",       emoji: "⚛️", c: "#2563eb", cd: "#1d4bb8" },
    kim:     { name: "Kimia",                  tag: "Kimia",       emoji: "⚗️", c: "#65a30d", cd: "#4d7c0f" },
    bio:     { name: "Biologi",                tag: "Biologi",     emoji: "🌿", c: "#10b981", cd: "#0b8a60" },
    am:      { name: "Matematik Tambahan",     tag: "Add Math",    emoji: "📐", c: "#6366f1", cd: "#4547c9" },
    tani:    { name: "Sains Pertanian",        tag: "Pertanian",   emoji: "🌾", c: "#84cc16", cd: "#5f9a0c" },
    cipta:   { name: "Reka Cipta",             tag: "Reka Cipta",  emoji: "💡", c: "#eab308", cd: "#b38706" },
    jurutera:{ name: "Pengajian Kejuruteraan (Awam / Elektrik / Mekanikal)", tag: "Kejuruteraan", emoji: "⚙️", c: "#78716c", cd: "#57534e" },
    lukisan: { name: "Lukisan Kejuruteraan",   tag: "Lukisan Kej.", emoji: "📏", c: "#0284c7", cd: "#0369a1" },
    akaun:   { name: "Prinsip Akaun",          tag: "Akaun",       emoji: "🧾", c: "#16a34a", cd: "#11803a" },
    eko:     { name: "Ekonomi",                tag: "Ekonomi",     emoji: "📈", c: "#d946ef", cd: "#a530b8" },
    niaga:   { name: "Perniagaan / Pengajian Keusahawanan", tag: "Perniagaan", emoji: "💼", c: "#b45309", cd: "#8a3f07" },
    sastera: { name: "Kesusasteraan",          tag: "Sastera",     emoji: "📚", c: "#db2777", cd: "#a81d5c" },
    btambah: { name: "Bahasa Tambahan",        tag: "B. Tambahan", emoji: "💬", c: "#06b6d4", cd: "#0789a0" },
    pqs:     { name: "Pendidikan Al-Quran dan As-Sunnah", tag: "PQS", emoji: "📗", c: "#15803d", cd: "#0f5f2d" },
    psi:     { name: "Pendidikan Syariah Islamiah", tag: "PSI",    emoji: "🕋", c: "#0f766e", cd: "#0a5952" }
  };

  /* Subjek ikut tingkatan, dalam susunan senarai KSSM yang diberi */
  const LEVEL_SUBJECTS = {
    lower: ["bm", "bi", "mat", "sai", "sej", "pi", "pm", "pjpk", "rbt", "ask", "geo", "psv", "muzik", "arab", "antara"],
    upper: ["bm", "bi", "mat", "sai", "sej", "pi", "pm", "pjpk", "fiz", "kim", "bio", "am", "tani", "cipta", "jurutera",
            "lukisan", "akaun", "eko", "niaga", "geo", "psv", "sastera", "btambah", "pqs", "psi", "arab"]
  };

  /* Cara belajar (dipapar HANYA dalam senarai butang "Subjek" di modal Profil) */
  const METHOD_INFO = {
    "Feynman Method":     "🎓",
    "Feynman Technique":  "🎓",
    "Practice Question":  "🎯",
    "Active Recall":      "💡",
    "SQ3R Method":        "📖",
    "Blurting Method":    "🧠",
    "Active Recall & Practice Question": "💡"
  };
  const METHODS = {
    lower: {
      bm: "Feynman Method", bi: "Feynman Method", mat: "Practice Question", sai: "Active Recall", sej: "SQ3R Method",
      pi: "Active Recall", pm: "Active Recall", pjpk: "Active Recall", rbt: "Practice Question", ask: "Practice Question",
      geo: "Active Recall", psv: "Active Recall", muzik: "Active Recall", arab: "Practice Question", antara: "Feynman Technique"
    },
    upper: {
      bm: "Feynman Method", bi: "Feynman Method", mat: "Practice Question", sai: "Active Recall", sej: "SQ3R Method",
      pi: "Active Recall", pm: "Active Recall", pjpk: "Active Recall", fiz: "Practice Question", kim: "Active Recall",
      bio: "Blurting Method", am: "Practice Question", tani: "Active Recall", cipta: "Practice Question",
      jurutera: "Practice Question", lukisan: "Practice Question", akaun: "Practice Question",
      eko: "Active Recall & Practice Question", niaga: "Active Recall", geo: "Active Recall", psv: "Active Recall",
      sastera: "Feynman Method", btambah: "Feynman Method", pqs: "Active Recall", psi: "Active Recall", arab: "Practice Question"
    }
  };
  // Nilai contoh usaha (%) bila belum ada sebarang tugasan subjek
  const SAMPLE_EFFORT = [85, 78, 76, 72, 68, 64, 60, 55, 50, 46, 42, 38, 35, 30, 26];

  const HARI = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
  const HARI_PENDEK = ["Ahd", "Isn", "Sel", "Rab", "Kha", "Jum", "Sab"];
  const BULAN = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"];
  const BULAN_PENDEK = ["Jan", "Feb", "Mac", "Apr", "Mei", "Jun", "Jul", "Ogo", "Sep", "Okt", "Nov", "Dis"];
  const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0]; // Isnin dahulu
  const MONTH_GOAL_TASKS = 40;
  const MONTH_GOAL_DAYS = 12;

  /* Lencana: rarity = common | rare | epic | legendary | mystery
     cat = belajar | disiplin | fokus | khas
     prog(s) = kemajuan semasa, goal = sasaran */
  const BADGES = [
    { id: "first",    name: "Langkah Pertama",    icon: "🌱", rarity: "common",    cat: "belajar",  c: "#58c84a", cd: "#2f8a25",
      tagline: "Mula perjalanan belajar anda!",       how: "Selesaikan 1 tugasan pertama.",                       goal: 1,   prog: s => s.done },
    { id: "ninja",    name: "Fokus Ninja",        icon: "⏱️", rarity: "common",    cat: "fokus",    c: "#3d8bff", cd: "#1f5fcf",
      tagline: "Kekal fokus tanpa gangguan.",         how: "Selesaikan 1 sesi Fokus (25 minit).",                 goal: 1,   prog: s => s.sessions },
    { id: "daily",    name: "Rajin Harian",       icon: "✅", rarity: "common",    cat: "disiplin", c: "#9b6bff", cd: "#6a3fd6",
      tagline: "Sikit-sikit setiap hari.",            how: "Belajar 3 hari berturut-turut.",                      goal: 3,   prog: s => s.streak },
    { id: "streak7",  name: "Streak Master",      icon: "🔥", rarity: "rare",      cat: "disiplin", c: "#ff6a2b", cd: "#c9420c",
      tagline: "Konsisten belajar setiap hari!",      how: "Belajar dan lengkapi tugasan selama 7 hari berturut-turut.", goal: 7, prog: s => s.streak },
    { id: "subject",  name: "Master Subjek",      icon: "🎓", rarity: "rare",      cat: "belajar",  c: "#14b8a6", cd: "#0b8577",
      tagline: "Hebat dalam satu subjek!",            how: "Selesaikan 10 tugasan dalam satu subjek.",            goal: 10,  prog: s => s.bestSubject },
    { id: "king",     name: "Raja Tugasan",       icon: "📚", rarity: "rare",      cat: "belajar",  c: "#8b5cf6", cd: "#5b30c9",
      tagline: "Pro dalam mengurus tugasan!",         how: "Selesaikan 50 tugasan keseluruhan.",                  goal: 50,  prog: s => s.done },
    { id: "memory",   name: "Memory Master",      icon: "🧠", rarity: "epic",      cat: "belajar",  c: "#ff5fa2", cd: "#cc2f72",
      tagline: "Ulang kaji dengan lebih bijak!",      how: "Lengkapkan 10 sesi Spaced Repetition (ulangan berkala).", goal: 10, prog: s => s.reviewDone },
    { id: "streak30", name: "Streak 30 Hari",     icon: "📅", rarity: "epic",      cat: "disiplin", c: "#ef4444", cd: "#b91c1c",
      tagline: "Rutin belajar yang mantap!",          how: "Kekalkan rutin belajar selama 30 hari berturut-turut.", goal: 30, prog: s => s.streak },
    { id: "legend",   name: "Fokus Legend",       icon: "⏳", rarity: "epic",      cat: "fokus",    c: "#7c3aed", cd: "#4c1d95",
      tagline: "Komited dan disiplin dalam belajar.", how: "Kumpul 100 jam fokus keseluruhan.",                   goal: 100, prog: s => Math.floor(s.focusSec / 3600) },
    { id: "champion", name: "StudyFlow Champion", icon: "👑", rarity: "legendary", cat: "khas",     c: "#ffb020", cd: "#c77700",
      tagline: "Pencapaian istimewa buat pelajar cemerlang!", how: "Selesaikan 100 tugasan keseluruhan.",           goal: 100, prog: s => s.done },
    { id: "secret",   name: "Lencana Rahsia",     icon: "🥷", rarity: "mystery",   cat: "khas",     c: "#4f46e5", cd: "#312e81",
      tagline: "Ada kejutan istimewa di sebaliknya!", how: "Selesaikan cabaran khas (rahsia) di StudyFlow.",       goal: 1,   prog: s => s.perfect,
      reveal: "Habiskan sesi Fokus 25m tanpa keluar tab langsung!" },
    { id: "legenda",  name: "Legenda StudyFlow",  icon: "🏆", rarity: "legendary", cat: "khas",     c: "#f59e0b", cd: "#b45309",
      tagline: "Kumpul semua!",                       how: "Kumpul semua lencana utama.",                         goal: 10,  prog: s => s.mainEarned }
  ];
  const RARITY = {
    common:    { label: "Common",    icon: "★", c: "#8a90a6" },
    rare:      { label: "Rare",      icon: "★", c: "#2f7bff" },
    epic:      { label: "Epic",      icon: "♛", c: "#a24bf0" },
    legendary: { label: "Legendary", icon: "♛", c: "#f2a100" },
    mystery:   { label: "Mystery",   icon: "?", c: "#5b4fe0" }
  };
  const CATS = [["all", "▦ Semua"], ["belajar", "📖 Belajar"], ["disiplin", "🎯 Disiplin"], ["fokus", "⏱️ Fokus"], ["khas", "👑 Khas"]];

  const MOTIVATION = [
    "💡 Simpan telefon dan fokus. Kamu boleh!",
    "🚀 Sikit-sikit, lama-lama jadi bukit!",
    "🧠 Otak kamu sedang jadi lebih kuat!",
    "🌟 Fokus 25 minit, rehat 5 minit. Teruskan!",
    "🔥 Jangan berhenti, kejayaan dah dekat!"
  ];

  const HERO = {
    home:     { icon: "👋", title: n => `Hai, ${n}!`,      sub: "Jom siapkan tugasan hari ini!" },
    empty:    { icon: "👋", title: n => `Hai, ${n}!`,      sub: "Mula dengan membina jadual pertama kamu." },
    builder:  { icon: "🎯", title: () => "Jadual Pintar",  sub: "Pilih hari, subjek dan masa belajar kamu." },
    tasks:    { icon: "📋", title: () => "Tugasan Saya",   sub: "Tandakan selesai bila dah siap!" },
    calendar: { icon: "📅", title: () => "Kalendar Belajar", sub: "Lihat jadual kamu dan hari belajar." },
    stats:    { icon: "📈", title: () => "Statistik Belajar", sub: "Lihat kemajuan, streak dan pencapaian anda!" },
    awards:   { icon: "🏆", title: () => "Pencapaian",     sub: "Kumpul semua lencana!" },
    settings: { icon: "⚙️", title: () => "Tetapan",        sub: "Urus profil dan jadual kamu." }
  };

  /* ---------------- PEMBANTU TARIKH ---------------- */
  const pad = n => String(n).padStart(2, "0");
  const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; // ikut waktu tempatan
  const parseKey = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const todayKey = () => keyOf(new Date());
  const diffDays = (a, b) => Math.round((parseKey(a) - parseKey(b)) / 864e5);
  const fmtLong = d => `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]}`;
  const fmtShortY = d => `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN_PENDEK[d.getMonth()]} ${d.getFullYear()}`;
  const fmtShort = d => `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN_PENDEK[d.getMonth()]}`;
  const addHour = t => { const [h, m] = t.split(":").map(Number); return `${pad((h + 1) % 24)}:${pad(m)}`; };

  function relDay(k) {
    const n = diffDays(k, todayKey());
    if (n === 0) return "Hari ini";
    if (n === 1) return "Esok";
    if (n === -1) return "Semalam";
    if (n > 1 && n < 7) return HARI[parseKey(k).getDay()];
    const d = parseKey(k);
    return `${d.getDate()} ${BULAN_PENDEK[d.getMonth()]}`;
  }

  function fmtDur(sec) {
    const m = Math.floor(sec / 60);
    const h = Math.floor(m / 60);
    if (h === 0) return `${m}m`;
    return `${h}j ${pad(m % 60)}m`;
  }

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const subj = id => SUBJECTS[id] || SUBJECTS.mat;
  const levelGroup = (lv = state.level) => (Number(lv) <= 3 ? "lower" : "upper");
  const levelSubjects = () => LEVEL_SUBJECTS[levelGroup()];

  /* Usaha setiap subjek = tugasan siap ÷ jumlah tugasan subjek itu.
     Jika belum ada tugasan langsung bagi subjek tingkatan ini, guna nilai contoh. */
  function subjectEfforts() {
    const ids = levelSubjects();
    const rows = ids.map(id => {
      const list = state.tasks.filter(t => t.subject === id);
      const done = list.filter(t => t.done).length;
      return { id, done, total: list.length, pct: list.length ? Math.round((done / list.length) * 100) : 0 };
    });
    const sample = rows.every(r => r.total === 0);
    if (sample) rows.forEach((r, i) => { r.pct = SAMPLE_EFFORT[i] ?? 20; });
    rows.sort((a, b) => (b.pct - a.pct) || (b.done - a.done) || (b.total - a.total));
    return { rows, sample };
  }
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  /* ---------------- KEADAAN (STATE) + SIMPANAN ---------------- */
  const STORE_KEY = "studyflow-v2";
  const freshState = () => ({
    name: "Pelajar",
    level: "2",
    subjects: ["mat", "sej", "sai"],
    time: "20:00",
    days: [1, 3, 5],
    scheduled: false,
    tasks: [],          // {id,title,subject,due,time,kind:'review'|'manual',done,doneOn}
    focusLog: {},       // { 'YYYY-MM-DD': saat fokus }
    sessions: 0,        // sesi Fokus 25m yang habis
    perfect: 0,         // sesi fokus habis tanpa keluar tab (cabaran rahsia)
    earned: {},         // { idLencana: masa diperoleh } – kekal walaupun streak putus
    remind: { on: true, sound: true, lead: 0 },   // tetapan peringatan waktu belajar
    music: { track: 0, vol: 60, stopOnEnd: true, favs: [], shuffle: false, repeat: "all" }, // pemain lo-fi: lagu terakhir, kelantangan, henti bila fokus tamat
    guard: { strict: false },   // pengawal fokus: Strict Mode (pilihan pelajar)
    reminded: {}        // { idTugasan: true } – slot yang sudah diingatkan (elak berulang)
  });

  /* ---- Storan ikut akaun ----
     Tetamu (belum log masuk) : "studyflow-v2"
     Akaun                    : "studyflow-v2:u:<id akaun>"  (setiap akaun diasingkan)
     Kata laluan TIDAK pernah disimpan di sini. */
  const ACTIVE_KEY = "studyflow-active-user";       // id akaun aktif di peranti ini (bukan rahsia)
  const userKey = id => `${STORE_KEY}:u:${id}`;
  let storeKey = (() => {
    try { const id = localStorage.getItem(ACTIVE_KEY); return id ? userKey(id) : STORE_KEY; }
    catch (e) { return STORE_KEY; }
  })();
  const LOCAL_ONLY = ["reminded", "updatedAt"];      // tidak diselaraskan (khusus peranti)
  const syncable = st => { const o = {}; for (const k in st) if (!LOCAL_ONLY.includes(k)) o[k] = st[k]; return o; };
  let lastSnap = "";          // salinan terakhir untuk kesan perubahan sebenar
  let onDirty = null;         // dipanggil bila data berubah (penyegerakan)

  let state = load();
  lastSnap = JSON.stringify(syncable(state));

  function load(key = storeKey) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return Object.assign(freshState(), JSON.parse(raw));
    } catch (e) { /* localStorage tidak tersedia: guna memori sahaja */ }
    return freshState();
  }
  function save() {
    // updatedAt hanya dinaikkan bila kandungan benar-benar berubah
    const snap = JSON.stringify(syncable(state));
    const changed = snap !== lastSnap;
    if (changed) { state.updatedAt = Date.now(); lastSnap = snap; }
    try { localStorage.setItem(storeKey, JSON.stringify(state)); } catch (e) { /* abaikan */ }
    if (changed && onDirty) onDirty();
  }

  /* ---------------- KIRAAN ---------------- */
  function activeDaySet() {
    const set = new Set();
    state.tasks.forEach(t => { if (t.done && t.doneOn) set.add(t.doneOn); });
    Object.keys(state.focusLog).forEach(k => { if (state.focusLog[k] >= 60) set.add(k); });
    return set;
  }

  function streak() {
    const set = activeDaySet();
    let d = startOfToday();
    if (!set.has(keyOf(d))) d = addDays(d, -1);  // streak masih hidup jika semalam aktif
    let n = 0;
    while (set.has(keyOf(d))) { n++; d = addDays(d, -1); }
    return n;
  }

  function summary() {
    const total = state.tasks.length;
    const done = state.tasks.filter(t => t.done).length;
    const focusSec = Object.values(state.focusLog).reduce((a, b) => a + b, 0);
    const prefix = todayKey().slice(0, 7);
    return {
      total, done,
      active: total - done,
      pct: total ? Math.round((done / total) * 100) : 0,
      streak: streak(),
      focusSec,
      sessions: state.sessions,
      perfect: state.perfect,
      bestSubject: Math.max(0, ...Object.values(state.tasks.reduce((m, t) => {
        if (t.done) m[t.subject] = (m[t.subject] || 0) + 1; return m; }, {}))),
      mainEarned: BADGES.filter(b => b.id !== "legenda" && b.id !== "secret" && state.earned[b.id]).length,
      scheduled: state.scheduled,
      reviewDone: state.tasks.filter(t => t.done && t.kind === "review").length,
      doneThisMonth: state.tasks.filter(t => t.done && t.doneOn && t.doneOn.startsWith(prefix)).length,
      activeDaysThisMonth: [...activeDaySet()].filter(k => k.startsWith(prefix)).length
    };
  }

  const sortTasks = list => [...list].sort((a, b) =>
    (a.done - b.done) || a.due.localeCompare(b.due) || (a.time || "99").localeCompare(b.time || "99"));

  /* ---------------- ELEMEN ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------------- NAVIGASI ---------------- */
  let view = "home";

  function go(target) {
    let panel = target;
    if (target === "home" && state.tasks.length === 0 && !state.scheduled) panel = "empty";
    view = panel;

    $$("[data-panel]").forEach(p => { p.hidden = p.dataset.panel !== panel; });
    const navKey = panel === "empty" || panel === "builder" ? "home" : panel;
    $$(".nav__item").forEach(b => {
      const on = b.dataset.nav === navKey;
      b.classList.toggle("is-active", on);
      if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });

    if (panel === "builder") renderBuilder();
    render();
    window.scrollTo({ top: 0 });
  }

  /* ---------------- RENDER UMUM ---------------- */
  function render() {
    const s = summary();
    renderHero();
    $$("[data-stat]").forEach(el => { el.textContent = s[el.dataset.stat]; });
    $$("[data-today-long]").forEach(el => { el.textContent = fmtLong(new Date()); });
    $$("[data-today-short]").forEach(el => { el.textContent = fmtShortY(new Date()); });

    // Hanya lukis skrin yang sedang dibuka (lebih ringan, kurang lag)
    if (view === "home") renderHome(s);
    if (view === "tasks") renderTasks();
    if (view === "calendar") renderCalendar(s);
    if (view === "stats") renderStats(s);
    if (view === "awards") renderAwards(s);
    if (view === "settings") renderSettings();
    if (!$("#profileModal").hidden) renderProfile(s);
  }

  function renderHero() {
    const h = HERO[view] || HERO.home;
    $("#heroIcon").textContent = h.icon;
    $("#heroTitle").textContent = h.title(state.name);
    $("#heroSub").textContent = h.sub;
  }

  function setDonut(s) {
    const C = 2 * Math.PI * 40;
    $$("[data-donut]").forEach(c => {
      c.style.strokeDasharray = C;
      c.style.strokeDashoffset = C * (1 - s.pct / 100);
      c.style.opacity = s.pct === 0 ? 0 : 1;   // elak titik kecil bila 0%
    });
    $$("[data-pct]").forEach(el => { el.textContent = s.pct + "%"; });
    $$("[data-count]").forEach(el => { el.textContent = `${s.done} / ${s.total}`; });
    const msg = s.total === 0 ? "Jom mula!" :
      s.pct === 100 ? "Semua siap! Kamu juara! 🏆" :
      s.pct >= 50 ? "Hebat! Separuh dah siap! 💪" : "Teruskan usaha, sikit lagi! ✨";
    $$("[data-progress-msg]").forEach(el => { el.textContent = msg; });
  }

  /* ---------- Komponen baris tugasan ---------- */
  function taskRow(t, opts = {}) {
    const sj = subj(t.subject);
    const late = !t.done && diffDays(t.due, todayKey()) < 0;
    return `
      <li class="task${t.done ? " is-done" : ""}" data-id="${t.id}">
        <span class="task__icon" style="--c:${sj.c};--cd:${sj.cd}" aria-hidden="true">${sj.emoji}</span>
        <div class="task__body">
          <span class="task__title">${esc(t.title)}</span>
          <div class="task__meta">
            <span class="tag" style="background:${sj.c}">${sj.tag}</span>
            <span>📅 ${relDay(t.due)}${t.time ? " · " + t.time + (t.end ? "–" + t.end : "") : ""}</span>
            ${late ? '<span class="late">Lewat!</span>' : ""}
          </div>
        </div>
        <button type="button" class="task__check" data-toggle aria-pressed="${t.done}" aria-label="${t.done ? "Tanda belum siap" : "Tandakan selesai"}: ${esc(t.title)}">✓</button>
        ${opts.del ? `<button type="button" class="task__del" data-del aria-label="Padam ${esc(t.title)}">✕</button>` : ""}
      </li>`;
  }

  const isEarned = b => Boolean(state.earned[b.id]);
  const recentEarned = () => BADGES.filter(isEarned).sort((a, b) => state.earned[a.id] - state.earned[b.id]);

  // Lencana kecil (perisai) untuk Utama, Statistik dan Profil
  function badgeItem(b, opts = {}) {
    const got = isEarned(b);
    const icon = !got && b.rarity === "mystery" ? "❓" : b.icon;
    return `
      <li class="badge${got ? "" : " is-locked"}" title="${esc(b.how)}">
        <span class="shield"${got ? ` style="--c:${b.c};--cd:${b.cd}"` : ""}><span class="shield__face">${icon}</span></span>
        <b>${b.name}</b>
        ${opts.status ? `<small>${got ? "✔ Diperoleh" : "🔒 Belum"}</small>` : ""}
      </li>`;
  }
  // 3 lencana terkini; jika belum cukup, tambah lencana seterusnya untuk dikejar
  const showcase = n => { const got = recentEarned().slice(-n); return got.concat(BADGES.filter(b => !isEarned(b))).slice(0, n); };

  // Lencana besar (heksagon + reben) untuk skrin Pencapaian & pop-up
  function hexBadge(b, locked) {
    const icon = locked && b.rarity === "mystery" ? "❓" : b.icon;
    return `
      <div class="hex${locked ? " is-locked" : ""}" style="--c:${b.c};--cd:${b.cd}">
        <div class="hex__rim"><div class="hex__face"><span class="hex__icon">${icon}</span></div></div>
        <div class="ribbon"><span>${b.name}</span></div>
      </div>`;
  }

  /* ---------------- SKRIN: UTAMA ---------------- */
  // Jadual mingguan (dari state.plan) untuk Utama: 7 baris × 2 slot
  function weekSlotHTML(slot, n, still = false) {
    const tag = still ? "div" : "button";
    const act = still ? "" : ' type="button" data-action="open-builder"';
    if (!slot || !slot.subject || !SUBJECTS[slot.subject]) {
      return `<${tag}${act} class="wslot wslot--empty" aria-label="${SLOT_NAME[n - 1]}: tiada jadual">${still ? "–" : "＋ Tiada jadual"}</${tag}>`;
    }
    const sj = subj(slot.subject);
    return `<${tag}${act} class="wslot" aria-label="${SLOT_NAME[n - 1]}: ${sj.name}, ${slot.start} hingga ${slot.end}">
        <span class="wslot__row"><span class="wslot__time">🕓 ${slot.start}–${slot.end}</span><span class="wslot__sub"><i aria-hidden="true">${sj.emoji}</i>${sj.name}</span></span>
      </${tag}>`;
  }

  function renderHome(s) {
    const plan = state.scheduled ? ensurePlan() : null;
    const todayIdx = new Date().getDay();
    $("#weekTable").innerHTML = `<div class="week__row week__row--head" aria-hidden="true"><span></span><span>⏰ Jam Belajar 1</span><span>⏰ Jam Belajar 2</span></div>` + DAY_ORDER.map(d => {
      const day = plan && plan[d].on ? plan[d] : null;
      return `<div class="week__row${d === todayIdx ? " is-today" : ""}">
          <span class="week__day" title="${HARI[d]}">${HARI_PENDEK[d]}${d === todayIdx ? '<small>Hari ini</small>' : ""}</span>
          ${weekSlotHTML(day && day.s1, 1)}${weekSlotHTML(day && day.s2, 2)}
        </div>`;
    }).join("");

    const today = plan && plan[todayIdx].on ? [plan[todayIdx].s1, plan[todayIdx].s2].filter(x => x && x.subject) : [];
    $("#homeSlotCount").textContent = `${today.length} slot`;
    $("#homeBadgeCount").textContent = BADGES.filter(isEarned).length;
  }

  /* ---------------- SKRIN: TUGASAN ---------------- */
  let filter = "all";

  function renderTasks() {
    const total = state.tasks.length;
    const done = state.tasks.filter(t => t.done).length;
    $("#taskSummary").textContent = `${total} tugasan · ${done} siap · ${total - done} belum siap`;

    const used = [...new Set(state.tasks.map(t => t.subject))];
    const opts = [["all", "Semua"], ["today", "Hari Ini"], ["todo", "Belum Siap"], ["done", "Siap"]]
      .concat(used.map(id => [id, subj(id).tag]));
    if (!opts.some(o => o[0] === filter)) filter = "all";
    $("#filters").innerHTML = opts.map(([k, label]) =>
      `<button type="button" class="pill${filter === k ? " is-active" : ""}" data-filter="${k}">${label}</button>`).join("");

    const list = sortTasks(state.tasks.filter(t =>
      filter === "all" ? true :
      filter === "today" ? t.due === todayKey() :
      filter === "todo" ? !t.done :
      filter === "done" ? t.done : t.subject === filter));
    $("#taskList").innerHTML = list.map(t => taskRow(t, { del: true })).join("");
    $("#taskEmpty").hidden = list.length > 0;
    $("#taskEmpty").textContent = total ? "Tiada tugasan untuk paparan ini." : "Belum ada tugasan. Tekan + Tambah Tugasan di bawah!";
  }

  function fillSubjectSelect(sel, selected) {
    sel.innerHTML = levelSubjects().map(id =>
      `<option value="${id}"${id === selected ? " selected" : ""}>${SUBJECTS[id].emoji} ${SUBJECTS[id].name}</option>`).join("");
  }

  /* Tukar tingkatan: satu fungsi untuk Tetapan & modal Profil supaya sentiasa selari */
  function setLevel(v) {
    state.level = String(v);
    const allowed = levelSubjects();
    state.subjects = state.subjects.filter(id => allowed.includes(id));
    if (!state.subjects.length) state.subjects = ["mat", "sej", "sai"];
    draft = null;              // pembina jadual akan guna senarai tingkatan baharu
    save();
  }

  /* ---------------- SKRIN: KALENDAR ---------------- */
  let calOffset = 0;            // bulan dipapar relatif kepada bulan ini
  let selectedDay = null;       // tarikh dipilih (grid)

  function renderCalendar(s) {
    const scheduled = state.scheduled;
    $("#calMonthCard").hidden = scheduled;     // grid sebulan: hanya bila jadual BELUM dibuat
    $("#calTodayCard").hidden = !scheduled;    // hari & tarikh sahaja: bila jadual SUDAH dibuat
    $("#calBuilderBtn").textContent = scheduled ? "✏️ Ubah Jadual Pintar" : "🎯 Bina Jadual Pintar";

    const now = new Date();
    if (scheduled) {
      selectedDay = todayKey();
      $("#bigDay").textContent = HARI[now.getDay()];
      $("#bigNum").textContent = now.getDate();
      $("#bigMonth").textContent = `${BULAN[now.getMonth()]} ${now.getFullYear()}`;
    } else {
      if (!selectedDay) selectedDay = todayKey();
      drawMonth();
    }

    // Senarai jadual untuk hari dipilih
    const sel = parseKey(selectedDay);
    const isToday = selectedDay === todayKey();
    $("#dayListTitle").textContent = isToday ? "Jadual Hari Ini" : "Jadual Hari Dipilih";
    $("#dayListDate").textContent = fmtShortY(sel);
    const items = sortTasks(state.tasks.filter(t => t.due === selectedDay));
    $("#dayList").innerHTML = items.map(t => {
      const sj = subj(t.subject);
      const time = t.time ? `${t.time}<br>${t.end || addHour(t.time)}` : "Bila-bila";
      const sub = t.kind === "review" || t.kind === "session" ? t.title.replace(sj.name + ": ", "") : t.title;
      return `
        <li class="sched${t.done ? " is-done" : ""}" data-id="${t.id}" style="--c:${sj.c}">
          <span class="sched__time">${time}</span>
          <span class="sched__icon" aria-hidden="true">${sj.emoji}</span>
          <div class="sched__body"><b>${sj.name}</b><span>${esc(sub)}</span></div>
          <button type="button" class="task__check" data-toggle aria-pressed="${t.done}" aria-label="Tandakan selesai: ${esc(t.title)}">✓</button>
          ${t.kind === "session" ? `<button type="button" class="task__del" data-del aria-label="Padam sesi ${esc(t.title)}">✕</button>` : ""}
        </li>`;
    }).join("");
    $("#dayEmpty").hidden = items.length > 0;
    $("#calAddToggle").textContent = $("#calAddForm").hidden
      ? `＋ Tambah Sesi (${isToday ? "Hari Ini" : fmtShort(sel)})` : "✕ Tutup Borang";
    if (!$("#calAddForm").hidden) $("#calAddDate").value = selectedDay;

    const pct = Math.min(100, (s.activeDaysThisMonth / MONTH_GOAL_DAYS) * 100);
    $("#monthFill").style.width = pct + "%";
    $("#monthText").textContent = `${s.activeDaysThisMonth} / ${MONTH_GOAL_DAYS} hari`;
  }

  function drawMonth() {
    const base = new Date();
    base.setDate(1);
    base.setMonth(base.getMonth() + calOffset);
    const y = base.getFullYear(), m = base.getMonth();
    $("#calMonthTitle").textContent = `${BULAN[m]} ${y}`;

    const lead = (base.getDay() + 6) % 7;                  // bilangan hari sebelum Isnin
    const start = addDays(base, -lead);
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const cells = Math.ceil((lead + daysInMonth) / 7) * 7;
    const active = activeDaySet();
    const tKey = todayKey();

    let html = "";
    for (let i = 0; i < cells; i++) {
      const d = addDays(start, i);
      const k = keyOf(d);
      const dayTasks = state.tasks.filter(t => t.due === k);
      const dots = [];
      if (active.has(k)) dots.push('<i class="dot dot--green"></i>');
      if (dayTasks.some(t => t.kind === "manual")) dots.push('<i class="dot dot--pink"></i>');
      if (dayTasks.some(t => t.kind === "review" || t.kind === "session")) dots.push('<i class="dot dot--blue"></i>');
      const cls = ["cal__day"];
      if (d.getMonth() !== m) cls.push("is-out");
      else if (d.getDay() === 0 || d.getDay() === 6) cls.push("is-weekend");
      if (k === tKey) cls.push("is-today");
      if (k === selectedDay && k !== tKey) cls.push("is-selected");
      html += `<button type="button" class="${cls.join(" ")}" data-day="${k}" aria-label="${fmtLong(d)}${dayTasks.length ? `, ${dayTasks.length} tugasan` : ""}">${d.getDate()}<span class="cal__dots">${dots.join("")}</span></button>`;
    }
    $("#calGrid").innerHTML = html;
  }

  /* ---------------- SKRIN: STATISTIK ---------------- */
  function renderStats(s) {
    $$("[data-focus-total]").forEach(el => { el.textContent = fmtDur(s.focusSec); });
    setDonut(s);

    // Graf minggu ini (Isnin–Ahad), minit fokus sehari
    const today = startOfToday();
    const monday = addDays(today, -((today.getDay() + 6) % 7));
    const week = Array.from({ length: 7 }, (_, i) => {
      const d = addDays(monday, i);
      return { d, k: keyOf(d), sec: state.focusLog[keyOf(d)] || 0 };
    });
    const maxSec = Math.max(...week.map(w => w.sec));
    const scale = Math.max(3600, Math.ceil(maxSec / 3600) * 3600);   // sekurang-kurangnya 1 jam
    $("#chartY").innerHTML = [0, 1, 2, 3].map(i => `<span>${i === 0 ? "0" : fmtDur((scale / 3) * i).replace(" 00m", "")}</span>`).join("");
    $("#chartBars").innerHTML = week.map(w => {
      const top = maxSec >= 60 && w.sec === maxSec;
      return `
        <div class="bar${top ? " is-top" : ""}${w.k === todayKey() ? " is-today" : ""}">
          <div class="bar__col">${top ? `<span class="bar__tip">${fmtDur(w.sec)}</span>` : ""}</div>
          <span class="bar__label">${HARI_PENDEK[w.d.getDay()]}</span>
        </div>`;
    }).join("");
    // ketinggian bar: guna piksel supaya tepat dalam semua pelayar
    const area = $("#chartBars").clientHeight - 30;
    $$("#chartBars .bar__col").forEach((col, i) => {
      col.style.height = Math.max(6, Math.round((week[i].sec / scale) * area)) + "px";
    });

    // Api streak (7 slot)
    $("#flames").innerHTML = Array.from({ length: 7 }, (_, i) =>
      `<span class="${i < Math.min(s.streak, 7) ? "" : "off"}">🔥</span>`).join("");

    $("#statBadges").innerHTML = showcase(3).map(b => badgeItem(b, { status: true })).join("");

    $("#goalFill").style.width = Math.min(100, (s.doneThisMonth / MONTH_GOAL_TASKS) * 100) + "%";
    $("#goalText").textContent = `${s.doneThisMonth} / ${MONTH_GOAL_TASKS}`;
  }

  /* ---------------- SKRIN: PENCAPAIAN ---------------- */
  let awardCat = "all";

  // XP: 10 setiap tugasan siap, 1 setiap minit fokus, 50 setiap lencana
  function xpInfo(s) {
    const xp = s.done * 10 + Math.floor(s.focusSec / 60) + Object.keys(state.earned).length * 50;
    const per = 300;
    return { xp, level: Math.floor(xp / per) + 1, into: xp % per, per };
  }

  function renderAwards(s) {
    $("#awName").textContent = state.name;
    $("#awLevelText").textContent = `Tingkatan ${state.level}`;
    const x = xpInfo(s);
    $("#awLevel").textContent = `Level ${x.level}`;
    $("#awXpFill").style.width = (x.into / x.per) * 100 + "%";
    $("#awXp").textContent = `${x.into} / ${x.per} XP`;
    $("#awCount").textContent = `${Object.keys(state.earned).length} / ${BADGES.length}`;

    $("#awardTabs").innerHTML = CATS.map(([k, label]) =>
      `<button type="button" class="tab${awardCat === k ? " is-active" : ""}" data-award-cat="${k}" aria-pressed="${awardCat === k}">${label}</button>`).join("");

    const list = BADGES.filter(b => awardCat === "all" || b.cat === awardCat);
    $("#badgeGrid").innerHTML = list.map(b => {
      const got = isEarned(b);
      const r = RARITY[b.rarity];
      const p = Math.min(b.goal, b.prog(s));
      const how = got && b.reveal ? b.reveal : b.how;
      return `
        <li class="award${got ? " is-earned" : ""}" style="--c:${b.c};--cd:${b.cd}">
          <span class="rarity" style="--r:${r.c}">${r.icon} ${r.label}</span>
          ${got ? "" : '<span class="award__lock" aria-label="Terkunci">🔒</span>'}
          ${hexBadge(b, !got)}
          <p class="award__tag">${b.tagline}</p>
          <div class="award__how"><span aria-hidden="true">🎯</span><div><b>Cara Mendapatkan:</b><span>${how}</span></div></div>
          ${got
            ? '<span class="award__done">✔ Dicapai</span>'
            : `<div class="award__prog"><div class="award__track"><div class="award__fill" style="width:${(p / b.goal) * 100}%"></div></div><b>${b.rarity === "mystery" ? "?" : p} / ${b.rarity === "mystery" ? "?" : b.goal}</b></div>`}
        </li>`;
    }).join("");
  }

  /* ---------------- SKRIN: TETAPAN ---------------- */
  function levelOptions(sel) {
    sel.innerHTML = [1, 2, 3, 4, 5].map(n =>
      `<option value="${n}"${String(n) === state.level ? " selected" : ""}>Tingkatan ${n}</option>`).join("");
  }
  function renderSettings() {
    renderRemindSettings();
    $("#nameInput").value = state.name;
    levelOptions($("#levelSelect"));
  }

  /* ---------------- MODAL PROFIL ---------------- */
  let lastFocus = null;

  function renderProfile(s = summary()) {
    $("#profileName").textContent = state.name;
    levelOptions($("#profileLevel"));
    const hrs = s.focusSec / 3600;
    $("#profileHours").textContent = hrs >= 1 ? `${hrs.toFixed(1)} jam` : `${Math.floor(s.focusSec / 60)} minit`;
    $("#profileStreak").textContent = `${s.streak} hari`;
    $("#profileDone").textContent = `${s.done} / ${s.total}`;
    $("#profileBadges").innerHTML = showcase(5).map(b => badgeItem(b)).join("");

    const eff = subjectEfforts();
    const top = eff.rows[0];
    const ts = subj(top.id);
    $("#topSubjIcon").textContent = ts.emoji;
    $("#topSubjIcon").style.cssText = `--c:${ts.c};--cd:${ts.cd}`;
    $("#topSubjName").textContent = ts.name;
    $("#topSubjPct").textContent = top.pct + "%";
    $("#topSubjFill").style.width = top.pct + "%";
    $("#topSubjNote").hidden = !eff.sample;
    if (!$("#subjPanel").hidden) renderSubjectPanel();
  }

  function renderSubjectPanel() {
    const eff = subjectEfforts();
    const g = levelGroup();
    $("#subjPanelLevel").textContent = `Tingkatan ${state.level} · senarai KSSM ${g === "lower" ? "Tingkatan 1 – 3" : "Tingkatan 4 – 5"}`;
    $("#subjPanelNote").hidden = !eff.sample;
    $("#subjPanelList").innerHTML = eff.rows.map(r => {
      const sj = subj(r.id);
      const m = METHODS[g][r.id];
      return `
        <li class="subj-item" style="--c:${sj.c};--cd:${sj.cd}">
          <span class="task__icon" aria-hidden="true">${sj.emoji}</span>
          <div class="subj-item__body">
            <b class="subj-item__name">${sj.name}</b>
            <span class="method-chip">${METHOD_INFO[m] || "📘"} ${m}</span>
          </div>
          <div class="subj-item__effort">
            <b>${r.pct}%</b>
            <div class="award__track"><div class="subj-item__fill" style="width:${r.pct}%"></div></div>
            <small>${eff.sample ? "contoh" : `${r.done} / ${r.total} siap`}</small>
          </div>
        </li>`;
    }).join("");
  }

  function openSubjectPanel() {
    renderSubjectPanel();
    $("#profileMain").hidden = true;
    $("#subjPanel").hidden = false;
    $("#subjPanelList").scrollTop = 0;
    $("#subjPanelClose").focus();
  }
  function closeSubjectPanel() {
    if ($("#subjPanel").hidden) return false;
    $("#subjPanel").hidden = true;
    $("#profileMain").hidden = false;
    $("#subjectBtn").focus();
    return true;
  }

  function openProfile() {
    lastFocus = document.activeElement;
    stopNameEdit(false);
    $("#subjPanel").hidden = true;
    $("#profileMain").hidden = false;
    renderProfile();
    $("#profileModal").hidden = false;
    document.body.classList.add("modal-open");
    $(".modal__close").focus();
  }
  function closeProfile() {
    if ($("#profileModal").hidden) return;
    stopNameEdit(true);
    $("#profileModal").hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  function startNameEdit() {
    const input = $("#profileNameInput");
    input.value = state.name;
    $("#profileName").hidden = true;
    input.hidden = false;
    $("#editNameBtn").textContent = "✔";
    $("#editNameBtn").setAttribute("aria-label", "Simpan nama");
    input.focus();
    input.select();
  }
  function stopNameEdit(commit) {
    const input = $("#profileNameInput");
    if (input.hidden) return;
    if (commit) {
      const v = input.value.trim();
      if (v) { state.name = v; save(); }
    }
    input.hidden = true;
    $("#profileName").hidden = false;
    $("#editNameBtn").textContent = "✏️";
    $("#editNameBtn").setAttribute("aria-label", "Ubah nama");
    render();
  }

  /* ======================================================
     PEMBINA JADUAL (maksimum 2 slot sehari, tanpa pertindihan)
     Struktur disimpan dalam state.plan:
       plan[hari 0–6] = { on, s1: {subject, start, end}, s2: {subject, start, end} }
       (s2.subject === "" bermaksud Masa Kedua tidak digunakan)
     Jadual mingguan ini dijana menjadi sesi (tugasan kind "review") untuk
     PLAN_WEEKS minggu ke hadapan, dan disambung sendiri bila minggu berlalu.
     ====================================================== */
  const PLAN_WEEKS = 4;
  const SLOT_NAME = ["Jam Belajar 1", "Jam Belajar 2"];
  const toMin = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(t || ""); return m ? Number(m[1]) * 60 + Number(m[2]) : NaN; };
  const fmtMins = mins => mins >= 60 ? `${Math.floor(mins / 60)}j${mins % 60 ? " " + (mins % 60) + "m" : ""}` : `${mins}m`;
  const slotUsed = s => Boolean(s && s.subject);

  const blankDay = () => ({ on: false, s1: { subject: "", start: "16:00", end: "17:00" }, s2: { subject: "", start: "20:00", end: "21:00" } });

  // Pastikan state.plan sah; tukar data jadual lama (subjek + satu waktu + hari) jika perlu
  function ensurePlan() {
    const ok = Array.isArray(state.plan) && state.plan.length === 7 && state.plan.every(d => d && d.s1 && d.s2);
    if (ok) return state.plan;
    const plan = Array.from({ length: 7 }, blankDay);
    if (state.scheduled && Array.isArray(state.days)) {
      const subs = (state.subjects || []).filter(id => SUBJECTS[id]);
      const start = /^\d{2}:\d{2}$/.test(state.time || "") ? state.time : "20:00";
      DAY_ORDER.filter(d => state.days.includes(d)).forEach((d, i) => {
        plan[d].on = true;
        const end = toMin(addHour(start)) > toMin(start) ? addHour(start) : "23:55";
        plan[d].s1 = { subject: subs.length ? subs[i % subs.length] : "", start, end };
      });
    }
    state.plan = plan;
    return plan;
  }

  // Jana sesi untuk julat tarikh [from, to] (termasuk), hanya hari & slot yang aktif
  function genPlanTasks(from, to) {
    const plan = ensurePlan();
    const todayK = todayKey(), now = new Date().getHours() * 60 + new Date().getMinutes();
    for (let d = new Date(from); d <= to; d = addDays(d, 1)) {
      const day = plan[d.getDay()];
      if (!day.on) continue;
      const k = keyOf(d);
      [day.s1, day.s2].forEach((s, i) => {
        if (!slotUsed(s) || !SUBJECTS[s.subject]) return;
        if (k === todayK && toMin(s.end) <= now) return;           // slot hari ini yang sudah lepas
        const sj = subj(s.subject);
        state.tasks.push({
          id: uid(), title: `${sj.name}: ${SLOT_NAME[i]}`, subject: s.subject,
          due: k, time: s.start, end: s.end, kind: "review", slot: i + 1, done: false, doneOn: null
        });
      });
    }
  }

  // Buang sesi jadual yang belum siap (hari ini & akan datang) supaya tiada "bayangan" slot lama
  function clearPlanTasks() {
    const today = todayKey();
    const gone = new Set();
    state.tasks = state.tasks.filter(t => {
      const drop = t.kind === "review" && !t.done && t.due >= today;
      if (drop) gone.add(t.id);
      return !drop;
    });
    Object.keys(state.reminded || {}).forEach(id => { if (gone.has(id)) delete state.reminded[id]; });
  }

  // Sambung jadual sendiri bila minggu berlalu (dipanggil semasa aplikasi dibuka)
  function topUpPlan() {
    if (!state.scheduled) return;
    ensurePlan();
    const until = keyOf(addDays(startOfToday(), PLAN_WEEKS * 7 - 1));
    const last = state.planUntil;
    if (last && last >= until) return;
    const from = last && last >= todayKey() ? addDays(parseKey(last), 1) : startOfToday();
    if (!last || last < todayKey()) clearPlanTasks();                  // data lama: mula bersih dari hari ini
    genPlanTasks(from, parseKey(until));
    state.planUntil = until;
    save();
  }

  /* ---------- Pembina automatik: pelajar isi 4 perkara, StudyFlow susun ---------- */
  const DURATIONS = [30, 45, 60, 90, 120];      // pilihan "berapa lama setiap sesi" (minit)
  const fromMin = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  let draft = null;   // { subjects, days, start1, start2, use2, dur } – belum disimpan

  function draftFromState() {
    const allowed = levelSubjects();
    const cfg = state.planCfg;
    if (cfg && Array.isArray(cfg.subjects) && Array.isArray(cfg.days)) {
      return { subjects: cfg.subjects.filter(id => allowed.includes(id)), days: [...cfg.days],
               start1: cfg.start1 || "16:00", start2: cfg.start2 || "20:00", use2: cfg.use2 !== false, dur: Number(cfg.dur) || 60 };
    }
    // tiada tetapan lagi: ambil dari jadual sedia ada (jika ada), jika tidak mula kosong
    const plan = state.scheduled ? ensurePlan() : null;
    const days = plan ? DAY_ORDER.filter(d => plan[d].on) : [];
    const first = days.length ? plan[days[0]] : null;
    const len = first ? toMin(first.s1.end) - toMin(first.s1.start) : 60;
    const dur = DURATIONS.reduce((a, b) => Math.abs(b - len) < Math.abs(a - len) ? b : a, 60);
    return {
      subjects: (state.subjects || []).filter(id => allowed.includes(id)),
      days, start1: first ? first.s1.start : "16:00",
      start2: first && first.s2.subject ? first.s2.start : "20:00",
      use2: first ? Boolean(first.s2.subject) : true, dur
    };
  }

  // Jana jadual mingguan daripada 4 input. Pulangkan { plan, errors, sessions, minutes, count }
  function buildPlan(dr) {
    const errors = [];
    const days = DAY_ORDER.filter(d => dr.days.includes(d));
    const subs = dr.subjects.filter(id => SUBJECTS[id]);
    const a1 = toMin(dr.start1), b1 = a1 + dr.dur;
    const a2 = toMin(dr.start2), b2 = a2 + dr.dur;
    if (!subs.length) errors.push("Pilih sekurang-kurangnya satu subjek.");
    if (!days.length) errors.push("Pilih sekurang-kurangnya satu hari belajar.");
    if (isNaN(a1)) errors.push("Isi Jam Belajar 1.");
    else if (b1 > 24 * 60) errors.push(`Jam Belajar 1 tamat selepas tengah malam (${fromMin(a1)} + ${fmtMins(dr.dur)}). Pilih jam lebih awal.`);
    if (dr.use2) {
      if (isNaN(a2)) errors.push("Isi Jam Belajar 2, atau matikan suisnya.");
      else if (b2 > 24 * 60) errors.push(`Jam Belajar 2 tamat selepas tengah malam (${fromMin(a2)} + ${fmtMins(dr.dur)}). Pilih jam lebih awal.`);
      else if (!isNaN(a1) && a1 < b2 && b1 > a2)
        errors.push(`Jam Belajar 2 bertindih dengan Jam Belajar 1 (${fromMin(a1)}–${fromMin(b1)}). Pilih jam selepas ${fromMin(b1)} atau sebelum ${fromMin(Math.max(0, a1 - dr.dur))}.`);
      if (subs.length === 1) errors.push("Jam Belajar 2 perlu subjek berbeza. Pilih sekurang-kurangnya 2 subjek, atau matikan Jam Belajar 2.");
    }
    const per = dr.use2 ? 2 : 1;
    const total = days.length * per;
    if (subs.length && days.length && subs.length > total)
      errors.push(`Ada ${subs.length} subjek tetapi hanya ${total} sesi seminggu. Tambah hari${dr.use2 ? "" : " atau hidupkan Jam Belajar 2"}.`);

    const plan = Array.from({ length: 7 }, blankDay);
    const count = {};
    let sessions = 0;
    if (subs.length && !errors.length) {
      let k = 0;                                   // giliran subjek (round-robin) supaya adil
      days.forEach(d => {
        const s1 = subs[k++ % subs.length];
        plan[d].on = true;
        plan[d].s1 = { subject: s1, start: fromMin(a1), end: fromMin(b1) };
        count[s1] = (count[s1] || 0) + 1; sessions++;
        if (dr.use2) {
          let s2 = subs[k++ % subs.length];
          if (s2 === s1) s2 = subs[k++ % subs.length];   // keselamatan: subjek sama dalam sehari
          plan[d].s2 = { subject: s2, start: fromMin(a2), end: fromMin(b2) };
          count[s2] = (count[s2] || 0) + 1; sessions++;
        } else {
          plan[d].s2 = { subject: "", start: fromMin(isNaN(a2) ? 1200 : a2), end: fromMin(isNaN(a2) ? 1260 : Math.min(b2, 1439)) };
        }
      });
    }
    return { plan, errors, sessions, minutes: sessions * dr.dur, count };
  }

  function renderBuilder() {
    if (!draft) draft = draftFromState();
    const allowed = levelSubjects();
    $("#builderLevel").textContent = `Subjek Tingkatan ${state.level} · tekan untuk pilih`;
    $("#subjectChips").innerHTML = allowed.map(id => {
      const on = draft.subjects.includes(id), s = SUBJECTS[id];
      return `<button type="button" class="subj-chip${on ? " is-on" : ""}" data-subj-chip="${id}" aria-pressed="${on}" style="--c:${s.c}">${s.emoji} ${s.name}</button>`;
    }).join("");
    $("#dayChips").innerHTML = DAY_ORDER.map(d =>
      `<button type="button" class="day-chip${draft.days.includes(d) ? " is-on" : ""}" data-day-chip="${d}" aria-pressed="${draft.days.includes(d)}" aria-label="${HARI[d]}">${HARI_PENDEK[d]}</button>`).join("");
    $("#durChips").innerHTML = DURATIONS.map(m =>
      `<button type="button" class="pill${m === draft.dur ? " is-active" : ""}" data-dur="${m}" aria-pressed="${m === draft.dur}">${fmtMins(m)}</button>`).join("");
    $("#planStart1").value = draft.start1;
    $("#planStart2").value = draft.start2;
    $("#planUse2").checked = draft.use2;
    renderPlanPreview();
  }

  function renderPlanPreview() {
    const r = buildPlan(draft);
    const a1 = toMin(draft.start1), a2 = toMin(draft.start2);
    $("#planEnd1").textContent = isNaN(a1) ? "" : `→ ${fromMin(Math.min(a1 + draft.dur, 1439))}`;
    $("#planEnd2").textContent = !draft.use2 ? "Tidak digunakan" : isNaN(a2) ? "" : `→ ${fromMin(Math.min(a2 + draft.dur, 1439))}`;
    $("#planStart2").disabled = !draft.use2;
    $("#planStart2").closest(".jam-field").classList.toggle("is-off", !draft.use2);

    const hint = $("#saveHint");
    hint.hidden = !r.errors.length;
    hint.innerHTML = r.errors.map(e => `⚠️ ${esc(e)}`).join("<br>");
    $("#saveBtn").classList.toggle("is-blocked", r.errors.length > 0);

    if (r.errors.length) {
      $("#planStats").innerHTML = "";
      $("#planPreview").innerHTML = `<p class="plan-wait">😺 Betulkan perkara di atas, jadual akan muncul di sini.</p>`;
      return;
    }
    const days = draft.days.length;
    $("#planStats").innerHTML =
      `<span><b>${days}</b> hari</span><span><b>${r.sessions}</b> sesi</span><span><b>${fmtMins(r.minutes)}</b> seminggu</span>` +
      Object.entries(r.count).map(([id, n]) => `<span>${SUBJECTS[id].emoji} ×${n}</span>`).join("");
    $("#planPreview").innerHTML = `<div class="week__row week__row--head" aria-hidden="true"><span></span><span>Jam Belajar 1</span><span>Jam Belajar 2</span></div>` + DAY_ORDER.map(d => {
      const day = r.plan[d].on ? r.plan[d] : null;
      return `<div class="week__row"><span class="week__day">${HARI_PENDEK[d]}</span>${weekSlotHTML(day && day.s1, 1, true)}${weekSlotHTML(day && day.s2, 2, true)}</div>`;
    }).join("");
  }

  function toggleDraft(list, v) {
    const i = draft[list].indexOf(v);
    if (i >= 0) draft[list].splice(i, 1); else draft[list].push(v);
    renderBuilder();
  }

  function applyPreset(kind) {
    draft.days = ({ weekday: [1, 2, 3, 4, 5], weekend: [6, 0], all: [0, 1, 2, 3, 4, 5, 6] }[kind] || []).slice();
    renderBuilder();
  }

  function saveSchedule() {
    const r = buildPlan(draft);
    if (r.errors.length) {
      renderPlanPreview();
      toast(`⚠️ ${r.errors[0]}`);
      $("#saveHint").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    state.plan = r.plan;
    state.planCfg = { subjects: [...draft.subjects], days: DAY_ORDER.filter(d => draft.days.includes(d)),
                      start1: draft.start1, start2: draft.start2, use2: draft.use2, dur: draft.dur };
    state.subjects = [...draft.subjects];
    state.days = state.planCfg.days;            // serasi dengan modul lama
    state.time = draft.start1;

    clearPlanTasks();                           // padam sesi lama dahulu…
    const until = addDays(startOfToday(), PLAN_WEEKS * 7 - 1);
    genPlanTasks(startOfToday(), until);        // …kemudian jana semula
    state.planUntil = keyOf(until);

    const count = state.tasks.filter(t => t.kind === "review" && !t.done && t.due >= todayKey()).length;
    state.scheduled = true;
    save();
    draft = null;
    toast(cloud.configured && !acct.user
      ? `Jadual disimpan! 🎉 Log masuk dengan e-mel (☁️ di atas) supaya jadual ikut ke peranti lain.`
      : `Jadual disimpan! ${count} sesi untuk ${PLAN_WEEKS} minggu. 🎉 Tambah ke kalendar telefon di Kalendar → 📅.`);
    go("home");
    checkBadges();
  }

  /* ---------------- TINDAKAN TUGASAN ---------------- */
  function toggleTask(id) {
    const t = state.tasks.find(x => x.id === id);
    if (!t) return;
    t.done = !t.done;
    t.doneOn = t.done ? todayKey() : null;
    save();
    if (t.done) toast(`Bagus! "${t.title}" selesai ✅`);
    render();
    if (t.done) checkBadges();
  }

  function deleteTask(id) {
    state.tasks = state.tasks.filter(t => t.id !== id);
    save();
    toast("Tugasan dipadam.");
    render();
  }

  /* ---------------- LENCANA: SEMAK & POP-UP ---------------- */
  // Semak semua lencana. Yang baru dicapai disimpan (kekal) dan dipaparkan dalam pop-up.
  function checkBadges(silent = false) {
    const fresh = [];
    for (let pass = 0; pass < 2; pass++) {          // 2 pusingan: "Legenda" bergantung pada lencana lain
      const s = summary();
      BADGES.forEach(b => {
        if (!state.earned[b.id] && b.prog(s) >= b.goal) {
          state.earned[b.id] = Date.now() + fresh.length;
          fresh.push(b);
        }
      });
    }
    if (!fresh.length) return;
    save();
    render();
    if (!silent) { popQueue.push(...fresh); if ($("#badgePop").hidden) nextPop(); }
  }

  const popQueue = [];
  let popFocus = null;
  function nextPop() {
    const b = popQueue.shift();
    const pop = $("#badgePop");
    if (!b) {
      pop.hidden = true;
      document.body.classList.remove("modal-open");
      if (popFocus && document.contains(popFocus)) popFocus.focus();
      return;
    }
    if (pop.hidden) popFocus = document.activeElement;
    const r = RARITY[b.rarity];
    $("#popBadge").innerHTML = hexBadge(b, false);
    $("#popRarity").textContent = `${r.icon} ${r.label}`;
    $("#popRarity").style.setProperty("--r", r.c);
    $("#popName").textContent = b.name;
    $("#popHow").textContent = b.reveal || b.how;
    $("#popBox").style.setProperty("--c", b.c);
    $("#popMore").textContent = popQueue.length ? `+${popQueue.length} lencana lagi` : "";
    pop.hidden = false;
    // mula semula animasi untuk setiap lencana
    $("#popBox").classList.remove("is-anim"); void $("#popBox").offsetWidth; $("#popBox").classList.add("is-anim");
    document.body.classList.add("modal-open");
    $("#popOk").focus();
  }

  /* ---------------- MOD FOKUS (PEMASA) ---------------- */
  const RING_C = 2 * Math.PI * 84;
  const timer = { mode: "focus", base: 1500, total: 1500, left: 1500, running: false, endAt: 0, id: null, last: 0, carry: 0, distract: 0, startDistract: 0, lastSave: 0 };

  /* ======================================================
     PENGAWAL FOKUS (keluar tab / aplikasi)
     - Aktif HANYA semasa sesi Fokus sedang berjalan (bukan Rehat, bukan bila dijeda).
     - Mod Biasa: tempoh tenang 2 minit; lebih dari itu = 1 kali keluar.
         1–2 kali → teguran lembut, 3 kali ke atas → denda +5 minit.
     - Mod Rujukan: kuota 2 kali setiap sesi, tiada had masa. Keluar tab tidak dikira
       sehingga pelajar tekan "Sambung Fokus".
     - Strict Mode: tiada tempoh tenang, setiap kali keluar terus didenda,
       Mod Rujukan dimatikan.
     Semua masa dikira dengan Date.now() supaya tepat walaupun tab di latar belakang.
     ====================================================== */
  const GUARD = {
    REF_QUOTA: 2,            // kuota Mod Rujukan setiap sesi
    GRACE_MS: 2 * 60 * 1000, // tempoh tenang (Mod Biasa)
    WARN_UNTIL: 2,           // kali ke-1 & ke-2 = teguran lembut
    PENALTY_MIN: 5,          // denda setiap pelanggaran
    PENALTY_CAP_MIN: 20      // had denda maksimum satu sesi
  };
  const guard = { refLeft: GUARD.REF_QUOTA, refOn: false, awayAt: 0, awayRef: false, violations: 0, penaltyMin: 0 };

  function guardSettings() {          // data lama mungkin tiada state.guard
    if (!state.guard || typeof state.guard !== "object") state.guard = { strict: false };
    if (typeof state.guard.strict !== "boolean") state.guard.strict = false;
    return state.guard;
  }
  guardSettings();

  const guardLive = () => timer.running && timer.mode === "focus";
  const fmtAway = ms => { const s = Math.round(ms / 1000); return s < 60 ? `${s} saat` : `${Math.floor(s / 60)} min ${s % 60} saat`; };

  // Sesi baharu / tamat / set semula / tukar mod → kosongkan semua keadaan pengawal
  function guardReset() {
    guard.refLeft = GUARD.REF_QUOTA;
    guard.refOn = false;
    guard.awayAt = 0;
    guard.awayRef = false;
    guard.violations = 0;
    guard.penaltyMin = 0;
    guardNote("");
    drawGuard();
  }

  function guardNote(msg, kind = "") {
    const el = $("#guardNote");
    if (!el) return;
    el.hidden = !msg;
    el.textContent = msg;
    el.className = "guard__note" + (kind ? " is-" + kind : "");
  }

  function drawGuard() {
    const strict = guardSettings().strict;
    const live = guardLive();
    const ref = $("#refBtn");
    if (!ref) return;

    // Butang Mod Rujukan
    ref.classList.toggle("is-on", guard.refOn);
    $("#refQuota").textContent = `${guard.refLeft}/${GUARD.REF_QUOTA}`;
    $("#refLabel").textContent = guard.refOn ? "Sambung Fokus" : "Mod Rujukan";
    $("#refIcon").textContent = guard.refOn ? "✅" : "📖";
    ref.disabled = !guard.refOn && (strict || !live || guard.refLeft <= 0);
    ref.setAttribute("aria-pressed", String(guard.refOn));
    ref.title = strict ? "Mod Rujukan dimatikan semasa Strict Mode"
      : !live ? "Boleh digunakan semasa sesi Fokus sedang berjalan"
      : guard.refLeft <= 0 && !guard.refOn ? "Kuota Mod Rujukan sesi ini sudah habis"
      : guard.refOn ? "Tekan bila sudah kembali untuk sambung fokus"
      : "Buka nota / past paper di tab lain tanpa dikira keluar";

    // Strict Mode (di Tetapan; dikunci semasa sesi berjalan supaya tidak boleh "lari")
    const sw = $("#strictMode");
    sw.checked = strict;
    sw.disabled = timer.running;
    $("#strictWrap").classList.toggle("is-locked", timer.running);
    $("#strictNote").hidden = !strict;
    $("#strictLock").hidden = !timer.running;
    // Jubin ringkas dalam Mod Fokus (Strict Mode hanya diubah di Tetapan)
    $("#strictVal").textContent = strict ? "Hidup ›" : "Tutup ›";
    $("#strictChip").classList.toggle("is-on", strict);
    $("#graceVal").textContent = strict ? "Tiada" : "2 minit";
    $(".gtile--grace").classList.toggle("is-off", strict);

    // Status satu baris
    const st = $("#guardStatus");
    let msg, kind = "";
    if (timer.mode !== "focus") { msg = "😌 Masa rehat: pengawal fokus berehat juga."; }
    else if (!timer.running) { msg = timer.left < timer.total ? "⏸ Dijeda: keluar tab tidak dikira." : "🛡️ Pengawal fokus aktif bila kamu tekan Mula."; }
    else if (guard.refOn) { msg = "📖 Mod Rujukan aktif: keluar tab tidak dikira."; kind = "ref"; }
    else if (strict) { msg = "🎯 Setiap kali keluar tab akan didenda, kekal di sini ya!"; kind = "strict"; }
    else { msg = "🛡️ Pengawal aktif: tempoh tenang 2 minit jika keluar tab."; kind = "on"; }
    st.textContent = msg;
    st.className = "guard__status sr-only" + (kind ? " is-" + kind : "");   // jubin sudah tunjuk status

    $("#guardPenalty").hidden = guard.penaltyMin <= 0;
    $("#guardPenalty").textContent = `⏱ Denda sesi ini: +${guard.penaltyMin} minit`;
    $("#distractCount").textContent = guard.violations;
  }

  // Tambah masa pada pemasa fokus yang sedang berjalan
  function guardAddPenalty() {
    const room = GUARD.PENALTY_CAP_MIN - guard.penaltyMin;
    const add = Math.max(0, Math.min(GUARD.PENALTY_MIN, room));
    if (!add) return 0;
    guard.penaltyMin += add;
    timer.endAt += add * 60000;
    timer.total += add * 60;
    timer.left = Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000));
    drawTimer();
    return add;
  }

  function guardViolation(awayMs) {
    guard.violations += 1;
    timer.distract += 1;                       // juga dikira untuk cabaran rahsia
    const n = guard.violations;
    const away = awayMs ? ` (${fmtAway(awayMs)})` : "";
    if (guardSettings().strict) {
      const add = guardAddPenalty();
      const msg = add
        ? `🔒 Strict Mode: kamu keluar tab${away}. Denda +${add} minit ditambah. Jom fokus semula! 💪`
        : `🔒 Strict Mode: kamu keluar tab${away}. Denda sudah capai had ${GUARD.PENALTY_CAP_MIN} minit.`;
      guardNote(msg, "penalty"); toast(add ? `⏱ +${add} minit denda` : "⚠️ Keluar tab dikesan");
    } else if (n <= GUARD.WARN_UNTIL) {
      guardNote(`😺 Eh, kamu keluar lebih 2 minit${away}. Tak apa, jom kembali fokus! (Teguran ${n}/${GUARD.WARN_UNTIL})`, "warn");
      toast("😺 Jom kembali fokus!");
    } else {
      const add = guardAddPenalty();
      const msg = add
        ? `⏱ Kali ke-${n} keluar${away}. Denda +${add} minit ditambah pada sesi ini. Kamu boleh, teruskan! 💪`
        : `⏱ Kali ke-${n} keluar${away}. Denda sudah capai had ${GUARD.PENALTY_CAP_MIN} minit, cuba kekal di sini ya.`;
      guardNote(msg, "penalty"); toast(add ? `⏱ +${add} minit denda` : "⚠️ Keluar tab dikesan");
    }
    save();
    drawGuard();
  }

  function guardOnHidden() {
    if (!guardLive()) return;
    guard.awayAt = Date.now();
    guard.awayRef = guard.refOn;
  }

  function guardOnVisible() {
    if (!guard.awayAt) return;
    const awayMs = Date.now() - guard.awayAt;
    const wasRef = guard.awayRef;
    guard.awayAt = 0;
    guard.awayRef = false;
    if (!guardLive()) { drawGuard(); return; }          // sesi tamat / dijeda semasa keluar
    if (wasRef || guard.refOn) { drawGuard(); return; } // Mod Rujukan: tidak dikira
    if (guardSettings().strict) { guardViolation(awayMs); return; }
    if (awayMs > GUARD.GRACE_MS) { guardViolation(awayMs); return; }
    guardNote(`👍 Kamu kembali dalam ${fmtAway(awayMs)}, masih dalam tempoh tenang 2 minit. Tidak dikira.`, "ok");
    drawGuard();
  }

  function guardToggleRef() {
    if (guard.refOn) {
      guard.refOn = false;
      guardNote("🎯 Mod Rujukan tamat. Jom sambung fokus!", "ok");
      toast("🎯 Sambung fokus!");
    } else {
      if (!guardLive() || guardSettings().strict || guard.refLeft <= 0) return;
      guard.refLeft -= 1;
      guard.refOn = true;
      guardNote(`📖 Mod Rujukan aktif (baki ${guard.refLeft}/${GUARD.REF_QUOTA}). Buka nota atau past paper, kemudian tekan “Sambung Fokus”.`, "ref");
      toast("📖 Mod Rujukan aktif");
    }
    drawGuard();
  }

  function drawTimer() {
    const m = Math.floor(timer.left / 60), s = timer.left % 60;
    $("#timerDisplay").textContent = `${pad(m)}:${pad(s)}`;
    const bar = $("#ringBar");
    bar.style.strokeDasharray = RING_C;
    bar.style.strokeDashoffset = RING_C * (1 - Math.min(1, timer.left / timer.total));
    $("#ring").classList.toggle("is-break", timer.mode === "break");
    $("#startBtn").textContent = timer.running ? "⏸ Jeda" : (timer.left < timer.total ? "▶ Sambung" : "▶ Mula");
    $("#timerLabel").textContent = timer.running
      ? (timer.mode === "focus" ? (guard.refOn ? "Mod Rujukan 📖" : "Sedang fokus…") : "Masa rehat 😌")
      : (timer.left < timer.total ? "Dijeda" : (timer.mode === "focus" ? "Sedia untuk fokus" : "Sedia untuk rehat"));
    document.title = timer.running ? `${pad(m)}:${pad(s)} · StudyFlow` : "StudyFlow";
    drawGuard();
  }

  function tick() {
    const now = Date.now();
    // kumpul masa fokus sebenar (bukan bilangan tick)
    if (timer.mode === "focus") {
      timer.carry += now - timer.last;
      if (timer.carry >= 1000) {
        const secs = Math.floor(timer.carry / 1000);
        timer.carry -= secs * 1000;
        const k = todayKey();
        state.focusLog[k] = (state.focusLog[k] || 0) + secs;
        if (now - timer.lastSave > 10000) { save(); timer.lastSave = now; }
      }
    }
    timer.last = now;
    const left = Math.max(0, Math.ceil((timer.endAt - now) / 1000));
    if (left !== timer.left) { timer.left = left; drawTimer(); }
    if (left === 0) finishTimer();
  }

  function stopInterval() { if (timer.id) { clearInterval(timer.id); timer.id = null; } }

  function startTimer() {
    if (timer.running) return;
    if (timer.left === 0) { timer.total = timer.base; timer.left = timer.total; }
    if (timer.left === timer.total) {           // sesi baharu
      timer.total = timer.base; timer.left = timer.total;
      timer.startDistract = timer.distract;
      guardReset();
    }
    stopInterval();                             // elak dua interval bertindih
    timer.running = true;
    timer.endAt = Date.now() + timer.left * 1000;
    timer.last = Date.now();
    timer.carry = 0;
    timer.id = setInterval(tick, 250);
    $("#motivation").textContent = MOTIVATION[Math.floor(Math.random() * MOTIVATION.length)];
    drawTimer();
  }

  function pauseTimer() {
    if (!timer.running) return;
    tick();
    stopInterval();
    timer.running = false;
    guard.awayAt = 0;
    save();
    drawTimer();
  }

  function resetTimer() {
    stopInterval();
    timer.running = false;
    timer.total = timer.base;
    timer.left = timer.total;
    guardReset();
    save();
    drawTimer();
  }

  function finishTimer() {
    stopInterval();
    timer.running = false;
    if (timer.mode === "focus") {
      if (timer.base >= 1500) {
        state.sessions += 1;
        if (timer.distract === timer.startDistract) state.perfect += 1;   // cabaran rahsia
      }
      save();
      const extra = guard.penaltyMin ? ` (termasuk denda +${guard.penaltyMin} minit)` : "";
      toast(`Tahniah! Sesi fokus selesai 🎉${extra} Masa untuk rehat.`);
      if (state.music && state.music.stopOnEnd && !lofiAudio.paused) lofiPause("⏹ Muzik dihentikan sebab sesi Fokus tamat.");
    } else {
      toast("Rehat tamat. Jom sambung fokus! 💪");
    }
    timer.total = timer.base;
    timer.left = timer.total;
    guardReset();
    drawTimer();
    render();
    checkBadges();
  }

  function setPreset(btn) {
    $$(".focus__presets .pill").forEach(p => p.classList.toggle("is-active", p === btn));
    stopInterval();
    timer.running = false;
    timer.mode = btn.dataset.mode;
    timer.base = Number(btn.dataset.minutes) * 60;
    timer.total = timer.base;
    timer.left = timer.total;
    guardReset();
    $("#motivation").textContent = timer.mode === "focus"
      ? "💡 Simpan telefon dan fokus. Kamu boleh!"
      : "🧃 Rehat sekejap: minum air dan regangkan badan.";
    drawTimer();
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) guardOnHidden(); else guardOnVisible();
  });
  // Android / desktop: aplikasi ditutup ke latar belakang tanpa visibilitychange (jarang)
  window.addEventListener("pageshow", () => { if (!document.hidden) guardOnVisible(); });

  $("#refBtn").addEventListener("click", guardToggleRef);
  $("#strictMode").addEventListener("change", e => {
    if (timer.running) { e.target.checked = guardSettings().strict; return; }   // dikunci semasa sesi
    guardSettings().strict = e.target.checked;
    if (e.target.checked) guard.refOn = false;
    save();
    toast(e.target.checked ? "🔒 Strict Mode dihidupkan" : "🛡️ Strict Mode dimatikan");
    drawGuard();
  });


  /* ======================================================
     PERINGATAN WAKTU BELAJAR
     - Semak setiap 20 saat sesi jadual (tugasan yang ada masa) bagi hari ini.
     - Setiap slot diingatkan SEKALI sahaja (disimpan dalam state.reminded).
     - Sesi yang sudah lewat lebih 30 minit tidak diingatkan lagi.
     ====================================================== */
  const REMIND_EVERY_MS = 20000;
  const REMIND_LATE_MIN = 30;
  let remindShown = [];        // tugasan dalam banner semasa
  let snoozeId = null;
  let audioCtx = null;

  const minutesOf = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const nowMinutes = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };

  function dueSlots() {
    if (!state.remind.on) return [];
    const today = todayKey(), now = nowMinutes(), lead = Number(state.remind.lead) || 0;
    return state.tasks.filter(t =>
      !t.done && t.time && t.due === today && !state.reminded[t.id] &&
      now >= minutesOf(t.time) - lead && now <= minutesOf(t.time) + REMIND_LATE_MIN);
  }

  function checkReminders() {
    if (!$("#remindBanner").hidden) return;       // tunggu banner semasa ditutup dahulu
    const slots = dueSlots();
    if (!slots.length) return;
    slots.forEach(t => { state.reminded[t.id] = true; });
    save();
    showReminder(slots, false);
  }

  function nextSession() {
    const today = todayKey(), now = nowMinutes();
    return sortTasks(state.tasks.filter(t => !t.done && t.time &&
      (t.due > today || (t.due === today && minutesOf(t.time) >= now))))[0] || null;
  }

  function showReminder(tasks, isTest) {
    remindShown = tasks;
    const first = tasks[0];
    const now = nowMinutes(), start = minutesOf(first.time);
    const when = start > now ? `Bermula dalam ${start - now} minit` : start === now ? "Bermula sekarang" : `Bermula ${now - start} minit lalu`;
    $("#remindKicker").textContent = isTest ? "🔔 Uji Peringatan (contoh)" : "🔔 Masa untuk belajar!";
    $("#remindTitle").textContent = tasks.length > 1 ? `${tasks.length} sesi ulang kaji` : subj(first.subject).name;
    $("#remindWhen").textContent = `${relDay(first.due)} · ${first.time} – ${first.end || addHour(first.time)} · ${when}`;
    $("#remindList").innerHTML = tasks.map(t => {
      const sj = subj(t.subject);
      return `<li style="--c:${sj.c};--cd:${sj.cd}">
        <span class="task__icon" aria-hidden="true">${sj.emoji}</span>
        <span><b>${sj.name}</b><small>${esc(t.title.replace(sj.name + ": ", ""))}</small></span>
      </li>`;
    }).join("");
    drawSoundBtn();
    $("#remindBanner").hidden = false;
    $("#remindBanner").classList.remove("is-anim"); void $("#remindBanner").offsetWidth; $("#remindBanner").classList.add("is-anim");
    if (state.remind.sound) chime();
    $("#remindFocus").focus({ preventScroll: true });
  }

  function hideReminder() {
    $("#remindBanner").hidden = true;
    remindShown = [];
  }

  function drawSoundBtn() {
    const on = state.remind.sound;
    $("#remindSound").textContent = on ? "🔊" : "🔇";
    $("#remindSound").setAttribute("aria-pressed", String(on));
    $("#remindSound").setAttribute("aria-label", on ? "Matikan bunyi peringatan" : "Hidupkan bunyi peringatan");
  }

  // Bunyi lembut "ding-dong" dengan Web Audio (tiada fail audio luar)
  function unlockAudio() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
    } catch (e) { audioCtx = null; }
  }
  function chime() {
    unlockAudio();
    if (!audioCtx) return;
    const t0 = audioCtx.currentTime + 0.02;
    [[880, 0], [659.25, 0.28], [783.99, 0.56]].forEach(([freq, at]) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t0 + at);
      gain.gain.exponentialRampToValueAtTime(0.18, t0 + at + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + at + 0.9);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(t0 + at);
      osc.stop(t0 + at + 1);
    });
  }

  function startFocusFromReminder() {
    hideReminder();
    go("home");
    const preset = $('.focus__presets .pill[data-minutes="25"]');
    setPreset(preset);
    startTimer();
    $(".focus").scrollIntoView({ behavior: "smooth", block: "center" });
    toast("Mod Fokus dimulakan. Jom belajar! 🎯");
  }

  function snoozeReminder() {
    const tasks = remindShown;
    hideReminder();
    clearTimeout(snoozeId);
    snoozeId = setTimeout(() => { if ($("#remindBanner").hidden) showReminder(tasks, false); }, 5 * 60 * 1000);
    toast("Peringatan ditunda 5 minit ⏰");
  }

  function testReminder() {
    const next = nextSession() || sortTasks(state.tasks.filter(t => !t.done))[0];
    const d = new Date();
    const sample = next
      ? { ...next, due: todayKey(), time: next.time || `${pad(d.getHours())}:${pad(d.getMinutes())}` }
      : { id: "demo", subject: "mat", title: "Matematik: Latihan Bab 5", due: todayKey(), time: `${pad(d.getHours())}:${pad(d.getMinutes())}` };
    showReminder([sample], true);   // ujian TIDAK menandakan slot sebagai sudah diingatkan
  }

  function renderRemindSettings() {
    $("#remindOn").checked = state.remind.on;
    $("#remindSoundOn").checked = state.remind.sound;
    $("#remindLead").value = String(state.remind.lead);
    const n = nextSession();
    $("#remindNext").textContent = n
      ? `Sesi seterusnya: ${subj(n.subject).name} · ${relDay(n.due)}, ${n.time}`
      : "Tiada sesi berjadual akan datang. Bina Jadual Pintar dahulu.";
    const n2 = exportableSessions().length;
    $("#icsInfo").textContent = state.exportedAt
      ? `${n2} sesi akan datang · kali terakhir dieksport ${fmtShort(new Date(state.exportedAt))}`
      : `${n2} sesi akan datang boleh dieksport.`;
  }


  /* ======================================================
     EKSPORT KE KALENDAR TELEFON (.ics)
     Kalendar telefon (Google Calendar / iPhone / Samsung) yang akan
     memberi notifikasi, walaupun StudyFlow tidak dibuka.
     ====================================================== */
  const icsDate = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");   // 20261126T120000Z (UTC)
  const icsText = t => String(t).replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

  // Lipat baris > 75 bait (wajib dalam format iCalendar), selamat untuk emoji
  function icsFold(line) {
    const enc = new TextEncoder();
    if (enc.encode(line).length <= 75) return line;
    const parts = [];
    let cur = "", bytes = 0;
    for (const ch of line) {
      const n = enc.encode(ch).length;
      if (bytes + n > (parts.length ? 74 : 75)) { parts.push(cur); cur = ""; bytes = 0; }
      cur += ch; bytes += n;
    }
    parts.push(cur);
    return parts.join("\r\n ");
  }

  function exportableSessions() {
    const today = todayKey(), now = nowMinutes();
    return sortTasks(state.tasks.filter(t => !t.done && t.time &&
      (t.due > today || (t.due === today && minutesOf(t.time) > now))));
  }

  function buildICS(list) {
    const lead = Number(state.remind.lead) || 0;
    const stamp = icsDate(new Date());
    const lines = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//StudyFlow//Jadual Ulang Kaji//MS",
      "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:StudyFlow – Jadual Ulang Kaji"
    ];
    list.forEach(t => {
      const sj = subj(t.subject);
      const start = parseKey(t.due);
      const [h, m] = t.time.split(":").map(Number);
      start.setHours(h, m, 0, 0);
      let end = new Date(start.getTime() + 60 * 60 * 1000);
      if (t.end && /^\d{2}:\d{2}$/.test(t.end)) {          // slot jadual: guna masa tamat sebenar
        const [eh, em] = t.end.split(":").map(Number);
        const e2 = parseKey(t.due); e2.setHours(eh, em, 0, 0);
        if (e2 > start) end = e2;
      }
      const what = t.title.replace(sj.name + ": ", "");
      lines.push(
        "BEGIN:VEVENT",
        `UID:${t.id}@studyflow`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${icsDate(start)}`,
        `DTEND:${icsDate(end)}`,
        `SUMMARY:${icsText(`📚 ${sj.name} – ${what}`)}`,
        `DESCRIPTION:${icsText(`Sesi ulang kaji StudyFlow: ${t.title}. Buka StudyFlow dan tekan Mula Fokus!`)}`,
        "CATEGORIES:StudyFlow",
        "BEGIN:VALARM", "ACTION:DISPLAY",
        `DESCRIPTION:${icsText(`Masa ulang kaji ${sj.name}!`)}`,
        `TRIGGER:-PT${lead}M`,
        "END:VALARM",
        "END:VEVENT"
      );
    });
    lines.push("END:VCALENDAR");
    return lines.map(icsFold).join("\r\n") + "\r\n";
  }

  function exportCalendar() {
    const list = exportableSessions();
    if (!list.length) {
      toast(state.scheduled ? "Tiada sesi akan datang untuk dieksport." : "Bina Jadual Pintar dahulu, kemudian eksport ke kalendar.");
      return;
    }
    const blob = new Blob([buildICS(list)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `StudyFlow-Jadual-${todayKey()}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    state.exportedAt = Date.now();
    save();
    toast(`📅 ${list.length} sesi dieksport. Buka fail .ics untuk tambah ke kalendar telefon.`);
    if (view === "settings") renderRemindSettings();
  }


  /* ======================================================
     PEMAIN MUZIK LO-FI (dalam Mod Fokus)
     ------------------------------------------------------
     UBAH SENARAI LAGU DI SINI. Setiap lagu = { title, mood, src }.
     - src boleh fail tempatan dalam repo (contoh "audio/lofi-01.mp3")
       atau pautan penuh https://… ke fail audio (mp3/ogg/m4a) yang
       anda ada hak/lesen untuk gunakan.
     - Tambah atau buang baris sesuka hati; nombor 1–20 dikira sendiri.
     Trek asal di bawah dijana khas untuk StudyFlow (bebas hak cipta).
     ====================================================== */
  const LOFI_TRACKS = [
    { title: "Pagi Yang Tenang",      mood: "Piano Tenang",      src: "audio/lofi-01.mp3" },
    { title: "Hujan Di Jendela",      mood: "Hujan Lembut",      src: "audio/lofi-02.mp3" },
    { title: "Beat Ulang Kaji",       mood: "Study Beats",       src: "audio/lofi-03.mp3" },
    { title: "Lampu Meja",            mood: "Malam Fokus",       src: "audio/lofi-04.mp3" },
    { title: "Kopi & Nota",           mood: "Kafe Santai",       src: "audio/lofi-05.mp3" },
    { title: "Ombak Petang",          mood: "Pantai Damai",      src: "audio/lofi-06.mp3" },
    { title: "Perpustakaan Senyap",   mood: "Senyap & Fokus",    src: "audio/lofi-07.mp3" },
    { title: "Senja Jingga",          mood: "Santai Petang",     src: "audio/lofi-08.mp3" },
    { title: "Bintang Atas Bumbung",  mood: "Malam Berbintang",  src: "audio/lofi-09.mp3" },
    { title: "Gitar Bawah Pokok",     mood: "Gitar Akustik",     src: "audio/lofi-10.mp3" },
    { title: "Angin Sepoi-Sepoi",     mood: "Lembut & Ringan",   src: "audio/lofi-11.mp3" },
    { title: "Fokus Mendalam",        mood: "Deep Focus",        src: "audio/lofi-12.mp3" },
    { title: "Bas Pulang Sekolah",    mood: "Study Beats",       src: "audio/lofi-13.mp3" },
    { title: "Kucing Tidur",          mood: "Comel & Tenang",    src: "audio/lofi-14.mp3" },
    { title: "Hutan Lepas Hujan",     mood: "Hujan Lembut",      src: "audio/lofi-15.mp3" },
    { title: "Mimpi Kapas",           mood: "Ambien Lembut",     src: "audio/lofi-16.mp3" },
    { title: "Tengah Malam Kota",     mood: "Jazz Malam",        src: "audio/lofi-17.mp3" },
    { title: "Cuti Hujung Minggu",    mood: "Ceria Santai",      src: "audio/lofi-18.mp3" },
    { title: "Langit Biru",           mood: "Piano Tenang",      src: "audio/lofi-19.mp3" },
    { title: "Esok Pasti Boleh",      mood: "Semangat",          src: "audio/lofi-20.mp3" }
  ];

  // Pastikan tetapan muzik lengkap (data lama mungkin tiada medan baharu)
  function lofiMusic() {
    const d = { track: 0, vol: 60, stopOnEnd: true, favs: [], shuffle: false, repeat: "all" };
    if (!state.music || typeof state.music !== "object") state.music = {};
    for (const k in d) if (state.music[k] === undefined) state.music[k] = d[k];
    if (!Array.isArray(state.music.favs)) state.music.favs = [];
    return state.music;
  }
  lofiMusic();

  const lofiAudio = new Audio();
  lofiAudio.preload = "none";           // muat hanya bila lagu dipilih (jimat data)
  const lofiFailed = new Set();
  let lofiIdx = Math.min(Number(state.music.track) || 0, LOFI_TRACKS.length - 1);
  let lofiWanted = false;               // pengguna mahu lagu sedang dimainkan
  let lofiSeeking = false;              // pengguna sedang seret bar kedudukan

  const LOFI_ICON = {
    play:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.6 0 5.6 3.5 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>'
  };
  const lofiTime = s => {
    if (!isFinite(s) || s < 0) return "0:00";
    s = Math.floor(s);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  };
  const lofiIsFav = i => lofiMusic().favs.includes(i);

  function lofiStatus(msg, kind = "") {
    const el = $("#lofiStatus");
    el.textContent = msg;
    el.className = "lofi__status" + (kind ? " is-" + kind : "");
  }

  function lofiBuildList() {
    $("#lofiList").innerHTML = LOFI_TRACKS.map((t, i) => `
      <li class="lofi__row">
        <button type="button" class="lofi__item" data-track="${i}">
          <span class="lofi__num"><span class="lofi__n">${i + 1}</span>${LOFI_ICON.play}</span>
          <span class="lofi__meta">
            <span class="lofi__name">${esc(t.title)}</span>
            <span class="lofi__tag">${esc(t.mood)}</span>
          </span>
          <span class="lofi__eq" aria-hidden="true"><i></i><i></i><i></i></span>
        </button>
        <button type="button" class="lofi__fav" data-fav="${i}" aria-pressed="false" aria-label="Kegemaran: ${esc(t.title)}">${LOFI_ICON.heart}</button>
      </li>`).join("");
    $("#lofiCount").textContent = `1 – ${LOFI_TRACKS.length}`;
  }

  function lofiSetRange(el, pct) { el.style.setProperty("--p", Math.max(0, Math.min(100, pct)) + "%"); }

  function lofiUpdateTime() {
    const d = lofiAudio.duration, c = lofiAudio.currentTime;
    $("#lofiDur").textContent = lofiTime(d);
    if (lofiSeeking) return;
    $("#lofiCur").textContent = lofiTime(c);
    const seek = $("#lofiSeek");
    const v = d ? Math.round(c / d * 1000) : 0;
    seek.value = v;
    lofiSetRange(seek, v / 10);
  }

  function lofiUpdateUI() {
    const m = lofiMusic();
    const t = LOFI_TRACKS[lofiIdx];
    $("#lofiTitle").textContent = t.title;
    $("#lofiMood").textContent = t.mood;
    const playing = lofiWanted && !lofiAudio.paused && !lofiAudio.ended && !lofiFailed.has(lofiIdx);
    $("#lofi").classList.toggle("is-playing", playing);
    $("#lofiPlay").innerHTML = playing ? LOFI_ICON.pause : LOFI_ICON.play;
    $("#lofiPlay").setAttribute("aria-label", playing ? "Jeda" : "Main");

    const fav = lofiIsFav(lofiIdx);
    $("#lofiFav").classList.toggle("is-fav", fav);
    $("#lofiFav").setAttribute("aria-pressed", String(fav));
    $("#lofiFav").setAttribute("aria-label", fav ? "Buang dari kegemaran" : "Tambah ke kegemaran");

    $("#lofiShuffle").classList.toggle("is-on", m.shuffle);
    $("#lofiShuffle").setAttribute("aria-pressed", String(m.shuffle));
    const rep = $("#lofiRepeat");
    rep.classList.toggle("is-on", m.repeat !== "off");
    rep.classList.toggle("is-one", m.repeat === "one");
    rep.setAttribute("aria-label", { off: "Ulang: tutup", all: "Ulang: semua lagu", one: "Ulang: satu lagu" }[m.repeat]);

    $$("#lofiList .lofi__row").forEach((row, i) => {
      const b = row.querySelector(".lofi__item"), f = row.querySelector(".lofi__fav");
      row.classList.toggle("is-active", i === lofiIdx);
      row.classList.toggle("is-error", lofiFailed.has(i));
      b.setAttribute("aria-pressed", String(i === lofiIdx));
      b.setAttribute("aria-label", `${i + 1}. ${LOFI_TRACKS[i].title}, ${LOFI_TRACKS[i].mood}${i === lofiIdx && playing ? ", sedang dimainkan" : ""}`);
      f.classList.toggle("is-fav", lofiIsFav(i));
      f.setAttribute("aria-pressed", String(lofiIsFav(i)));
    });
    if ("mediaSession" in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: "StudyFlow Lo-Fi", album: t.mood });
    }
  }

  function lofiSelect(i, autoplay = true) {
    lofiIdx = (i + LOFI_TRACKS.length) % LOFI_TRACKS.length;
    lofiMusic().track = lofiIdx; save();
    lofiAudio.src = LOFI_TRACKS[lofiIdx].src;
    lofiUpdateTime();
    lofiUpdateUI();
    const row = $(`#lofiList [data-track="${lofiIdx}"]`);
    const list = $("#lofiList");
    if (row && list) {   // tatal senarai sahaja (bukan seluruh halaman)
      const top = row.offsetTop - list.offsetTop, bottom = top + row.offsetHeight;
      if (top < list.scrollTop) list.scrollTop = top - 6;
      else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + 6;
    }
    if (autoplay) lofiPlay(); else lofiStatus("Tekan ▶ untuk main.");
  }

  // Lagu seterusnya ikut mod Rawak
  function lofiNextIndex() {
    if (lofiMusic().shuffle && LOFI_TRACKS.length > 1) {
      let n; do { n = Math.floor(Math.random() * LOFI_TRACKS.length); } while (n === lofiIdx);
      return n;
    }
    return lofiIdx + 1;
  }

  function lofiPlay() {
    if (!lofiAudio.src) lofiAudio.src = LOFI_TRACKS[lofiIdx].src;
    lofiWanted = true;
    lofiStatus("⏳ Memuatkan lagu…");
    const p = lofiAudio.play();
    if (p && p.catch) p.catch(err => {
      if (err && err.name === "NotAllowedError") { lofiWanted = false; lofiStatus("Tekan ▶ untuk mula mendengar."); }
      else if (err && err.name === "AbortError") { /* lagu ditukar sebelum sempat main */ }
      else lofiOnError();
      lofiUpdateUI();
    });
  }

  function lofiPause(msg) {
    lofiWanted = false;
    lofiAudio.pause();
    lofiStatus(msg || "⏸ Dijeda.");
    lofiUpdateUI();
  }

  function lofiOnError() {
    if (!lofiAudio.src) return;
    lofiWanted = false;
    lofiFailed.add(lofiIdx);
    lofiAudio.removeAttribute("src"); lofiAudio.load();   // hentikan sepenuhnya
    const t = LOFI_TRACKS[lofiIdx];
    if (!navigator.onLine) lofiStatus("📡 Tiada sambungan internet. Muzik perlukan internet; cuba lagi bila sudah online.", "error");
    else lofiStatus(`😿 Maaf, “${t.title}” gagal dimuatkan. Semak pautan fail, atau pilih lagu lain.`, "error");
    lofiUpdateTime();
    lofiUpdateUI();
  }

  lofiAudio.addEventListener("playing", () => {
    lofiFailed.delete(lofiIdx);
    lofiWanted = true;
    lofiStatus(`🎶 Sedang dimainkan: ${LOFI_TRACKS[lofiIdx].title}`, "ok");
    lofiUpdateUI();
  });
  lofiAudio.addEventListener("pause", () => { if (!lofiAudio.ended) lofiWanted = false; lofiUpdateUI(); });
  lofiAudio.addEventListener("waiting", () => { if (lofiWanted) lofiStatus("⏳ Memuatkan lagu…"); });
  lofiAudio.addEventListener("error", lofiOnError);
  lofiAudio.addEventListener("ended", () => {
    const m = lofiMusic();
    if (m.repeat === "one") { lofiAudio.currentTime = 0; lofiPlay(); return; }
    if (m.repeat === "off" && !m.shuffle && lofiIdx === LOFI_TRACKS.length - 1) {
      lofiWanted = false; lofiStatus("✅ Senarai lagu tamat."); lofiUpdateUI(); return;
    }
    lofiSelect(lofiNextIndex(), true);   // terus ke lagu seterusnya
  });
  lofiAudio.addEventListener("timeupdate", lofiUpdateTime);
  lofiAudio.addEventListener("loadedmetadata", lofiUpdateTime);
  lofiAudio.addEventListener("durationchange", lofiUpdateTime);
  window.addEventListener("offline", () => { if (lofiWanted) lofiStatus("📡 Sambungan internet terputus. Muzik mungkin berhenti.", "error"); });
  window.addEventListener("online", () => { if (lofiFailed.has(lofiIdx)) lofiStatus("✅ Sambungan kembali. Tekan ▶ untuk cuba lagi.", "ok"); });

  function lofiSetVolume(v) {
    const vol = Math.max(0, Math.min(100, Number(v)));
    lofiAudio.volume = vol / 100;
    $("#lofiVol").value = vol;
    lofiSetRange($("#lofiVol"), vol);
    $("#lofiVolIcon").textContent = vol === 0 ? "🔇" : vol < 50 ? "🔈" : "🔉";
    lofiMusic().vol = vol;
  }

  function lofiToggleFav(i) {
    const m = lofiMusic();
    const at = m.favs.indexOf(i);
    if (at >= 0) m.favs.splice(at, 1); else m.favs.push(i);
    save();
    lofiUpdateUI();
    lofiStatus(at >= 0 ? `💔 “${LOFI_TRACKS[i].title}” dibuang dari kegemaran.` : `❤️ “${LOFI_TRACKS[i].title}” ditambah ke kegemaran.`, at >= 0 ? "" : "ok");
  }

  $("#lofi").addEventListener("click", e => {
    const fav = e.target.closest("[data-fav]");
    if (fav) { lofiToggleFav(Number(fav.dataset.fav)); return; }
    const item = e.target.closest("[data-track]");
    if (item) {
      const i = Number(item.dataset.track);
      if (i === lofiIdx && lofiWanted && !lofiAudio.paused) lofiPause();   // tekan lagu sama = jeda
      else if (i === lofiIdx && lofiAudio.src && !lofiFailed.has(i)) lofiPlay();
      else lofiSelect(i, true);
      return;
    }
    if (e.target.closest("#lofiFav")) { lofiToggleFav(lofiIdx); return; }
    if (e.target.closest("#lofiPlay")) { (lofiWanted && !lofiAudio.paused) ? lofiPause() : lofiPlay(); return; }
    if (e.target.closest("#lofiPrev")) {
      if (lofiAudio.currentTime > 3) { lofiAudio.currentTime = 0; return; }   // ulang dari awal dulu
      lofiSelect(lofiIdx - 1, true); return;
    }
    if (e.target.closest("#lofiNext")) { lofiSelect(lofiNextIndex(), true); return; }
    if (e.target.closest("#lofiShuffle")) {
      const m = lofiMusic(); m.shuffle = !m.shuffle; save(); lofiUpdateUI();
      lofiStatus(m.shuffle ? "🔀 Mod rawak: hidup" : "🔀 Mod rawak: tutup");
      return;
    }
    if (e.target.closest("#lofiRepeat")) {
      const m = lofiMusic();
      m.repeat = { all: "one", one: "off", off: "all" }[m.repeat] || "all";
      save(); lofiUpdateUI();
      lofiStatus({ all: "🔁 Ulang semua lagu", one: "🔂 Ulang lagu ini sahaja", off: "➡️ Tanpa ulang" }[m.repeat]);
    }
  });

  // Bar kedudukan lagu: seret untuk lompat
  // Senarai 20 lagu: tersembunyi secara lalai (kurang scroll), buka dengan ⌄
  $("#lofiListToggle").addEventListener("click", () => {
    const side = $("#lofiSide"), open = side.hidden;
    side.hidden = !open;
    $("#lofiListToggle").setAttribute("aria-expanded", String(open));
    $("#lofi").classList.toggle("list-open", open);
    if (open) {
      const row = $(`#lofiList [data-track="${lofiIdx}"]`), list = $("#lofiList");
      if (row) list.scrollTop = row.offsetTop - list.offsetTop - 40;
    }
  });

  $("#lofiSeek").addEventListener("input", e => {
    lofiSeeking = true;
    const v = Number(e.target.value);
    lofiSetRange(e.target, v / 10);
    $("#lofiCur").textContent = lofiTime((lofiAudio.duration || 0) * v / 1000);
  });
  $("#lofiSeek").addEventListener("change", e => {
    const d = lofiAudio.duration;
    if (d && isFinite(d)) lofiAudio.currentTime = d * Number(e.target.value) / 1000;
    lofiSeeking = false;
    lofiUpdateTime();
  });

  $("#lofiVol").addEventListener("input", e => lofiSetVolume(e.target.value));
  $("#lofiVol").addEventListener("change", save);
  $("#lofiStopOnEnd").addEventListener("change", e => { lofiMusic().stopOnEnd = e.target.checked; save(); });

  if ("mediaSession" in navigator) {   // kawalan dari skrin kunci / fon kepala
    try {
      navigator.mediaSession.setActionHandler("play", lofiPlay);
      navigator.mediaSession.setActionHandler("pause", () => lofiPause());
      navigator.mediaSession.setActionHandler("previoustrack", () => lofiSelect(lofiIdx - 1, true));
      navigator.mediaSession.setActionHandler("nexttrack", () => lofiSelect(lofiNextIndex(), true));
    } catch (e) { /* pelayar lama: abaikan */ }
  }

  // Mula: bina senarai & pulihkan tetapan terakhir (tanpa main automatik)
  lofiBuildList();
  lofiSetVolume(state.music.vol);
  $("#lofiStopOnEnd").checked = state.music.stopOnEnd !== false;
  lofiUpdateTime();
  lofiUpdateUI();

  /* ---------------- TOAST ---------------- */
  let toastId = null;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastId);
    toastId = setTimeout(() => { el.hidden = true; }, 2600);
  }

  /* ---------------- PENDENGAR ACARA (satu pusat, ringan) ---------------- */
  document.addEventListener("click", e => {
    const t = e.target;

    unlockAudio();   // pelayar hanya benarkan bunyi selepas pengguna menekan sesuatu
    if (t.closest("[data-action='test-remind']")) { testReminder(); return; }
    if (t.closest("[data-action='export-ics']")) { exportCalendar(); return; }
    if (t.closest("#remindFocus")) { startFocusFromReminder(); return; }
    if (t.closest("#remindSnooze")) { snoozeReminder(); return; }
    if (t.closest("#remindClose")) { hideReminder(); return; }
    if (t.closest("#remindSound")) {
      state.remind.sound = !state.remind.sound; save(); drawSoundBtn();
      if (state.remind.sound) chime();
      if (view === "settings") renderRemindSettings();
      return;
    }
    if (t.closest("#popOk") || t.id === "badgePop") { nextPop(); return; }
    const cat = t.closest("[data-award-cat]");
    if (cat) { awardCat = cat.dataset.awardCat; renderAwards(summary()); return; }

    const nav = t.closest("[data-nav]");
    if (nav) {
      if (nav.hasAttribute("data-close")) closeProfile();
      go(nav.dataset.nav);
      return;
    }
    if (t.closest("[data-action='open-builder']")) { draft = null; go("builder"); return; }

    // modal
    if (t.id === "profileModal" || t.closest("[data-close]")) { closeProfile(); return; }
    if (t.closest("#profileBtn")) { openProfile(); return; }
    if (t.closest("#subjectBtn")) { openSubjectPanel(); return; }
    if (t.closest("#subjPanelClose")) { closeSubjectPanel(); return; }
    if (t.closest("#editNameBtn")) {
      if ($("#profileNameInput").hidden) startNameEdit(); else stopNameEdit(true);
      return;
    }

    // tugasan
    const row = t.closest("[data-id]");
    if (row && t.closest("[data-toggle]")) { toggleTask(row.dataset.id); return; }
    if (row && t.closest("[data-del]")) { deleteTask(row.dataset.id); return; }
    const f = t.closest("[data-filter]");
    if (f) { filter = f.dataset.filter; renderTasks(); return; }
    if (t.closest("#toggleAdd")) {
      const form = $("#addForm");
      form.hidden = !form.hidden;
      $("#toggleAdd").textContent = form.hidden ? "＋ Tambah Tugasan" : "✕ Tutup Borang";
      if (!form.hidden) {
        fillSubjectSelect($("#taskSubject"), state.subjects[0] || "mat");
        $("#taskDue").value = todayKey();
        $("#taskInput").focus();
      }
      return;
    }

    // kalendar
    const day = t.closest("[data-day]");
    if (day) { selectedDay = day.dataset.day; renderCalendar(summary()); return; }
    if (t.closest("#calAddToggle")) { toggleCalForm(); return; }
    if (t.closest("#calPrev")) { calOffset--; drawMonth(); return; }
    if (t.closest("#calNext")) { calOffset++; drawMonth(); return; }

    // pembina jadual
    const chip = t.closest("[data-day-chip]");
    if (chip && draft) { toggleDraft("days", Number(chip.dataset.dayChip)); return; }
    const sc = t.closest("[data-subj-chip]");
    if (sc && draft) { toggleDraft("subjects", sc.dataset.subjChip); return; }
    const dc = t.closest("[data-dur]");
    if (dc && draft) { draft.dur = Number(dc.dataset.dur); renderBuilder(); return; }
    const planPreset = t.closest("[data-plan-preset]");
    if (planPreset && draft) { applyPreset(planPreset.dataset.planPreset); return; }
    if (t.closest("#saveBtn")) { saveSchedule(); return; }

    // fokus
    const preset = t.closest(".focus__presets .pill");
    if (preset) { setPreset(preset); return; }
    if (t.closest("#startBtn")) { timer.running ? pauseTimer() : startTimer(); return; }
    if (t.closest("#resetBtn")) { resetTimer(); return; }

    // tetapan
    if (t.closest("#resetAllBtn")) {
      if (confirm("Padam semua tugasan, jadual dan statistik? Tindakan ini tidak boleh dibatalkan.")) {
        resetTimer();
        state = freshState();
        save();
        toast("Semua data dipadam.");
        go("home");
      }
    }
  });

  document.addEventListener("change", e => {
    if (e.target.id === "remindOn") { state.remind.on = e.target.checked; save(); toast(state.remind.on ? "Peringatan dihidupkan 🔔" : "Peringatan dimatikan"); if (state.remind.on) checkReminders(); }
    if (e.target.id === "remindSoundOn") { state.remind.sound = e.target.checked; save(); if (state.remind.sound) chime(); }
    if (e.target.id === "remindLead") { state.remind.lead = Number(e.target.value); save(); checkReminders(); }
    if (draft && (e.target.id === "planStart1" || e.target.id === "planStart2")) { draft[e.target.id === "planStart1" ? "start1" : "start2"] = e.target.value; renderPlanPreview(); }
    if (draft && e.target.id === "planUse2") { draft.use2 = e.target.checked; renderPlanPreview(); }
    if (e.target.id === "profileLevel") { setLevel(e.target.value); render(); toast(`Tingkatan ${state.level} disimpan.`); }
  });

  document.addEventListener("input", e => {
    if (draft && (e.target.id === "planStart1" || e.target.id === "planStart2")) {
      draft[e.target.id === "planStart1" ? "start1" : "start2"] = e.target.value;
      renderPlanPreview();
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !$("#badgePop").hidden) { nextPop(); return; }
    if (e.key === "Escape" && !$("#remindBanner").hidden) { hideReminder(); return; }
    if (e.key === "Escape" && !$("#profileModal").hidden) {
      if (!$("#profileNameInput").hidden) stopNameEdit(false);
      else if (!closeSubjectPanel()) closeProfile();
    }
    if (e.key === "Enter" && e.target.id === "profileNameInput") { e.preventDefault(); stopNameEdit(true); }
  });

  $("#addForm").addEventListener("submit", e => {
    e.preventDefault();
    const title = $("#taskInput").value.trim();
    const due = $("#taskDue").value;
    if (!title || !due) return;
    state.tasks.push({ id: uid(), title, subject: $("#taskSubject").value, due, time: null, kind: "manual", done: false, doneOn: null });
    save();
    $("#taskInput").value = "";
    toast("Tugasan ditambah! 📝");
    render();
  });

  /* ---------------- TAMBAH SESI DARI KALENDAR ---------------- */
  function nextHalfHour() {
    const d = new Date(); d.setMinutes(d.getMinutes() < 30 ? 30 : 60, 0, 0);
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
  function toggleCalForm(force) {
    const form = $("#calAddForm");
    form.hidden = force === undefined ? !form.hidden : !force;
    $("#calAddToggle").setAttribute("aria-expanded", String(!form.hidden));
    if (!form.hidden) {
      fillSubjectSelect($("#calAddSubject"), state.subjects[0] || "mat");
      $("#calAddDate").value = selectedDay || todayKey();
      $("#calAddTime").value = state.time && selectedDay !== todayKey() ? state.time : nextHalfHour();
      $("#calAddTitle").value = "";
      $("#calAddTitle").focus();
    }
    renderCalendar(summary());
  }

  $("#calAddForm").addEventListener("submit", e => {
    e.preventDefault();
    const subject = $("#calAddSubject").value;
    const due = $("#calAddDate").value;
    const time = $("#calAddTime").value;
    if (!due || !time) return;
    const sj = subj(subject);
    const what = $("#calAddTitle").value.trim() || "Sesi ulang kaji";
    state.tasks.push({ id: uid(), title: `${sj.name}: ${what}`, subject, due, time, kind: "session", done: false, doneOn: null });
    save();
    const d = parseKey(due);
    const past = due < todayKey() || (due === todayKey() && minutesOf(time) < nowMinutes());
    toast(past
      ? `Sesi ${sj.name} disimpan, tapi waktunya dah lepas, jadi tiada peringatan.`
      : `📅 Sesi ${sj.name} ditambah: ${fmtShort(d)}, ${time}`);
    if (!state.scheduled) { selectedDay = due; calOffset = (d.getFullYear() - new Date().getFullYear()) * 12 + d.getMonth() - new Date().getMonth(); }
    toggleCalForm(false);
    render();
    checkReminders();
  });

  $("#settingsForm").addEventListener("submit", e => {
    e.preventDefault();
    state.name = $("#nameInput").value.trim() || "Pelajar";
    setLevel($("#levelSelect").value);
    toast("Profil disimpan! 👍");
    render();
  });

  // Simpan masa fokus jika tab ditutup semasa pemasa berjalan
  window.addEventListener("pagehide", save);

  /* ======================================================
     AKAUN E-MEL & PENYEGERAKAN MERENTAS PERANTI
     ------------------------------------------------------
     Lapisan 1 – CloudAdapter : bercakap dengan pelayan (Supabase).
                                Antara muka sama boleh diganti (contoh Firebase).
     Lapisan 2 – Sync         : bandingkan updatedAt, tarik/tolak data, elak gelung.
     Lapisan 3 – UI Akaun     : modal Log Masuk / Daftar, cip status di header.
     Konfigurasi dalam config.js (window.STUDYFLOW_CONFIG). Tanpa konfigurasi,
     aplikasi berjalan dalam "mod peranti ini" seperti biasa.
     ====================================================== */
  const CFG = window.STUDYFLOW_CONFIG || {};
  const SUPABASE_CDN = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
  const TABLE = CFG.table || "studyflow_data";

  // ---------- Lapisan 1: penyesuai Supabase ----------
  function supabaseAdapter() {
    let sb = null;
    const listeners = [];
    const ok = Boolean(CFG.supabaseUrl && CFG.supabaseAnonKey);
    return {
      configured: ok,
      async init() {
        if (!ok) return null;
        const mod = await import(SUPABASE_CDN);
        sb = mod.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, {
          auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "studyflow-auth" }
        });
        sb.auth.onAuthStateChange((event, session) => listeners.forEach(fn => fn(event, session ? session.user : null)));
        const { data } = await sb.auth.getSession();
        return data.session ? data.session.user : null;
      },
      onChange(fn) { listeners.push(fn); },
      async signUp(email, password) {
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } });
        if (error) throw error;
        return { user: data.user, needsConfirm: !data.session };
      },
      async signIn(email, password) {
        const { data, error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        return data.user;
      },
      async signOut() { const { error } = await sb.auth.signOut(); if (error) throw error; },
      async resetPassword(email) {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
        if (error) throw error;
      },
      async updatePassword(password) { const { error } = await sb.auth.updateUser({ password }); if (error) throw error; },
      // Dokumen data akaun: { data, updatedAt } atau null jika belum ada
      async fetchDoc() {
        const { data, error } = await sb.from(TABLE).select("data, updated_at").maybeSingle();
        if (error) throw error;
        return data ? { data: data.data, updatedAt: Number(data.updated_at) || 0 } : null;
      },
      // Simpan HANYA jika lebih baharu daripada awan (disemak di pelayan: fungsi sf_save)
      async saveDoc(doc, updatedAt) {
        const { data, error } = await sb.rpc("sf_save", { p_data: doc, p_updated_at: updatedAt });
        if (error) throw error;
        const row = Array.isArray(data) ? data[0] : data;
        return { updatedAt: Number(row && row.updated_at) || updatedAt, applied: Boolean(row && row.applied) };
      }
    };
  }
  // Untuk ujian: window.STUDYFLOW_CLOUD boleh membekalkan penyesuai lain dengan antara muka yang sama
  const cloud = window.STUDYFLOW_CLOUD || supabaseAdapter();

  // ---------- Lapisan 2: penyegerakan ----------
  const SYNC_DEBOUNCE_MS = 5000;     // tunggu sekejap selepas perubahan sebelum hantar
  const SYNC_MIN_GAP_MS = 30000;     // jarak minimum antara hantaran automatik
  const SYNC_FOCUS_GAP_MS = 20000;   // jarak minimum semakan bila kembali ke tab
  const acct = { user: null, status: cloud.configured ? "loading" : "off", lastSync: 0, dirty: false };
  let syncBusy = null, syncAgain = false, pushTimer = null, lastPush = 0, lastFocusSync = 0, applyingRemote = false;
  const metaKey = () => storeKey + ":meta";
  const readMeta = () => { try { return JSON.parse(localStorage.getItem(metaKey()) || "{}"); } catch (e) { return {}; } };
  const writeMeta = m => { try { localStorage.setItem(metaKey(), JSON.stringify(m)); } catch (e) { /* abaikan */ } };

  function setSyncStatus(st) { acct.status = st; renderAccount(); }

  onDirty = () => {
    if (applyingRemote || !acct.user) return;
    acct.dirty = true;
    writeMeta({ ...readMeta(), dirty: true });
    if (acct.status !== "syncing") setSyncStatus("pending");
    clearTimeout(pushTimer);
    const wait = Math.max(SYNC_DEBOUNCE_MS, SYNC_MIN_GAP_MS - (Date.now() - lastPush));
    pushTimer = setTimeout(() => syncNow("auto"), wait);
  };

  // Ganti data di skrin dengan versi lain (dari awan / akaun lain) tanpa mencetuskan hantaran balik
  function replaceState(next, updatedAt, keepReminded = false) {
    applyingRemote = true;
    const keep = state.reminded || {};
    state = Object.assign(freshState(), next);
    if (keepReminded) state.reminded = keep;            // peringatan yang sudah dipaparkan di peranti ini
    if (updatedAt !== undefined) state.updatedAt = updatedAt;
    lastSnap = JSON.stringify(syncable(state));
    try { localStorage.setItem(storeKey, JSON.stringify(state)); } catch (e) { /* abaikan */ }
    applyingRemote = false;
    afterStateReplaced();
  }

  function afterStateReplaced() {
    draft = null;                          // buang draf jadual lama
    topUpPlan();                           // sambung sesi 4 minggu untuk jadual baharu
    if (typeof lofiSetVolume === "function" && state.music) lofiSetVolume(state.music.vol);
    drawTimer();
    const cur = document.querySelector(".view:not([hidden])");
    const view = cur ? cur.dataset.panel : "home";
    go(view === "empty" || view === "home" ? "home" : view);
    checkBadges(true);
    checkReminders();
  }

  async function pushLocal() {
    const res = await cloud.saveDoc(syncable(state), state.updatedAt || Date.now());
    lastPush = Date.now();
    return res;
  }

  // Satu pusingan penyegerakan. Dikunci supaya tiada dua pusingan serentak (elak race / gelung).
  async function syncNow(reason = "manual") {
    if (!acct.user || !cloud.configured) return;
    if (syncBusy) { syncAgain = true; return syncBusy; }
    clearTimeout(pushTimer);
    const uid = acct.user.id;
    syncBusy = (async () => {
      setSyncStatus("syncing");
      try {
        const remote = await cloud.fetchDoc();
        if (!acct.user || acct.user.id !== uid) return;            // log keluar / tukar akaun semasa menunggu
        const localTs = Number(state.updatedAt) || 0;
        if (!remote) {
          await pushLocal();
        } else if (remote.updatedAt > localTs) {
          replaceState(remote.data, remote.updatedAt, true);       // awan lebih baharu → tarik
          if (reason !== "login" && reason !== "start") toast("☁️ Jadual dikemas kini dari peranti lain.");
        } else if (localTs > remote.updatedAt) {
          const r = await pushLocal();                               // tempatan lebih baharu → tolak
          if (!r.applied) {                                          // awan berubah sementara itu → ambil yang terbaharu
            const again = await cloud.fetchDoc();
            if (again && again.updatedAt > (Number(state.updatedAt) || 0)) replaceState(again.data, again.updatedAt, true);
          }
        }
        acct.dirty = false;
        acct.lastError = "";
        acct.lastSync = Date.now();
        writeMeta({ lastSync: acct.lastSync, dirty: false });
        setSyncStatus("synced");
        if (reason === "manual") toast("✅ Terselaras dengan akaun.");
      } catch (err) {
        acct.lastError = String((err && (err.message || err.details || err.hint || err.code)) || err);
        console.warn("[StudyFlow] Gagal menyegerak:", err);
        setSyncStatus(navigator.onLine ? "error" : "offline");
        if (reason === "manual") toast(navigator.onLine ? "⚠️ Gagal menyegerak. Cuba sebentar lagi." : "📡 Tiada internet. Data selamat di peranti ini.");
      }
    })();
    try { await syncBusy; } finally {
      syncBusy = null;
      if (syncAgain) { syncAgain = false; syncNow("again"); }
    }
  }

  // Tukar ke ruang data akaun (data setiap akaun diasingkan)
  async function enterAccount(user, reason) {
    const sameUser = acct.user && acct.user.id === user.id;
    acct.user = user;
    if (!sameUser && storeKey !== userKey(user.id)) {
      save();                                                   // simpan data tetamu dahulu
      const guest = syncable(state);
      const guestHasData = Boolean(state.scheduled || state.tasks.length);
      storeKey = userKey(user.id);
      try { localStorage.setItem(ACTIVE_KEY, user.id); } catch (e) { /* abaikan */ }
      const cached = localStorage.getItem(storeKey);
      if (cached) {
        replaceState(load(), undefined);
      } else {
        let remote = null;
        try { remote = await cloud.fetchDoc(); } catch (e) { /* offline: teruskan */ }
        if (!acct.user || acct.user.id !== user.id) return;
        if (remote) replaceState(remote.data, remote.updatedAt);
        else if (guestHasData) {                                  // akaun baharu: bawa data peranti ini
          replaceState(guest, Date.now());
          try { localStorage.removeItem(STORE_KEY); } catch (e) { /* abaikan */ }   // data kini milik akaun ini sahaja
          toast("📦 Jadual di peranti ini dipindahkan ke akaun kamu.");
        } else replaceState(freshState(), 0);
      }
    }
    acct.lastSync = readMeta().lastSync || 0;
    renderAccount();
    await syncNow(reason);
  }

  // Keluar dari ruang akaun → kembali ke data tetamu peranti ini
  function leaveAccount({ wipe }) {
    const id = acct.user ? acct.user.id : null;
    clearTimeout(pushTimer);
    acct.user = null; acct.dirty = false;
    if (wipe && id) { try { localStorage.removeItem(userKey(id)); localStorage.removeItem(userKey(id) + ":meta"); } catch (e) { /* abaikan */ } }
    try { localStorage.removeItem(ACTIVE_KEY); } catch (e) { /* abaikan */ }
    storeKey = STORE_KEY;
    replaceState(load(), undefined);
    setSyncStatus(cloud.configured ? "guest" : "off");
  }

  async function logout() {
    if (!acct.user) return;
    if (acct.dirty || readMeta().dirty) await syncNow("logout");
    if (acct.dirty || readMeta().dirty) {
      if (!confirm("Ada perubahan yang belum diselaraskan (tiada internet?). Jika log keluar sekarang, perubahan itu akan hilang dari peranti ini. Teruskan?")) return;
    }
    try { await cloud.signOut(); } catch (e) { /* tetap keluar di peranti ini */ }
    leaveAccount({ wipe: true });
    closeAuth();
    toast("👋 Kamu sudah log keluar. Data akaun dibuang dari peranti ini.");
  }

  // ---------- Lapisan 3: UI akaun ----------
  const SYNC_LABEL = {
    off:     ["📱", "Peranti ini", "Disimpan di peranti ini sahaja"],
    loading: ["⏳", "Memuatkan…", "Menyemak akaun…"],
    guest:   ["☁️", "Log Masuk", "Disimpan di peranti ini sahaja"],
    synced:  ["✅", "Terselaras", "Terselaras dengan akaun"],
    pending: ["🕓", "Menunggu", "Perubahan menunggu untuk diselaraskan"],
    syncing: ["🔄", "Menyegerak…", "Sedang menyegerak…"],
    offline: ["📡", "Offline", "Tiada internet: tersimpan di peranti ini"],
    error:   ["⚠️", "Belum selaras", "Gagal menyegerak, akan dicuba semula"]
  };
  const timeAgo = ms => {
    if (!ms) return "Belum pernah diselaraskan";
    const s = Math.round((Date.now() - ms) / 1000);
    return s < 60 ? "Diselaraskan sebentar tadi" : s < 3600 ? `Diselaraskan ${Math.floor(s / 60)} minit lalu` : `Diselaraskan ${new Date(ms).toLocaleString("ms-MY", { hour: "2-digit", minute: "2-digit", day: "numeric", month: "short" })}`;
  };

  function renderAccount() {
    const inAcct = storeKey !== STORE_KEY;              // data akaun dibuka tanpa sambungan
    const st = acct.user ? acct.status : !cloud.configured ? "off" : acct.status === "loading" ? "loading" : inAcct ? "offline" : "guest";
    const [icon, short, long] = SYNC_LABEL[st] || SYNC_LABEL.guest;
    const chip = $("#syncChip");
    if (chip) {
      chip.className = "chip chip--sync is-" + st;
      $("#syncChipIcon").textContent = icon;
      $("#syncChipText").textContent = short;
      chip.title = acct.user ? `${acct.user.email} · ${long}` : long;
    }
    const row = $("#profileAcct");
    if (row) {
      $("#profileAcctIcon").textContent = icon;
      $("#profileAcctMain").textContent = acct.user ? acct.user.email : inAcct ? "Akaun (offline)" : "Belum log masuk";
      $("#profileAcctSub").textContent = acct.user ? long : (cloud.configured ? "Disimpan di peranti ini sahaja" : "Mod peranti ini");
      $("#profileAcctBtn").textContent = acct.user ? "Urus ›" : "Log Masuk ›";
    }
    if (!$("#authModal").hidden) renderAuthModal();
  }

  let authMode = "login";     // login | signup | reset | newpass
  function renderAuthModal() {
    const off = !cloud.configured;
    $("#authOff").hidden = !off;
    $("#authForms").hidden = off || Boolean(acct.user) || authMode === "newpass";
    $("#authNewPass").hidden = off || authMode !== "newpass";
    $("#authAccount").hidden = off || !acct.user || authMode === "newpass";
    if (acct.user) {
      const [icon, , long] = SYNC_LABEL[acct.status] || SYNC_LABEL.synced;
      $("#acctEmail").textContent = acct.user.email;
      $("#acctSyncIcon").textContent = icon;
      $("#acctSyncText").textContent = long;
      $("#acctSyncTime").textContent = acct.status === "error" && acct.lastError
        ? `Sebab: ${acct.lastError}` : timeAgo(acct.lastSync);
      $("#syncNowBtn").disabled = acct.status === "syncing";
    }
    $$("[data-auth-tab]").forEach(b => {
      const on = b.dataset.authTab === (authMode === "reset" ? "login" : authMode);
      b.classList.toggle("is-on", on); b.setAttribute("aria-selected", String(on));
    });
    const signup = authMode === "signup", reset = authMode === "reset";
    $("#authPassWrap").hidden = reset;
    $("#authPass2Wrap").hidden = !signup;
    $("#authPass").autocomplete = signup ? "new-password" : "current-password";
    $("#authSubmit").textContent = signup ? "✨ Daftar Akaun" : reset ? "📧 Hantar Pautan Set Semula" : "🔑 Log Masuk";
    $("#authForgot").textContent = reset ? "‹ Kembali ke Log Masuk" : "Lupa kata laluan?";
    $("#authForgot").hidden = signup;
    $("#authHint").textContent = signup ? "Kata laluan sekurang-kurangnya 8 aksara." : reset ? "Kami akan hantar pautan untuk tetapkan kata laluan baharu." : "";
  }

  function authMsg(text, kind = "error") {
    const el = $("#authMsg");
    el.hidden = !text; el.textContent = text || "";
    el.className = "auth-msg is-" + kind;
  }
  function friendlyAuthError(err) {
    const m = String((err && (err.message || err.error_description)) || err || "").toLowerCase();
    if (!navigator.onLine || m.includes("fetch") || m.includes("network")) return "📡 Tiada sambungan internet. Cuba lagi bila online.";
    if (m.includes("invalid login")) return "E-mel atau kata laluan salah. Cuba lagi.";
    if (m.includes("already registered") || m.includes("already been registered")) return "E-mel ini sudah didaftarkan. Cuba Log Masuk.";
    if (m.includes("not confirmed")) return "E-mel belum disahkan. Semak peti masuk (dan folder spam) untuk pautan pengesahan.";
    if (m.includes("rate") || m.includes("too many")) return "Terlalu banyak cubaan. Tunggu sebentar, kemudian cuba lagi.";
    if (m.includes("password")) return "Kata laluan tidak diterima. Guna sekurang-kurangnya 8 aksara.";
    return "Maaf, ada masalah. Cuba lagi sebentar.";
  }
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function openAuth(mode) {
    if (mode) authMode = mode;
    authMsg("");
    $("#authModal").hidden = false;
    document.body.classList.add("modal-open");
    renderAuthModal();
    const f = acct.user ? $("#syncNowBtn") : (cloud.configured ? $("#authEmail") : $("#authOffOk"));
    if (f) setTimeout(() => f.focus(), 30);
  }
  function closeAuth() {
    $("#authModal").hidden = true;
    if ($("#profileModal").hidden) document.body.classList.remove("modal-open");
    $("#authPass").value = ""; $("#authPass2").value = ""; $("#newPass").value = "";   // jangan simpan kata laluan
    if (authMode === "newpass") authMode = "login";
  }

  let authBusy = false;
  $("#authForm").addEventListener("submit", async e => {
    e.preventDefault();
    if (authBusy) return;
    const email = $("#authEmail").value.trim().toLowerCase();
    const pass = $("#authPass").value;
    if (!EMAIL_RE.test(email)) { authMsg("Masukkan e-mel yang sah, contoh nama@gmail.com."); $("#authEmail").focus(); return; }
    if (authMode !== "reset") {
      if (pass.length < 8) { authMsg("Kata laluan mesti sekurang-kurangnya 8 aksara."); $("#authPass").focus(); return; }
      if (authMode === "signup" && pass !== $("#authPass2").value) { authMsg("Kata laluan tidak sama. Taip semula."); $("#authPass2").focus(); return; }
    }
    authBusy = true; $("#authSubmit").disabled = true; authMsg("⏳ Sebentar…", "info");
    try {
      if (authMode === "signup") {
        const r = await cloud.signUp(email, pass);
        if (r.needsConfirm) { authMsg("📧 Akaun dicipta! Semak e-mel kamu dan tekan pautan pengesahan, kemudian Log Masuk di sini.", "ok"); authMode = "login"; renderAuthModal(); }
        else { authMsg(""); }
      } else if (authMode === "reset") {
        await cloud.resetPassword(email);
        authMsg("📧 Jika e-mel ini berdaftar, pautan set semula telah dihantar. Semak peti masuk kamu.", "ok");
      } else {
        await cloud.signIn(email, pass);
        authMsg("");
      }
    } catch (err) { authMsg(friendlyAuthError(err)); }
    finally { authBusy = false; $("#authSubmit").disabled = false; $("#authPass").value = ""; $("#authPass2").value = ""; }
  });

  $("#authNewPass").addEventListener("submit", async e => {
    e.preventDefault();
    const p = $("#newPass").value;
    if (p.length < 8) { authMsg("Kata laluan mesti sekurang-kurangnya 8 aksara."); return; }
    try { await cloud.updatePassword(p); authMode = "login"; toast("🔑 Kata laluan baharu disimpan."); closeAuth(); }
    catch (err) { authMsg(friendlyAuthError(err)); }
    finally { $("#newPass").value = ""; }
  });

  $("#authModal").addEventListener("click", e => {
    const t = e.target;
    if (t.id === "authModal" || t.closest("[data-auth-close]")) { closeAuth(); return; }
    const tab = t.closest("[data-auth-tab]");
    if (tab) { authMode = tab.dataset.authTab; authMsg(""); renderAuthModal(); return; }
    if (t.closest("#authForgot")) { authMode = authMode === "reset" ? "login" : "reset"; authMsg(""); renderAuthModal(); return; }
    if (t.closest("#authEye")) {
      const show = $("#authPass").type === "password";
      $("#authPass").type = $("#authPass2").type = show ? "text" : "password";
      $("#authEye").setAttribute("aria-label", show ? "Sembunyi kata laluan" : "Tunjuk kata laluan");
      $("#authEye").textContent = show ? "🙈" : "👁️";
      return;
    }
    if (t.closest("#syncNowBtn")) { syncNow("manual"); return; }
    if (t.closest("#logoutBtn")) { logout(); return; }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#authModal").hidden) closeAuth(); });
  $("#syncChip").addEventListener("click", () => openAuth());
  $("#profileAcctBtn").addEventListener("click", () => openAuth());

  // Penyegerakan automatik: bila kembali ke tab, bila online semula, dan setiap 2 minit
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (acct.user && acct.dirty) syncNow("hide");                  // cuba hantar sebelum tab ditutup
      return;
    }
    if (acct.user && Date.now() - lastFocusSync > SYNC_FOCUS_GAP_MS) { lastFocusSync = Date.now(); syncNow("focus"); }
    renderAccount();
  });
  window.addEventListener("online", () => {
    if (acct.user) syncNow("online");
    else if (cloud.configured && !acctReady) startAccount();          // cuba sambung semula ke pelayan
  });
  window.addEventListener("offline", () => { if (acct.user) setSyncStatus("offline"); });
  setInterval(() => { if (acct.user && !document.hidden) syncNow("interval"); else renderAccount(); }, 120000);

  // Mula: pulihkan sesi (jika ada) tanpa menyekat aplikasi
  let acctReady = false, acctListening = false;
  async function startAccount() {
    renderAccount();
    if (!cloud.configured) return;
    if (!acctListening) { acctListening = true; cloud.onChange((event, user) => {
      if (event === "PASSWORD_RECOVERY") { openAuth("newpass"); return; }
      if (event === "SIGNED_IN" && user && (!acct.user || acct.user.id !== user.id)) {
        enterAccount(user, "login").then(() => {
          if (!$("#authModal").hidden && authMode !== "newpass") { closeAuth(); toast(`👋 Selamat datang, ${user.email}!`); }
        });
      }
      if (event === "SIGNED_OUT" && acct.user) leaveAccount({ wipe: false });
    }); }
    try {
      const user = await cloud.init();
      acctReady = true;
      if (user) await enterAccount(user, "start");
      else if (storeKey !== STORE_KEY) leaveAccount({ wipe: false });   // sesi tamat: kembali ke data tetamu
      else setSyncStatus("guest");
    } catch (err) {
      // tiada internet / CDN gagal: kekal guna data di peranti ini
      setSyncStatus(storeKey !== STORE_KEY ? "offline" : "guest");
    }
  }

  /* ---------------- MULA ---------------- */
  drawTimer();
  const hadOldSchedule = state.scheduled && !Array.isArray(state.plan);
  topUpPlan();         // tukar jadual lama ke format baharu & sambung jadual 4 minggu ke hadapan
  go("home");
  if (hadOldSchedule) toast("🗓️ Jadual kamu dikemas kini: maksimum 2 slot sehari, tiada lagi pertindihan. Semak di Jadual Pintar.");
  checkBadges(true);   // selaraskan lencana tanpa pop-up semasa buka aplikasi
  startAccount();      // akaun e-mel & penyegerakan (tidak menyekat aplikasi)

  // Peringatan: semak segera, kemudian setiap 20 saat, dan bila kembali ke tab
  checkReminders();
  setInterval(checkReminders, REMIND_EVERY_MS);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) checkReminders(); });
})();
