window.APP_STORAGE = (function () {
  var KEY = "geo_mitigasi_bencana_v1";

  var defaultState = {
    completedSubmaterials: [],
    lastSubmaterial: "u1-1",
    activity1: { answers: {}, checked: false },
    activity2: {
      rows: [
        { wilayah: "", bencana: "", faktor: "", pengamatan: "" }
      ]
    },
    activity3: {
      calcH: 4,
      calcV: 4,
      calcC: 2,
      caseRC: "",
      caseRD: "",
      caseHigher: "",
      caseEfforts: "",
      checked: false
    },
    activity4: {
      identifiedNodes: [],
      furthestRoom: "",
      exitRoute: "",
      assemblyPoint: "",
      hazardsToWatch: "",
      familyItems: ""
    },
    structuredTask: {
      wilayah: "",
      jenisBencana: "",
      karakteristik: "",
      faktorAlamManusia: "",
      hScore: 3,
      vScore: 3,
      cScore: 3,
      dampakSosialEkonomiLingkungan: "",
      rancanganMitigasi: ""
    },
    evaluation: {
      pgAnswers: {},
      pgSubmitted: false,
      essayAnswers: {},
      essayScores: { 1: 0, 2: 0, 3: 0 },
      essayChecked: false
    }
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return clone(defaultState);
      var parsed = JSON.parse(raw);
      return deepMerge(clone(defaultState), parsed);
    } catch (e) {
      return clone(defaultState);
    }
  }

  function deepMerge(target, source) {
    if (!source || typeof source !== "object") return target;
    Object.keys(source).forEach(function (k) {
      if (
        source[k] &&
        typeof source[k] === "object" &&
        !Array.isArray(source[k]) &&
        target[k] &&
        typeof target[k] === "object" &&
        !Array.isArray(target[k])
      ) {
        target[k] = deepMerge(target[k], source[k]);
      } else {
        target[k] = source[k];
      }
    });
    return target;
  }

  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors gracefully
    }
  }

  var state = load();

  return {
    getState: function () {
      return state;
    },
    update: function (updater) {
      updater(state);
      save(state);
      return state;
    },
    toggleSubmaterialComplete: function (subId) {
      var idx = state.completedSubmaterials.indexOf(subId);
      if (idx === -1) {
        state.completedSubmaterials.push(subId);
      } else {
        state.completedSubmaterials.splice(idx, 1);
      }
      save(state);
      return idx === -1;
    },
    markSubmaterialComplete: function (subId) {
      if (state.completedSubmaterials.indexOf(subId) === -1) {
        state.completedSubmaterials.push(subId);
        save(state);
      }
    },
    setLastSubmaterial: function (subId) {
      state.lastSubmaterial = subId;
      save(state);
    },
    resetEvaluation: function () {
      state.evaluation = clone(defaultState.evaluation);
      save(state);
    }
  };
})();
