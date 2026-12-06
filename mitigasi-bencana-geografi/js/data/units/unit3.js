window.APP_DATA = window.APP_DATA || {};
window.APP_DATA.units = window.APP_DATA.units || [];

window.APP_DATA.units[2] = {
  id: "unit-3",
  number: 3,
  title: "Risiko dan Dampak Bencana",
  shortTitle: "Risiko & Dampak",
  accent: "#DC2626",
  description: "Menganalisis perbandingan risiko antarwilayah menggunakan rumus R = (H × V) ÷ C, faktor penentu risiko, dampak langsung dan tidak langsung, serta studi kasus Palu-Donggala 2018 dan Tsunami Aceh 2004.",
  starterQuestions: [
    "Mengapa dua wilayah dengan ancaman yang sama dapat mengalami dampak yang berbeda?",
    "Siapa saja yang paling rentan ketika bencana terjadi?",
    "Apa saja dampak bencana yang tidak langsung terlihat?"
  ],
  submaterials: [
    {
      id: "u3-1",
      code: "3.1",
      title: "Konsep Risiko Bencana",
      lead: "Memahami mengapa dua wilayah dengan ancaman yang sama dapat mengalami kerugian yang jauh berbeda melalui rumus R = (H × V) ÷ C.",
      explanation: [
        "Bayangkan dua desa yang sama-sama terletak di lereng perbukitan yang sama dan menghadapi ancaman tanah longsor yang sama saat hujan lebat turun. Di Desa A, rumah-rumah warga dibangun tepat di tepi lereng curam, warga belum mengenali tanda-tanda awal longsor, serta tidak tersedia alat peringatan dini maupun jalur evakuasi. Sementara di Desa B, rumah dibangun pada bagian lereng yang lebih landai dan aman, warga mengenali tanda rekahan tanah, dan tersedia alarm serta jalur evakuasi yang disepakati bersama.",
        "Meskipun bahaya hujan lebat dan kemiringan lereng yang dihadapi kedua desa sama, kerugian yang dialami Desa A hampir pasti jauh lebih besar dibandingkan Desa B. Hal inilah yang membuktikan bahwa besarnya risiko bencana tidak semata-mata ditentukan oleh besarnya ancaman alam, melainkan oleh interaksi antara bahaya, kerentanan, dan kapasitas.",
        "Mengacu pada rumus risiko bencana R = (H × V) ÷ C, risiko akan membesar apabila nilai bahaya (H) dan kerentanan (V) tinggi, dan akan mengecil apabila kapasitas (C) ditingkatkan. Berdasarkan hubungan matematis tersebut, ada tiga strategi utama untuk menurunkan risiko bencana: (1) mengurangi bahaya jika memungkinkan (misalnya menanam vegetasi pengikat tanah di lereng atau membangun tanggul), (2) mengurangi kerentanan (misalnya memperkuat struktur bangunan agar tahan gempa atau menata permukiman menjauhi tepi tebing), dan (3) meningkatkan kapasitas masyarakat (misalnya melalui pelatihan tanggap darurat, penyediaan sirene peringatan dini, dan penyiapan jalur evakuasi)."
      ],
      keyConcepts: [
        { term: "Menekan Bahaya (H)", def: "Upaya meminimalkan intensitas ancaman apabila memungkinkan, misalnya penghijauan lereng untuk mengurangi kecepatan limpasan." },
        { term: "Menurunkan Kerentanan (V)", def: "Upaya memperkuat kondisi fisik bangunan, tata letak permukiman aman, dan perlindungan kelompok rentan." },
        { term: "Meningkatkan Kapasitas (C)", def: "Upaya meningkatkan pengetahuan warga, sistem peringatan dini, jalur evakuasi, dan kesiapan relawan sebagai faktor pembagi risiko." }
      ],
      studentFriendlyExplanation:
        "Lihat angka ilustrasinya: Desa A punya H = 4, V = 4, C = 2 sehingga R = (4 × 4) ÷ 2 = 8. Desa B punya bahaya yang persis sama (H = 4), tetapi kerentanannya lebih rendah (V = 2) dan kapasitasnya lebih tinggi (C = 4) sehingga R = (4 × 2) ÷ 4 = 2. Risiko Desa A empat kali lipat lebih besar dari Desa B meskipun hujannya sama deras!",
      indonesiaExamples: [
        "Perbandingan Desa A dan Desa B di lereng rawan longsor memperlihatkan bagaimana penataan ruang dan kesiapsiagaan warga mampu menekan risiko hingga seperempatnya.",
        "Di berbagai desa di Indonesia, pembentukan Desa Tangguh Bencana (Destana) terbukti menurunkan potensi korban jiwa walaupun wilayah tersebut tetap berada di zona ancaman gempa atau letusan gunung api."
      ],
      formula: {
        expression: "R = (H × V) ÷ C",
        symbols: [
          "Desa A (ilustrasi): H = 4, V = 4, C = 2 → R = (4 × 4) ÷ 2 = 8",
          "Desa B (ilustrasi): H = 4, V = 2, C = 4 → R = (4 × 2) ÷ 4 = 2"
        ],
        exampleTitle: "Kesimpulan Perbandingan Dua Desa",
        exampleText:
          "Walaupun nilai bahayanya (H = 4) sama persis, risiko Desa A (8) empat kali lebih besar daripada Desa B (2) karena kerentanannya lebih tinggi dan kapasitasnya lebih rendah. Nilai berskala 1 (rendah) hingga 5 (tinggi) ini merupakan ilustrasi pembelajaran."
      },
      diagramId: "perbandingan-dua-desa",
      diagramCaption: "Gambar 7. Perbandingan Risiko Dua Desa (Ilustrasi skala 1–5). Sumber: tim penyusun (data ilustrasi).",
      table: null,
      dailyApplication:
        "Ketika merencanakan tempat tinggal atau mengevaluasi keamanan lingkungan sekolah, kamu bisa memetakan ketiga unsur rumus tersebut: ancaman apa yang ada (H), apa kelemahan bangunan atau kebiasaan kita (V), dan kesiapan apa yang bisa segera kita tambah (C).",
      summary:
        "Risiko bencana sangat dipengaruhi oleh tingkat kerentanan dan kapasitas masyarakat, bukan hanya besarnya bahaya. Dengan menurunkan kerentanan dan memperbesar kapasitas, dua wilayah dengan ancaman sama dapat memiliki tingkat risiko yang sangat berbeda.",
      reflectionQuestions: [
        "Jika sebuah wilayah tidak dapat menghilangkan bahaya gempa (H tetap 5), cara apa saja yang paling realistis dilakukan agar nilai R tetap rendah?",
        "Berdasarkan Gambar 7, unsur apa yang paling membedakan Desa A dan Desa B?"
      ]
    },
    {
      id: "u3-2",
      code: "3.2",
      title: "Faktor yang Memengaruhi Tingkat Risiko",
      lead: "Mengurai enam komponen penentu tingkat risiko: bahaya, kerentanan fisik, kerentanan sosial, kerentanan ekonomi, kerentanan lingkungan, dan kapasitas masyarakat.",
      explanation: [
        "Untuk memahami secara menyeluruh mengapa suatu wilayah memiliki risiko tinggi atau rendah, para ahli geografi dan penanggulangan bencana mengkaji kerentanan ke dalam empat dimensi—yaitu kerentanan fisik, sosial, ekonomi, dan lingkungan—di samping faktor bahaya dan kapasitas masyarakat.",
        "Faktor bahaya berkaitan dengan kekuatan dan frekuensi kejadian alam, lokasi sumber ancaman, serta kondisi fisik alami wilayah seperti kemiringan lereng, intensitas curah hujan, dan jenis tanah. Semakin sering dan kuat suatu ancaman di dekat permukiman, semakin tinggi faktor bahayanya.",
        "Kerentanan fisik menyangkut kualitas konstruksi bangunan dan infrastruktur serta lokasi permukiman yang berada di zona bahaya (bantaran sungai, lereng curam, atau sempadan pantai). Kerentanan sosial berkaitan dengan kepadatan penduduk, proporsi kelompok rentan (anak-anak, lansia, ibu hamil, penyandang disabilitas), serta tingkat pendidikan dan pengetahuan kebencanaan. Kelompok lansia, anak kecil, dan penyandang disabilitas sering kali membutuhkan bantuan khusus saat evakuasi cepat.",
        "Kerentanan ekonomi muncul akibat tingkat kemiskinan, ketergantungan pada satu jenis mata pencaharian saja (misalnya hanya bertani atau melaut), dan ketiadaan tabungan atau asuransi untuk memulihkan diri setelah bencana. Kerentanan lingkungan terjadi ketika daya dukung alam melemah akibat penggundulan hutan, berkurangnya daerah resapan air, serta kerusakan terumbu karang dan hutan mangrove yang seharusnya meredam gelombang laut.",
        "Di sisi berlawanan, kapasitas masyarakat menjadi penyeimbang risiko. Kapasitas mencakup pengetahuan dan keterampilan warga, ketersediaan sistem peringatan dini, rambu dan jalur evakuasi, kelembagaan tanggap darurat di tingkat desa, relawan terlatih, serta sarana penyelamatan."
      ],
      keyConcepts: [
        { term: "Kerentanan Fisik", def: "Kerapuhan kualitas bangunan, infrastruktur jalan/jembatan, serta kedekatan lokasi permukiman terhadap sumber bahaya." },
        { term: "Kerentanan Sosial", def: "Kepadatan penduduk, tingginya jumlah anak, lansia, dan penyandang disabilitas, serta rendahnya literasi kebencanaan." },
        { term: "Kerentanan Ekonomi", def: "Keterbatasan ekonomi keluarga, ketergantungan pada satu mata pencaharian, dan tidak adanya cadangan tabungan/asuransi." },
        { term: "Kerentanan Lingkungan", def: "Kerusakan ekosistem penyangga seperti hutan gundul, hilangnya daerah resapan, serta rusaknya mangrove dan terumbu karang." }
      ],
      studentFriendlyExplanation:
        "Kerentanan bukan cuma soal 'rumah reyot' (kerentanan fisik). Kalau di sebuah desa banyak nenek/kakek dan balita yang sulit berlari cepat, itu kerentanan sosial. Kalau warga tidak punya tabungan sehingga gagal panen langsung membuat mereka kesulitan makan, itu kerentanan ekonomi. Kalau hutan mangrove ditebang habis sehingga ombak langsung menghantam rumah pantai, itu kerentanan lingkungan.",
      indonesiaExamples: [
        "Hilangnya sabuk mangrove di beberapa pesisir Indonesia meningkatkan kerentanan lingkungan terhadap abrasi dan terjangan gelombang pasang atau tsunami.",
        "Rumah-rumah tanpa tulang beton standar di daerah rawan gempa menunjukkan kerentanan fisik yang tinggi."
      ],
      diagramId: "empat-dimensi-kerentanan",
      diagramCaption: "Infografis 3.2: Empat dimensi kerentanan (fisik, sosial, ekonomi, lingkungan) serta peran kapasitas dalam menurunkan risiko.",
      table: {
        title: "Tabel 7. Faktor yang memengaruhi bahaya, kerentanan, dan kapasitas",
        headers: ["Unsur", "Faktor yang Memengaruhi"],
        rows: [
          ["Bahaya", "Kekuatan dan frekuensi kejadian, lokasi sumber ancaman, kondisi alam (lereng, curah hujan, jenis tanah)."],
          ["Kerentanan fisik", "Kualitas bangunan dan infrastruktur, lokasi permukiman (bantaran sungai, lereng, pantai)."],
          ["Kerentanan sosial", "Kepadatan penduduk; jumlah anak, lansia, penyandang disabilitas; tingkat pendidikan dan pengetahuan bencana."],
          ["Kerentanan ekonomi", "Tingkat kemiskinan, ketergantungan pada satu mata pencaharian, ketiadaan tabungan atau asuransi."],
          ["Kerentanan lingkungan", "Hutan yang gundul, daerah resapan berkurang, kerusakan terumbu karang dan mangrove."],
          ["Kapasitas", "Pengetahuan dan keterampilan warga, peringatan dini, jalur evakuasi, kelembagaan desa, relawan, dan sarana penyelamatan."]
        ]
      },
      dailyApplication:
        "Di lingkungan keluarga maupun sekolah, kamu dapat memperhatikan siapa yang termasuk kelompok rentan (adik kecil, kakek-nenek, teman disabilitas) dan menyepakati siapa yang membantu mendampingi mereka saat terjadi evakuasi darurat.",
      summary:
        "Tingkat risiko bencana dibentuk oleh faktor bahaya, empat dimensi kerentanan (fisik, sosial, ekonomi, lingkungan), serta kapasitas masyarakat. Pengurangan risiko menuntut perbaikan lintas aspek tersebut.",
      reflectionQuestions: [
        "Mengapa kerusakan hutan mangrove di pesisir dapat memperbesar risiko bencana bagi penduduk pantai?",
        "Siapa saja kelompok yang tergolong rentan dalam kerentanan sosial dan bagaimana cara membantu mereka saat evakuasi?"
      ]
    },
    {
      id: "u3-3",
      code: "3.3",
      title: "Dampak Bencana (Langsung dan Tidak Langsung)",
      lead: "Menganalisis dampak sosial, dampak ekonomi, dan dampak lingkungan dari bencana, serta membedakan dampak langsung yang terlihat dan dampak tidak langsung jangka panjang.",
      explanation: [
        "Ketika bencana melanda suatu wilayah, kerugian yang ditimbulkan tidak hanya berhenti pada kerusakan fisik yang tampak seketika setelah kejadian. Dalam kajian kebencanaan, dampak dikelompokkan menjadi tiga bidang utama—dampak sosial, dampak ekonomi, dan dampak lingkungan—yang masing-masing memiliki dampak langsung maupun dampak tidak langsung.",
        "Dampak sosial meliputi korban jiwa dan luka-luka, orang hilang, gelombang pengungsian, terputusnya layanan pendidikan anak-anak karena sekolah rusak atau dipakai sebagai posko, hingga trauma psikologis yang bertahan lama. Korban jiwa dan luka merupakan dampak langsung, sedangkan terhambatnya proses belajar dan trauma psikologis merupakan dampak tidak langsung yang sering tidak langsung terlihat.",
        "Dampak ekonomi mencakup rusaknya rumah tinggal, jalan raya, jembatan, jaringan listrik, dan fasilitas umum sebagai dampak langsung; serta hilangnya mata pencaharian petani, nelayan, dan pedagang, terganggunya distribusi barang, dan besarnya biaya penanganan darurat serta pemulihan sebagai dampak tidak langsung.",
        "Sementara itu, dampak lingkungan terlihat melalui terjadinya erosi dan longsor susulan, pencemaran sumber air bersih dan tanah oleh limbah atau lumpur, rusaknya kawasan hutan dan lahan pertanian, rusaknya ekosistem pesisir, serta perubahan bentang alam (seperti amblesnya atau bergesernya permukaan tanah akibat likuefaksi)."
      ],
      keyConcepts: [
        { term: "Dampak Langsung", def: "Kerugian fisik dan korban yang terjadi seketika akibat peristiwa bencana (korban jiwa, luka, rumah roboh, jalan terputus, lahan rusak)." },
        { term: "Dampak Tidak Langsung", def: "Dampak lanjutan atau turunan setelah kejadian (trauma psikologis, terputusnya sekolah, hilangnya penghasilan, kenaikan harga kebutuhan)." }
      ],
      studentFriendlyExplanation:
        "Saat jembatan putus diterjang banjir bandang, rusaknya jembatan adalah dampak langsung. Namun setelah itu, petani tidak bisa menjual hasil panen ke pasar kota, anak-anak tidak bisa berangkat ke sekolah, dan harga sayuran naik—semua akibat berantai itu adalah dampak tidak langsung.",
      indonesiaExamples: [
        "Pascaerupsi gunung api atau banjir besar di beberapa daerah Indonesia, banyak sekolah beralih sementara menjadi tempat pengungsian sehingga kegiatan belajar mengajar perlu penyesuaian darurat.",
        "Pada kejadian likuefaksi di Petobo dan Balaroa (Palu 2018), bukan hanya rumah yang rusak, melainkan bentang alam permukiman pun berubah secara permanen."
      ],
      diagramId: "dampak-bencana-tiga-aspek",
      diagramCaption: "Infografis 3.3: Pengelompokan dampak sosial, ekonomi, dan lingkungan beserta contoh dampak langsung dan tidak langsung.",
      table: null,
      dailyApplication:
        "Memahami dampak tidak langsung membuat kita sadar bahwa bantuan pascabencana tidak cukup hanya berupa makanan, tetapi juga dukungan psikososial bagi anak-anak, pemulihan sekolah darurat, dan pemulihan mata pencaharian warga.",
      summary:
        "Bencana menimbulkan dampak sosial, ekonomi, dan lingkungan. Selain dampak langsung seperti korban jiwa dan kerusakan bangunan, terdapat dampak tidak langsung seperti trauma psikologis, terputusnya pendidikan, dan hilangnya mata pencaharian.",
      reflectionQuestions: [
        "Sebutkan tiga contoh dampak tidak langsung bencana yang mungkin baru dirasakan beberapa minggu atau bulan setelah kejadian!",
        "Mengapa pemulihan layanan pendidikan dan kondisi psikologis penting dilakukan setelah fase tanggap darurat?"
      ]
    },
    {
      id: "u3-4",
      code: "3.4",
      title: "Contoh Kasus Bencana di Indonesia",
      lead: "Menganalisis faktor bahaya, kerentanan, kapasitas, dampak, dan pelajaran mitigasi dari Tragedi Palu-Donggala 2018 serta Tsunami Aceh 2004.",
      explanation: [
        "Mempelajari peristiwa bencana besar yang pernah terjadi di Indonesia membantu kita memahami bagaimana teori bahaya, kerentanan, kapasitas, dan dampak bekerja di dunia nyata. Dua peristiwa bersejarah yang menjadi pelajaran penting mitigasi nasional adalah gempa-tsunami-likuefaksi Palu-Donggala tahun 2018 dan Tsunami Aceh tahun 2004.",
        "Kasus 1: Gempa, Tsunami, dan Likuefaksi Palu-Donggala (28 September 2018). Gempa bumi berkekuatan sekitar M 7,4 mengguncang wilayah Donggala dan Palu di Sulawesi Tengah dengan sumber berasal dari pergerakan Sesar Palu-Koro. Guncangan kuat tersebut memicu dua bencana ikutan yang sangat merusak: gelombang tsunami di kawasan Teluk Palu dan fenomena likuefaksi di beberapa kawasan, terutama menenggelamkan permukiman di Petobo dan Balaroa. Likuefaksi terjadi ketika lapisan tanah berpasir yang jenuh air kehilangan kekuatan ikatannya akibat guncangan gempa sehingga berperilaku seperti cairan. BNPB mencatat korban meninggal dan hilang sekitar 4.300 jiwa serta ratusan ribu penduduk mengungsi.",
        "Dari analisis kasus Palu 2018: bahayanya berasal dari sesar aktif dekat permukiman dan gempa kuat pemicu tsunami serta likuefaksi; kerentanannya tinggi karena permukiman padat berdiri di pesisir teluk serta di atas tanah aluvial jenuh air, bangunan belum tahan gempa, dan pengetahuan warga mengenai bahaya likuefaksi masih rendah; kapasitasnya terkendala waktu datang tsunami yang sangat singkat di teluk sempit serta layanan darurat yang ikut terdampak. Pelajaran penting yang dipetik adalah keharusan menyusun peta kawasan rawan bencana, menata ruang dengan menghindari jalur sesar dan zona rentan likuefaksi, serta melatih evakuasi secara berkala.",
        "Kasus 2: Tsunami Aceh (26 Desember 2004). Gempa bumi raksasa di zona subduksi sebelah barat Sumatra memicu gelombang tsunami besar yang melanda Aceh dan berbagai negara lain di sekitar Samudra Hindia, menimbulkan korban jiwa dalam jumlah sangat besar. Pada saat itu, Indonesia belum memiliki sistem peringatan dini tsunami terpadu dan kesadaran masyarakat mengenai tanda-tanda tsunami masih terbatas (kecuali kearifan lokal seperti tradisi smong di Pulau Simeulue yang menyelamatkan banyak warga). Tragedi kemanusiaan tersebut mendorong Indonesia membangun Sistem Peringatan Dini Tsunami Indonesia (InaTEWS) dan memperkuat kelembagaan penanggulangan bencana melalui pengesahan UU No. 24 Tahun 2007 serta pembentukan Badan Nasional Penanggulangan Bencana (BNPB)."
      ],
      keyConcepts: [
        { term: "Likuefaksi", def: "Peristiwa hilangnya kekuatan tanah jenuh air akibat guncangan gempa kuat sehingga tanah berperilaku menyerupai cairan dan menenggelamkan atau menggeser bangunan di atasnya." },
        { term: "InaTEWS", def: "Indonesia Tsunami Early Warning System, sistem peringatan dini tsunami nasional yang dibangun setelah Tsunami Aceh 2004 dan dioperasikan oleh BMKG bersama lembaga terkait." }
      ],
      studentFriendlyExplanation:
        "Dua tragedi besar ini menjadi guru penting bagi bangsa Indonesia. Dari Aceh 2004 kita belajar pentingnya sistem peringatan dini tsunami (InaTEWS) dan lembaga khusus penanggulangan bencana (BNPB). Dari Palu 2018 kita belajar bahwa pembangunan kota tidak boleh mengabaikan jalur sesar aktif dan jenis tanah yang rawan likuefaksi.",
      indonesiaExamples: [
        "Palu-Donggala (28 September 2018): Gempa M 7,4 di Sesar Palu-Koro memicu tsunami Teluk Palu dan likuefaksi di Petobo dan Balaroa (~4.300 jiwa meninggal dan hilang menurut catatan BNPB).",
        "Aceh (26 Desember 2004): Gempa zona subduksi barat Sumatra memicu tsunami Samudra Hindia, mendorong lahirnya UU No. 24/2007, BNPB, dan InaTEWS."
      ],
      diagramId: "peta-kasus-aceh-palu",
      diagramCaption: "Peta Ilustratif 3.4: Lokasi zona subduksi barat Sumatra (Tsunami Aceh 2004) dan Sesar Palu-Koro di Sulawesi Tengah (Palu-Donggala 2018).",
      table: {
        title: "Tabel 8. Analisis risiko pada kasus Palu 2018 (ringkas)",
        headers: ["Unsur", "Analisis Kasus Palu-Donggala 2018"],
        rows: [
          ["Bahaya", "Sesar aktif yang dekat permukiman; gempa kuat yang memicu tsunami dan likuefaksi."],
          ["Kerentanan", "Permukiman padat di pesisir teluk dan di atas tanah aluvial jenuh air; bangunan belum tahan gempa; tingkat pengetahuan tentang likuefaksi masih rendah."],
          ["Kapasitas", "Waktu peringatan tsunami sangat singkat; sistem peringatan dan evakuasi belum optimal; layanan darurat terdampak."],
          ["Pelajaran", "Pentingnya peta kawasan rawan, tata ruang yang mempertimbangkan sesar dan jenis tanah, serta latihan evakuasi."]
        ]
      },
      dailyApplication:
        "Sebelum membangun atau memilih lingkungan tempat tinggal di masa depan, masyarakat perlu memeriksa peta kawasan rawan sesar, rawan tsunami, dan kerentanan tanah melalui InaRISK serta menaati aturan tata ruang daerah.",
      summary:
        "Kasus Palu-Donggala 2018 memperlihatkan bahaya berganda gempa sesar aktif, tsunami teluk, dan likuefaksi, sedangkan Tsunami Aceh 2004 menjadi tonggak dibangunnya InaTEWS, UU No. 24 Tahun 2007, dan BNPB. Keduanya menegaskan pentingnya tata ruang aman bencana dan kapasitas evakuasi.",
      reflectionQuestions: [
        "Mengapa kondisi tanah aluvial jenuh air di Petobo dan Balaroa memperparah dampak gempa Palu 2018?",
        "Kerjakan Aktivitas 3 untuk berlatih menghitung dan menganalisis perbandingan risiko pada dua wilayah pesisir!"
      ],
      ctaActivity: {
        label: "Kerjakan Aktivitas 3: Menghitung & Menganalisis Risiko",
        route: "#/aktivitas?tab=3"
      }
    }
  ]
};
