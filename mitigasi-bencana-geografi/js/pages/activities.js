window.APP_PAGES = window.APP_PAGES || {};

(function () {
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderActivities(container, activeTabParam) {
    var tab = parseInt(activeTabParam, 10);
    if ([1, 2, 3, 4].indexOf(tab) === -1) tab = 1;

    container.innerHTML =
      '<div class="container">' +
      '<div class="page-hero-card">' +
      '<span class="badge-amber">Navigasi 6 • Latihan Terpadu 4 Unit</span>' +
      '<h1>Aktivitas Pembelajaran Interaktif</h1>' +
      '<p>Kerjakan empat aktivitas sesuai modul secara langsung. Jawaban, catatan pengamatan InaRISK, perhitungan risiko, dan rencana evakuasimu tersimpan otomatis di peramban.</p>' +
      '</div>' +

      '<div class="tab-bar" role="tablist">' +
      '<button type="button" class="tab-btn ' + (tab === 1 ? "active" : "") + '" data-tab="1">Aktivitas 1: Pilah Bencana</button>' +
      '<button type="button" class="tab-btn ' + (tab === 2 ? "active" : "") + '" data-tab="2">Aktivitas 2: Eksplorasi InaRISK</button>' +
      '<button type="button" class="tab-btn ' + (tab === 3 ? "active" : "") + '" data-tab="3">Aktivitas 3: Hitung Risiko</button>' +
      '<button type="button" class="tab-btn ' + (tab === 4 ? "active" : "") + '" data-tab="4">Aktivitas 4: Rencana Evakuasi</button>' +
      '</div>' +

      '<div id="activityBody"></div>' +
      '</div>';

    container.querySelectorAll("[data-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextTab = btn.getAttribute("data-tab");
        window.location.hash = "#/aktivitas?tab=" + nextTab;
      });
    });

    var body = document.getElementById("activityBody");
    if (tab === 1) renderActivity1(body);
    else if (tab === 2) renderActivity2(body);
    else if (tab === 3) renderActivity3(body);
    else renderActivity4(body);
  }

  function renderActivity1(body) {
    var data = window.APP_DATA.activities.activity1;
    var state = window.APP_STORAGE.getState().activity1;

    var correctCount = 0;
    if (state.checked) {
      data.items.forEach(function (item) {
        var ans = state.answers[item.id] || {};
        if (ans.type === item.correctType && ans.speed === item.correctSpeed) {
          correctCount++;
        }
      });
    }

    var rowsHtml = data.items
      .map(function (item) {
        var ans = state.answers[item.id] || {};
        var isTypeOk = ans.type === item.correctType;
        var isSpeedOk = ans.speed === item.correctSpeed;
        var feedbackHtml = "";
        if (state.checked) {
          var bothOk = isTypeOk && isSpeedOk;
          feedbackHtml =
            '<div style="margin-top:8px;padding:8px 10px;border-radius:6px;font-size:0.84rem;background:' +
            (bothOk ? "#ECFDF5" : "#FEF2F2") +
            ';color:' +
            (bothOk ? "#065F46" : "#991B1B") +
            '">' +
            '<strong>' + (bothOk ? "✓ Tepat!" : "Perlu diperbaiki:") + '</strong> ' +
            esc(item.explanation) +
            '</div>';
        }

        return (
          '<div class="card" style="padding:14px 16px;margin-bottom:12px">' +
          '<div style="font-weight:700;color:#0B1F3A;margin-bottom:10px">(' + item.id + ') ' + esc(item.text) + '</div>' +
          '<div class="grid-2">' +
          '<div>' +
          '<label class="form-label" for="a1_type_' + item.id + '">a. Jenis Bencana</label>' +
          '<select id="a1_type_' + item.id + '" class="form-control a1-select" data-id="' + item.id + '" data-field="type">' +
          '<option value="">-- Pilih Jenis --</option>' +
          data.typeOptions.map(function (opt) {
            return '<option value="' + opt.value + '" ' + (ans.type === opt.value ? "selected" : "") + '>' + esc(opt.label) + '</option>';
          }).join("") +
          '</select>' +
          '</div>' +
          '<div>' +
          '<label class="form-label" for="a1_speed_' + item.id + '">b. Kecepatan Datangnya</label>' +
          '<select id="a1_speed_' + item.id + '" class="form-control a1-select" data-id="' + item.id + '" data-field="speed">' +
          '<option value="">-- Pilih Kecepatan --</option>' +
          data.speedOptions.map(function (opt) {
            return '<option value="' + opt.value + '" ' + (ans.speed === opt.value ? "selected" : "") + '>' + esc(opt.label) + '</option>';
          }).join("") +
          '</select>' +
          '</div>' +
          '</div>' +
          feedbackHtml +
          '</div>'
        );
      })
      .join("");

    body.innerHTML =
      '<div class="card">' +
      '<span class="badge-sky">Unit 1 • Konsep &amp; Karakteristik</span>' +
      '<h2 style="margin:8px 0 6px">' + esc(data.title) + '</h2>' +
      '<p style="color:#475569">' + esc(data.instruction) + '</p>' +
      (state.checked
        ? '<div class="callout callout-emerald"><div class="callout-title">Hasil Umpan Balik: ' + correctCount + ' dari ' + data.items.length + ' kejadian tepat sepenuhnya</div><p style="margin:0">Periksa pembahasan di tiap kartu di bawah untuk memahami alasan klasifikasinya.</p></div>'
        : "") +
      rowsHtml +
      '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px">' +
      '<button id="checkA1Btn" type="button" class="btn btn-primary">Periksa Jawaban &amp; Lihat Umpan Balik</button>' +
      '<button id="resetA1Btn" type="button" class="btn btn-secondary">Reset Aktivitas 1</button>' +
      '</div>' +
      '</div>';

    body.querySelectorAll(".a1-select").forEach(function (sel) {
      sel.addEventListener("change", function () {
        var id = sel.getAttribute("data-id");
        var field = sel.getAttribute("data-field");
        window.APP_STORAGE.update(function (s) {
          s.activity1.answers[id] = s.activity1.answers[id] || {};
          s.activity1.answers[id][field] = sel.value;
        });
      });
    });

    document.getElementById("checkA1Btn").addEventListener("click", function () {
      window.APP_STORAGE.update(function (s) { s.activity1.checked = true; });
      renderActivity1(body);
      window.APP_MAIN.showToast("Jawaban Aktivitas 1 telah diperiksa.");
    });

    document.getElementById("resetA1Btn").addEventListener("click", function () {
      window.APP_STORAGE.update(function (s) {
        s.activity1 = { answers: {}, checked: false };
      });
      renderActivity1(body);
      window.APP_MAIN.showToast("Aktivitas 1 direset.");
    });
  }

  function renderActivity2(body) {
    var rows = window.APP_STORAGE.getState().activity2.rows || [];

    var rowsHtml = rows
      .map(function (r, idx) {
        return (
          '<tr>' +
          '<td><input type="text" class="form-control a2-input" data-idx="' + idx + '" data-field="wilayah" placeholder="Contoh: Kec. Wonokromo, Surabaya" value="' + esc(r.wilayah) + '" /></td>' +
          '<td><input type="text" class="form-control a2-input" data-idx="' + idx + '" data-field="bencana" placeholder="Contoh: Banjir, Cuaca Ekstrem" value="' + esc(r.bencana) + '" /></td>' +
          '<td><textarea class="form-control a2-input" data-idx="' + idx + '" data-field="faktor" rows="2" placeholder="Faktor alam &amp; aktivitas manusia...">' + esc(r.faktor) + '</textarea></td>' +
          '<td><textarea class="form-control a2-input" data-idx="' + idx + '" data-field="pengamatan" rows="2" placeholder="Kesesuaian dengan pengalaman warga...">' + esc(r.pengamatan) + '</textarea></td>' +
          '<td style="width:64px;text-align:center">' +
          (rows.length > 1
            ? '<button type="button" class="btn btn-secondary btn-sm a2-del" data-idx="' + idx + '" title="Hapus baris">✕</button>'
            : "—") +
          '</td>' +
          '</tr>'
        );
      })
      .join("");

    body.innerHTML =
      '<div class="card">' +
      '<span class="badge-amber">Unit 2 • Eksplorasi Peta Resmi BNPB</span>' +
      '<h2 style="margin:8px 0 6px">Aktivitas 2 – Eksplorasi Peta Risiko Bencana (InaRISK)</h2>' +
      '<p>Buka portal resmi <strong>InaRISK BNPB</strong> untuk menelusuri kecamatan tempat tinggalmu, kemudian catat hasil pengamatanmu pada Tabel 6 di bawah ini.</p>' +
      '<div class="callout">' +
      '<div class="callout-title">Langkah Eksplorasi</div>' +
      '<ol style="margin:0 0 10px;padding-left:20px">' +
      '<li>Buka <a href="https://inarisk.bnpb.go.id/" target="_blank" rel="noopener noreferrer"><strong>https://inarisk.bnpb.go.id/</strong></a> pada tab baru dan cari kecamatan tempat tinggalmu.</li>' +
      '<li>Amati: (a) bencana apa yang berpotensi tinggi di wilayahmu? (b) faktor alam dan faktor manusia apa yang menyebabkannya? (c) apakah peta tersebut sesuai dengan pengalaman warga sekitar?</li>' +
      '</ol>' +
      '<a href="https://inarisk.bnpb.go.id/" target="_blank" rel="noopener noreferrer" class="btn btn-sky btn-sm">Buka InaRISK BNPB &nearr;</a>' +
      '</div>' +

      '<h3 style="font-size:1rem;margin:16px 0 8px">Tabel 6. Lembar Eksplorasi InaRISK (Interaktif)</h3>' +
      '<div class="table-wrap">' +
      '<table class="data-table">' +
      '<thead><tr><th>Wilayah (Kecamatan)</th><th>Jenis Bencana Berpotensi Tinggi</th><th>Faktor Penyebab (Alam &amp; Manusia)</th><th>Hasil Pengamatan &amp; Kesesuaian</th><th>Aksi</th></tr></thead>' +
      '<tbody>' + rowsHtml + '</tbody>' +
      '</table>' +
      '</div>' +

      '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px">' +
      '<button id="addA2RowBtn" type="button" class="btn btn-navy btn-sm">+ Tambah Baris Wilayah</button>' +
      '<button id="printA2Btn" type="button" class="btn btn-secondary btn-sm">Cetak / Simpan PDF</button>' +
      '</div>' +
      '</div>';

    body.querySelectorAll(".a2-input").forEach(function (inp) {
      inp.addEventListener("input", function () {
        var idx = parseInt(inp.getAttribute("data-idx"), 10);
        var field = inp.getAttribute("data-field");
        window.APP_STORAGE.update(function (s) {
          if (s.activity2.rows[idx]) {
            s.activity2.rows[idx][field] = inp.value;
          }
        });
      });
    });

    body.querySelectorAll(".a2-del").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-idx"), 10);
        window.APP_STORAGE.update(function (s) {
          s.activity2.rows.splice(idx, 1);
        });
        renderActivity2(body);
      });
    });

    document.getElementById("addA2RowBtn").addEventListener("click", function () {
      window.APP_STORAGE.update(function (s) {
        s.activity2.rows.push({ wilayah: "", bencana: "", faktor: "", pengamatan: "" });
      });
      renderActivity2(body);
    });

    document.getElementById("printA2Btn").addEventListener("click", function () {
      window.print();
    });
  }

  function classifyRisk(rVal) {
    if (rVal <= 2.5) return { label: "Risiko Rendah (Ilustrasi)", color: "#059669", bg: "#ECFDF5", desc: "Kapasitas cukup baik untuk meredam kombinasi bahaya dan kerentanan. Pertahankan kesiapsiagaan rutin." };
    if (rVal <= 6) return { label: "Risiko Sedang (Ilustrasi)", color: "#D97706", bg: "#FFFBEB", desc: "Diperlukan penguatan kapasitas (edukasi, jalur evakuasi) dan pengurangan kerentanan fisik maupun lingkungan." };
    return { label: "Risiko Tinggi (Ilustrasi)", color: "#DC2626", bg: "#FEF2F2", desc: "Kombinasi bahaya dan kerentanan jauh melampaui kapasitas saat ini. Prioritaskan penurunan kerentanan serta peningkatan kapasitas segera!" };
  }

  function renderActivity3(body) {
    var st = window.APP_STORAGE.getState().activity3;
    var H = Number(st.calcH) || 1;
    var V = Number(st.calcV) || 1;
    var C = Number(st.calcC) || 1;
    var R = (H * V) / C;
    var info = classifyRisk(R);

    var caseFeedback = "";
    if (st.checked) {
      var rcOk = Number(st.caseRC) === 10;
      var rdOk = Number(st.caseRD) === 3;
      var highOk = st.caseHigher === "C";
      caseFeedback =
        '<div class="callout callout-emerald" style="margin-top:14px">' +
        '<div class="callout-title">Hasil &amp; Pembahasan Kasus Wilayah C vs D</div>' +
        '<p style="margin-bottom:6px">' +
        '• R Wilayah C = ' + (rcOk ? "<strong>10 (Benar!)</strong>" : "<strong>" + esc(st.caseRC || "-") + "</strong> (Seharusnya (5 × 4) ÷ 2 = <strong>10</strong>)") + '<br>' +
        '• R Wilayah D = ' + (rdOk ? "<strong>3 (Benar!)</strong>" : "<strong>" + esc(st.caseRD || "-") + "</strong> (Seharusnya (5 × 3) ÷ 5 = <strong>3</strong>)") + '<br>' +
        '• Wilayah berisiko lebih besar: ' + (highOk ? "<strong>Wilayah C (Benar!)</strong>" : "<strong>Seharusnya Wilayah C</strong>") +
        '</p>' +
        '<p style="margin:0;font-size:0.9rem">' + esc(window.APP_DATA.activities.activity3Case.discussion) + '</p>' +
        '</div>';
    }

    body.innerHTML =
      '<div class="grid-2">' +
      /* Left: Interactive Calculator */
      '<div class="card">' +
      '<span class="badge-navy">Kalkulator Simulasi Interaktif</span>' +
      '<h2 style="margin:8px 0 6px">Simulasi Rumus R = (H × V) ÷ C</h2>' +
      '<p style="font-size:0.9rem;color:#475569">Geser nilai Bahaya (H), Kerentanan (V), dan Kapasitas (C) pada skala ilustrasi 1–5 untuk melihat bagaimana perubahan tiap unsur memengaruhi risiko.</p>' +

      '<div style="margin:14px 0">' +
      '<label class="form-label" for="sliderH">Bahaya / Hazard (H): <strong id="valH">' + H + '</strong></label>' +
      '<input id="sliderH" type="range" min="1" max="5" step="1" value="' + H + '" style="width:100%" />' +
      '</div>' +

      '<div style="margin:14px 0">' +
      '<label class="form-label" for="sliderV">Kerentanan / Vulnerability (V): <strong id="valV">' + V + '</strong></label>' +
      '<input id="sliderV" type="range" min="1" max="5" step="1" value="' + V + '" style="width:100%" />' +
      '</div>' +

      '<div style="margin:14px 0">' +
      '<label class="form-label" for="sliderC">Kapasitas / Capacity (C): <strong id="valC">' + C + '</strong></label>' +
      '<input id="sliderC" type="range" min="1" max="5" step="1" value="' + C + '" style="width:100%" />' +
      '</div>' +

      '<div id="calcResultBox" style="padding:16px;border-radius:12px;background:' + info.bg + ';border:2px solid ' + info.color + '">' +
      '<div style="font-size:0.82rem;font-weight:700;color:' + info.color + '">' + info.label + '</div>' +
      '<div style="font-size:1.75rem;font-weight:800;color:#0B1F3A;margin:4px 0">R = ' + R.toFixed(2).replace(/\.00$/, "") + '</div>' +
      '<div style="font-size:0.84rem;color:#334155;margin-bottom:6px">Perhitungan: (' + H + ' × ' + V + ') ÷ ' + C + ' = ' + (H * V) + ' ÷ ' + C + '</div>' +
      '<p style="margin:0;font-size:0.88rem">' + info.desc + '</p>' +
      '</div>' +
      '</div>' +

      /* Right: Module Case Study */
      '<div class="card">' +
      '<span class="badge-danger">Latihan Kasus Modul (Halaman 21)</span>' +
      '<h2 style="margin:8px 0 6px">Aktivitas 3 – Menghitung dan Menganalisis Risiko</h2>' +
      '<p style="font-size:0.92rem">Dua wilayah pesisir menghadapi ancaman tsunami yang sama (<strong>H = 5</strong>):<br>• <strong>Wilayah C</strong>: kerentanan V = 4, kapasitas C = 2<br>• <strong>Wilayah D</strong>: kerentanan V = 3, kapasitas C = 5</p>' +

      '<div class="grid-2" style="margin-bottom:12px">' +
      '<div>' +
      '<label class="form-label" for="caseRC">(a) Hitung R Wilayah C</label>' +
      '<input id="caseRC" type="number" step="0.1" class="form-control" value="' + esc(st.caseRC) + '" placeholder="Hasil R Wilayah C" />' +
      '</div>' +
      '<div>' +
      '<label class="form-label" for="caseRD">(a) Hitung R Wilayah D</label>' +
      '<input id="caseRD" type="number" step="0.1" class="form-control" value="' + esc(st.caseRD) + '" placeholder="Hasil R Wilayah D" />' +
      '</div>' +
      '</div>' +

      '<div style="margin-bottom:12px">' +
      '<label class="form-label" for="caseHigher">(b) Wilayah mana yang risikonya lebih besar?</label>' +
      '<select id="caseHigher" class="form-control">' +
      '<option value="">-- Pilih Wilayah --</option>' +
      '<option value="C" ' + (st.caseHigher === "C" ? "selected" : "") + '>Wilayah C</option>' +
      '<option value="D" ' + (st.caseHigher === "D" ? "selected" : "") + '>Wilayah D</option>' +
      '</select>' +
      '</div>' +

      '<div style="margin-bottom:12px">' +
      '<label class="form-label" for="caseEfforts">(c) Usulkan 3 upaya agar risiko Wilayah C turun &amp; jelaskan bagian rumus (H, V, atau C) yang berubah:</label>' +
      '<textarea id="caseEfforts" class="form-control" rows="4" placeholder="Contoh: 1. Memasang sirene dan latihan evakuasi (meningkatkan C)...">' + esc(st.caseEfforts) + '</textarea>' +
      '</div>' +

      '<button id="checkA3Btn" type="button" class="btn btn-primary">Periksa Jawaban Kasus</button>' +
      caseFeedback +
      '</div>' +
      '</div>';

    function updateCalc(h, v, c) {
      window.APP_STORAGE.update(function (s) {
        s.activity3.calcH = h;
        s.activity3.calcV = v;
        s.activity3.calcC = c;
      });
      var r = (h * v) / c;
      var inf = classifyRisk(r);
      document.getElementById("valH").textContent = h;
      document.getElementById("valV").textContent = v;
      document.getElementById("valC").textContent = c;
      var box = document.getElementById("calcResultBox");
      box.style.background = inf.bg;
      box.style.borderColor = inf.color;
      box.innerHTML =
        '<div style="font-size:0.82rem;font-weight:700;color:' + inf.color + '">' + inf.label + '</div>' +
        '<div style="font-size:1.75rem;font-weight:800;color:#0B1F3A;margin:4px 0">R = ' + r.toFixed(2).replace(/\.00$/, "") + '</div>' +
        '<div style="font-size:0.84rem;color:#334155;margin-bottom:6px">Perhitungan: (' + h + ' × ' + v + ') ÷ ' + c + ' = ' + (h * v) + ' ÷ ' + c + '</div>' +
        '<p style="margin:0;font-size:0.88rem">' + inf.desc + '</p>';
    }

    ["sliderH", "sliderV", "sliderC"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", function () {
        updateCalc(
          Number(document.getElementById("sliderH").value),
          Number(document.getElementById("sliderV").value),
          Number(document.getElementById("sliderC").value)
        );
      });
    });

    document.getElementById("caseRC").addEventListener("input", function (e) {
      window.APP_STORAGE.update(function (s) { s.activity3.caseRC = e.target.value; });
    });
    document.getElementById("caseRD").addEventListener("input", function (e) {
      window.APP_STORAGE.update(function (s) { s.activity3.caseRD = e.target.value; });
    });
    document.getElementById("caseHigher").addEventListener("change", function (e) {
      window.APP_STORAGE.update(function (s) { s.activity3.caseHigher = e.target.value; });
    });
    document.getElementById("caseEfforts").addEventListener("input", function (e) {
      window.APP_STORAGE.update(function (s) { s.activity3.caseEfforts = e.target.value; });
    });
    document.getElementById("checkA3Btn").addEventListener("click", function () {
      window.APP_STORAGE.update(function (s) { s.activity3.checked = true; });
      renderActivity3(body);
      window.APP_MAIN.showToast("Hasil Aktivitas 3 ditampilkan.");
    });
  }

  function renderActivity4(body) {
    var st = window.APP_STORAGE.getState().activity4;
    var nodeDescriptions = {
      "kelas-a": { title: "Kelas A (Ruangan Terjauh)", info: "Ruangan di sudut paling barat. Siswa harus berjalan tertib melalui pintu kelas menuju koridor lalu ke arah timur menuju pintu keluar." },
      "kelas-b": { title: "Kelas B", info: "Berada di tengah lantai. Saat gempa, berlindung di bawah meja (Drop-Cover-Hold On), lalu keluar ke koridor setelah guncangan reda." },
      "perpustakaan": { title: "Perpustakaan (Lokasi Waspada)", info: "Waspadai rak buku tinggi dan jendela kaca! Pastikan rak terpasang kuat ke dinding dan jauhi kaca saat guncangan terjadi." },
      "kelas-c": { title: "Kelas C (Ruangan Terjauh Bawah)", info: "Berada di sisi barat bawah. Rute evakuasi mengarah ke utara masuk koridor, kemudian berbelok ke timur menuju pintu keluar." },
      "laboratorium": { title: "Laboratorium (Lokasi Sangat Diwaspadai)", info: "Terdapat bahan kimia, peralatan gelas, dan instalasi listrik/gas. Segera matikan sumber bahaya bila aman dan jauhi lemari alat saat gempa." },
      "koridor": { title: "Koridor / Jalur Evakuasi Utama", info: "Jalur evakuasi harus selalu bebas dari meja, pot besar, atau barang penghalang agar tidak memicu penumpukan siswa saat evakuasi." },
      "pintu-keluar": { title: "Pintu Keluar Utama", info: "Pintu harus membuka ke arah luar dan tidak terkunci saat jam sekolah agar aliran evakuasi lancar menuju titik kumpul." },
      "titik-kumpul": { title: "Titik Kumpul Aman", info: "Area terbuka jauh dari bangunan tinggi, pohon besar rawan tumbang, dan tiang listrik. Di sini guru melakukan absensi siswa." }
    };

    var inspectedList = st.identifiedNodes || [];

    body.innerHTML =
      '<div class="card">' +
      '<span class="badge-success">Unit 4 • Kesiapsiagaan Sekolah &amp; Keluarga</span>' +
      '<h2 style="margin:8px 0 6px">Aktivitas 4 – Merancang Rencana Evakuasi Sekolah atau Keluarga</h2>' +
      '<p>Klik setiap ruangan atau elemen pada contoh denah sekolah di bawah ini untuk mengidentifikasi jalur evakuasi, pintu keluar, titik kumpul, serta lokasi yang perlu diwaspadai. Setelah itu, lengkapi rancangan rencana evakuasimu!</p>' +

      '<div class="figure-box">' +
      window.APP_DIAGRAMS.schoolMapSvg(true) +
      '<p class="figure-caption">Denah Sekolah Interaktif (Gambar 10). Klik ruangan (misal Kelas A, Laboratorium, Koridor, Pintu Keluar, atau Titik Kumpul) untuk melihat catatan keselamatannya.</p>' +
      '</div>' +

      '<div id="evacNodeDetail" class="callout callout-amber">' +
      '<div class="callout-title">Inspeksi Elemen Denah (' + inspectedList.length + '/8 elemen diperiksa)</div>' +
      '<p style="margin:0">Klik salah satu bagian pada denah di atas untuk menampilkan detail risiko dan fungsi evakuasinya.</p>' +
      '</div>' +

      '<h3 style="margin:22px 0 10px;font-size:1.08rem">Formulir Rencana Evakuasi Sederhana (Sekolah / Rumah)</h3>' +
      '<div class="grid-2">' +
      '<div>' +
      '<label class="form-label" for="evFurthest">(a) Ruangan Terjauh &amp; Jalur Evakuasi</label>' +
      '<textarea id="evFurthest" class="form-control" rows="3" placeholder="Contoh: Dari Kelas A / kamar belakang, keluar menuju koridor/ruang tengah lalu ke pintu keluar timur...">' + esc(st.furthestRoom) + '</textarea>' +
      '</div>' +
      '<div>' +
      '<label class="form-label" for="evExit">Pintu Keluar &amp; Titik Kumpul Aman</label>' +
      '<textarea id="evExit" class="form-control" rows="3" placeholder="Contoh: Pintu gerbang utama tidak terkunci, menuju lapangan terbuka yang jauh dari kabel listrik...">' + esc(st.assemblyPoint) + '</textarea>' +
      '</div>' +
      '<div>' +
      '<label class="form-label" for="evHazards">Lokasi / Benda yang Perlu Diwaspadai</label>' +
      '<textarea id="evHazards" class="form-control" rows="3" placeholder="Contoh: Lemari kaca laboratorium, rak buku tinggi perpustakaan, jendela kaca...">' + esc(st.hazardsToWatch) + '</textarea>' +
      '</div>' +
      '<div>' +
      '<label class="form-label" for="evItems">(c) Perlengkapan &amp; Pembagian Peran Keluarga/Kelas</label>' +
      '<textarea id="evItems" class="form-control" rows="3" placeholder="Contoh: Tas Siaga Bencana (dokumen, air, senter, P3K, peluit), ketua kelas cek daftar hadir...">' + esc(st.familyItems) + '</textarea>' +
      '</div>' +
      '</div>' +

      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">' +
      '<button id="saveEvacBtn" type="button" class="btn btn-primary">Simpan Rencana Evakuasi</button>' +
      '<button id="printEvacBtn" type="button" class="btn btn-secondary">Cetak Rencana</button>' +
      '</div>' +
      '</div>';

    body.querySelectorAll(".evac-node").forEach(function (node) {
      node.addEventListener("click", function () {
        var key = node.getAttribute("data-evac");
        var data = nodeDescriptions[key];
        if (!data) return;
        window.APP_STORAGE.update(function (s) {
          if (s.activity4.identifiedNodes.indexOf(key) === -1) {
            s.activity4.identifiedNodes.push(key);
          }
        });
        var count = window.APP_STORAGE.getState().activity4.identifiedNodes.length;
        var detailBox = document.getElementById("evacNodeDetail");
        detailBox.innerHTML =
          '<div class="callout-title">' + esc(data.title) + ' (' + count + '/8 elemen diperiksa)</div>' +
          '<p style="margin:0">' + esc(data.info) + '</p>';
      });
    });

    document.getElementById("evFurthest").addEventListener("input", function (e) {
      window.APP_STORAGE.update(function (s) { s.activity4.furthestRoom = e.target.value; });
    });
    document.getElementById("evExit").addEventListener("input", function (e) {
      window.APP_STORAGE.update(function (s) { s.activity4.assemblyPoint = e.target.value; });
    });
    document.getElementById("evHazards").addEventListener("input", function (e) {
      window.APP_STORAGE.update(function (s) { s.activity4.hazardsToWatch = e.target.value; });
    });
    document.getElementById("evItems").addEventListener("input", function (e) {
      window.APP_STORAGE.update(function (s) { s.activity4.familyItems = e.target.value; });
    });
    document.getElementById("saveEvacBtn").addEventListener("click", function () {
      window.APP_MAIN.showToast("Rencana evakuasi tersimpan di peramban.");
    });
    document.getElementById("printEvacBtn").addEventListener("click", function () {
      window.print();
    });
  }

  window.APP_PAGES.activities = renderActivities;
})();
