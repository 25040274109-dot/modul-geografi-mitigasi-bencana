window.APP_MAIN = (function () {
  var MENU_ITEMS = [
    { num: 1, key: "beranda", label: "Beranda", hash: "#/beranda" },
    { num: 2, key: "petunjuk", label: "Petunjuk Penggunaan", hash: "#/petunjuk" },
    { num: 3, key: "tujuan", label: "Tujuan Pembelajaran", hash: "#/tujuan" },
    { num: 4, key: "peta-konsep", label: "Peta Konsep", hash: "#/peta-konsep" },
    { num: 5, key: "materi", label: "Materi Pembelajaran", hash: "#/materi" },
    { num: 6, key: "aktivitas", label: "Aktivitas Pembelajaran", hash: "#/aktivitas" },
    { num: 7, key: "sumber-digital", label: "Sumber Belajar Digital", hash: "#/sumber-digital" },
    { num: 8, key: "rangkuman", label: "Rangkuman", hash: "#/rangkuman" },
    { num: 9, key: "tugas", label: "Tugas Terstruktur", hash: "#/tugas" },
    { num: 10, key: "evaluasi", label: "Evaluasi", hash: "#/evaluasi" },
    { num: 11, key: "glosarium", label: "Glosarium", hash: "#/glosarium" },
    { num: 12, key: "daftar-pustaka", label: "Daftar Pustaka", hash: "#/daftar-pustaka" },
    { num: 13, key: "tentang", label: "Tentang Modul", hash: "#/tentang" }
  ];

  function totalSubmaterialsCount() {
    return window.APP_DATA.units.reduce(function (acc, u) {
      return acc + u.submaterials.length;
    }, 0);
  }

  function updateProgressIndicators() {
    var done = window.APP_STORAGE.getState().completedSubmaterials.length;
    var total = totalSubmaterialsCount();
    var pct = total ? Math.round((done / total) * 100) : 0;

    var pillText = document.getElementById("headerProgressText");
    if (pillText) pillText.textContent = done + "/" + total + " Materi";

    var drawerPct = document.getElementById("drawerProgressPct");
    if (drawerPct) drawerPct.textContent = pct + "%";

    var drawerBar = document.getElementById("drawerProgressBar");
    if (drawerBar) drawerBar.style.width = pct + "%";
  }

  function renderFooterTeam() {
    var el = document.getElementById("footerTeamList");
    if (!el) return;
    el.innerHTML = window.APP_DATA.moduleMeta.teamMembers
      .map(function (m) {
        return (
          '<li>' +
          '<span class="footer-team-name">' + m.no + ". " + m.name + "</span>" +
          '<span class="footer-team-nim">NIM ' + m.nim + "</span>" +
          "</li>"
        );
      })
      .join("");
  }

  function buildNavMenus(activeKey) {
    var subnav = document.getElementById("subnavInner");
    if (subnav) {
      subnav.innerHTML = MENU_ITEMS.map(function (m) {
        return (
          '<a href="' + m.hash + '" class="subnav-item ' + (m.key === activeKey ? "active" : "") + '">' +
          m.label +
          "</a>"
        );
      }).join("");
    }

    var drawerList = document.getElementById("drawerNavList");
    if (drawerList) {
      drawerList.innerHTML = MENU_ITEMS.map(function (m) {
        return (
          '<a href="' + m.hash + '" class="drawer-link ' + (m.key === activeKey ? "active" : "") + '">' +
          '<span class="drawer-num">' + m.num + "</span>" +
          "<span>" + m.label + "</span>" +
          "</a>"
        );
      }).join("");
      drawerList.querySelectorAll(".drawer-link").forEach(function (link) {
        link.addEventListener("click", closeDrawer);
      });
    }

    document.querySelectorAll(".quick-link").forEach(function (ql) {
      var nav = ql.getAttribute("data-nav");
      if (nav === activeKey) ql.classList.add("active");
      else ql.classList.remove("active");
    });
  }

  function openDrawer() {
    var drawer = document.getElementById("mainNavDrawer");
    var backdrop = document.getElementById("drawerBackdrop");
    if (drawer) drawer.hidden = false;
    if (backdrop) backdrop.hidden = false;
    var t1 = document.getElementById("menuToggleBtn");
    var t2 = document.getElementById("allMenuBtn");
    if (t1) t1.setAttribute("aria-expanded", "true");
    if (t2) t2.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    var drawer = document.getElementById("mainNavDrawer");
    var backdrop = document.getElementById("drawerBackdrop");
    if (drawer) drawer.hidden = true;
    if (backdrop) backdrop.hidden = true;
    var t1 = document.getElementById("menuToggleBtn");
    var t2 = document.getElementById("allMenuBtn");
    if (t1) t1.setAttribute("aria-expanded", "false");
    if (t2) t2.setAttribute("aria-expanded", "false");
  }

  function parseHash() {
    var raw = window.location.hash || "#/beranda";
    var cleaned = raw.replace(/^#\/?/, "");
    var parts = cleaned.split("?");
    var pathParts = parts[0].split("/").filter(Boolean);
    var query = {};
    if (parts[1]) {
      parts[1].split("&").forEach(function (kv) {
        var pair = kv.split("=");
        if (pair[0]) query[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1] || "");
      });
    }
    return {
      route: pathParts[0] || "beranda",
      param: pathParts[1] || "",
      query: query
    };
  }

  function renderRoute() {
    var parsed = parseHash();
    var main = document.getElementById("mainContent");
    if (!main) return;

    var key = parsed.route;
    var validKeys = MENU_ITEMS.map(function (m) { return m.key; });
    if (validKeys.indexOf(key) === -1) key = "beranda";

    buildNavMenus(key);
    updateProgressIndicators();

    switch (key) {
      case "beranda":
        window.APP_PAGES.home(main);
        break;
      case "petunjuk":
        window.APP_PAGES.guide(main);
        break;
      case "tujuan":
        window.APP_PAGES.objectives(main);
        break;
      case "peta-konsep":
        window.APP_PAGES.conceptMap(main);
        break;
      case "materi":
        window.APP_PAGES.materials(main, parsed.param);
        break;
      case "aktivitas":
        window.APP_PAGES.activities(main, parsed.query.tab);
        break;
      case "sumber-digital":
        window.APP_PAGES.digitalSources(main);
        break;
      case "rangkuman":
        window.APP_PAGES.summary(main);
        break;
      case "tugas":
        window.APP_PAGES.structuredTask(main);
        break;
      case "evaluasi":
        window.APP_PAGES.evaluation(main);
        break;
      case "glosarium":
        window.APP_PAGES.glossary(main);
        break;
      case "daftar-pustaka":
        window.APP_PAGES.bibliography(main);
        break;
      case "tentang":
        window.APP_PAGES.about(main);
        break;
      default:
        window.APP_PAGES.home(main);
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function showToast(msg) {
    var region = document.getElementById("toastRegion");
    if (!region) return;
    var t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    region.appendChild(t);
    setTimeout(function () {
      if (t.parentNode) t.parentNode.removeChild(t);
    }, 3000);
  }

  function init() {
    renderFooterTeam();
    updateProgressIndicators();

    var menuBtn = document.getElementById("menuToggleBtn");
    var allMenuBtn = document.getElementById("allMenuBtn");
    var closeBtn = document.getElementById("closeDrawerBtn");
    var backdrop = document.getElementById("drawerBackdrop");

    if (menuBtn) menuBtn.addEventListener("click", openDrawer);
    if (allMenuBtn) allMenuBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeDrawer();
    });

    window.addEventListener("hashchange", renderRoute);
    renderRoute();
  }

  document.addEventListener("DOMContentLoaded", init);

  return {
    updateProgressIndicators: updateProgressIndicators,
    renderFooterTeam: renderFooterTeam,
    showToast: showToast
  };
})();
