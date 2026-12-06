window.APP_DATA = window.APP_DATA || {};
window.APP_DATA.units = window.APP_DATA.units || [];

window.APP_DATA.units[0] = {
  id: "unit-1",
  number: 1,
  title: "Konsep Dasar Kebencanaan",
  shortTitle: "Konsep Dasar",
  accent: "#0284C7",
  description: "Memahami definisi bencana menurut UU No. 24 Tahun 2007, perbedaan bahaya, paparan, kerentanan, kapasitas, dan risiko, serta jenis dan karakteristik bencana alam.",
  starterQuestions: [
    "Kapan suatu peristiwa alam, seperti gempa atau banjir, dapat disebut bencana?",
    "Apa perbedaan 'bahaya' dan 'bencana' dalam kehidupan sehari-hari?",
    "Mengapa dua wilayah dengan ancaman yang sama bisa mengalami kerugian yang berbeda?"
  ],
  submaterials: [
    {
      id: "u1-1",
      code: "1.1",
      title: "Pengertian Bencana dan Kebencanaan",
      lead: "Memahami mengapa peristiwa alam yang besar belum tentu disebut bencana, dan bagaimana hubungan peristiwa alam dengan kehidupan manusia menentukan terjadinya bencana.",
      explanation: [
        "Bayangkan dua peristiwa yang kontras. Pertama, sebuah gunung api di pulau terpencil yang sama sekali tidak berpenghuni meletus dengan dahsyat. Kedua, hujan lebat selama beberapa jam membuat sungai di tengah kota meluap dan merendam ribuan rumah warga. Secara tenaga geologis, letusan gunung api jauh lebih besar, tetapi dalam kajian kebencanaan, banjir di kota itulah yang langsung disebut sebagai bencana karena mengenai kehidupan masyarakat.",
        "Menurut Undang-Undang Nomor 24 Tahun 2007 tentang Penanggulangan Bencana, bencana adalah peristiwa atau rangkaian peristiwa yang mengancam dan mengganggu kehidupan serta penghidupan masyarakat. Peristiwa tersebut dapat disebabkan oleh faktor alam, faktor nonalam, maupun faktor manusia, dan mengakibatkan timbulnya korban jiwa manusia, kerusakan lingkungan, kerugian harta benda, serta dampak psikologis.",
        "Dari pengertian resmi tersebut, suatu kejadian baru dapat disebut sebagai bencana apabila memenuhi tiga unsur utama secara bersamaan: (1) terdapat peristiwa atau ancaman (seperti gempa, letusan gunung api, banjir, atau kegagalan teknologi), (2) terdapat masyarakat atau aset manusia yang terdampak, dan (3) menimbulkan korban jiwa, kerugian harta benda, kerusakan lingkungan, atau gangguan terhadap keberlangsungan kehidupan.",
        "Sementara itu, kebencanaan adalah bidang kajian yang mempelajari bencana secara menyeluruh, mulai dari faktor penyebab, proses terjadinya, dampaknya, hingga upaya mengurangi risiko dan menanggulanginya. Dalam ilmu Geografi, kebencanaan tidak dikaji sebagai peristiwa fisik semata, melainkan selalu memperhatikan keterkaitan keruangan antara fenomena alam (geosfer), kondisi wilayah, dan aktivitas manusia."
      ],
      keyConcepts: [
        {
          term: "Bencana (UU No. 24 Tahun 2007)",
          def: "Peristiwa atau rangkaian peristiwa yang mengancam dan mengganggu kehidupan serta penghidupan masyarakat akibat faktor alam, nonalam, maupun manusia sehingga menimbulkan korban jiwa, kerusakan lingkungan, kerugian harta benda, dan dampak psikologis."
        },
        {
          term: "Kebencanaan",
          def: "Bidang kajian ilmiah dan praktis yang mempelajari bencana secara utuh: penyebab, mekanisme kejadian, dampak, pengurangan risiko, serta penanggulangannya."
        },
        {
          term: "Tiga Unsur Bencana",
          def: "(1) Adanya ancaman/peristiwa, (2) Adanya masyarakat yang terpapar atau terdampak, dan (3) Terjadinya korban, kerugian, atau gangguan sosial-ekonomi."
        }
      ],
      studentFriendlyExplanation:
        "Cara mudah membedakannya: peristiwa alam adalah kejadian alam biasa yang berlangsung di bumi (seperti gunung meletus di laut dalam atau hujan deras di hutan belantara). Peristiwa itu baru berubah menjadi 'bencana' jika bertemu dengan manusia dan menimbulkan kerugian—misalnya merusak rumah, memutus jalan, atau menimbulkan korban.",
      indonesiaExamples: [
        "Banjir di kawasan Jabodetabek awal tahun 2020: hujan ekstrem memicu luapan sungai di wilayah permukiman padat sehingga ribuan rumah terendam dan aktivitas ekonomi terganggu.",
        "Sebaliknya, aktivitas vulkanik di pulau gunung api tak berpenghuni hanya dicatat sebagai fenomena alam geologi selama tidak mengganggu pelayaran, penerbangan, atau kehidupan masyarakat sekitar."
      ],
      diagramId: "tiga-unsur-bencana",
      diagramCaption: "Ilustrasi 1.1: Tiga unsur pembentuk bencana (ancaman, masyarakat terdampak, dan kerugian/gangguan kehidupan) menurut UU No. 24 Tahun 2007.",
      table: null,
      dailyApplication:
        "Saat mendengar berita hujan deras atau gempa di daerah lain, kamu dapat mengamati dengan sudut pandang Geografi: bukan hanya seberapa besar kejadiannya, tetapi juga apakah wilayah tersebut padat penduduk dan apakah sarana umum terdampak.",
      summary:
        "Bencana terjadi apabila peristiwa atau ancaman bertemu dengan masyarakat yang terdampak sehingga menimbulkan korban jiwa, kerugian materi, kerusakan lingkungan, atau gangguan penghidupan. Geografi memandang kebencanaan sebagai interaksi antara dinamika geosfer, karakteristik ruang, dan manusia.",
      reflectionQuestions: [
        "Jika terjadi gempa bumi bermagnitudo besar di tengah samudra jauh dari daratan dan tidak memicu tsunami, apakah peristiwa tersebut termasuk bencana? Jelaskan alasannya!",
        "Identifikasi satu fenomena alam yang sering terjadi di sekitar tempat tinggalmu dan jelaskan kapan fenomena itu dapat berubah menjadi bencana."
      ]
    },
    {
      id: "u1-2",
      code: "1.2",
      title: "Istilah Penting dan Rumus Risiko Bencana",
      lead: "Membedakan lima istilah inti kebencanaan yang sering tertukar—bahaya, paparan, kerentanan, kapasitas, dan risiko—beserta rumus pengkajian risiko.",
      explanation: [
        "Salah satu permasalahan utama dalam mempelajari kebencanaan adalah sering tertukarnya istilah bahaya, paparan, kerentanan, kapasitas, dan risiko. Padahal, setiap istilah memiliki makna spesifik dan saling berhubungan dalam menentukan seberapa besar dampak suatu kejadian terhadap masyarakat.",
        "Bahaya (hazard) merujuk pada peristiwa atau kondisi alam maupun buatan yang berpotensi menimbulkan kerugian, seperti keberadaan sesar aktif, lereng curam, atau sungai yang sering meluap. Paparan (exposure) menunjukkan keberadaan manusia, bangunan, atau aset ekonomi di wilayah yang berada dalam jangkauan bahaya tersebut.",
        "Kerentanan (vulnerability) adalah kondisi fisik, sosial, ekonomi, maupun lingkungan yang membuat suatu masyarakat atau wilayah mudah terdampak ketika bahaya datang—misalnya rumah yang tidak memenuhi standar tahan gempa, banyaknya kelompok rentan seperti lansia dan anak-anak, atau ketiadaan tabungan darurat.",
        "Sebaliknya, kapasitas (capacity) adalah kemampuan masyarakat dan lembaga untuk mengantisipasi, menghadapi, dan mengurangi dampak bencana, misalnya melalui pengetahuan jalur evakuasi, sistem peringatan dini (sirene), dan relawan terlatih. Gabungan interaksi ketiga unsur utama tersebut membentuk risiko (risk), yaitu potensi kerugian akibat bencana pada suatu wilayah dalam kurun waktu tertentu.",
        "Dalam pedoman pengkajian risiko bencana di Indonesia (BNPB), hubungan antara bahaya (H), kerentanan (V), kapasitas (C), dan risiko (R) disederhanakan melalui rumus: R = (H × V) ÷ C. Artinya, risiko semakin besar apabila bahaya dan kerentanan tinggi, dan semakin kecil apabila kapasitas masyarakat ditingkatkan. Sebagai catatan penting, rumus ini merupakan penyederhanaan pembelajaran; dalam kajian resmi di lapangan, setiap unsur dihitung dari banyak indikator teknis."
      ],
      keyConcepts: [
        { term: "Bahaya (Hazard / H)", def: "Peristiwa atau kondisi yang berpotensi menimbulkan kerugian (contoh: sesar aktif di bawah kota, gunung api aktif, sungai yang sering meluap)." },
        { term: "Paparan (Exposure)", def: "Keberadaan manusia, bangunan, atau aset di wilayah yang terancam bahaya (contoh: permukiman padat di bantaran sungai atau lereng curam)." },
        { term: "Kerentanan (Vulnerability / V)", def: "Kondisi yang membuat orang atau wilayah mudah terdampak (contoh: rumah tidak tahan gempa, banyak lansia dan anak, tidak ada tabungan)." },
        { term: "Kapasitas (Capacity / C)", def: "Kemampuan menghadapi dan mengurangi dampak bencana (contoh: pengetahuan evakuasi, sirene peringatan dini, jalur evakuasi, relawan terlatih)." },
        { term: "Risiko (Risk / R)", def: "Potensi kerugian akibat bencana pada suatu wilayah dalam waktu tertentu (contoh: perkiraan korban jiwa, kerusakan rumah, kerugian ekonomi)." }
      ],
      studentFriendlyExplanation:
        "Bayangkan hujan deras sebagai 'bahaya'. Jika rumahmu berada di tepi sungai, berarti rumahmu memiliki 'paparan'. Jika tanggul rapuh dan warga tidak tahu cara menyelamatkan diri, berarti 'kerentanan' tinggi. Namun jika warga punya perahu karet, sirene banjir, dan rutin latihan evakuasi, itu adalah 'kapasitas'. Semakin tinggi kapasitas (sebagai pembagi dalam rumus), semakin kecil 'risiko' kerugian yang dialami.",
      indonesiaExamples: [
        "Permukiman padat di sepanjang bantaran sungai di perkotaan Indonesia menunjukkan tingginya paparan dan kerentanan fisik terhadap bahaya banjir musiman.",
        "Di lereng Gunung Merapi, meskipun bahaya erupsi tinggi, pelatihan warga dalam program Desa Tangguh Bencana (Destana) meningkatkan kapasitas (C) sehingga risiko korban jiwa dapat ditekan."
      ],
      formula: {
        expression: "R = (H × V) ÷ C",
        symbols: [
          "R = Risiko bencana (potensi kerugian)",
          "H = Bahaya / Hazard (ancaman yang mungkin terjadi)",
          "V = Kerentanan / Vulnerability (kondisi mudah terdampak)",
          "C = Kapasitas / Capacity (kemampuan menghadapi & mengurangi dampak)"
        ],
        exampleTitle: "Contoh Perhitungan Sederhana (Skala Ilustrasi 1–5)",
        exampleText:
          "Misalkan Kecamatan X menghadapi bahaya banjir dengan skor H = 4, kerentanan permukiman padat V = 3, dan kapasitas kesiapsiagaan warga C = 2. Maka skor risikonya adalah R = (4 × 3) ÷ 2 = 12 ÷ 2 = 6. Jika warga meningkatkan kapasitas melalui sistem peringatan dini dan jalur evakuasi sehingga C naik menjadi 4, maka risiko turun menjadi R = (4 × 3) ÷ 4 = 3."
      },
      diagramId: "komponen-risiko",
      diagramCaption: "Gambar 3. Komponen Risiko Bencana: R = (Bahaya × Kerentanan) ÷ Kapasitas. Sumber: diolah tim penyusun dari pedoman pengkajian risiko bencana BNPB.",
      table: {
        title: "Tabel 1. Istilah penting dalam kebencanaan",
        headers: ["Istilah", "Pengertian", "Contoh"],
        rows: [
          ["Bahaya (hazard)", "Peristiwa atau kondisi yang berpotensi menimbulkan kerugian.", "Sesar aktif di bawah kota; gunung api yang aktif; sungai yang sering meluap."],
          ["Paparan (exposure)", "Keberadaan manusia, bangunan, atau aset di wilayah yang terancam bahaya.", "Permukiman padat di bantaran sungai atau di lereng curam."],
          ["Kerentanan (vulnerability)", "Kondisi yang membuat orang atau wilayah mudah terdampak.", "Rumah tidak tahan gempa; banyak lansia dan anak; tidak ada tabungan."],
          ["Kapasitas (capacity)", "Kemampuan menghadapi dan mengurangi dampak bencana.", "Pengetahuan evakuasi, sirene, jalur evakuasi, relawan terlatih."],
          ["Risiko (risk)", "Potensi kerugian akibat bencana pada suatu wilayah dalam waktu tertentu.", "Perkiraan korban jiwa, kerusakan rumah, dan kerugian ekonomi."]
        ]
      },
      dailyApplication:
        "Di rumah atau sekolah, kamu mungkin tidak bisa menghilangkan bahaya gempa bumi (H tetap ada), tetapi kamu bisa menurunkan kerentanan (memasang pengaman lemari agar tidak mudah roboh) dan memperbesar kapasitas (mengenal titik kumpul dan menyiapkan tas siaga).",
      summary:
        "Risiko bencana (R) ditentukan oleh hasil perkalian bahaya (H) dan kerentanan (V) dibagi kapasitas (C). Membedakan kelima istilah kebencanaan membantu kita melihat bahwa pengurangan risiko paling realistis dilakukan dengan menekan kerentanan dan meningkatkan kapasitas.",
      reflectionQuestions: [
        "Mengapa meningkatkan kapasitas masyarakat lebih mudah dilakukan dibandingkan menghilangkan bahaya alam seperti gempa bumi?",
        "Coba nilai kondisi sekolahmu secara sederhana: apa contoh paparan, kerentanan, dan kapasitas yang sudah ada di sekolah?"
      ]
    },
    {
      id: "u1-3",
      code: "1.3",
      title: "Jenis-Jenis Bencana",
      lead: "Mengklasifikasikan bencana menurut UU No. 24 Tahun 2007 serta mengenali pembagian bencana alam geologi dan hidrometeorologi beserta contohnya di Indonesia.",
      explanation: [
        "Undang-Undang Nomor 24 Tahun 2007 mengelompokkan bencana berdasarkan penyebab utamanya ke dalam tiga kategori besar, yaitu bencana alam, bencana nonalam, dan bencana sosial. Bencana alam adalah bencana yang diakibatkan oleh peristiwa atau serangkaian peristiwa yang disebabkan oleh alam, antara lain gempa bumi, tsunami, gunung meletus, banjir, kekeringan, angin topan, dan tanah longsor.",
        "Bencana nonalam adalah bencana yang diakibatkan oleh peristiwa atau rangkaian peristiwa nonalam, seperti gagal teknologi (misalnya kebocoran industri atau kegagalan infrastruktur), gagal modernisasi, epidemi, dan wabah penyakit. Sementara itu, bencana sosial adalah bencana yang diakibatkan oleh peristiwa atau serangkaian peristiwa yang diakibatkan oleh manusia, meliputi konflik sosial antarkelompok atau antarkomunitas masyarakat serta aksi terorisme.",
        "Dalam modul Geografi ini, fokus utama pembahasan diarahkan pada bencana alam, yang secara ilmiah dibagi lagi menjadi dua kelompok utama: bencana geologi dan bencana hidrometeorologi. Bencana geologi berkaitan dengan dinamika dalam bumi (endogen) dan kondisi litosfer atau batuan, seperti gempa bumi, tsunami, letusan gunung api, serta tanah longsor yang dipicu ketidakstabilan lereng.",
        "Adapun bencana hidrometeorologi berkaitan erat dengan kondisi air (hidrosfer) dan dinamika cuaca atau atmosfer, seperti banjir, banjir bandang, cuaca ekstrem dan siklon tropis, kekeringan, kebakaran hutan dan lahan (karhutla), serta abrasi pantai. Beberapa bencana seperti tanah longsor sering kali merupakan perpaduan kondisi geologi/topografi lereng dengan pemicu hidrometeorologi berupa hujan lebat."
      ],
      keyConcepts: [
        { term: "Bencana Alam Geologi", def: "Bencana yang dipicu oleh proses dinamika kerak bumi dan batuan, meliputi gempa bumi, tsunami, letusan gunung api, dan tanah longsor." },
        { term: "Bencana Alam Hidrometeorologi", def: "Bencana yang dipicu oleh fenomena atmosfer, cuaca, dan perairan, meliputi banjir, banjir bandang, cuaca ekstrem/siklon, kekeringan, karhutla, dan abrasi." },
        { term: "Bencana Nonalam", def: "Bencana akibat peristiwa nonalam seperti gagal teknologi, wabah penyakit, dan gagal modernisasi." },
        { term: "Bencana Sosial", def: "Bencana akibat ulah atau interaksi negatif antarmanusia, seperti konflik sosial dan terorisme." }
      ],
      studentFriendlyExplanation:
        "Ingat saja kata kuncinya: 'Geo' berarti bumi/batuan (gempa, gunung api, tsunami, longsor), sedangkan 'Hidro-meteo' berarti air dan cuaca (banjir, hujan lebat, puting beliung, kekeringan). Di luar bencana alam, ada bencana nonalam (seperti wabah penyakit atau kecelakaan industri) dan bencana sosial (konflik antarkelompok).",
      indonesiaExamples: [
        "Gempa Palu-Donggala 2018 & Tsunami Aceh 2004 (bencana alam geologi akibat pergeseran sesar aktif dan zona subduksi).",
        "Erupsi Gunung Semeru, Merapi, dan Sinabung (bencana alam geologi vulkanik).",
        "Banjir Jabodetabek awal 2020, Karhutla 2015 di Sumatra dan Kalimantan, serta Siklon Tropis Seroja 2021 di NTT (bencana alam hidrometeorologi)."
      ],
      diagramId: "klasifikasi-bencana",
      diagramCaption: "Gambar 4. Klasifikasi Bencana Menurut Penyebabnya. Sumber: diolah tim penyusun dari UU No. 24 Tahun 2007.",
      table: {
        title: "Tabel 2. Jenis bencana alam, penyebab, dan contoh kejadian di Indonesia",
        headers: ["Bencana", "Penyebab Utama", "Contoh Kejadian di Indonesia"],
        rows: [
          ["Gempa bumi", "Pelepasan energi akibat pergeseran batuan di kerak bumi, terutama di zona subduksi dan sesar aktif.", "Gempa Palu-Donggala 2018."],
          ["Tsunami", "Pergeseran dasar laut mendadak oleh gempa, longsor bawah laut, atau letusan gunung api.", "Tsunami Aceh 2004; tsunami Palu 2018."],
          ["Letusan gunung api", "Keluarnya magma, gas, dan material vulkanik ke permukaan.", "Erupsi Semeru, Merapi, dan Sinabung."],
          ["Tanah longsor", "Lereng curam yang jenuh air akibat hujan lebat, dan lereng yang gundul.", "Longsor di daerah perbukitan saat musim hujan."],
          ["Banjir dan banjir bandang", "Hujan lebat, sungai meluap, drainase buruk, dan daerah resapan berkurang.", "Banjir Jabodetabek awal 2020."],
          ["Kekeringan dan karhutla", "Kemarau panjang (sering saat El Niño), lahan gambut kering, dan pembakaran lahan.", "Karhutla 2015 di Sumatra dan Kalimantan."],
          ["Cuaca ekstrem dan siklon", "Gangguan atmosfer dan laut yang hangat.", "Siklon Tropis Seroja 2021 di NTT."]
        ]
      },
      dailyApplication:
        "Ketika membaca berita bencana di media massa atau laporan BPBD daerah, kamu dapat langsung mengidentifikasi apakah kejadian tersebut tergolong geologi atau hidrometeorologi sehingga tahu instansi mana yang berwenang memantaunya (misalnya BMKG untuk gempa dan cuaca, atau PVMBG untuk gunung api).",
      summary:
        "UU No. 24 Tahun 2007 membagi bencana menjadi bencana alam, nonalam, dan sosial. Bencana alam terdiri dari bencana geologi (bersumber dari dinamika kerak bumi) dan bencana hidrometeorologi (bersumber dari dinamika air dan atmosfer).",
      reflectionQuestions: [
        "Mengapa tanah longsor sering kali muncul saat musim hujan meskipun berkaitan dengan kondisi lereng dan tanah?",
        "Berikan masing-masing satu contoh bencana geologi dan bencana hidrometeorologi yang pernah terjadi di provinsimu."
      ]
    },
    {
      id: "u1-4",
      code: "1.4",
      title: "Karakteristik Bencana Alam",
      lead: "Mengenali perbedaan kecepatan datang, kemampuan prediksi, waktu peringatan, durasi, serta perbedaan konsep magnitudo dan intensitas pada bencana alam.",
      explanation: [
        "Setiap jenis bencana alam memiliki karakteristik fisik yang unik, sehingga strategi peringatan dini dan penyelamatan dirinya pun tidak dapat disamakan. Beberapa ciri penting yang perlu dianalisis meliputi kecepatan datangnya bencana (mendadak atau perlahan), kemungkinan diprediksi, waktu peringatan yang tersedia, durasi kejadian, luas wilayah terdampak, serta besaran kekuatannya.",
        "Gempa bumi merupakan bencana yang datang secara mendadak dengan waktu kejadian yang hingga saat ini belum dapat diprediksi secara tepat, sehingga waktu peringatannya hampir tidak ada. Kekuatan gempa bumi dinyatakan dalam dua ukuran berbeda: magnitudo (ukuran energi yang dilepaskan di pusat gempa) dan intensitas (ukuran guncangan serta kerusakan yang dirasakan di suatu lokasi tertentu). Oleh sebab itu, satu gempa hanya memiliki satu nilai magnitudo, tetapi dapat memiliki nilai intensitas yang berbeda-beda di setiap kota tergantung jarak dan kondisi tanah.",
        "Tsunami datang dengan cepat setelah peristiwa pemicunya. Gelombangnya dapat diperkirakan setelah gempa bawah laut terdeteksi, sehingga memberi waktu peringatan singkat antara beberapa menit hingga puluhan menit bagi warga pesisir. Sementara itu, letusan gunung api dapat berlangsung bertahap hingga mendadak; aktivitasnya dapat dipantau lewat kegempaan vulkanik dan perubahan bentuk tubuh gunung sehingga tersedia waktu peringatan hari hingga minggu ketika status aktivitas dinaikkan.",
        "Pada kelompok hidrometeorologi, banjir dan tanah longsor umumnya datang cepat saat hujan lebat berlangsung, tetapi potensinya dapat diprakirakan dari data cuaca dan curah hujan dengan waktu peringatan beberapa jam hingga hari. Sebaliknya, kekeringan datang secara perlahan seiring pergeseran musim dan fenomena El Niño dengan rentang peringatan minggu hingga bulan."
      ],
      keyConcepts: [
        { term: "Magnitudo Gempa", def: "Ukuran energi seismik yang dilepaskan di pusat gempa (hiposenter); nilainya tunggal untuk satu kejadian gempa." },
        { term: "Intensitas Gempa", def: "Ukuran kekuatan guncangan dan tingkat kerusakan yang dirasakan di permukaan pada lokasi tertentu; nilainya bervariasi antarwilayah." },
        { term: "Waktu Peringatan (Lead Time)", def: "Rentang waktu antara terdeteksinya tanda bahaya atau dikeluarkannya peringatan resmi hingga bencana benar-benar tiba di lokasi permukiman." }
      ],
      studentFriendlyExplanation:
        "Bedakan 'magnitudo' dan 'intensitas' seperti suara petir atau lampu: lampu hanya punya satu daya watt (ibarat magnitudo), tetapi orang yang berdiri dekat lampu melihat cahaya lebih terang dibandingkan yang berdiri jauh (ibarat intensitas guncangan yang dirasakan tiap daerah berbeda).",
      indonesiaExamples: [
        "Pada kasus sebuah desa di lereng gunung api aktif, rumah-rumah berada di zona rawan (bahaya besar, paparan tinggi), namun warga telah mengenal status aktivitas gunung dan jalur evakuasi. Berkat waktu peringatan harian hingga mingguan dari PVMBG serta kesiapsiagaan warga, risiko korban jiwa dapat ditekan drastis.",
        "Gempa bumi tidak memiliki waktu peringatan sebelumnya sehingga latihan penyelamatan spontan (Drop, Cover, Hold On) di sekolah sangat menentukan keselamatan."
      ],
      diagramId: "karakteristik-kecepatan",
      diagramCaption: "Infografis 1.4: Perbandingan kecepatan datang dan waktu peringatan antarjenis bencana alam.",
      table: {
        title: "Tabel 3. Karakteristik beberapa bencana alam",
        headers: ["Bencana", "Datangnya", "Dapat Diprediksi?", "Waktu Peringatan"],
        rows: [
          ["Gempa bumi", "Mendadak", "Waktu kejadian tidak dapat diprediksi", "Hampir tidak ada"],
          ["Tsunami", "Cepat", "Dapat diperkirakan setelah gempa pemicu terjadi", "Menit hingga puluhan menit"],
          ["Letusan gunung api", "Bertahap hingga mendadak", "Aktivitas dapat dipantau; tanda awal dapat dikenali", "Hari hingga minggu (status naik)"],
          ["Banjir dan longsor", "Cepat saat hujan lebat", "Dapat diprakirakan dari cuaca dan curah hujan", "Jam hingga hari"],
          ["Kekeringan", "Perlahan", "Dapat diprakirakan dari musim dan El Niño", "Minggu hingga bulan"]
        ]
      },
      dailyApplication:
        "Karena gempa bumi tidak memiliki waktu peringatan sebelumnya, biasakan mengetahui posisi meja kokoh dan rute keluar teraman di setiap ruangan yang kamu masuki. Untuk bencana berperingatan jam-hari seperti banjir dan gunung api, pantau rutin kanal informasi resmi BMKG atau MAGMA Indonesia.",
      summary:
        "Bencana alam memiliki perbedaan tajam pada kecepatan datang dan waktu peringatan: gempa bumi mendadak tanpa peringatan, tsunami dan banjir/longsor memberi jeda menit hingga jam, gunung api dipantau bertahap, dan kekeringan berlangsung perlahan. Satu gempa memiliki satu magnitudo tetapi banyak tingkat intensitas.",
      reflectionQuestions: [
        "Mengapa tsunami memiliki waktu peringatan meskipun singkat, sedangkan gempa bumi hampir tidak memiliki waktu peringatan?",
        "Coba kerjakan Aktivitas 1 di halaman Aktivitas Pembelajaran untuk menguji kemampuanmu memilah 10 peristiwa bencana berdasarkan jenis dan kecepatannya!"
      ],
      ctaActivity: {
        label: "Kerjakan Aktivitas 1: Memilah Jenis & Karakteristik Bencana",
        route: "#/aktivitas?tab=1"
      }
    }
  ]
};
