window.APP_DATA = window.APP_DATA || {};
window.APP_DATA.units = window.APP_DATA.units || [];

window.APP_DATA.units[3] = {
  id: "unit-4",
  number: 4,
  title: "Mitigasi dan Kesiapsiagaan Bencana",
  shortTitle: "Mitigasi & Kesiapsiagaan",
  accent: "#059669",
  description: "Memahami siklus manajemen bencana, perbedaan mitigasi struktural dan nonstruktural, upaya sebelum–saat–setelah bencana, sistem peringatan dini (BMKG & PVMBG), jalur evakuasi, serta peran masyarakat.",
  starterQuestions: [
    "Apa yang dapat dilakukan sebelum bencana terjadi agar korban dan kerugian berkurang?",
    "Mengapa pengetahuan tentang tanda dan status ancaman dapat menyelamatkan nyawa?",
    "Apa saja yang perlu disiapkan oleh keluargamu jika terjadi bencana?"
  ],
  submaterials: [
    {
      id: "u4-1",
      code: "4.1",
      title: "Pengertian dan Tujuan Mitigasi",
      lead: "Memahami definisi mitigasi dan kesiapsiagaan menurut UU No. 24 Tahun 2007 serta posisi strategisnya dalam siklus manajemen bencana.",
      explanation: [
        "Gunung Semeru di Jawa Timur beberapa kali ditetapkan berstatus Level IV (Awas), antara lain pada Desember 2021 dan November 2025. Ketika status aktivitas gunung dinaikkan oleh PVMBG, warga di lereng dan lembah sungai berhulu gunung diminta menjauhi radius berbahaya yang berpotensi dilalui awan panas dan lahar. Pengetahuan mengenai arti status gunung api, jalur evakuasi, dan tindakan yang tepat membuat masyarakat dapat menyelamatkan diri lebih cepat. Inilah esensi dari mitigasi dan kesiapsiagaan.",
        "Menurut Undang-Undang Nomor 24 Tahun 2007, mitigasi adalah serangkaian upaya untuk mengurangi risiko bencana, baik melalui pembangunan fisik maupun penyadaran dan peningkatan kemampuan menghadapi ancaman bencana. Sedangkan kesiapsiagaan adalah serangkaian kegiatan yang dilakukan untuk mengantisipasi bencana melalui pengorganisasian serta melalui langkah yang tepat guna dan berdaya guna.",
        "Tujuan utama mitigasi dan kesiapsiagaan adalah mengurangi jatuhnya korban jiwa, memperkecil kerugian harta benda, melindungi fasilitas umum, serta mencegah kerusakan lingkungan yang lebih luas. Dalam pembelajaran Geografi, penting untuk meluruskan anggapan keliru bahwa mitigasi baru dilakukan setelah bencana terjadi. Penanggulangan bencana yang baik justru dimulai sebelum bencana datang.",
        "Secara menyeluruh, mitigasi berada dalam siklus manajemen bencana yang terdiri atas tiga tahap berkesinambungan: (1) tahap prabencana (pencegahan, mitigasi, kesiapsiagaan, peringatan dini), (2) tahap saat bencana (tanggap darurat berupa evakuasi, pencarian dan penyelamatan/SAR, logistik, serta layanan dasar), dan (3) tahap pascabencana (rehabilitasi dan rekonstruksi untuk memulihkan dan membangun kembali masyarakat dengan lebih baik)."
      ],
      keyConcepts: [
        { term: "Mitigasi (UU No. 24/2007)", def: "Serangkaian upaya untuk mengurangi risiko bencana, baik melalui pembangunan fisik maupun penyadaran dan peningkatan kemampuan menghadapi ancaman bencana." },
        { term: "Kesiapsiagaan", def: "Serangkaian kegiatan untuk mengantisipasi bencana melalui pengorganisasian serta langkah yang tepat guna dan berdaya guna." },
        { term: "Siklus Manajemen Bencana", def: "Rangkaian tahapan penanggulangan bencana secara berkelanjutan yang meliputi prabencana, saat bencana (tanggap darurat), dan pascabencana." }
      ],
      studentFriendlyExplanation:
        "Banyak orang mengira mitigasi adalah mengirim bantuan makanan saat banjir sudah datang. Padahal itu adalah 'tanggap darurat'. Mitigasi justru dilakukan JAUH SEBELUM bencana datang—misalnya membuat tanggul, menata tata ruang, mempelajari jalur evakuasi, dan melatih simulasi—supaya saat bencana terjadi korbannya sesedikit mungkin.",
      indonesiaExamples: [
        "Penetapan status Level IV (Awas) Gunung Semeru pada Desember 2021 dan November 2025 menjadi pengingat pentingnya warga memahami radius aman dan menjauhi lembah sungai aliran lahar sebelum erupsi membesar."
      ],
      diagramId: "siklus-manajemen-bencana",
      diagramCaption: "Gambar 8. Siklus Manajemen Bencana (Prabencana, Saat Bencana, Pascabencana). Sumber: diolah tim penyusun dari UU No. 24 Tahun 2007.",
      table: null,
      dailyApplication:
        "Mulailah membiasakan sikap proaktif sebelum musibah terjadi—misalnya memeriksa kondisi saluran air rumah sebelum musim hujan atau mencatat nomor darurat BPBD daerah di ponsel.",
      summary:
        "Mitigasi adalah upaya mengurangi risiko bencana melalui pembangunan fisik dan penyadaran masyarakat sebelum bencana datang, sedangkan kesiapsiagaan adalah langkah pengorganisasian antisipatif. Keduanya merupakan fondasi tahap prabencana dalam siklus manajemen bencana.",
      reflectionQuestions: [
        "Mengapa penanggulangan bencana dikatakan belum cukup jika hanya mengandalkan kegiatan saat dan setelah bencana terjadi?",
        "Jelaskan perbedaan utama antara istilah 'mitigasi' dan 'tanggap darurat'!"
      ]
    },
    {
      id: "u4-2",
      code: "4.2",
      title: "Mitigasi Struktural dan Nonstruktural",
      lead: "Membandingkan upaya fisik (mitigasi struktural) dengan upaya kebijakan, edukasi, dan tata ruang (mitigasi nonstruktural) untuk berbagai jenis bencana.",
      explanation: [
        "Dalam praktiknya, upaya mitigasi dibagi menjadi dua pendekatan yang saling melengkapi, yaitu mitigasi struktural dan mitigasi nonstruktural. Keduanya sama-sama penting karena bangunan fisik yang kokoh tetap membutuhkan warga yang terlatih untuk menggunakannya, sementara pelatihan warga akan jauh lebih efektif bila didukung infrastruktur pengaman.",
        "Mitigasi struktural adalah upaya fisik dengan membangun, memperbaiki, atau memperkuat sarana dan prasarana untuk mengurangi dampak ancaman bencana. Contohnya meliputi pembangunan rumah dan gedung tahan gempa sesuai standar, tanggul sungai, sabo dam (bendung penahan lahar/sedimen di lereng gunung api), saluran drainase, sumur resapan, tembok pemecah ombak, penanaman hutan pantai dan mangrove, tempat evakuasi vertikal tsunami, serta pemasangan sirene peringatan dini. Kelebihan mitigasi struktural adalah dapat langsung menahan atau mengurangi kekuatan bahaya serta kerusakan fisik.",
        "Mitigasi nonstruktural adalah upaya nonfisik berupa penyusunan kebijakan, peraturan, perencanaan tata ruang, pendidikan, penyuluhan, dan pelatihan masyarakat. Contohnya mencakup penyusunan tata ruang berbasis risiko bencana (melarang bangunan di jalur sesar aktif atau bantaran sungai), pembuatan peta kawasan rawan bencana, rambu evakuasi, penyuluhan kebencanaan di sekolah, simulasi evakuasi berkala, serta pembentukan Desa Tangguh Bencana (Destana). Kelebihan mitigasi nonstruktural adalah biayanya relatif lebih terjangkau dan mampu meningkatkan kapasitas serta budaya sadar bencana dalam jangka panjang."
      ],
      keyConcepts: [
        { term: "Mitigasi Struktural", def: "Upaya fisik melalui pembangunan atau perkuatan sarana prasarana (bangunan tahan gempa, tanggul, sabo dam, drainase, mangrove, sirene)." },
        { term: "Mitigasi Nonstruktural", def: "Upaya nonfisik berupa kebijakan tata ruang, peta risiko, regulasi bangunan, edukasi, penyuluhan, dan simulasi evakuasi." },
        { term: "Sabo Dam", def: "Bangunan pengendali sedimen dan aliran lahar di alur sungai lereng gunung api untuk mengurangi daya rusak lahar hujan." }
      ],
      studentFriendlyExplanation:
        "Cara gampang mengingatnya: 'Struktural' itu berbentuk benda fisik/bangunan yang bisa dilihat dan disentuh (tanggul, drainase, rumah tahan gempa, tanaman mangrove). 'Nonstruktural' itu berbentuk aturan, pengetahuan, dan latihan (peta rawan, larangan bangun di tebing, simulasi gempa di sekolah).",
      indonesiaExamples: [
        "Pembangunan sabo dam di aliran sungai berhulu Gunung Merapi dan Gunung Semeru sebagai mitigasi struktural penahan lahar.",
        "Program Satuan Pendidikan Aman Bencana (SPAB) di sekolah-sekolah Indonesia sebagai mitigasi nonstruktural untuk melatih siswa menghadapi bencana."
      ],
      diagramId: null,
      diagramCaption: null,
      table: {
        title: "Tabel 9. Perbandingan mitigasi struktural dan nonstruktural",
        headers: ["Aspek", "Mitigasi Struktural", "Mitigasi Nonstruktural"],
        rows: [
          ["Pengertian", "Upaya fisik dengan membangun atau memperkuat sarana dan prasarana.", "Upaya nonfisik berupa kebijakan, peraturan, perencanaan, pendidikan, dan pelatihan."],
          ["Contoh umum", "Bangunan tahan gempa, tanggul, sabo dam, drainase, tembok laut, penanaman hutan pantai dan mangrove, sirene peringatan dini.", "Tata ruang berbasis risiko, peta kawasan rawan, penyuluhan, simulasi, pembentukan desa tangguh bencana."],
          ["Kelebihan", "Langsung mengurangi bahaya atau kerusakan fisik.", "Biaya relatif lebih murah; meningkatkan kapasitas dan perilaku masyarakat."]
        ]
      },
      dailyApplication:
        "Di sekolah, merapikan atau memaku rak buku tinggi ke dinding agar tidak jatuh saat gempa termasuk pengurangan kerentanan fisik sederhana, sedangkan mengikuti latihan simulasi evakuasi sekolah merupakan contoh nyata mitigasi nonstruktural.",
      summary:
        "Mitigasi struktural fokus pada penguatan sarana fisik (bangunan tahan gempa, tanggul, sabo dam, mangrove), sedangkan mitigasi nonstruktural fokus pada kebijakan tata ruang, peta rawan, edukasi, dan simulasi. Keduanya harus berjalan beriringan.",
      reflectionQuestions: [
        "Mengapa pembangunan tanggul banjir (struktural) tetap bisa gagal melindungi kota jika tidak dibarengi larangan membuang sampah dan aturan tata ruang (nonstruktural)?",
        "Berikan satu contoh mitigasi struktural dan satu contoh mitigasi nonstruktural yang paling dibutuhkan di lingkungan tempat tinggalmu!"
      ]
    },
    {
      id: "u4-3",
      code: "4.3",
      title: "Upaya Sebelum Bencana",
      lead: "Mempelajari strategi prabencana (pencegahan, mitigasi, kesiapsiagaan, peringatan dini) menurut enam jenis bencana serta penyiapan rencana evakuasi dan Tas Siaga Bencana.",
      explanation: [
        "Tahap sebelum bencana (prabencana) mencakup kegiatan pencegahan, mitigasi, kesiapsiagaan, dan penyiapan sistem peringatan dini. Setiap jenis ancaman membutuhkan kombinasi upaya struktural dan nonstruktural yang spesifik agar tepat sasaran.",
        "Untuk gempa bumi, upaya sebelum bencana mencakup membangun rumah tahan gempa sesuai standar dan memperkuat bangunan lama, serta menerapkan tata ruang yang menghindari jalur sesar, edukasi, dan latihan evakuasi. Untuk tsunami, perlu penanaman mangrove/hutan pantai, penyediaan tempat evakuasi vertikal dan sirene, disertai pemasangan peta dan rambu jalur evakuasi serta pemahaman tanda alam. Untuk letusan gunung api, dibangun penahan lahar dan pos pemantauan, didukung peta kawasan rawan bencana dan larangan hunian di zona bahaya.",
        "Pada bencana hidrometeorologi: mitigasi banjir meliputi pembangunan tanggul, normalisasi sungai, drainase, sumur resapan, dan waduk, disertai reboisasi hulu dan larangan membuang sampah ke sungai; mitigasi tanah longsor meliputi terasering, dinding penahan, drainase lereng, tanaman berakar kuat, serta larangan memotong lereng sembarangan dan pengenalan tanda retakan; sementara kekeringan dan karhutla diatasi dengan embung, sumur bor, sekat kanal dan pembasahan gambut, kalender tanam, patroli, serta larangan membakar lahan.",
        "Di tingkat keluarga, kesiapsiagaan sebelum bencana diwujudkan dengan menyusun rencana evakuasi keluarga (menentukan titik kumpul apabila terpisah) dan menyiapkan Tas Siaga Bencana yang berisi dokumen penting (dalam wadah kedap air), air minum dan makanan siap saji, senter dan baterai cadangan, obat pribadi serta kotak P3K, radio portabel, peluit, masker, pakaian ganti, dan uang tunai secukupnya."
      ],
      keyConcepts: [
        { term: "Sekat Kanal & Pembasahan Gambut", def: "Upaya menjaga kelembapan lahan gambut agar tidak mengering dan mudah terbakar pada musim kemarau." },
        { term: "Tas Siaga Bencana", def: "Tas berisi perlengkapan dasar bertahan hidup dan dokumen penting yang diletakkan di tempat mudah dijangkau untuk dibawa segera saat evakuasi darurat." }
      ],
      studentFriendlyExplanation:
        "Tas Siaga Bencana itu seperti 'kotak pertolongan pertama keluarga' yang siap disambar dalam 10 detik kalau harus keluar rumah mendadak. Isi utamanya bukan barang mewah, tetapi dokumen penting (KK/ijazah), air minum, makanan tahan lama, obat-obatan, senter, peluit (untuk minta tolong bila terjebak), masker, dan uang tunai.",
      indonesiaExamples: [
        "Pembuatan sumur resapan dan lubang biopori di wilayah perkotaan padat membantu menahan limpasan air hujan sebelum masuk ke sungai.",
        "Pembangunan sekat kanal di lahan gambut Kalimantan dan Sumatra menjadi langkah kunci mencegah berulangnya karhutla besar."
      ],
      diagramId: "tas-siaga-bencana",
      diagramCaption: "Infografis 4.3: Perlengkapan wajib dalam Tas Siaga Bencana keluarga (sesuai modul halaman 25).",
      table: {
        title: "Tabel 10. Contoh mitigasi sebelum bencana menurut jenis bencana",
        headers: ["Bencana", "Mitigasi Struktural", "Mitigasi Nonstruktural"],
        rows: [
          ["Gempa bumi", "Bangunan tahan gempa sesuai standar; perkuatan bangunan lama.", "Tata ruang yang menghindari sesar; edukasi; latihan evakuasi."],
          ["Tsunami", "Mangrove dan hutan pantai; tempat evakuasi vertikal; sirene.", "Peta jalur evakuasi; rambu; latihan; pemahaman tanda alam."],
          ["Letusan gunung api", "Bangunan penahan lahar; pos pemantauan; jalur evakuasi.", "Peta kawasan rawan bencana; pemantauan status; larangan hunian di zona bahaya."],
          ["Banjir", "Tanggul, normalisasi sungai, drainase, sumur resapan, waduk.", "Tata ruang; reboisasi hulu; tidak membuang sampah ke sungai; peringatan dini."],
          ["Tanah longsor", "Terasering, dinding penahan, drainase lereng, tanaman berakar kuat.", "Larangan memotong lereng sembarangan; peta zona rawan; pengenalan tanda retakan."],
          ["Kekeringan dan karhutla", "Embung, sumur bor, sekat kanal dan pembasahan gambut.", "Kalender tanam; larangan membakar lahan; patroli dan penyuluhan."]
        ]
      },
      dailyApplication:
        "Ajak keluargamu memeriksa perlengkapan dasar di rumah: apakah dokumen penting sudah tersimpan di map kedap air dan mudah dibawa, serta di mana titik kumpul keluarga jika terjadi gempa saat anggota keluarga berada di lokasi berbeda?",
      summary:
        "Upaya sebelum bencana memadukan langkah struktural dan nonstruktural sesuai karakter tiap bencana, dilengkapi dengan rencana evakuasi keluarga dan penyiapan Tas Siaga Bencana.",
      reflectionQuestions: [
        "Mengapa peluit, senter, dan uang tunai perlu dimasukkan ke dalam Tas Siaga Bencana?",
        "Dari Tabel 10, pilih satu bencana yang paling relevan dengan daerahmu lalu jelaskan upaya sebelum bencana yang sudah dan belum berjalan di daerahmu!"
      ]
    },
    {
      id: "u4-4",
      code: "4.4",
      title: "Tindakan Saat Terjadi Bencana",
      lead: "Menguasai prosedur penyelamatan diri yang tepat dan cepat saat terjadi gempa bumi, tsunami, letusan gunung api, banjir, dan tanah longsor berdasarkan panduan BNPB, BMKG, dan PVMBG.",
      explanation: [
        "Ketika bencana benar-benar terjadi, prinsip umum yang wajib dipegang adalah tetap tenang, utamakan keselamatan jiwa terlebih dahulu sebelum harta benda, dan ikuti arahan petugas berwenang. Namun, tindakan teknis penyelamatan diri berbeda untuk setiap jenis bencana—bahkan tindakan yang benar untuk satu bencana bisa berbahaya jika diterapkan pada bencana lain.",
        "Saat gempa bumi terjadi dan kamu berada di dalam bangunan: lakukan teknik Drop, Cover, Hold On—merunduklah (Drop), berlindunglah di bawah meja yang kokoh sambil melindungi kepala dan leher dengan tangan atau bantal (Cover), serta berpeganglah pada kaki meja (Hold On) sampai guncangan berhenti. Jangan berlari keluar saat guncangan masih kuat, jauhi jendela kaca dan lemari tinggi, dan jangan gunakan lift. Setelah guncangan berhenti, keluarlah dengan tertib melalui tangga darurat menuju tempat terbuka (titik kumpul) sambil menjauhi bangunan yang retak atau rusak.",
        "Saat berada di pantai dan berpotensi tsunami: apabila merasakan gempa kuat atau berdurasi lama, atau melihat air laut surut secara tiba-tiba, segera berlari atau menuju tempat yang lebih tinggi (bukit atau bangunan evakuasi vertikal) tanpa harus menunggu peringatan resmi berbunyi. Jangan kembali ke kawasan pantai hingga ada pernyataan aman resmi dari pihak berwenang (BMKG/BPBD), karena gelombang tsunami sering datang berulang kali.",
        "Saat letusan gunung api terjadi: patuhi batas radius bahaya dan rekomendasi PVMBG serta petugas lapangan, gunakan masker dan kacamata pelindung untuk melindungi saluran pernapasan dan mata dari abu vulkanik, serta jauhi lembah sungai yang berhulu di gunung tersebut karena berpotensi dilalui awan panas dan lahar. Saat banjir terjadi: matikan aliran listrik dari sakelar utama jika aman dilakukan, pindahkan diri dan barang penting ke tempat lebih tinggi, jangan menerobos arus air banjir yang deras atau tergenang kabel listrik, dan ikuti jalur evakuasi. Saat tanah longsor mengancam: waspadai munculnya retakan tanah di lereng, air sumur atau mata air yang tiba-tiba keruh, serta pohon atau tiang yang mulai miring saat hujan lebat, lalu segera menjauhi zona lereng ke area yang lebih datar dan stabil."
      ],
      keyConcepts: [
        { term: "Drop, Cover, Hold On", def: "Tiga langkah penyelamatan saat gempa di dalam ruangan: Merunduk (Drop), Berlindung di bawah meja kokoh & lindungi kepala (Cover), dan Berpegangan (Hold On) hingga guncangan reda." },
        { term: "Evakuasi Mandiri Tsunami", def: "Tindakan segera menuju dataran tinggi saat merasakan gempa kuat/lama di pantai tanpa menunggu sirene resmi." }
      ],
      studentFriendlyExplanation:
        "Ingat aturan keselamatan masing-masing bencana: Gempa di dalam kelas -> lindungi kepala di bawah meja (jangan panik berebut pintu saat masih berguncang, jangan naik lift!). Gempa kuat di pantai -> langsung menjauh ke tempat tinggi, jangan menonton air laut surut! Banjir -> matikan listrik, jangan nekat menyeberangi arus deras!",
      indonesiaExamples: [
        "Panduan resmi BNPB dalam Buku Saku Tanggap Tangkas Tangguh Menghadapi Bencana menetapkan standar Drop–Cover–Hold On untuk penyelamatan gempa di sekolah dan gedung bertingkat.",
        "Rekomendasi PVMBG selalu menekankan warga untuk menghindari alur sungai berhulu gunung api saat hujan turun pascaerupsi guna mencegah korban banjir lahar hujan."
      ],
      diagramId: "tindakan-saat-bencana",
      diagramCaption: "Infografis 4.4: Panduan tindakan penyelamatan diri saat terjadi 5 jenis bencana utama (mengacu pada BNPB, BMKG, dan PVMBG).",
      table: null,
      dailyApplication:
        "Di ruang kelasmu sekarang atau di kamar rumahmu, coba lihat sekitar: jika gempa terjadi detik ini, di bawah meja mana kamu akan berlindung, benda apa yang berpotensi jatuh, dan lewat jalur mana kamu menuju lapangan terbuka setelah guncangan berhenti?",
      summary:
        "Tindakan penyelamatan harus sesuai jenis bencana: Drop-Cover-Hold On untuk gempa, evakuasi cepat ke tempat tinggi untuk tsunami, kepatuhan radius aman dan masker untuk erupsi gunung api, memutus listrik dan menjauhi arus untuk banjir, serta menjauhi lereng saat tanda longsor muncul.",
      reflectionQuestions: [
        "Mengapa saat berada di gedung bertingkat kita dilarang menggunakan lift ketika gempa bumi terjadi?",
        "Apa tanda alam di lereng saat hujan lebat yang mengharuskan warga segera menjauhi area tersebut karena ancaman longsor?"
      ]
    },
    {
      id: "u4-5",
      code: "4.5",
      title: "Upaya Setelah Bencana",
      lead: "Memahami tiga tahapan pascabencana—tanggap darurat, rehabilitasi, dan rekonstruksi—serta penerapan prinsip membangun kembali dengan lebih baik (build back better).",
      explanation: [
        "Penanganan bencana tidak berhenti ketika guncangan gempa reda atau air banjir surut. Setelah kejadian berlangsung, upaya dilanjutkan secara berurutan melalui fase tanggap darurat, rehabilitasi, dan rekonstruksi agar masyarakat dapat bangkit kembali sekaligus menjadi lebih aman terhadap bencana berikutnya.",
        "Tahap pertama segera setelah bencana adalah tanggap darurat, yaitu serangkaian kegiatan penyelamatan nyawa yang meliputi operasi pencarian dan penyelamatan korban (SAR), evakuasi lanjutan, pemenuhan kebutuhan dasar pengungsi (air bersih, pangan siap saji, hunian sementara, sanitasi, dan layanan kesehatan darurat), serta pendataan awal kerusakan dan korban.",
        "Tahap berikutnya adalah rehabilitasi, yakni perbaikan dan pemulihan seluruh aspek pelayanan publik atau masyarakat sampai tingkat yang memadai pada wilayah pascabencana. Kegiatan rehabilitasi mencakup pemulihan layanan kesehatan, pengaktifan kembali sekolah (sekolah darurat), perbaikan jaringan listrik dan air bersih, serta pemulihan kondisi psikologis (trauma healing) bagi para penyintas.",
        "Tahap terakhir adalah rekonstruksi, yaitu pembangunan kembali seluruh prasarana dan sarana serta kelembagaan pada wilayah pascabencana secara permanen. Dalam manajemen bencana modern, rekonstruksi wajib menerapkan prinsip membangun kembali dengan lebih baik (build back better). Artinya, bangunan tidak sekadar dibangun persis seperti kondisi rapuh sebelumnya, melainkan diperbaiki standar konstruksi tahan bencananya dan ditata ulang lokasinya pada tata ruang yang lebih aman agar tidak mengulangi kerentanan lama."
      ],
      keyConcepts: [
        { term: "Tanggap Darurat", def: "Kegiatan segera saat dan sesaat setelah bencana berupa pencarian dan penyelamatan (SAR), pemenuhan kebutuhan dasar, dan penanganan pengungsi." },
        { term: "Rehabilitasi", def: "Pemulihan layanan dasar masyarakat seperti kesehatan, pendidikan, dan sarana umum, termasuk pemulihan psikologis penyintas." },
        { term: "Rekonstruksi (Build Back Better)", def: "Pembangunan kembali sarana dan prasarana secara permanen dengan kualitas konstruksi lebih tahan bencana dan tata ruang yang lebih aman." }
      ],
      studentFriendlyExplanation:
        "Urutannya setelah bencana: (1) Tanggap darurat = selamatkan orang, sediakan tenda, makanan, dan obat secepatnya; (2) Rehabilitasi = hidupkan lagi sekolah, puskesmas, listrik, dan bantu warga pulih dari trauma; (3) Rekonstruksi = bangun ulang rumah dan fasilitas secara permanen dengan prinsip 'build back better'—jangan membangun rumah rapuh di tempat berbahaya yang sama!",
      indonesiaExamples: [
        "Setelah Tsunami Aceh 2004 dan Gempa Palu 2018, rekonstruksi hunian tetap (huntap) diarahkan ke kawasan yang lebih aman dari zona tsunami dan sesar aktif dengan standar bangunan tahan gempa.",
        "Pendirian tenda sekolah darurat oleh relawan dan pemerintah daerah di lokasi pengungsian memastikan hak belajar siswa tetap berjalan pada masa rehabilitasi."
      ],
      diagramId: "tahap-pascabencana",
      diagramCaption: "Infografis 4.5: Alur upaya setelah bencana (Tanggap Darurat → Rehabilitasi → Rekonstruksi Build Back Better).",
      table: null,
      dailyApplication:
        "Jika ada kegiatan penggalangan bantuan bagi penyintas bencana di daerah lain, pemahaman fase ini membantu kita menyalurkan bantuan yang tepat waktu—kebutuhan pokok dan sanitasi pada masa tanggap darurat, serta perlengkapan sekolah atau dukungan pemulihan pada masa rehabilitasi.",
      summary:
        "Upaya setelah bencana terdiri atas tanggap darurat (SAR dan kebutuhan dasar), rehabilitasi (pemulihan layanan dasar dan psikologis), serta rekonstruksi berprinsip build back better (membangun kembali lebih aman dan tahan bencana).",
      reflectionQuestions: [
        "Apa maksud prinsip 'build back better' dalam tahap rekonstruksi, dan mengapa prinsip ini penting diterapkan di daerah rawan gempa?",
        "Bedakan jenis kegiatan pada tahap tanggap darurat dan tahap rehabilitasi!"
      ]
    },
    {
      id: "u4-6",
      code: "4.6",
      title: "Sistem Peringatan Dini dan Jalur Evakuasi",
      lead: "Memahami peran BMKG dan PVMBG dalam sistem peringatan dini, membaca empat level aktivitas gunung api, serta merancang jalur evakuasi dan titik kumpul.",
      explanation: [
        "Peringatan dini adalah serangkaian penyampaian informasi awal yang cepat, akurat, dan mudah dipahami mengenai potensi ancaman bencana agar masyarakat dan pemerintah daerah memiliki waktu untuk bersiap dan mengevakuasi diri sebelum dampak terburuk tiba.",
        "Di Indonesia, instansi resmi yang menyampaikan peringatan dini berbeda sesuai jenis ancamannya. Badan Meteorologi, Klimatologi, dan Geofisika (BMKG) menyampaikan informasi parameter gempa bumi, peringatan dini tsunami melalui sistem InaTEWS, serta peringatan dini cuaca ekstrem (hujan lebat, angin kencang, gelombang tinggi). Sementara itu, untuk aktivitas gunung api, Badan Geologi melalui Pusat Vulkanologi dan Mitigasi Bencana Geologi (PVMBG) menetapkan empat tingkat aktivitas resmi yang dapat dipantau masyarakat melalui platform MAGMA Indonesia.",
        "Keempat tingkat aktivitas gunung api menurut PVMBG adalah: Level I (Normal) ketika aktivitas dasar gunung api stabil tanpa gejala peningkatan; Level II (Waspada) ketika mulai terdeteksi peningkatan aktivitas seismik atau kawah; Level III (Siaga) ketika peningkatan aktivitas semakin intensif dan potensi erupsi meningkat sehingga perlu penyiapan evakuasi; serta Level IV (Awas) ketika erupsi sedang berlangsung atau diperkirakan segera terjadi dalam waktu dekat sehingga masyarakat di zona bahaya wajib dievakuasi.",
        "Agar peringatan dini efektif menyelamatkan nyawa, wilayah atau sekolah harus memiliki jalur evakuasi dan titik kumpul. Jalur evakuasi adalah rute khusus yang ditetapkan untuk memindahkan orang dari bangunan atau zona berbahaya menuju tempat aman. Jalur ini wajib ditandai rambu hijau yang jelas, bebas dari barang penghalang, memiliki pintu keluar yang mudah dibuka, mengarah ke titik kumpul (lapangan terbuka yang aman dari reruntuhan bangunan, kabel listrik, atau ancaman lanjut), serta dilatihkan secara rutin."
      ],
      keyConcepts: [
        { term: "Peringatan Dini", def: "Informasi awal yang resmi dan cepat mengenai potensi ancaman bencana agar masyarakat dapat bersiap dan menyelamatkan diri." },
        { term: "4 Level Aktivitas Gunung Api (PVMBG)", def: "Level I Normal (aktivitas dasar), Level II Waspada (peningkatan aktivitas), Level III Siaga (potensi erupsi meningkat), Level IV Awas (erupsi berlangsung/segera terjadi)." },
        { term: "Jalur Evakuasi & Titik Kumpul", def: "Rute aman yang ditandai rambu jelas untuk memindahkan orang menuju area terbuka yang aman sebagai tujuan evakuasi." }
      ],
      studentFriendlyExplanation:
        "Urutan level gunung api PVMBG mudah diingat dengan pola bertahap: Normal (aman aktivitas dasar) → Waspada (mulai ada peningkatan) → Siaga (potensi erupsi meningkat, siap-siap) → Awas (level tertinggi, erupsi berlangsung atau segera terjadi, patuhi radius aman!). Ingat pula bahwa jalur evakuasi harus bebas hambatan menuju lapangan terbuka (titik kumpul), bukan malah buntu!",
      indonesiaExamples: [
        "Status aktivitas 127 gunung api aktif di Indonesia—seperti Semeru, Merapi, Lewotobi, atau Ruang—dapat dipantau langsung secara resmi melalui situs dan aplikasi MAGMA Indonesia (magma.esdm.go.id).",
        "Pada contoh denah sekolah di modul (Gambar 10), seluruh ruangan (Kelas A, Kelas B, Perpustakaan, Kelas C, Laboratorium) mengalir menuju Koridor lalu keluar melalui Pintu Keluar menuju Titik Kumpul di area terbuka."
      ],
      diagramId: "gunung-api-dan-denah",
      diagramCaption: "Gambar 9 (Empat Tingkat Aktivitas Gunung Api PVMBG) & Gambar 10 (Contoh Denah Sekolah dan Jalur Evakuasi menuju Titik Kumpul).",
      table: null,
      dailyApplication:
        "Biasakan mengecek rambu jalur evakuasi dan letak titik kumpul setiap kali memasuki sekolah, gedung pertemuan, mal, atau kawasan wisata pantai.",
      summary:
        "Sistem peringatan dini resmi dikelola oleh BMKG (gempa, tsunami, cuaca) dan PVMBG/MAGMA Indonesia (4 level status gunung api: Normal, Waspada, Siaga, Awas). Informasi peringatan dini harus didukung jalur evakuasi berambu jelas menuju titik kumpul yang aman.",
      reflectionQuestions: [
        "Mengapa istilah tingkat aktivitas gunung api tertinggi menurut PVMBG adalah 'Awas' (Level IV), bukan 'Bahaya' atau 'Aman'?",
        "Perhatikan denah sekolah pada Gambar 10. Mengapa koridor dan pintu keluar tidak boleh terhalang meja atau lemari? Kerjakan juga Aktivitas 4 untuk merancang rencana evakuasi!"
      ],
      ctaActivity: {
        label: "Kerjakan Aktivitas 4: Merancang Rencana Evakuasi",
        route: "#/aktivitas?tab=4"
      }
    },
    {
      id: "u4-7",
      code: "4.7",
      title: "Peran Masyarakat dalam Kesiapsiagaan",
      lead: "Menumbuhkan partisipasi aktif pelajar dan masyarakat dalam mengenali ancaman lokal, menangkal hoaks, mengikuti Destana/SPAB, melestarikan kearifan lokal, dan bergotong royong.",
      explanation: [
        "Upaya pemerintah dan lembaga kebencanaan seperti BNPB, BMKG, dan PVMBG tidak akan mencapai hasil maksimal tanpa partisipasi aktif masyarakat di tingkat akar rumput. Masyarakat—termasuk pelajar SMA/MA—merupakan garda terdepan karena merekalah yang berada paling dekat di lokasi ketika bencana terjadi.",
        "Peran pertama yang dapat dilakukan setiap warga adalah mengenali potensi ancaman di lingkungan sekitar tempat tinggalnya dan menyebarkan informasi kebencanaan yang benar dari sumber resmi, bukan ikut menyebarkan kabar bohong (hoaks) yang sering memicu kepanikan massal setelah gempa atau letusan gunung api.",
        "Peran kedua adalah menyiapkan rencana kesiapsiagaan keluarga dan Tas Siaga Bencana yang berisi dokumen penting, air minum, makanan siap saji, senter dan baterai, obat pribadi dan kotak P3K, radio, peluit, masker, pakaian, serta uang tunai. Ketiga, masyarakat dan sekolah dapat berpartisipasi aktif dalam program Desa Tangguh Bencana (Destana) maupun Satuan Pendidikan Aman Bencana (SPAB) serta mengikuti simulasi evakuasi bersama.",
        "Keempat, masyarakat Indonesia memiliki kekayaan pengetahuan lokal (kearifan lokal) yang terbukti menyelamatkan nyawa. Contoh paling terkenal adalah tradisi 'smong' di Pulau Simeulue, Aceh—pengetahuan turun-temurun melalui syair dan cerita rakyat yang mengajarkan warga untuk segera berlari ke bukit tinggi apabila merasakan gempa kuat dan melihat air laut surut. Berkat tradisi smong, korban jiwa di Pulau Simeulue saat Tsunami Aceh 2004 sangat sedikit dibandingkan daerah lain. Kelima, masyarakat berperan menjaga budaya gotong royong dalam penanganan darurat dan pemulihan pascabencana. Sebagai pengingat nasional, setiap tanggal 26 April diperingati sebagai Hari Kesiapsiagaan Bencana di Indonesia."
      ],
      keyConcepts: [
        { term: "Destana & SPAB", def: "Desa Tangguh Bencana (Destana) dan Satuan Pendidikan Aman Bencana (SPAB), program penguatan kapasitas komunitas desa dan sekolah dalam menghadapi bencana." },
        { term: "Tradisi Smong (Simeulue, Aceh)", def: "Kearifan lokal masyarakat Pulau Simeulue berupa pengetahuan turun-temurun untuk segera berlari ke tempat tinggi ketika air laut surut setelah gempa kuat." },
        { term: "Hari Kesiapsiagaan Bencana (26 April)", def: "Peringatan tahunan di Indonesia setiap 26 April untuk membudayakan kewaspadaan dan latihan evakuasi mandiri bersama." }
      ],
      studentFriendlyExplanation:
        "Sebagai pelajar kelas XI, peranmu sangat nyata! Kamu bisa menjadi 'agen cek fakta' di grup keluarga agar tidak termakan hoaks gempa susulan, mengajak keluarga menyiapkan Tas Siaga Bencana, aktif di latihan simulasi sekolah (SPAB), dan menghargai kearifan lokal penyelamat nyawa seperti tradisi smong di Simeulue.",
      indonesiaExamples: [
        "Tradisi 'smong' di Pulau Simeulue, Aceh, berhasil menyelamatkan mayoritas penduduk pulau tersebut dari gelombang Tsunami 26 Desember 2004.",
        "Peringatan Hari Kesiapsiagaan Bencana setiap tanggal 26 April di berbagai sekolah dan instansi di Indonesia diisi dengan latihan evakuasi serentak."
      ],
      diagramId: "peran-masyarakat-siaga",
      diagramCaption: "Infografis 4.7: Lima pilar peran aktif masyarakat dan pelajar dalam membangun kesiapsiagaan bencana.",
      table: null,
      dailyApplication:
        "Mulai hari ini, pastikan sumber informasi kebencanaan yang kamu bagikan ke teman atau keluarga hanya berasal dari kanal resmi BMKG, BNPB, PVMBG/MAGMA Indonesia, atau BPBD daerah.",
      summary:
        "Kesiapsiagaan masyarakat mencakup mengenali ancaman sekitar, menyaring hoaks, menyiapkan rencana keluarga & Tas Siaga Bencana, mengikuti program Destana/SPAB, memanfaatkan kearifan lokal seperti smong, dan bergotong royong. Indonesia memperingati Hari Kesiapsiagaan Bencana setiap 26 April.",
      reflectionQuestions: [
        "Mengapa penyebaran informasi hoaks pascagempa sangat berbahaya bagi keselamatan masyarakat?",
        "Bagaimana caramu mengombinasikan kearifan lokal dan teknologi peringatan dini modern (seperti BMKG/MAGMA) di lingkungan tempat tinggalmu?"
      ],
      ctaActivity: {
        label: "Lanjut ke Rangkuman & Evaluasi Modul",
        route: "#/rangkuman"
      }
    }
  ]
};
