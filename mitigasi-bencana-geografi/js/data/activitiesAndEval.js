window.APP_DATA = window.APP_DATA || {};

window.APP_DATA.activities = {
  activity1: {
    title: "Aktivitas 1 – Memilah Peristiwa Menjadi Jenis dan Karakteristik",
    instruction:
      "Perhatikan sepuluh kejadian kebencanaan di bawah ini (sesuai modul halaman 14). Tugasmu: (a) kelompokkan setiap kejadian ke dalam bencana alam geologi, bencana alam hidrometeorologi, bencana nonalam, atau bencana sosial; (b) tentukan apakah datangnya mendadak atau perlahan.",
    typeOptions: [
      { value: "geologi", label: "Bencana Alam Geologi" },
      { value: "hidrometeorologi", label: "Bencana Alam Hidrometeorologi" },
      { value: "nonalam", label: "Bencana Nonalam" },
      { value: "sosial", label: "Bencana Sosial" }
    ],
    speedOptions: [
      { value: "mendadak", label: "Mendadak / Cepat" },
      { value: "perlahan", label: "Perlahan / Bertahap" }
    ],
    items: [
      {
        id: 1,
        text: "Gempa merusak rumah",
        correctType: "geologi",
        correctSpeed: "mendadak",
        explanation: "Gempa bumi dipicu pelepasan energi pergeseran batuan kerak bumi (geologi) dan datang mendadak tanpa peringatan sebelumnya."
      },
      {
        id: 2,
        text: "Air laut surut lalu naik tiba-tiba",
        correctType: "geologi",
        correctSpeed: "mendadak",
        explanation: "Gejala ini merupakan ciri tsunami akibat pergeseran dasar laut mendadak (geologi) yang gelombangnya datang cepat dalam hitungan menit hingga puluhan menit."
      },
      {
        id: 3,
        text: "Hujan seminggu menyebabkan sungai meluap",
        correctType: "hidrometeorologi",
        correctSpeed: "perlahan",
        explanation: "Dipicu curah hujan berkelanjutan (hidrometeorologi); meluapnya sungai setelah hujan seminggu didahului kenaikan muka air secara bertahap/dapat dipantau dari curah hujan (juga cepat bila puncak banjir bandang)."
      },
      {
        id: 4,
        text: "Hujan lebat memicu tanah bergerak di lereng",
        correctType: "hidrometeorologi",
        correctSpeed: "mendadak",
        explanation: "Tanah longsor dipicu hujan lebat dan kejenuhan air lereng (berkaitan erat dengan hidrometeorologi & kondisi lereng), dan saat terjadi lereng bergerak cepat/mendadak."
      },
      {
        id: 5,
        text: "Tanaman gagal panen karena lima bulan tanpa hujan",
        correctType: "hidrometeorologi",
        correctSpeed: "perlahan",
        explanation: "Kekeringan akibat ketiadaan hujan selama berbulan-bulan merupakan bencana hidrometeorologi yang datang secara perlahan."
      },
      {
        id: 6,
        text: "Abu vulkanik menutupi desa",
        correctType: "geologi",
        correctSpeed: "perlahan",
        explanation: "Abu vulkanik berasal dari letusan gunung api (geologi); pada modul Tabel 3, aktivitas gunung api dapat dipantau bertahap hingga mendadak (status naik dalam hitungan hari hingga minggu)."
      },
      {
        id: 7,
        text: "Angin berputar merusak atap",
        correctType: "hidrometeorologi",
        correctSpeed: "mendadak",
        explanation: "Puting beliung/cuaca ekstrem merupakan bencana hidrometeorologi akibat gangguan atmosfer yang muncul cepat dan mendadak."
      },
      {
        id: 8,
        text: "Wabah penyakit di pengungsian",
        correctType: "nonalam",
        correctSpeed: "perlahan",
        explanation: "Menurut UU No. 24 Tahun 2007, epidemi dan wabah penyakit dikategorikan sebagai bencana nonalam yang berkembang bertahap."
      },
      {
        id: 9,
        text: "Kebakaran lahan gambut di musim kemarau",
        correctType: "hidrometeorologi",
        correctSpeed: "perlahan",
        explanation: "Karhutla pada lahan gambut di musim kemarau termasuk bencana hidrometeorologi (dipicu kekeringan/El Niño dan aktivitas manusia) yang meluas bertahap."
      },
      {
        id: 10,
        text: "Konflik antarkelompok warga",
        correctType: "sosial",
        correctSpeed: "mendadak",
        explanation: "Konflik sosial antarkelompok masyarakat termasuk bencana sosial menurut UU No. 24 Tahun 2007 (dapat meletus mendadak maupun berkembang bertahap)."
      }
    ]
  },
  activity3Case: {
    H: 5,
    wilayahC: { V: 4, C: 2, expectedR: 10 },
    wilayahD: { V: 3, C: 5, expectedR: 3 },
    discussion:
      "Wilayah C memiliki risiko R = (5 × 4) ÷ 2 = 10, sedangkan Wilayah D memiliki R = (5 × 3) ÷ 5 = 3. Meskipun ancaman tsunaminya sama (H = 5), risiko Wilayah C lebih dari tiga kali lipat lebih besar dibanding Wilayah D karena kerentanannya lebih tinggi dan kapasitasnya rendah. Tiga upaya menurunkan risiko Wilayah C: (1) memasang sirene peringatan dini tsunami dan membangun jalur/rambu evakuasi serta latihan warga → menaikkan Kapasitas (C); (2) menata permukiman menjauhi bibir pantai atau memperkuat bangunan evakuasi vertikal → menurunkan Kerentanan (V); (3) menanam hutan pantai/mangrove sebagai peredam gelombang → membantu menekan dampak Bahaya (H) dan kerentanan lingkungan."
  }
};

window.APP_DATA.evaluation = {
  multipleChoice: [
    {
      no: 1,
      question: "Peristiwa atau rangkaian peristiwa yang mengancam dan mengganggu kehidupan serta penghidupan masyarakat disebut ….",
      options: {
        A: "bahaya",
        B: "kerentanan",
        C: "bencana",
        D: "mitigasi",
        E: "kapasitas"
      },
      answer: "C",
      explanation: "Menurut UU Nomor 24 Tahun 2007, bencana adalah peristiwa atau rangkaian peristiwa yang mengancam dan mengganggu kehidupan serta penghidupan masyarakat sehingga menimbulkan korban jiwa, kerusakan lingkungan, kerugian harta benda, dan dampak psikologis."
    },
    {
      no: 2,
      question: "Kondisi yang membuat suatu wilayah atau masyarakat mudah terdampak bencana disebut ….",
      options: {
        A: "bahaya",
        B: "kerentanan",
        C: "paparan",
        D: "kapasitas",
        E: "evakuasi"
      },
      answer: "B",
      explanation: "Kerentanan (vulnerability) adalah kondisi fisik, sosial, ekonomi, atau lingkungan yang menyebabkan orang atau wilayah mudah terdampak ketika bahaya terjadi."
    },
    {
      no: 3,
      question: "Hubungan yang benar antara risiko (R), bahaya (H), kerentanan (V), dan kapasitas (C) adalah ….",
      options: {
        A: "R = (H × C) ÷ V",
        B: "R = (V × C) ÷ H",
        C: "R = H + V + C",
        D: "R = (H × V) ÷ C",
        E: "R = H ÷ (V × C)"
      },
      answer: "D",
      explanation: "Sesuai pedoman pengkajian risiko bencana BNPB dalam modul, risiko berbanding lurus dengan bahaya dan kerentanan, serta berbanding terbalik dengan kapasitas: R = (H × V) ÷ C."
    },
    {
      no: 4,
      question: "Penyebab utama tingginya potensi gempa bumi dan gunung api di Indonesia adalah ….",
      options: {
        A: "curah hujan tinggi",
        B: "pertemuan lempeng tektonik",
        C: "letak di khatulistiwa",
        D: "pengaruh angin muson",
        E: "banyaknya sungai"
      },
      answer: "B",
      explanation: "Indonesia terletak di pertemuan tiga lempeng tektonik besar (Indo-Australia, Eurasia, dan Pasifik) serta dilalui jalur Cincin Api Pasifik dan Sirkum Mediterania, sehingga aktivitas gempa dan vulkanik sangat tinggi."
    },
    {
      no: 5,
      question: "Berikut ini yang termasuk bencana hidrometeorologi adalah ….",
      options: {
        A: "gempa bumi",
        B: "tsunami",
        C: "letusan gunung api",
        D: "banjir",
        E: "likuefaksi"
      },
      answer: "D",
      explanation: "Banjir berkaitan dengan air dan cuaca (hidrometeorologi), sedangkan gempa bumi, tsunami, letusan gunung api, dan likuefaksi termasuk bencana geologi."
    },
    {
      no: 6,
      question: "BNPB mencatat bahwa pada tahun 2025 sebagian besar kejadian bencana alam di Indonesia berupa bencana ….",
      options: {
        A: "geologi",
        B: "hidrometeorologi",
        C: "sosial",
        D: "luar angkasa",
        E: "nonalam"
      },
      answer: "B",
      explanation: "Pada tahun 2025, BNPB mencatat 3.176 kejadian bencana alam di Indonesia dan sekitar 99 persen di antaranya adalah bencana hidrometeorologi seperti banjir, tanah longsor, dan cuaca ekstrem."
    },
    {
      no: 7,
      question: "Contoh mitigasi struktural adalah ….",
      options: {
        A: "penyuluhan kebencanaan",
        B: "pembuatan peta rawan bencana",
        C: "membangun tanggul dan drainase",
        D: "simulasi evakuasi",
        E: "penyusunan tata ruang"
      },
      answer: "C",
      explanation: "Mitigasi struktural adalah upaya fisik dengan membangun atau memperkuat sarana dan prasarana, seperti tanggul, drainase, sabo dam, dan bangunan tahan gempa. Pilihan lain merupakan mitigasi nonstruktural."
    },
    {
      no: 8,
      question: "Contoh mitigasi nonstruktural adalah ….",
      options: {
        A: "membangun sabo dam",
        B: "menanam mangrove",
        C: "memasang sirene",
        D: "melatih warga melalui simulasi evakuasi",
        E: "membangun tembok laut"
      },
      answer: "D",
      explanation: "Melatih warga melalui simulasi evakuasi adalah upaya nonfisik untuk meningkatkan pengetahuan dan kapasitas masyarakat (mitigasi nonstruktural)."
    },
    {
      no: 9,
      question: "Tingkat aktivitas gunung api yang paling tinggi menurut PVMBG adalah ….",
      options: {
        A: "Normal",
        B: "Waspada",
        C: "Siaga",
        D: "Awas",
        E: "Aman"
      },
      answer: "D",
      explanation: "Empat tingkat aktivitas gunung api PVMBG berturut-turut dari terendah ke tertinggi adalah Level I Normal, Level II Waspada, Level III Siaga, dan Level IV Awas (erupsi berlangsung atau segera terjadi)."
    },
    {
      no: 10,
      question: "Tindakan yang tepat jika terjadi gempa saat berada di dalam ruangan adalah ….",
      options: {
        A: "berlari ke lantai atas",
        B: "berlindung di bawah meja kokoh dan melindungi kepala",
        C: "berdiri di dekat jendela",
        D: "menggunakan lift",
        E: "bersembunyi di dekat lemari tinggi"
      },
      answer: "B",
      explanation: "Panduan resmi saat gempa di dalam ruangan adalah Drop, Cover, Hold On: merunduk, berlindung di bawah meja yang kokoh sambil melindungi kepala, dan berpegangan hingga guncangan berhenti."
    }
  ],
  essayAnalysis: [
    {
      no: 1,
      prompt:
        "Sebuah desa berada di lereng curam yang gundul. Warganya padat, banyak yang lansia, rumah dibangun di tepi lereng, dan desa tidak memiliki sistem peringatan dini. Saat hujan lebat berhari-hari, terjadi tanah longsor. Analisislah unsur bahaya, kerentanan, dan kapasitas pada kasus tersebut, lalu usulkan dua upaya mitigasi untuk menurunkan risiko!",
      maxScore: 10,
      rubricPoints:
        "Bahaya: hujan lebat dan lereng curam. Kerentanan: lereng gundul, rumah di tepi lereng, penduduk padat dan banyak lansia. Kapasitas: rendah karena tanpa peringatan dini. Mitigasi: menanam vegetasi berakar kuat atau terasering; membuat sistem peringatan dini dan jalur evakuasi; relokasi bertahap rumah dari tepi lereng."
    },
    {
      no: 2,
      prompt:
        "Pada gempa Palu 2018, dampak yang terjadi sangat besar karena gempa disertai tsunami dan likuefaksi. Jelaskan mengapa wilayah yang berada di dekat sesar aktif, di pesisir teluk, dan di atas tanah jenuh air memiliki risiko tinggi, dan sebutkan dua upaya mitigasi yang relevan!",
      maxScore: 10,
      rubricPoints:
        "Sesar aktif menghasilkan gempa dangkal yang kuat; pesisir teluk rawan tsunami; tanah aluvial jenuh air rawan likuefaksi; permukiman padat meningkatkan paparan. Mitigasi: peta kawasan rawan dan tata ruang; bangunan tahan gempa; latihan evakuasi dan peringatan dini."
    },
    {
      no: 3,
      prompt:
        "Sebuah kota di tepi sungai sering mengalami banjir setiap musim hujan. Bandingkan upaya mitigasi struktural dan nonstruktural yang dapat dilakukan, lalu rancanglah tiga langkah yang menurutmu paling efektif disertai alasannya!",
      maxScore: 10,
      rubricPoints:
        "Struktural: tanggul, normalisasi, drainase, sumur resapan. Nonstruktural: tata ruang, peringatan dini, larangan membuang sampah, edukasi. Tiga langkah efektif dengan alasan yang logis (misalnya drainase, sumur resapan, dan peringatan dini)."
    }
  ]
};
