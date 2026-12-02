/* =========================================================
   StudyFlow: Pemain Lo-Fi (tambahan berasingan)
   - Semua kod dalam satu fungsi: TIADA pembolehubah global,
     jadi tidak bertembung dengan script.js sedia ada.
   - Hanya menyentuh elemen ber-id "lofi*" dan kelas "lofi*".
   - Isi `src` pada trek untuk guna fail .mp3 sendiri
     (kosong = bunyi lo-fi dijana dalam-app).
   ========================================================= */
(function () {
  "use strict";

  /* =========================================================
     1. SENARAI TREK
     - src  : pautan fail audio anda (contoh "coffee.mp3" selepas dimuat naik
              ke CodePen Files, atau URL penuh). Kosong = guna bunyi lo-fi
              yang dijana dalam-app (tiada fail diperlukan).
     - sound: tetapan bunyi jana dalam-app (nota MIDI, tempo, hingar latar)
     ========================================================= */
  const TRACKS = [
    {
      id: "coffee", icon: "☕", title: "Coffee Shop Beats", mood: "Hangat dan santai",
      src: "",
      sound: {
        bpm: 76, wave: "triangle", cutoff: 1400, drums: true, noise: "vinyl", noiseLevel: 0.5, melody: 0.45,
        chords: [[53, 57, 60, 64], [50, 57, 60, 65], [55, 58, 62, 65], [48, 55, 58, 64]],
        scale: [65, 67, 69, 72, 74, 77],
      },
    },
    {
      id: "rain", icon: "🌧️", title: "Rainy Night Lo-Fi", mood: "Hujan malam yang tenang",
      src: "",
      sound: {
        bpm: 64, wave: "sine", cutoff: 1100, drums: false, noise: "rain", noiseLevel: 1, melody: 0.3,
        chords: [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 59, 64], [52, 55, 59, 62]],
        scale: [69, 72, 74, 76, 79],
      },
    },
    {
      id: "focus", icon: "🎧", title: "Deep Focus Chill", mood: "Fokus mendalam, perlahan",
      src: "",
      sound: {
        bpm: 56, wave: "sine", cutoff: 900, drums: false, noise: "air", noiseLevel: 0.6, melody: 0.1,
        chords: [[50, 57, 61, 64], [47, 54, 57, 62], [43, 50, 54, 59], [45, 52, 57, 61]],
        scale: [74, 76, 78, 81],
      },
    },
  ];

  /* =========================================================
     2. RUJUKAN DOM
     ========================================================= */
  const $ = (id) => document.getElementById(id);
  const els = {
    player: $("lofi"), audio: $("lofiAudio"), tracks: $("lofiTracks"),
    title: $("lofiTitle"), mood: $("lofiMood"), status: $("lofiStatus"), source: $("lofiNote"),
    play: $("lofiPlay"), prev: $("lofiPrev"), next: $("lofiNext"), volume: $("lofiVolume"),
  };

  /* =========================================================
     3. ENJIN BUNYI DALAM-APP (Web Audio, tiada fail audio)
     ========================================================= */
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  class LofiSynth {
    constructor() { this.ctx = null; this.master = null; this.session = null; this.volume = 0.6; }

    async init() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.volume;
        this.master.connect(this.ctx.destination);
        this.white = this.makeBuffer((i, n) => Math.random() * 2 - 1, 2);
        this.crackle = this.makeBuffer(() => (Math.random() < 0.0007 ? (Math.random() * 2 - 1) : 0), 4);
      }
      await this.ctx.resume();
    }

    makeBuffer(fn, seconds) {
      const n = Math.floor(this.ctx.sampleRate * seconds);
      const buf = this.ctx.createBuffer(1, n, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < n; i++) data[i] = fn(i, n);
      return buf;
    }

    setVolume(v) {
      this.volume = v;
      if (this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
    }

    async start(sound) {
      await this.init();
      this.stop();
      const ctx = this.ctx;
      const bus = ctx.createGain();
      bus.gain.setValueAtTime(0, ctx.currentTime);
      bus.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.8);   // fade in
      bus.connect(this.master);

      const session = { bus, sources: [], timer: null, step: 0, next: ctx.currentTime + 0.1, sound };
      this.session = session;
      this.startNoise(session);
      session.timer = setInterval(() => this.schedule(session), 100);
      this.schedule(session);
    }

    stop() {
      const s = this.session;
      if (!s) return;
      this.session = null;
      clearInterval(s.timer);
      s.bus.gain.setTargetAtTime(0, this.ctx.currentTime, 0.12);    // fade out
      setTimeout(() => {
        s.sources.forEach((src) => { try { src.stop(); } catch (e) { /* sudah berhenti */ } });
        s.bus.disconnect();
      }, 700);
    }

    /* ---- hingar latar: hujan / bunyi vinil / udara ---- */
    startNoise(s) {
      const { noise, noiseLevel } = s.sound;
      const ctx = this.ctx;
      const src = ctx.createBufferSource();
      src.loop = true;
      const gain = ctx.createGain();
      const filters = [];

      if (noise === "rain") {
        src.buffer = this.white;
        filters.push(this.filter("highpass", 900), this.filter("lowpass", 7000));
        gain.gain.value = 0.1 * noiseLevel;
      } else if (noise === "vinyl") {
        src.buffer = this.crackle;
        filters.push(this.filter("lowpass", 3500));
        gain.gain.value = 0.6 * noiseLevel;
      } else {
        src.buffer = this.white;
        filters.push(this.filter("lowpass", 500));
        gain.gain.value = 0.05 * noiseLevel;
      }
      [src, ...filters, gain, s.bus].reduce((a, b) => a.connect(b) && b);
      src.start();
      s.sources.push(src);
    }

    filter(type, freq) {
      const f = this.ctx.createBiquadFilter();
      f.type = type; f.frequency.value = freq;
      return f;
    }

    /* ---- penjadual: satu kord setiap palang (4 rentak) ---- */
    schedule(s) {
      const beat = 60 / s.sound.bpm;
      const bar = beat * 4;
      while (s.next < this.ctx.currentTime + 0.6) {
        const chord = s.sound.chords[s.step % s.sound.chords.length];
        this.playChord(s, chord, s.next, bar);
        for (let b = 0; b < 4; b++) {
          const t = s.next + b * beat;
          if (s.sound.drums) this.playDrums(s, t, b);
          if (Math.random() < s.sound.melody) this.playPluck(s, t, beat);
        }
        s.step++;
        s.next += bar;
      }
    }

    tone(s, type, freq, t, attack, length, peak, cutoff) {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      const lp = this.filter("lowpass", cutoff);
      osc.type = type; osc.frequency.value = freq;
      osc.detune.value = (Math.random() - 0.5) * 14;               // goyang pita
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(peak, t + attack);
      env.gain.exponentialRampToValueAtTime(0.0001, t + length);
      osc.connect(lp); lp.connect(env); env.connect(s.bus);
      osc.start(t); osc.stop(t + length + 0.1);
    }

    playChord(s, chord, t, bar) {
      chord.forEach((m) => this.tone(s, s.sound.wave, mtof(m), t, 0.35, bar + 0.4, 0.07, s.sound.cutoff));
      this.tone(s, "sine", mtof(chord[0] - 12), t, 0.05, bar, 0.16, 300);   // bes
    }

    playPluck(s, t, beat) {
      const sc = s.sound.scale;
      const note = sc[Math.floor(Math.random() * sc.length)];
      this.tone(s, "triangle", mtof(note), t, 0.01, beat * 1.6, 0.05, 2200);
    }

    playDrums(s, t, b) {
      const ctx = this.ctx;
      if (b === 0 || b === 2) {                                    // dram bes
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.setValueAtTime(120, t);
        o.frequency.exponentialRampToValueAtTime(45, t + 0.15);
        g.gain.setValueAtTime(0.35, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
        o.connect(g); g.connect(s.bus); o.start(t); o.stop(t + 0.3);
      }
      const n = ctx.createBufferSource(), hp = this.filter("highpass", b % 2 ? 1800 : 7000), g2 = ctx.createGain();
      n.buffer = this.white;
      g2.gain.setValueAtTime(b % 2 ? 0.09 : 0.03, t);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + (b % 2 ? 0.14 : 0.05));
      n.connect(hp); hp.connect(g2); g2.connect(s.bus); n.start(t); n.stop(t + 0.2);
    }
  }

  /* =========================================================
     4. PEMAIN (logik utama)
     ========================================================= */
  const synth = new LofiSynth();

  const player = {
    index: 0,
    playing: false,
    usingSynth: false,
    token: 0,                                   // elak lumba bila tukar trek laju-laju

    get track() { return TRACKS[this.index]; },

    async play() {
      const myToken = ++this.token;
      this.playing = true;
      ui.render();
      const t = this.track;

      if (t.src) {
        synth.stop();
        try {
          if (!els.audio.src.endsWith(t.src)) els.audio.src = t.src;
          els.audio.loop = true;                // ulang automatik
          await els.audio.play();
          this.usingSynth = false;
        } catch (err) {
          if (myToken !== this.token) return;
          await this.useSynth(t, true);         // fail gagal dimuat: guna bunyi dalam-app
        }
      } else {
        els.audio.pause();
        await this.useSynth(t, false);
      }
      if (myToken === this.token) ui.render();
    },

    async useSynth(t, failed) {
      this.usingSynth = true;
      this.failed = failed;
      try { await synth.start(t.sound); }
      catch (err) { this.playing = false; ui.say("Pelayar menyekat bunyi. Tekan Main sekali lagi."); }
    },

    pause() {
      this.token++;
      this.playing = false;
      els.audio.pause();
      synth.stop();
      ui.render();
    },

    toggle() { this.playing ? this.pause() : this.play(); },

    select(i) {
      this.index = (i + TRACKS.length) % TRACKS.length;
      this.failed = false;
      if (this.playing) this.play(); else ui.render();
    },
  };

  /* =========================================================
     5. PAPARAN (UI)
     ========================================================= */
  const ui = {
    init() {
      // Butang pilihan trek (dijana daripada TRACKS)
      els.tracks.replaceChildren(
        ...TRACKS.map((t, i) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "lofi__track";
          btn.innerHTML = '<span class="lofi__track-icon"></span><span class="lofi__track-name"></span>';
          btn.firstChild.textContent = t.icon;
          btn.lastChild.append(t.title);
          const small = document.createElement("small");
          small.textContent = t.mood;
          btn.lastChild.append(small);
          btn.addEventListener("click", () => player.select(i));
          return btn;
        })
      );
      els.play.addEventListener("click", () => player.toggle());
      els.prev.addEventListener("click", () => player.select(player.index - 1));
      els.next.addEventListener("click", () => player.select(player.index + 1));
      els.volume.addEventListener("input", () => this.setVolume());
      // Jika fail audio gagal dimuat semasa dimainkan, beralih ke bunyi dalam-app
      els.audio.addEventListener("error", () => { if (player.playing && player.track.src) player.useSynth(player.track, true).then(() => ui.render()); });
      this.setVolume();
      this.render();
    },

    setVolume() {
      const v = Number(els.volume.value) / 100;
      els.audio.volume = v;
      synth.setVolume(v);
    },

    say(text) { els.status.textContent = text; },

    render() {
      const t = player.track;
      els.player.dataset.mood = t.id;
      els.player.classList.toggle("is-playing", player.playing);
      els.title.textContent = t.title;
      els.mood.textContent = t.mood;
      els.status.textContent = player.playing ? "Sedang dimainkan" : "Dijeda";
      els.play.setAttribute("aria-label", player.playing ? "Henti sebentar" : "Main");
      $$tracks().forEach((b, i) => b.setAttribute("aria-pressed", String(i === player.index)));

      if (!player.playing) els.source.textContent = "";
      else if (player.usingSynth && player.failed) els.source.textContent = "Fail audio tak dapat dimuat. Guna bunyi dalam-app.";
      else if (player.usingSynth) els.source.textContent = "Bunyi lo-fi dijana dalam-app (tiada fail audio).";
      else els.source.textContent = "Memainkan fail audio (ulang automatik).";
    },
  };

  function $$tracks() { return [...els.tracks.children]; }

  /* =========================================================
     6. MULA
     ========================================================= */

  function start() {
    if (!document.getElementById("lofi")) return;   // kad tiada: jangan buat apa-apa
    ui.init();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
