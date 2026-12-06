window.APP_PAGES = window.APP_PAGES || {};

(function () {
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sourceIcon(id) {
    if (id === "inarisk") {
      return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0284C7" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>';
    }
    if (id === "magma") {
      return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EA580C" stroke-width="2"><path d="M12 3L3 20h18L12 3z"></path><path d="M9.5 14L12 9.5 14.5 14"></path></svg>';
    }
    if (id === "bmkg") {
      return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h4l2.5-5 4 10 2.5-5H21"></path></svg>';
    }
    return '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>';
  }

  function renderDigitalSources(container) {
    var sources = window.APP_DATA.moduleMeta.digitalSources;
    container.innerHTML =
      '<div class="container">' +
      '<div class="page-hero-card">' +
      '<span class="badge-amber">Navigasi 7 • Tautan Resmi Indonesia</span>' +
      '<h1>Media &amp; Sumber Belajar Digital</h1>' +
      '<p>Akses langsung portal resmi lembaga berwenang (BNPB, PVMBG/Badan Geologi, dan BMKG) untuk melihat peta risiko, status aktivitas gunung api terkini, gempa bumi, dan sebaran kejadian bencana.</p>' +
      '</div>' +

      '<div class="callout callout-amber">' +
      '<div class="callout-title">Catatan Penting Informasi Dinamis</div>' +
      '<p style="margin:0">Status aktivitas gunung api, gempa bumi, dan peringatan dini cuaca bersifat dinamis setiap saat. Website bahan ajar ini tidak menampilkan status terkini tiruan; gunakan tombol <strong>Buka Sumber</strong> di bawah ini untuk memantau informasi terbaru langsung dari situs resmi terkait.</p>' +
      '</div>' +

      '<div class="grid-2" style="margin-top:20px">' +
      sources.map(function (src) {
        return (
          '<div class="card card-interactive" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px">' +
          '<div>' +
          '<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">' +
          '<div style="width:48px;height:48px;border-radius:12px;background:#F0F8FF;border:1px solid #BAE2FD;display:grid;place-items:center;flex-shrink:0">' +
          sourceIcon(src.id) +
          '</div>' +
          '<div>' +
          '<span class="badge-sky">' + esc(src.category) + '</span>' +
          '<h2 style="margin:4px 0 0;font-size:1.15rem">' + esc(src.name) + '</h2>' +
          '</div>' +
          '</div>' +
          '<p style="margin-bottom:8px"><strong>Kegunaan:</strong> ' + esc(src.purpose) + '</p>' +
          '<p style="font-size:0.88rem;color:#475569;margin-bottom:10px"><strong>Tips eksplorasi:</strong> ' + esc(src.usageTip) + '</p>' +
          '<div class="qr-slot-box">' +
          '<div class="qr-slot-icon" aria-hidden="true">' +
          '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><path d="M14 14h3v3h-3zM19 14h2v2h-2zM14 19h2v2h-2zM18 18h3v3h-3z"></path></svg>' +
          '</div>' +
          '<div style="font-size:0.8rem;color:#334155">' +
          '<strong style="display:block;color:#0B1F3A">Slot Kode QR Modul</strong>' +
          '<span>' + esc(src.qrNote) + '</span>' +
          '</div>' +
          '</div>' +
          '</div>' +

          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding-top:12px;border-top:1px solid #E2E8F0">' +
          '<code style="font-size:0.78rem;color:#0369A1;word-break:break-all">' + esc(src.url) + '</code>' +
          '<a href="' + esc(src.url) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Buka Sumber &nearr;</a>' +
          '</div>' +
          '</div>'
        );
      }).join("") +
      '</div>' +
      '</div>';
  }

  function renderSummary(container) {
    var summaries = window.APP_DATA.moduleMeta.summaries;
    var state = window.APP_STORAGE.getState();
    var doneCount = state.completedSubmaterials.length;

    container.innerHTML =
      '<div class="container">' +
      '<div class="page-hero-card">' +
      '<span class="badge-amber">Navigasi 8 • Intisari Empat Unit</span>' +
      '<h1>Rangkuman Materi Pembelajaran</h1>' +
      '<p>Ringkasan terpadu seluruh konsep kunci dari Unit 1 hingga Unit 4 sebagai persiapan mengerjakan Tugas Terstruktur dan Evaluasi Sumatif.</p>' +
      '</div>' +

      '<div class="callout callout-sky" style="margin-bottom:20px">' +
      '<div class="callout-title">Progres Belajarmu Saat Ini: ' + doneCount + ' / 20 Submateri Selesai</div>' +
      '<p style="margin:0">Pastikan kamu telah memahami seluruh ringkasan unit di bawah ini sebelum melanjutkan ke halaman <a href="#/tugas">Tugas Terstruktur</a> dan <a href="#/evaluasi">Evaluasi</a>.</p>' +
      '</div>' +

      '<div class="grid-2">' +
      summaries.map(function (s, idx) {
        return (
          '<div class="card">' +
          '<span class="badge-navy">Unit ' + (idx + 1) + '</span>' +
          '<h2 style="margin:8px 0 8px;font-size:1.15rem">' + esc(s.title) + '</h2>' +
          '<p style="font-size:0.94rem">' + esc(s.core) + '</p>' +
          '<ul style="margin:0;padding-left:18px;font-size:0.88rem;color:#334155;display:flex;flex-direction:column;gap:5px">' +
          s.points.map(function (pt) { return "<li>" + esc(pt) + "</li>"; }).join("") +
          '</ul>' +
          '</div>'
        );
      }).join("") +
      '</div>' +

      '<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px">' +
      '<a href="#/tugas" class="btn btn-primary">Lanjut ke Tugas Terstruktur &rarr;</a>' +
      '<a href="#/evaluasi" class="btn btn-navy">Kerjakan Evaluasi Sumatif &rarr;</a>' +
      '</div>' +
      '</div>';
  }

  function renderStructuredTask(container) {
    var task = window.APP_DATA.moduleMeta.structuredTask;
    var st = window.APP_STORAGE.getState().structuredTask;
    var rVal = ((Number(st.hScore) * Number(st.vScore)) / (Number(st.cScore) || 1)).toFixed(2).replace(/\.00$/, "");

    container.innerHTML =
      '<div class="container">' +
      '<div class="page-hero-card">' +
      '<span class="badge-amber">Navigasi 9 • Proyek Kontekstual</span>' +
      '<h1>Tugas Terstruktur: ' + esc(task.title) + '</h1>' +
      '<p>' + esc(task.subtitle) + '</p>' +
      '</div>' +

      '<div class="grid-2">' +
      /* Left: Instructions & Rubric */
      '<div style="display:flex;flex-direction:column;gap:18px">' +
      '<div class="card">' +
      '<h2 style="font-size:1.12rem;margin-bottom:10px">Petunjuk Pengerjaan</h2>' +
      '<ol style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:8px;font-size:0.93rem">' +
      task.steps.map(function (step) { return "<li>" + esc(step) + "</li>"; }).join("") +
      '</ol>' +
      '<div style="margin-top:14px"><a href="https://inarisk.bnpb.go.id/" target="_blank" rel="noopener noreferrer" class="btn btn-sky btn-sm">Buka InaRISK BNPB &nearr;</a></div>' +
      '</div>' +

      '<div class="card">' +
      '<h2 style="font-size:1.12rem;margin-bottom:10px">Tabel 11. Rubrik Penilaian Tugas Terstruktur</h2>' +
      '<div class="table-wrap" style="margin:0">' +
      '<table class="data-table" style="min-width:100%">' +
      '<thead><tr><th>Aspek</th><th>Kriteria</th><th>Skor Maks</th></tr></thead>' +
      '<tbody>' +
      task.rubric.map(function (r) {
        return '<tr><td><strong>' + esc(r.aspect) + '</strong></td><td>' + esc(r.criteria) + '</td><td style="text-align:center;font-weight:700">' + r.maxScore + '</td></tr>';
      }).join("") +
      '<tr><td colspan="2" style="text-align:right;font-weight:700">Total Skor Maksimal</td><td style="text-align:center;font-weight:800;color:#0B1F3A">100</td></tr>' +
      '</tbody>' +
      '</table>' +
      '</div>' +
      '</div>' +
      '</div>' +

      /* Right: Interactive Worksheet */
      '<div class="card">' +
      '<span class="badge-navy">Lembar Kerja Pengamatan Daring</span>' +
      '<h2 style="margin:8px 0 12px;font-size:1.15rem">Tabel Pengamatan &amp; Draf Laporan</h2>' +

      '<div style="margin-bottom:12px"><label class="form-label" for="tkWilayah">1. Wilayah Tempat Tinggal (Desa/Kelurahan, Kecamatan)</label><input id="tkWilayah" type="text" class="form-control tk-field" data-k="wilayah" value="' + esc(st.wilayah) + '" placeholder="Contoh: Kel. Ketintang, Kec. Gayungan, Surabaya" /></div>' +
      '<div style="margin-bottom:12px"><label class="form-label" for="tkBencana">2. Jenis Bencana Pilihan</label><input id="tkBencana" type="text" class="form-control tk-field" data-k="jenisBencana" value="' + esc(st.jenisBencana) + '" placeholder="Contoh: Banjir Perkotaan / Tanah Longsor / Gempa Bumi" /></div>' +
      '<div style="margin-bottom:12px"><label class="form-label" for="tkKarak">3. Karakteristik Wilayah (letak, relief, tanah, curah hujan, penggunaan lahan)</label><textarea id="tkKarak" class="form-control tk-field" data-k="karakteristik" rows="2">' + esc(st.karakteristik) + '</textarea></div>' +
      '<div style="margin-bottom:12px"><label class="form-label" for="tkFaktor">4. Analisis Faktor Alam &amp; Aktivitas Manusia</label><textarea id="tkFaktor" class="form-control tk-field" data-k="faktorAlamManusia" rows="2">' + esc(st.faktorAlamManusia) + '</textarea></div>' +

      '<div style="background:#F0F8FF;padding:12px;border-radius:10px;border:1px solid #BAE2FD;margin-bottom:12px">' +
      '<strong style="display:block;margin-bottom:8px;color:#0B1F3A">5. Penilaian Skala (1–5) &amp; Hitung R = (H × V) ÷ C</strong>' +
      '<div class="grid-3">' +
      '<div><label class="form-label" for="tkH">Bahaya (H)</label><input id="tkH" type="number" min="1" max="5" class="form-control tk-score" data-k="hScore" value="' + esc(st.hScore) + '" /></div>' +
      '<div><label class="form-label" for="tkV">Kerentanan (V)</label><input id="tkV" type="number" min="1" max="5" class="form-control tk-score" data-k="vScore" value="' + esc(st.vScore) + '" /></div>' +
      '<div><label class="form-label" for="tkC">Kapasitas (C)</label><input id="tkC" type="number" min="1" max="5" class="form-control tk-score" data-k="cScore" value="' + esc(st.cScore) + '" /></div>' +
      '</div>' +
      '<div style="margin-top:8px;font-weight:700;color:#0369A1">Hasil Otomatis R = <span id="tkRDisplay">' + rVal + '</span></div>' +
      '</div>' +

      '<div style="margin-bottom:12px"><label class="form-label" for="tkDampak">6. Potensi Dampak Sosial, Ekonomi, dan Lingkungan</label><textarea id="tkDampak" class="form-control tk-field" data-k="dampakSosialEkonomiLingkungan" rows="2">' + esc(st.dampakSosialEkonomiLingkungan) + '</textarea></div>' +
      '<div style="margin-bottom:14px"><label class="form-label" for="tkMitigasi">7. Minimal 3 Rancangan Upaya Mitigasi (Struktural &amp; Nonstruktural) &amp; Kesiapsiagaan</label><textarea id="tkMitigasi" class="form-control tk-field" data-k="rancanganMitigasi" rows="3">' + esc(st.rancanganMitigasi) + '</textarea></div>' +

      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<button id="saveTkBtn" type="button" class="btn btn-primary btn-sm">Simpan Draf Tugas</button>' +
      '<button id="printTkBtn" type="button" class="btn btn-secondary btn-sm">Cetak Lembar Kerja</button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>';

    container.querySelectorAll(".tk-field").forEach(function (el) {
      el.addEventListener("input", function () {
        var k = el.getAttribute("data-k");
        window.APP_STORAGE.update(function (s) { s.structuredTask[k] = el.value; });
      });
    });

    container.querySelectorAll(".tk-score").forEach(function (el) {
      el.addEventListener("input", function () {
        var k = el.getAttribute("data-k");
        var v = Math.max(1, Math.min(5, Number(el.value) || 1));
        window.APP_STORAGE.update(function (s) { s.structuredTask[k] = v; });
        var cur = window.APP_STORAGE.getState().structuredTask;
        var calc = ((cur.hScore * cur.vScore) / (cur.cScore || 1)).toFixed(2).replace(/\.00$/, "");
        document.getElementById("tkRDisplay").textContent = calc;
      });
    });

    document.getElementById("saveTkBtn").addEventListener("click", function () {
      window.APP_MAIN.showToast("Draf tugas terstruktur tersimpan di peramban.");
    });
    document.getElementById("printTkBtn").addEventListener("click", function () {
      window.print();
    });
  }

  function renderGlossary(container) {
    var glossary = window.APP_DATA.moduleMeta.glossary;
    container.innerHTML =
      '<div class="container">' +
      '<div class="page-hero-card">' +
      '<span class="badge-amber">Navigasi 11 • 22 Istilah Kebencanaan</span>' +
      '<h1>Glosarium Kebencanaan</h1>' +
      '<p>Daftar istilah penting kebencanaan beserta pengertian singkat sesuai modul (halaman 32). Gunakan kolom pencarian untuk menemukan istilah dengan cepat.</p>' +
      '</div>' +

      '<div class="card">' +
      '<div style="margin-bottom:16px;max-width:440px">' +
      '<label class="form-label" for="glossarySearch">Cari Istilah atau Kata Kunci:</label>' +
      '<input id="glossarySearch" type="search" class="form-control" placeholder="Ketik misalnya: likuefaksi, subduksi, sesar, magnitudo..." />' +
      '</div>' +
      '<div id="glossaryGrid" class="grid-2"></div>' +
      '</div>' +
      '</div>';

    var grid = document.getElementById("glossaryGrid");
    var searchInput = document.getElementById("glossarySearch");

    function renderList(q) {
      var query = (q || "").trim().toLowerCase();
      var filtered = glossary.filter(function (item) {
        return item.term.toLowerCase().indexOf(query) !== -1 || item.def.toLowerCase().indexOf(query) !== -1;
      });
      if (!filtered.length) {
        grid.innerHTML = '<p style="color:#64748B">Tidak ada istilah yang cocok dengan pencarian "' + esc(q) + '".</p>';
        return;
      }
      grid.innerHTML = filtered
        .map(function (item) {
          return (
            '<div class="concept-pill-card">' +
            '<strong style="font-size:1rem;color:#0B1F3A">' + esc(item.term) + '</strong>' +
            '<span style="font-size:0.9rem;color:#334155">' + esc(item.def) + '</span>' +
            '</div>'
          );
        })
        .join("");
    }

    renderList("");
    searchInput.addEventListener("input", function () {
      renderList(searchInput.value);
    });
  }

  function renderBibliography(container) {
    var refs = window.APP_DATA.moduleMeta.bibliography;
    container.innerHTML =
      '<div class="container">' +
      '<div class="page-hero-card">' +
      '<span class="badge-amber">Navigasi 12 • Referensi Resmi Modul</span>' +
      '<h1>Daftar Pustaka</h1>' +
      '<p>Seluruh sumber rujukan resmi (UU Penanggulangan Bencana, BNPB, BMKG, PVMBG/Badan Geologi, Kemendikbudristek, dan sumber tercantum dalam modul halaman 33).</p>' +
      '</div>' +

      '<div class="card">' +
      '<ol style="margin:0;padding-left:22px;display:flex;flex-direction:column;gap:12px">' +
      refs.map(function (r) {
        return (
          '<li>' +
          '<span>' + esc(r.citation) + '</span>' +
          (r.url
            ? ' <a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer" style="word-break:break-all;font-weight:600">' + esc(r.url) + ' &nearr;</a>'
            : "") +
          '</li>'
        );
      }).join("") +
      '</ol>' +
      '</div>' +
      '</div>';
  }

  window.APP_PAGES.digitalSources = renderDigitalSources;
  window.APP_PAGES.summary = renderSummary;
  window.APP_PAGES.structuredTask = renderStructuredTask;
  window.APP_PAGES.glossary = renderGlossary;
  window.APP_PAGES.bibliography = renderBibliography;
})();
