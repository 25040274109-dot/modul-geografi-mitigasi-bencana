window.APP_PAGES = window.APP_PAGES || {};

(function () {
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderHome(container) {
    var meta = window.APP_DATA.moduleMeta;
    var units = window.APP_DATA.units;
    var state = window.APP_STORAGE.getState();
    var completed = state.completedSubmaterials || [];
    var resumeRoute = "#/materi/" + (state.lastSubmaterial || "u1-1");

    var unitCardsHtml = units
      .map(function (u) {
        var doneCount = u.submaterials.filter(function (s) {
          return completed.indexOf(s.id) !== -1;
        }).length;
        var total = u.submaterials.length;
        return (
          '<a href="#/materi/' + u.submaterials[0].id + '" class="unit-card" style="--unit-accent:' + u.accent + '">' +
          '<div>' +
          '<span class="unit-card-num">Unit ' + u.number + ' • ' + total + ' Submateri</span>' +
          '<h3>' + esc(u.title) + '</h3>' +
          '<p>' + esc(u.description) + '</p>' +
          '</div>' +
          '<div class="unit-card-footer">' +
          '<span>Selesai: ' + doneCount + '/' + total + '</span>' +
          '<span style="color:' + u.accent + '">Buka Unit &rarr;</span>' +
          '</div>' +
          '</a>'
        );
      })
      .join("");

    var teamCardsHtml = meta.teamMembers
      .map(function (m) {
        return (
          '<div class="card" style="padding:14px 16px">' +
          '<span class="badge-sky">Anggota ' + m.no + '</span>' +
          '<div style="font-weight:700;color:#0B1F3A;margin-top:6px">' + esc(m.name) + '</div>' +
          '<div style="font-size:0.84rem;color:#475569;margin-top:2px">NIM ' + esc(m.nim) + '</div>' +
          '</div>'
        );
      })
      .join("");

    container.innerHTML =
      '<section class="hero-banner">' +
      '<div class="hero-inner">' +
      '<div>' +
      '<div class="hero-meta-row">' +
      '<span class="badge-amber">Geografi • Kelas XI • Fase F</span>' +
      '<span class="badge-sky">Kurikulum Merdeka</span>' +
      '<span class="badge-navy">Pendidikan Geografi UNESA</span>' +
      '</div>' +
      '<h1 class="hero-title">' + esc(meta.title) + '</h1>' +
      '<p class="hero-subtitle">' + esc(meta.subtitle) + '</p>' +
      '<p class="hero-desc">Indonesia berada di pertemuan tiga lempeng tektonik besar serta beriklim tropis bermuson yang kaya sumber daya sekaligus menyimpan potensi bencana geologi dan hidrometeorologi. Pelajari cara mengenali bahaya, menghitung risiko, dan membangun kesiapsiagaan secara mandiri.</p>' +
      '<div class="hero-actions">' +
      '<a href="' + resumeRoute + '" class="btn btn-primary">' + (completed.length > 0 ? "Lanjutkan Belajar" : "Mulai Belajar") + ' &rarr;</a>' +
      '<a href="#/materi" class="btn btn-ghost-light">Lihat Materi</a>' +
      '<a href="#/petunjuk" class="btn btn-ghost-light">Petunjuk Penggunaan</a>' +
      '</div>' +
      '<div class="hero-stats">' +
      '<div class="hero-stat-item"><strong>4 Unit</strong><span>20 Submateri Lengkap</span></div>' +
      '<div class="hero-stat-item"><strong>4 Aktivitas</strong><span>Latihan &amp; Kalkulator Risiko</span></div>' +
      '<div class="hero-stat-item"><strong>Tes Sumatif</strong><span>10 PG + 3 Analisis Kasus</span></div>' +
      '</div>' +
      '</div>' +
      '<div class="hero-visual-card">' + window.APP_DIAGRAMS.heroIllustration() + '</div>' +
      '</div>' +
      '</section>' +

      '<div class="container">' +
      /* Info Modul */
      '<section class="section-block" style="margin-top:4px">' +
      '<div class="grid-5">' +
      '<div class="info-chip-card"><div class="info-chip-label">Mata Pelajaran</div><div class="info-chip-value">Geografi</div></div>' +
      '<div class="info-chip-card"><div class="info-chip-label">Jenjang</div><div class="info-chip-value">SMA/MA Sederajat</div></div>' +
      '<div class="info-chip-card"><div class="info-chip-label">Kelas</div><div class="info-chip-value">XI</div></div>' +
      '<div class="info-chip-card"><div class="info-chip-label">Fase</div><div class="info-chip-value">Fase F</div></div>' +
      '<div class="info-chip-card"><div class="info-chip-label">Kurikulum</div><div class="info-chip-value">Kurikulum Merdeka</div></div>' +
      '</div>' +
      '</section>' +

      /* 4 Unit Pembelajaran */
      '<section class="section-block">' +
      '<div class="section-header">' +
      '<div class="section-kicker">Struktur Modul</div>' +
      '<h2 class="section-title">Empat Unit Pembelajaran Utama</h2>' +
      '<p class="section-lead">Klik salah satu unit di bawah ini untuk langsung mempelajari uraian materi lengkap, definisi konsep, infografis, contoh di Indonesia, serta pertanyaan refleksi.</p>' +
      '</div>' +
      '<div class="grid-4">' + unitCardsHtml + '</div>' +
      '</section>' +

      /* Pengantar Geologi & Hidrometeorologi */
      '<section class="section-block">' +
      '<div class="card" style="background:linear-gradient(135deg,#FFFFFF 0%,#F0F8FF 100%)">' +
      '<div class="section-kicker">Pengantar Modul</div>' +
      '<h2 class="section-title">Mengapa Mitigasi dan Kesiapsiagaan Penting Dipelajari?</h2>' +
      '<div class="grid-2">' +
      '<div>' +
      '<p>Indonesia terletak di pertemuan tiga lempeng tektonik besar—<strong>Lempeng Indo-Australia, Lempeng Eurasia, dan Lempeng Pasifik</strong>—serta berada di jalur <strong>Cincin Api Pasifik</strong> yang memiliki aktivitas geologi tinggi. Badan Geologi mencatat terdapat <strong>127 gunung api aktif</strong> di Indonesia yang berpotensi memicu erupsi, di samping ancaman gempa bumi dan tsunami.</p>' +
      '<p>Selain ancaman geologi, iklim tropis dengan curah hujan tinggi, bentang alam beragam, serta pergantian angin muson membuat wilayah Indonesia menghadapi ancaman <strong>bencana hidrometeorologi</strong>. Sepanjang tahun 2025, BNPB mencatat sebanyak <strong>3.176 kejadian bencana alam</strong> di Indonesia, dan sekitar <strong>99 persen</strong> di antaranya berupa bencana hidrometeorologi seperti banjir, tanah longsor, dan cuaca ekstrem.</p>' +
      '</div>' +
      '<div>' +
      '<div class="callout callout-amber" style="margin-top:0">' +
      '<div class="callout-title">Pesan Kunci Pembelajaran</div>' +
      '<p style="margin-bottom:8px">Meskipun peristiwa alam tidak selalu dapat dicegah, <strong>risiko dan dampaknya dapat dikurangi secara nyata</strong>. Caranya adalah dengan mengenali jenis bahaya di sekitar kita, memahami siapa dan apa yang rentan, serta meningkatkan kapasitas diri dan masyarakat sebelum bencana terjadi.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' +
      '<a href="#/tujuan" class="btn btn-sm btn-navy">Capaian Pembelajaran</a>' +
      '<a href="#/peta-konsep" class="btn btn-sm btn-secondary">Lihat Peta Konsep</a>' +
      '<a href="#/sumber-digital" class="btn btn-sm btn-sky">Akses InaRISK &amp; BMKG</a>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>' +

      /* Tim Penyusun */
      '<section class="section-block">' +
      '<div class="section-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px">' +
      '<div>' +
      '<div class="section-kicker">Identitas Akademik</div>' +
      '<h2 class="section-title" style="margin-bottom:2px">Tim Penyusun Bahan Ajar</h2>' +
      '<p class="section-lead" style="margin:0">Program Studi Pendidikan Geografi, Universitas Negeri Surabaya • Mata Kuliah Pengembangan Bahan Ajar (2026)</p>' +
      '</div>' +
      '<a href="#/tentang" class="btn btn-secondary btn-sm">Lihat Detail Modul &rarr;</a>' +
      '</div>' +
      '<div class="grid-4">' + teamCardsHtml + '</div>' +
      '</section>' +
      '</div>';
  }

  function renderGuide(container) {
    var guide = window.APP_DATA.moduleMeta.usageGuide;
    container.innerHTML =
      '<div class="container">' +
      '<div class="page-hero-card">' +
      '<span class="badge-amber">Navigasi 2 • Panduan Mandiri</span>' +
      '<h1>Petunjuk Penggunaan Website</h1>' +
      '<p>Ikuti panduan ringkas berikut agar kamu dapat belajar secara runtut, memanfaatkan sumber belajar resmi, mengerjakan aktivitas interaktif, serta mengevaluasi hasil belajarmu.</p>' +
      '</div>' +

      '<div class="grid-2">' +
      guide.map(function (g) {
        return (
          '<div class="card card-interactive">' +
          '<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">' +
          '<span class="badge-navy">Langkah ' + g.step + '</span>' +
          '<h3 style="margin:0;font-size:1.05rem">' + esc(g.title) + '</h3>' +
          '</div>' +
          '<p style="margin:0;color:#334155">' + esc(g.desc) + '</p>' +
          '</div>'
        );
      }).join("") +
      '</div>' +

      '<div class="callout callout-navy" style="margin-top:24px">' +
      '<div class="callout-title">Cara Menggunakan Kode QR (Pada Versi Modul Cetak/PDF)</div>' +
      '<p style="margin-bottom:10px">Jika kamu membuka modul versi cetak atau PDF halaman 3, arahkan kamera ponsel atau aplikasi pemindai QR ke kode QR yang tersedia lalu ketuk tautan yang muncul. Pada website interaktif ini, seluruh tautan resmi (InaRISK, MAGMA Indonesia, BMKG, dan Portal Data Bencana BNPB) telah tersedia langsung sebagai tombol aktif di halaman <a href="#/sumber-digital">Sumber Belajar Digital</a>.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px">' +
      '<a href="#/tujuan" class="btn btn-navy btn-sm">Lanjut ke Tujuan Pembelajaran</a>' +
      '<a href="#/peta-konsep" class="btn btn-secondary btn-sm">Lihat Peta Konsep</a>' +
      '<a href="#/materi" class="btn btn-primary btn-sm">Mulai Pelajari Unit 1</a>' +
      '</div>' +
      '</div>' +
      '</div>';
  }

  function renderObjectives(container) {
    var meta = window.APP_DATA.moduleMeta;
    container.innerHTML =
      '<div class="container">' +
      '<div class="page-hero-card">' +
      '<span class="badge-amber">Navigasi 3 • Kurikulum Merdeka Fase F</span>' +
      '<h1>Tujuan &amp; Capaian Pembelajaran</h1>' +
      '<p>Rumusan Capaian Pembelajaran (CP), Sub Capaian Pembelajaran, serta relevansi materi mitigasi bencana alam bagi peserta didik Geografi Kelas XI.</p>' +
      '</div>' +

      '<div class="card" style="border-left:5px solid #0284C7;margin-bottom:20px">' +
      '<span class="badge-sky">Capaian Pembelajaran (CP) Geografi Fase F</span>' +
      '<h2 style="margin:10px 0 8px;font-size:1.2rem">Elemen Pemahaman Konsep &amp; Keterampilan Proses</h2>' +
      '<p style="margin:0;font-size:0.98rem">' + esc(meta.capaianPembelajaran) + '</p>' +
      '</div>' +

      '<div class="section-header">' +
      '<div class="section-kicker">Target Kompetensi</div>' +
      '<h2 class="section-title">Sub Capaian Pembelajaran</h2>' +
      '<p class="section-lead">Setelah mempelajari seluruh empat unit modul ini, peserta didik diharapkan mampu:</p>' +
      '</div>' +

      '<div class="grid-2">' +
      meta.subCapaian.map(function (item, idx) {
        return (
          '<div class="card">' +
          '<div style="display:flex;gap:12px;align-items:flex-start">' +
          '<span class="badge-amber" style="font-size:0.9rem;padding:6px 12px">' + (idx + 1) + '</span>' +
          '<div>' +
          '<div style="font-size:0.78rem;font-weight:700;color:#0369A1;text-transform:uppercase">Unit ' + (idx + 1) + '</div>' +
          '<p style="margin:4px 0 0;font-weight:600;color:#0B1F3A">' + esc(item) + '</p>' +
          '</div>' +
          '</div>' +
          '</div>'
        );
      }).join("") +
      '</div>' +

      '<div class="section-block">' +
      '<div class="section-header">' +
      '<div class="section-kicker">Konteks Kehidupan Sehari-hari</div>' +
      '<h2 class="section-title">Relevansi Pembelajaran</h2>' +
      '</div>' +
      '<div class="grid-2">' +
      meta.relevance.map(function (r) {
        return (
          '<div class="card" style="border-top:3px solid #059669">' +
          '<h3 style="font-size:1.02rem;margin-bottom:6px">' + esc(r.title) + '</h3>' +
          '<p style="margin:0;color:#475569;font-size:0.92rem">' + esc(r.desc) + '</p>' +
          '</div>'
        );
      }).join("") +
      '</div>' +
      '</div>' +
      '</div>';
  }

  function renderConceptMap(container) {
    container.innerHTML =
      '<div class="container">' +
      '<div class="page-hero-card">' +
      '<span class="badge-amber">Navigasi 4 • Struktur Pengetahuan</span>' +
      '<h1>Peta Konsep Materi</h1>' +
      '<p>Visualisasi keterkaitan antara empat unit pembelajaran dalam modul Mitigasi Bencana Alam di Indonesia. Klik kotak Unit pada diagram untuk langsung membuka materinya.</p>' +
      '</div>' +

      '<div class="figure-box">' +
      window.APP_DIAGRAMS.petaKonsep(true) +
      '<p class="figure-caption">Gambar 1 &amp; 2. Peta Konsep Materi Mitigasi Bencana Alam di Indonesia (Sumber: tim penyusun). Klik salah satu kotak Unit untuk membuka materi.</p>' +
      '</div>' +

      '<div class="callout callout-sky" style="margin-top:20px">' +
      '<div class="callout-title">Alur Berpikir Geografis Modul</div>' +
      '<p style="margin:0">Pembelajaran dimulai dari memahami <strong>konsep dan istilah dasar</strong> (Unit 1), dilanjutkan menganalisis <strong>mengapa dan di mana bencana berpotensi terjadi</strong> di Indonesia (Unit 2), lalu mengukur <strong>risiko serta dampaknya</strong> bagi kehidupan (Unit 3), dan bermuara pada merancang <strong>upaya mitigasi dan kesiapsiagaan nyata</strong> (Unit 4).</p>' +
      '</div>' +
      '</div>';

    container.querySelectorAll(".concept-node").forEach(function (node) {
      node.addEventListener("click", function () {
        var unitId = node.getAttribute("data-unit");
        var unit = window.APP_DATA.units.find(function (u) { return u.id === unitId; });
        if (unit && unit.submaterials.length) {
          window.location.hash = "#/materi/" + unit.submaterials[0].id;
        }
      });
    });
  }

  function renderAbout(container) {
    var meta = window.APP_DATA.moduleMeta;

    container.innerHTML =
      '<div class="container">' +
      '<div class="page-hero-card">' +
      '<span class="badge-amber">Navigasi 13 • Identitas &amp; Latar Belakang</span>' +
      '<h1>Tentang Modul</h1>' +
      '<p>Informasi lengkap identitas bahan ajar, kata pengantar, latar belakang permasalahan pembelajaran, serta tim penyusun dari Pendidikan Geografi Universitas Negeri Surabaya.</p>' +
      '</div>' +

      '<div class="grid-2">' +
      '<div class="card">' +
      '<h2 style="font-size:1.15rem;margin-bottom:12px">Identitas Modul</h2>' +
      '<div class="table-wrap" style="margin:0">' +
      '<table class="data-table" style="min-width:100%">' +
      '<tbody>' +
      meta.identity.map(function (row) {
        return '<tr><th style="width:40%;background:#F1F5F9;color:#0B1F3A">' + esc(row.label) + '</th><td>' + esc(row.value) + '</td></tr>';
      }).join("") +
      '</tbody>' +
      '</table>' +
      '</div>' +
      '</div>' +

      '<div class="card">' +
      '<h2 style="font-size:1.15rem;margin-bottom:12px">Tim Penyusun</h2>' +
      '<p style="font-size:0.88rem;color:#475569;margin-bottom:12px">Daftar tim penyusun bahan ajar Program Studi Pendidikan Geografi, Universitas Negeri Surabaya.</p>' +
      '<div class="table-wrap" style="margin:0">' +
      '<table class="data-table" style="min-width:100%">' +
      '<thead><tr><th>No</th><th>Nama Lengkap</th><th>NIM</th></tr></thead>' +
      '<tbody>' +
      meta.teamMembers.map(function (m) {
        return '<tr><td>' + m.no + '</td><td><strong>' + esc(m.name) + '</strong></td><td><code>' + esc(m.nim) + '</code></td></tr>';
      }).join("") +
      '</tbody>' +
      '</table>' +
      '</div>' +
      '</div>' +
      '</div>' +

      '<div class="card" style="margin-top:20px">' +
      '<h2 style="font-size:1.18rem;margin-bottom:10px">Kata Pengantar</h2>' +
      meta.foreword.paragraphs.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      '<p style="text-align:right;font-weight:600;color:#0B1F3A;margin:0">' + esc(meta.foreword.date) + '</p>' +
      '</div>' +

      '<div class="card" style="margin-top:20px">' +
      '<h2 style="font-size:1.18rem;margin-bottom:10px">Tiga Permasalahan Pembelajaran yang Menjadi Fokus Modul</h2>' +
      '<ol style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:8px">' +
      meta.learningProblems.map(function (prob) { return "<li>" + esc(prob) + "</li>"; }).join("") +
      '</ol>' +
      '</div>' +
      '</div>';
  }

  window.APP_PAGES.home = renderHome;
  window.APP_PAGES.guide = renderGuide;
  window.APP_PAGES.objectives = renderObjectives;
  window.APP_PAGES.conceptMap = renderConceptMap;
  window.APP_PAGES.about = renderAbout;
})();
