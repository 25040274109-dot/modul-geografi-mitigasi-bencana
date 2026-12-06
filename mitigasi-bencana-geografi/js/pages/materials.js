window.APP_PAGES = window.APP_PAGES || {};

(function () {
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function flattenSubmaterials() {
    var list = [];
    window.APP_DATA.units.forEach(function (u) {
      u.submaterials.forEach(function (s) {
        list.push({ unit: u, sub: s });
      });
    });
    return list;
  }

  function renderMaterials(container, subIdParam) {
    var units = window.APP_DATA.units;
    var flat = flattenSubmaterials();
    var state = window.APP_STORAGE.getState();
    var activeId = subIdParam || state.lastSubmaterial || "u1-1";
    var currentIndex = flat.findIndex(function (item) {
      return item.sub.id === activeId;
    });
    if (currentIndex === -1) {
      currentIndex = 0;
      activeId = flat[0].sub.id;
    }

    window.APP_STORAGE.setLastSubmaterial(activeId);

    var current = flat[currentIndex];
    var unit = current.unit;
    var sub = current.sub;
    var prevItem = currentIndex > 0 ? flat[currentIndex - 1] : null;
    var nextItem = currentIndex < flat.length - 1 ? flat[currentIndex + 1] : null;

    var completed = state.completedSubmaterials || [];
    var isDone = completed.indexOf(sub.id) !== -1;
    var totalCount = flat.length;
    var pct = Math.round((completed.length / totalCount) * 100);

    var sidebarHtml = units
      .map(function (u) {
        var uDone = u.submaterials.filter(function (s) {
          return completed.indexOf(s.id) !== -1;
        }).length;
        var isActiveUnit = u.id === unit.id;
        return (
          '<div class="sidebar-unit-group">' +
          '<button type="button" class="sidebar-unit-btn ' + (isActiveUnit ? "active-unit" : "") + '" data-toggle-unit="' + u.id + '">' +
          '<span>Unit ' + u.number + ': ' + esc(u.shortTitle) + '</span>' +
          '<span style="font-size:0.75rem;opacity:0.88">' + uDone + '/' + u.submaterials.length + '</span>' +
          '</button>' +
          '<ul class="sidebar-sub-list" data-unit-list="' + u.id + '">' +
          u.submaterials.map(function (s) {
            var sDone = completed.indexOf(s.id) !== -1;
            var sActive = s.id === sub.id;
            return (
              '<li>' +
              '<button type="button" class="sidebar-sub-btn ' + (sActive ? "active" : "") + '" data-go-sub="' + s.id + '">' +
              '<span class="sub-status-dot ' + (sDone ? "done" : "") + '">' + (sDone ? "✓" : "") + '</span>' +
              '<span><strong>' + esc(s.code) + '</strong> ' + esc(s.title) + '</span>' +
              '</button>' +
              '</li>'
            );
          }).join("") +
          '</ul>' +
          '</div>'
        );
      })
      .join("");

    var formulaHtml = sub.formula
      ? '<div class="formula-box">' +
        '<div style="font-size:0.8rem;text-transform:uppercase;letter-spacing:0.06em;color:#BAE2FD">Rumus Pengkajian Risiko Bencana</div>' +
        '<div class="formula-math">' + esc(sub.formula.expression) + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;font-size:0.86rem;margin-bottom:10px">' +
        sub.formula.symbols.map(function (sym) {
          return '<span style="background:rgba(255,255,255,0.12);padding:4px 10px;border-radius:6px">' + esc(sym) + '</span>';
        }).join("") +
        '</div>' +
        '<div style="background:rgba(255,255,255,0.1);padding:10px 14px;border-radius:8px;font-size:0.88rem;text-align:left">' +
        '<strong>' + esc(sub.formula.exampleTitle) + ':</strong> ' + esc(sub.formula.exampleText) +
        '</div>' +
        '</div>'
      : "";

    var diagramHtml = sub.diagramId
      ? '<div class="figure-box">' +
        window.APP_DIAGRAMS.renderById(sub.diagramId) +
        (sub.diagramCaption ? '<p class="figure-caption">' + esc(sub.diagramCaption) + '</p>' : "") +
        '</div>'
      : "";

    var tableHtml = sub.table
      ? '<div style="margin:18px 0">' +
        '<h4 style="margin-bottom:8px;font-size:0.96rem">' + esc(sub.table.title) + '</h4>' +
        '<div class="table-wrap" style="margin:0">' +
        '<table class="data-table">' +
        '<thead><tr>' + sub.table.headers.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + '</tr></thead>' +
        '<tbody>' +
        sub.table.rows.map(function (r) {
          return "<tr>" + r.map(function (cell, i) {
            return i === 0 ? "<td><strong>" + esc(cell) + "</strong></td>" : "<td>" + esc(cell) + "</td>";
          }).join("") + "</tr>";
        }).join("") +
        '</tbody>' +
        '</table>' +
        '</div>' +
        '</div>'
      : "";

    var unitStarterHtml = sub.id === unit.submaterials[0].id
      ? '<div class="callout callout-amber">' +
        '<div class="callout-title">Pertanyaan Pemantik Unit ' + unit.number + '</div>' +
        '<ol style="margin:0;padding-left:20px">' +
        unit.starterQuestions.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") +
        '</ol>' +
        '</div>'
      : "";

    var ctaActivityHtml = sub.ctaActivity
      ? '<div style="margin-top:18px">' +
        '<a href="' + sub.ctaActivity.route + '" class="btn btn-primary">' + esc(sub.ctaActivity.label) + ' &rarr;</a>' +
        '</div>'
      : "";

    container.innerHTML =
      '<div class="container">' +
      '<div class="materials-layout">' +
      /* Left Sidebar */
      '<aside class="materials-sidebar" aria-label="Daftar Unit dan Submateri">' +
      '<div style="margin-bottom:14px">' +
      '<div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:6px">' +
      '<strong>Progres Materi</strong>' +
      '<span>' + completed.length + '/' + totalCount + ' (' + pct + '%)</span>' +
      '</div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '</div>' +
      sidebarHtml +
      '</aside>' +

      /* Right Article */
      '<article class="material-article">' +
      '<div class="material-top-bar">' +
      '<div>' +
      '<span class="badge-sky">Unit ' + unit.number + ': ' + esc(unit.title) + '</span>' +
      '<h1 style="margin:8px 0 4px;font-size:clamp(1.35rem,2.5vw,1.8rem)">' + esc(sub.code) + ' ' + esc(sub.title) + '</h1>' +
      '<p style="margin:0;color:#475569;font-size:0.95rem">' + esc(sub.lead) + '</p>' +
      '</div>' +
      '<button id="toggleDoneBtn" type="button" class="btn ' + (isDone ? "btn-sky" : "btn-secondary") + ' btn-sm">' +
      (isDone ? "✓ Sudah Dipelajari" : "Tandai Sudah Dipelajari") +
      '</button>' +
      '</div>' +

      unitStarterHtml +

      /* 2. Penjelasan Materi Lengkap dan Sistematis */
      '<section>' +
      '<h2 style="font-size:1.14rem;margin-bottom:10px">Uraian Materi</h2>' +
      sub.explanation.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      '</section>' +

      /* 3. Definisi Konsep Penting */
      '<section class="material-section-card">' +
      '<h3><span class="badge-navy">Konsep Penting</span> Definisi Istilah Utama</h3>' +
      '<div class="concept-grid">' +
      sub.keyConcepts.map(function (c) {
        return '<div class="concept-pill-card"><strong>' + esc(c.term) + '</strong><span style="font-size:0.88rem;color:#334155">' + esc(c.def) + '</span></div>';
      }).join("") +
      '</div>' +
      '</section>' +

      /* 4. Penjelasan Mudah Dipahami Kelas XI */
      '<div class="callout" style="margin-top:18px">' +
      '<div class="callout-title">Memahami Secara Sederhana (Kelas XI)</div>' +
      '<p style="margin:0">' + esc(sub.studentFriendlyExplanation) + '</p>' +
      '</div>' +

      formulaHtml +
      diagramHtml +
      tableHtml +

      /* 5. Contoh Fenomena Kebencanaan di Indonesia */
      '<section class="material-section-card" style="background:#FFFBEB;border-color:#FDE68A">' +
      '<h3><span class="badge-amber">Konteks Indonesia</span> Contoh Fenomena Kebencanaan</h3>' +
      '<ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px">' +
      sub.indonesiaExamples.map(function (ex) { return "<li>" + esc(ex) + "</li>"; }).join("") +
      '</ul>' +
      '</section>' +

      /* 7. Contoh Penerapan dalam Kehidupan Sehari-hari */
      '<section class="material-section-card" style="background:#ECFDF5;border-color:#A7F3D0">' +
      '<h3><span class="badge-success">Penerapan Nyata</span> Dalam Kehidupan Sehari-hari</h3>' +
      '<p style="margin:0">' + esc(sub.dailyApplication) + '</p>' +
      '</section>' +

      /* 8. Rangkuman Singkat */
      '<section class="material-section-card" style="background:#EFF6FF;border-color:#BFDBFE">' +
      '<h3><span class="badge-sky">Intisari</span> Rangkuman Singkat</h3>' +
      '<p style="margin:0">' + esc(sub.summary) + '</p>' +
      '</section>' +

      /* 9. Pertanyaan Refleksi atau Pemantik */
      '<section class="material-section-card">' +
      '<h3><span class="badge-navy">Refleksi Diri</span> Pertanyaan Pemantik &amp; Refleksi</h3>' +
      '<ol style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px">' +
      sub.reflectionQuestions.map(function (rq) { return "<li>" + esc(rq) + "</li>"; }).join("") +
      '</ol>' +
      ctaActivityHtml +
      '</section>' +

      /* 10. Tombol Materi Sebelumnya dan Selanjutnya */
      '<div class="material-nav-footer">' +
      '<div>' +
      (prevItem
        ? '<a href="#/materi/' + prevItem.sub.id + '" class="btn btn-secondary">&larr; Sebelumnya: ' + esc(prevItem.sub.code) + ' ' + esc(prevItem.sub.title) + '</a>'
        : '<a href="#/peta-konsep" class="btn btn-secondary">&larr; Peta Konsep</a>') +
      '</div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      (nextItem
        ? '<button id="nextAndMarkBtn" type="button" class="btn btn-primary" data-next="' + nextItem.sub.id + '">Selesai &amp; Lanjut: ' + esc(nextItem.sub.code) + ' &rarr;</button>'
        : '<a href="#/aktivitas" class="btn btn-primary">Lanjut ke Aktivitas Pembelajaran &rarr;</a>') +
      '</div>' +
      '</div>' +
      '</article>' +
      '</div>' +
      '</div>';

    container.querySelectorAll("[data-go-sub]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.location.hash = "#/materi/" + btn.getAttribute("data-go-sub");
      });
    });

    container.querySelectorAll("[data-toggle-unit]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var uid = btn.getAttribute("data-toggle-unit");
        var list = container.querySelector('[data-unit-list="' + uid + '"]');
        if (list) {
          list.hidden = !list.hidden;
        }
      });
    });

    var toggleBtn = document.getElementById("toggleDoneBtn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        var nowDone = window.APP_STORAGE.toggleSubmaterialComplete(sub.id);
        window.APP_MAIN.updateProgressIndicators();
        window.APP_MAIN.showToast(nowDone ? "Submateri ditandai selesai!" : "Tanda selesai dibatalkan.");
        renderMaterials(container, sub.id);
      });
    }

    var nextBtn = document.getElementById("nextAndMarkBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        window.APP_STORAGE.markSubmaterialComplete(sub.id);
        window.APP_MAIN.updateProgressIndicators();
        window.location.hash = "#/materi/" + nextBtn.getAttribute("data-next");
      });
    }
  }

  window.APP_PAGES.materials = renderMaterials;
})();
