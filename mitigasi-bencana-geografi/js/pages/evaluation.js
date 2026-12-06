window.APP_PAGES = window.APP_PAGES || {};

(function () {
  var currentStepIndex = 0;
  var viewMode = "single"; // "single" or "all"

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderEvaluation(container) {
    var evalData = window.APP_DATA.evaluation;
    var st = window.APP_STORAGE.getState().evaluation;
    var pgList = evalData.multipleChoice;

    var pgScore = 0;
    pgList.forEach(function (q) {
      if (st.pgAnswers[q.no] === q.answer) pgScore++;
    });
    var essaySum =
      (Number(st.essayScores[1]) || 0) +
      (Number(st.essayScores[2]) || 0) +
      (Number(st.essayScores[3]) || 0);
    var totalScore40 = pgScore + essaySum;
    var finalGrade100 = Math.round((totalScore40 / 40) * 100);

    var navPills = pgList
      .map(function (q, idx) {
        var classes = ["quiz-num-btn"];
        if (viewMode === "single" && idx === currentStepIndex) classes.push("current");
        if (st.pgSubmitted) {
          classes.push(st.pgAnswers[q.no] === q.answer ? "correct" : "wrong");
        } else if (st.pgAnswers[q.no]) {
          classes.push("answered");
        }
        return '<button type="button" class="' + classes.join(" ") + '" data-q-idx="' + idx + '">' + q.no + '</button>';
      })
      .join("");

    var questionsToShow = viewMode === "single" ? [pgList[currentStepIndex]] : pgList;

    var pgQuestionsHtml = questionsToShow
      .map(function (q) {
        var userChoice = st.pgAnswers[q.no] || "";
        var optionsHtml = Object.keys(q.options)
          .map(function (letter) {
            var cls = ["option-label"];
            if (userChoice === letter) cls.push("selected");
            if (st.pgSubmitted) {
              if (letter === q.answer) cls.push("is-correct");
              else if (userChoice === letter && letter !== q.answer) cls.push("is-wrong");
            }
            return (
              '<label class="' + cls.join(" ") + '">' +
              '<input type="radio" name="pg_q_' + q.no + '" value="' + letter + '" ' +
              (userChoice === letter ? "checked" : "") + ' ' +
              (st.pgSubmitted ? "disabled" : "") + ' />' +
              '<span><strong>' + letter + '.</strong> ' + esc(q.options[letter]) + '</span>' +
              '</label>'
            );
          })
          .join("");

        var feedbackHtml = "";
        if (st.pgSubmitted) {
          var ok = userChoice === q.answer;
          feedbackHtml =
            '<div class="callout ' + (ok ? "callout-emerald" : "") + '" style="margin-top:10px;' + (!ok ? "background:#FEF2F2;border-left-color:#DC2626" : "") + '">' +
            '<div class="callout-title">' + (ok ? "✓ Jawaban Benar" : "✕ Kurang Tepat — Kunci Jawaban: " + q.answer) + '</div>' +
            '<p style="margin:0;font-size:0.9rem">' + esc(q.explanation) + '</p>' +
            '</div>';
        }

        return (
          '<div class="card" style="margin-bottom:14px">' +
          '<div style="font-size:0.8rem;font-weight:700;color:#0369A1;margin-bottom:4px">SOAL ' + q.no + ' DARI ' + pgList.length + '</div>' +
          '<p style="font-weight:700;font-size:1.02rem;color:#0B1F3A">' + esc(q.question) + '</p>' +
          '<div>' + optionsHtml + '</div>' +
          feedbackHtml +
          '</div>'
        );
      })
      .join("");

    var stepNavControls =
      viewMode === "single"
        ? '<div style="display:flex;justify-content:space-between;gap:10px;margin-bottom:16px">' +
          '<button id="prevQBtn" type="button" class="btn btn-secondary btn-sm" ' + (currentStepIndex === 0 ? "disabled" : "") + '>&larr; Soal Sebelumnya</button>' +
          '<button id="nextQBtn" type="button" class="btn btn-secondary btn-sm" ' + (currentStepIndex === pgList.length - 1 ? "disabled" : "") + '>Soal Berikutnya &rarr;</button>' +
          '</div>'
        : "";

    var pgResultBanner = st.pgSubmitted
      ? '<div class="callout callout-navy" style="margin-bottom:16px">' +
        '<div class="callout-title">Hasil Tes Pilihan Ganda</div>' +
        '<p style="margin:0">Skor Pilihan Ganda: <strong>' + pgScore + ' / 10</strong> (Nilai PG = <strong>' + Math.round((pgScore / 10) * 100) + '</strong>). Lihat pembahasan tiap soal di bawah, lalu lanjutkan mengerjakan Soal Analisis Fenomena Kebencanaan untuk menghitung Nilai Akhir modul.</p>' +
        '</div>'
      : "";

    var essayHtml = evalData.essayAnalysis
      .map(function (es) {
        var ans = st.essayAnswers[es.no] || "";
        var selfScore = st.essayScores[es.no] || 0;
        var rubricBox = st.essayChecked
          ? '<div class="callout callout-amber" style="margin-top:10px">' +
            '<div class="callout-title">Pedoman Jawaban &amp; Penskoran (Skor Maksimal: ' + es.maxScore + ')</div>' +
            '<p style="margin:0 0 10px;font-size:0.9rem">' + esc(es.rubricPoints) + '</p>' +
            '<label class="form-label" for="selfScore_' + es.no + '">Penilaian Mandiri Skor Soal ' + es.no + ' (0–10):</label>' +
            '<input id="selfScore_' + es.no + '" type="number" min="0" max="10" class="form-control self-score-input" data-eno="' + es.no + '" value="' + selfScore + '" style="max-width:140px" />' +
            '</div>'
          : "";

        return (
          '<div class="card" style="margin-bottom:14px">' +
          '<span class="badge-navy">Soal Analisis ' + es.no + ' (Skor Maks: ' + es.maxScore + ')</span>' +
          '<p style="font-weight:600;margin:8px 0 10px;color:#0B1F3A">' + esc(es.prompt) + '</p>' +
          '<textarea class="form-control essay-input" data-eno="' + es.no + '" rows="4" placeholder="Tuliskan analisis lengkapmu berdasarkan materi modul...">' + esc(ans) + '</textarea>' +
          rubricBox +
          '</div>'
        );
      })
      .join("");

    container.innerHTML =
      '<div class="container">' +
      '<div class="page-hero-card">' +
      '<span class="badge-amber">Navigasi 10 • Tes Sumatif Modul</span>' +
      '<h1>Evaluasi Pembelajaran</h1>' +
      '<p>Terdiri atas 10 soal pilihan ganda (A–E) dan 3 soal analisis fenomena kebencanaan sesuai modul. Nilai dihitung otomatis beserta pembahasan jawaban.</p>' +
      '</div>' +

      /* Section A: Pilihan Ganda */
      '<div class="card" style="margin-bottom:24px">' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px">' +
      '<div>' +
      '<span class="badge-sky">Bagian A</span>' +
      '<h2 style="margin:6px 0 0">Soal Pilihan Ganda (10 Nomor)</h2>' +
      '</div>' +
      '<div style="display:flex;gap:8px">' +
      '<button id="modeSingleBtn" type="button" class="btn btn-sm ' + (viewMode === "single" ? "btn-navy" : "btn-secondary") + '">Per Soal</button>' +
      '<button id="modeAllBtn" type="button" class="btn btn-sm ' + (viewMode === "all" ? "btn-navy" : "btn-secondary") + '">Semua Soal</button>' +
      '</div>' +
      '</div>' +

      '<div class="quiz-question-nav">' + navPills + '</div>' +
      pgResultBanner +
      pgQuestionsHtml +
      stepNavControls +

      '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:8px">' +
      (!st.pgSubmitted
        ? '<button id="submitPgBtn" type="button" class="btn btn-primary">Kumpulkan &amp; Hitung Nilai Pilihan Ganda</button>'
        : '<button id="retryEvalBtn" type="button" class="btn btn-primary">Ulangi Evaluasi</button>') +
      '</div>' +
      '</div>' +

      /* Section B: Analisis Fenomena Kebencanaan */
      '<div class="card">' +
      '<span class="badge-amber">Bagian B • Uraian Kontekstual</span>' +
      '<h2 style="margin:6px 0 6px">Soal Analisis Fenomena Kebencanaan</h2>' +
      '<p style="color:#475569">Jawablah ketiga kasus di bawah ini, lalu klik tombol tampilkan pedoman jawaban untuk mencocokkan poin analisis dan menghitung proyeksi Nilai Akhir modul.</p>' +
      essayHtml +
      '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px">' +
      '<button id="checkEssayBtn" type="button" class="btn btn-navy">' + (st.essayChecked ? "Perbarui Skor Akhir" : "Periksa Pedoman Jawaban &amp; Hitung Nilai Akhir") + '</button>' +
      '</div>' +

      (st.pgSubmitted || st.essayChecked
        ? '<div class="callout callout-emerald" style="margin-top:18px">' +
          '<div class="callout-title">Rekapitulasi Nilai Akhir Modul</div>' +
          '<p style="margin:0">Rumus modul (halaman 31): <code>Nilai Akhir = (Skor Pilihan Ganda + Skor Analisis) ÷ 40 × 100</code><br>' +
          'Skor Pilihan Ganda: <strong>' + pgScore + '/10</strong> • Skor Analisis (Mandiri): <strong>' + essaySum + '/30</strong> → ' +
          '<strong style="font-size:1.15rem">Nilai Akhir = ' + finalGrade100 + ' / 100</strong></p>' +
          '</div>'
        : "") +
      '</div>' +
      '</div>';

    /* Event bindings */
    container.querySelectorAll("[data-q-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentStepIndex = parseInt(btn.getAttribute("data-q-idx"), 10);
        renderEvaluation(container);
      });
    });

    document.getElementById("modeSingleBtn").addEventListener("click", function () {
      viewMode = "single";
      renderEvaluation(container);
    });
    document.getElementById("modeAllBtn").addEventListener("click", function () {
      viewMode = "all";
      renderEvaluation(container);
    });

    var prevBtn = document.getElementById("prevQBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        if (currentStepIndex > 0) {
          currentStepIndex--;
          renderEvaluation(container);
        }
      });
    }
    var nextBtn = document.getElementById("nextQBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        if (currentStepIndex < pgList.length - 1) {
          currentStepIndex++;
          renderEvaluation(container);
        }
      });
    }

    container.querySelectorAll('input[type="radio"]').forEach(function (radio) {
      radio.addEventListener("change", function () {
        var qNo = radio.name.replace("pg_q_", "");
        window.APP_STORAGE.update(function (s) {
          s.evaluation.pgAnswers[qNo] = radio.value;
        });
        renderEvaluation(container);
      });
    });

    var submitPg = document.getElementById("submitPgBtn");
    if (submitPg) {
      submitPg.addEventListener("click", function () {
        window.APP_STORAGE.update(function (s) {
          s.evaluation.pgSubmitted = true;
        });
        viewMode = "all";
        renderEvaluation(container);
        window.APP_MAIN.showToast("Pilihan ganda dikumpulkan! Pembahasan tersedia.");
      });
    }

    var retryBtn = document.getElementById("retryEvalBtn");
    if (retryBtn) {
      retryBtn.addEventListener("click", function () {
        window.APP_STORAGE.resetEvaluation();
        currentStepIndex = 0;
        viewMode = "single";
        renderEvaluation(container);
        window.APP_MAIN.showToast("Evaluasi diulang. Selamat mengerjakan!");
      });
    }

    container.querySelectorAll(".essay-input").forEach(function (ta) {
      ta.addEventListener("input", function () {
        var eno = ta.getAttribute("data-eno");
        window.APP_STORAGE.update(function (s) {
          s.evaluation.essayAnswers[eno] = ta.value;
        });
      });
    });

    container.querySelectorAll(".self-score-input").forEach(function (inp) {
      inp.addEventListener("change", function () {
        var eno = inp.getAttribute("data-eno");
        var v = Math.max(0, Math.min(10, Number(inp.value) || 0));
        window.APP_STORAGE.update(function (s) {
          s.evaluation.essayScores[eno] = v;
        });
        renderEvaluation(container);
      });
    });

    document.getElementById("checkEssayBtn").addEventListener("click", function () {
      window.APP_STORAGE.update(function (s) {
        s.evaluation.essayChecked = true;
      });
      renderEvaluation(container);
      window.APP_MAIN.showToast("Pedoman jawaban soal analisis ditampilkan.");
    });
  }

  window.APP_PAGES.evaluation = renderEvaluation;
})();
