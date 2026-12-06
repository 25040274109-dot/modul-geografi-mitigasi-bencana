window.APP_DATA = window.APP_DATA || {};
window.APP_DATA.units = window.APP_DATA.units || [];

window.APP_DATA.units[1] = {
  id: "unit-2",
  number: 2,
  title: "Potensi dan Persebaran Bencana di Indonesia",
  shortTitle: "Potensi & Persebaran",
  accent: "#EA580C",
  description: "Menganalisis kondisi geografis dan geologis Indonesia, proses subduksi lempeng, pengaruh iklim muson dan El Niño/La Niña, faktor penyebab, serta persebaran wilayah rawan bencana di kepulauan Indonesia.",
  starterQuestions: [
    "Mengapa Indonesia disebut berada di 'Cincin Api Pasifik'?",
    "Mengapa banjir lebih sering terjadi pada musim hujan, sedangkan karhutla lebih sering terjadi pada musim kemarau?",
    "Menurutmu, bencana apa yang paling berpotensi terjadi di daerah tempat tinggalmu?"
  ],
  submaterials: [
    {
      id: "u2-1",
      code: "2.1",
      title: "Kondisi Geografis dan Geologis Indonesia",
      lead: "Memahami bagaimana posisi silang khatulistiwa dan pertemuan tiga lempeng besar dunia menjadikan Indonesia kaya sumber daya sekaligus rawan bencana.",
      explanation: [
        "Indonesia memiliki kondisi geografis dan geologis yang sangat unik di dunia. Secara geografis, wilayah Indonesia terletak di sekitar garis khatulistiwa, berada pada posisi silang di antara dua benua (Benua Asia dan Benua Australia) serta dua samudra luas (Samudra Hindia dan Samudra Pasifik). Posisi tersebut menyebabkan Indonesia beriklim tropis lembap dan dipengaruhi pergerakan angin muson yang berganti arah setiap setengah tahun.",
        "Secara geologis, Indonesia berada pada zona pertemuan tiga lempeng tektonik besar dunia—yaitu Lempeng Indo-Australia, Lempeng Eurasia, dan Lempeng Pasifik—ditambah beberapa lempeng kecil seperti Lempeng Laut Filipina. Pertemuan lempeng yang aktif bergerak ini membentuk jalur pegunungan lipatan dan rangkaian gunung api aktif.",
        "Selain pertemuan lempeng, kepulauan Indonesia juga dilalui oleh dua sabuk pegunungan muda dunia: Sirkum Pasifik (yang dikenal sebagai Cincin Api Pasifik / Pacific Ring of Fire) dan Sirkum Mediterania (Sabuk Alpida). Kedua sabuk ini ditandai oleh tingginya frekuensi gempa bumi dan banyaknya gunung api aktif. Berdasarkan catatan Badan Geologi, terdapat 127 gunung api aktif di Indonesia yang tersebar dari Sumatra hingga Maluku dan Sulawesi Utara.",
        "Kondisi geografis dan geologis tersebut ibarat dua sisi mata uang. Di satu sisi, abu vulkanik menyuburkan tanah pertanian dan gerak lempeng menciptakan cadangan energi panas bumi serta mineral. Namun di sisi lain, dinamika geologi dan atmosfer tersebut menghadirkan potensi bencana geologi maupun hidrometeorologi yang tinggi di hampir seluruh kepulauan."
      ],
      keyConcepts: [
        { term: "Letak Geografis Indonesia", def: "Posisi di sekitar khatulistiwa antara Benua Asia–Australia dan Samudra Hindia–Pasifik, menghasilkan iklim tropis dan sistem angin muson." },
        { term: "Letak Geologis Indonesia", def: "Posisi di pertemuan Lempeng Indo-Australia, Eurasia, Pasifik, serta Lempeng Laut Filipina, dilalui Sirkum Pasifik dan Sirkum Mediterania." },
        { term: "Cincin Api Pasifik", def: "Jalur melengkung di tepian Samudra Pasifik yang memiliki aktivitas gempa bumi tinggi dan deretan gunung api aktif; melintasi sebagian besar kepulauan Indonesia." }
      ],
      studentFriendlyExplanation:
        "Bayangkan Indonesia berdiri tepat di atas 'persimpangan jalan' lempeng-lempeng bumi raksasa yang terus bergerak perlahan setiap tahun, sekaligus berada di wilayah tropis yang dikelilingi lautan hangat. Persimpangan lempeng memicu gempa dan gunung api (127 gunung api aktif), sedangkan lautan hangat tropis memasok banyak uap air untuk hujan lebat.",
      indonesiaExamples: [
        "Deretan gunung api aktif seperti Kerinci, Merapi, Semeru, Rinjani, hingga Gamalama berada di sepanjang jalur Sirkum Mediterania dan Sirkum Pasifik yang melintasi Indonesia.",
        "Catatan Badan Geologi menunjukkan Indonesia memiliki 127 gunung api aktif—jumlah yang sangat besar sehingga pemantauan vulkanologi nasional terus berjalan setiap hari."
      ],
      diagramId: "posisi-geologis-indonesia",
      diagramCaption: "Infografis 2.1: Keterkaitan letak geografis (iklim tropis & muson) dan letak geologis (3 lempeng & Cincin Api) terhadap potensi bencana Indonesia.",
      table: null,
      dailyApplication:
        "Memahami letak geologis dan geografis membantu kamu menyadari bahwa bencana di Indonesia bukan kejadian kebetulan yang tidak berpola, melainkan fenomena alam yang dapat dipelajari lokasinya melalui peta geologi dan peta risiko.",
      summary:
        "Letak geografis Indonesia antara dua benua dan dua samudra membentuk iklim tropis bermuson, sementara letak geologisnya di pertemuan tiga lempeng besar serta dua sabuk pegunungan (Sirkum Pasifik dan Mediterania) menimbulkan tingginya potensi gempa bumi dan 127 gunung api aktif.",
      reflectionQuestions: [
        "Bagaimana kondisi geologis Indonesia dapat sekaligus memberikan manfaat (kesuburan tanah) dan ancaman bencana bagi masyarakat?",
        "Mengapa wilayah Indonesia disebut berada di jalur Cincin Api Pasifik?"
      ]
    },
    {
      id: "u2-2",
      code: "2.2",
      title: "Pengaruh Pertemuan Lempeng Tektonik",
      lead: "Mempelajari proses subduksi lempeng, pelepasan energi gempa, mekanisme pembentukan tsunami dan deretan gunung api, serta peran sesar aktif daratan.",
      explanation: [
        "Kerak bumi tidak tersusun dari satu cangkang utuh, melainkan terpecah menjadi lempeng-lempeng tektonik yang bergerak perlahan di atas lapisan mantel. Di bagian selatan dan barat Indonesia, Lempeng samudra Indo-Australia bergerak ke arah utara dan menunjam (mengalami proses subduksi) ke bawah Lempeng benua Eurasia di sepanjang palung laut dalam dari sebelah barat Sumatra, selatan Jawa, hingga Nusa Tenggara.",
        "Selama proses subduksi, bidang kontak antarlempeng mengalami gesekan dan penguncian sehingga menyimpan energi regangan yang sangat besar. Ketika batuan tidak lagi mampu menahan tekanan, energi tersebut dilepaskan secara mendadak dalam bentuk getaran gempa bumi. Apabila patahan dan pergeseran dasar laut terjadi secara vertikal dan mendadak, kolom air laut di atasnya ikut terdorong naik dan membentuk gelombang tsunami.",
        "Selain memicu gempa dan tsunami, lempeng samudra yang menunjam semakin dalam ke dalam mantel bumi yang panas akan mengalami pelelehan sebagian. Magma yang terbentuk bersifat lebih ringan daripada batuan sekitarnya sehingga bergerak naik menembus kerak bumi dan membentuk busur gunung api aktif yang membentang dari Sumatra, Jawa, Bali, Nusa Tenggara, hingga Sulawesi bagian utara dan Maluku.",
        "Di samping zona subduksi di laut, gempa bumi di Indonesia juga banyak bersumber dari sesar aktif di daratan (sesar kerak dangkal), misalnya Sistem Sesar Sumatra (Semangko), Sesar Palu-Koro di Sulawesi, serta berbagai sesar aktif di Jawa dan Papua. Gempa akibat sesar daratan umumnya memiliki kedalaman pusat gempa (hiposenter) yang dangkal dan dekat dengan permukiman, sehingga guncangannya sangat merusak meskipun magnitudonya tidak sebesar gempa megathrust di zona subduksi."
      ],
      keyConcepts: [
        { term: "Subduksi", def: "Proses penunjaman lempeng samudra yang lebih berat (misalnya Lempeng Indo-Australia) ke bawah lempeng benua (Lempeng Eurasia) di sepanjang palung laut." },
        { term: "Hiposenter (Pusat Gempa)", def: "Titik di kedalaman kerak bumi tempat terjadinya pelepasan energi awal gempa bumi." },
        { term: "Sesar Aktif Daratan", def: "Retakan pada kerak bumi di wilayah daratan yang masih aktif bergeser dan berpotensi menimbulkan gempa dangkal merusak." }
      ],
      studentFriendlyExplanation:
        "Bayangkan dua lempeng kayu yang ditekan satu sama lain hingga salah satunya meluncur ke bawah yang lain. Saat tersangkut lalu tiba-tiba lepas, getarannya adalah gempa bumi. Jika kejadian itu di dasar laut, air di atasnya terdorong seperti tangan yang menyentak permukaan bak mandi—itulah tsunami. Sedangkan batuan yang menunjam ke dalam bumi yang panas meleleh menjadi magma dan keluar lewat gunung api.",
      indonesiaExamples: [
        "Palung laut di sebelah barat Sumatra dan selatan Jawa merupakan zona subduksi aktif pertemuan Lempeng Indo-Australia dan Lempeng Eurasia.",
        "Sesar Palu-Koro di Sulawesi Tengah merupakan sesar aktif daratan berpusat dangkal yang memicu Gempa Palu-Donggala 2018.",
        "Pertemuan kompleks Lempeng Pasifik, Eurasia, dan Indo-Australia di kawasan Maluku dan Sulawesi Utara menghasilkan aktivitas seismik dan vulkanik yang intens."
      ],
      diagramId: "zona-subduksi",
      diagramCaption: "Gambar 5. Penampang Skema Zona Subduksi (tidak menurut skala). Sumber: diolah tim penyusun.",
      table: null,
      dailyApplication:
        "Mengetahui perbedaan sumber gempa (zona subduksi di laut vs sesar darat) membantumu memahami mengapa warga pantai harus segera waspada tsunami setelah merasakan gempa kuat dan lama, sementara warga dekat sesar darat harus memastikan konstruksi bangunan tahan terhadap guncangan dangkal.",
      summary:
        "Subduksi Lempeng Indo-Australia ke bawah Lempeng Eurasia menghasilkan palung laut, gempa bumi, tsunami bila dasar laut bergeser mendadak, serta pelelehan magma pembentuk deretan gunung api. Selain itu, sesar aktif daratan sering memicu gempa dangkal yang berdampak kuat pada permukiman.",
      reflectionQuestions: [
        "Mengapa gempa bumi dari sesar aktif di daratan sering terasa sangat merusak walaupun magnitudonya lebih kecil dibanding gempa di zona subduksi?",
        "Perhatikan Gambar 5 (Penampang Zona Subduksi). Jelaskan urutan terjadinya tsunami dan gunung api dari proses subduksi tersebut!"
      ]
    },
    {
      id: "u2-3",
      code: "2.3",
      title: "Pengaruh Kondisi Iklim dan Cuaca",
      lead: "Menjelaskan peran iklim tropis, angin muson barat dan timur, El Niño, La Niña, serta siklon tropis terhadap dominasi bencana hidrometeorologi di Indonesia.",
      explanation: [
        "Letak Indonesia di kawasan tropis yang dikelilingi lautan hangat membuat penguapan berlangsung tinggi sepanjang tahun, sehingga udara Indonesia kaya akan uap air dan memiliki curah hujan rata-rata tinggi. Pola curah hujan tersebut dipengaruhi secara kuat oleh pergerakan angin muson yang berganti arah setiap enam bulan.",
        "Pada musim hujan yang umumnya berasosiasi dengan angin muson barat (membawa massa udara lembap dari Samudra Hindia dan Laut Cina Selatan), intensitas hujan lebat meningkat di banyak wilayah. Kondisi ini memicu meluapnya sungai dan jenuhnya air tanah di lereng sehingga menimbulkan banjir, banjir bandang, dan tanah longsor. Sebaliknya, pada musim kemarau saat angin muson timur bertiup dari daratan Australia yang lebih kering, kekurangan curah hujan memicu kekeringan serta mengeringkan lahan gambut sehingga risiko kebakaran hutan dan lahan (karhutla) meningkat.",
        "Variabilitas iklim global seperti fenomena El Niño dan La Niña juga memengaruhi tingkat bahaya hidrometeorologi di Indonesia. El Niño cenderung melemahkan pembentukan awan hujan sehingga musim kemarau menjadi lebih kering dan panjang—memperparah krisis air bersih dan karhutla. Sebaliknya, La Niña cenderung meningkatkan pasokan uap air dan curah hujan sehingga memperbesar potensi banjir dan tanah longsor.",
        "Selain itu, pertumbuhan siklon tropis di perairan sekitar selatan Indonesia atau utara Papua juga dapat menimbulkan cuaca ekstrem berupa hujan sangat lebat, angin kencang, dan gelombang tinggi, seperti yang terjadi pada Siklon Tropis Seroja pada April 2021 di Nusa Tenggara Timur. Data BNPB mencatat bahwa sepanjang tahun 2025 terjadi 3.176 kejadian bencana alam di Indonesia, dan sekitar 99 persen di antaranya merupakan bencana hidrometeorologi."
      ],
      keyConcepts: [
        { term: "Angin Muson Barat & Timur", def: "Angin periodik yang berganti arah tiap setengah tahun akibat perbedaan tekanan udara antara Benua Asia dan Benua Australia, mengatur musim hujan dan musim kemarau." },
        { term: "El Niño", def: "Fenomena memanasnya suhu muka laut di Pasifik tengah-timur yang cenderung membuat musim kemarau di Indonesia lebih kering dan panjang." },
        { term: "La Niña", def: "Fenomena mendinginnya suhu muka laut di Pasifik tengah-timur yang cenderung menambah curah hujan di Indonesia." },
        { term: "Siklon Tropis", def: "Sistem badai bertekanan rendah di perairan laut hangat yang membawa angin kencang, hujan ekstrem, dan gelombang tinggi (contoh: Siklon Seroja 2021)." }
      ],
      studentFriendlyExplanation:
        "Jika gempa dan gunung api datang dari 'dalam perut bumi', maka banjir, longsor, kekeringan, dan karhutla datang dari 'langit dan musim'. Saat La Niña datang, payung dan kewaspadaan banjir perlu ditingkatkan karena hujan lebih deras. Saat El Niño datang, kemarau menjadi lebih panjang sehingga perlu hemat air dan menjaga lahan gambut agar tidak terbakar.",
      indonesiaExamples: [
        "BNPB mencatat 3.176 kejadian bencana alam di Indonesia sepanjang tahun 2025, dengan sekitar 99% berupa bencana hidrometeorologi seperti banjir, tanah longsor, dan cuaca ekstrem.",
        "Siklon Tropis Seroja (April 2021) memicu banjir bandang dan tanah longsor di wilayah Nusa Tenggara Timur.",
        "Karhutla tahun 2015 di Sumatra dan Kalimantan diperparah oleh musim kemarau panjang selama fase El Niño kuat pada lahan gambut yang mengering."
      ],
      diagramId: "iklim-muson-elnino",
      diagramCaption: "Infografis 2.3: Pengaruh muson, El Niño, dan La Niña terhadap jenis bencana hidrometeorologi di Indonesia.",
      table: null,
      dailyApplication:
        "Dengan memantau prakiraan musim dan peringatan dini cuaca ekstrem dari BMKG, masyarakat desa maupun kota dapat membersihkan saluran drainase sebelum puncak musim hujan dan menyiapkan cadangan air sebelum puncak kemarau.",
      summary:
        "Iklim tropis, pergantian angin muson barat dan timur, serta fenomena El Niño, La Niña, dan siklon tropis memengaruhi dominasi bencana hidrometeorologi di Indonesia (~99% dari total 3.176 kejadian bencana tahun 2025 menurut BNPB).",
      reflectionQuestions: [
        "Mengapa jumlah kejadian bencana hidrometeorologi jauh lebih banyak dibandingkan bencana geologi, tetapi satu bencana geologi besar tetap harus sangat diwaspadai?",
        "Apa perbedaan dampak antara El Niño dan La Niña terhadap potensi bencana di daerahmu?"
      ]
    },
    {
      id: "u2-4",
      code: "2.4",
      title: "Faktor Penyebab Bencana",
      lead: "Menganalisis empat faktor penyebab bencana (geologi, iklim dan cuaca, topografi, serta aktivitas manusia) dan membedakan faktor pembuat bahaya dengan faktor pembesar kerentanan.",
      explanation: [
        "Terjadinya suatu bencana di sebuah wilayah umumnya tidak disebabkan oleh satu faktor tunggal, melainkan hasil interaksi antara kondisi alam dan cara manusia memanfaatkan ruang. Dalam modul ini, faktor penyebab bencana dikelompokkan menjadi empat kategori utama: faktor geologi, faktor iklim dan cuaca, faktor topografi, serta faktor aktivitas manusia.",
        "Faktor geologi meliputi tumbukan lempeng tektonik, keberadaan sesar aktif, serta jenis batuan dan sifat tanah (misalnya tanah aluvial jenuh air yang rentan likuefaksi). Faktor ini memperbesar ancaman gempa bumi, tsunami, letusan gunung api, tanah longsor, dan likuefaksi. Faktor iklim dan cuaca mencakup curah hujan tinggi, pergerakan muson, El Niño, La Niña, serta siklon tropis yang memicu banjir, longsor, kekeringan, karhutla, dan angin puting beliung.",
        "Faktor topografi berkaitan dengan bentuk permukaan bumi suatu wilayah, seperti kemiringan lereng yang curam, lembah sungai yang sempit, atau dataran rendah pantai yang landai. Topografi curam mempercepat gerakan tanah (longsor) dan aliran air bah (banjir bandang), sedangkan dataran rendah pantai memudahkan genangan saat terjadi banjir rob maupun tsunami.",
        "Faktor keempat adalah aktivitas manusia, seperti penggundulan hutan (deforestasi), alih fungsi lahan resapan air menjadi kawasan terbangun, pembangunan permukiman di bantaran sungai, lereng terjal, dan sempadan pantai, buruknya sistem drainase, serta pembakaran lahan. Perlu dipahami prinsip geografi yang sangat penting: faktor alam menghasilkan bahaya, sedangkan aktivitas manusia sering kali memperbesar kerentanan. Oleh karena itu, banyak bencana hidrometeorologi bukan semata 'kehendak alam', melainkan juga akibat kelalaian pengelolaan tata ruang dan lingkungan."
      ],
      keyConcepts: [
        { term: "Faktor Topografi", def: "Bentuk dan kemiringan permukaan wilayah (lereng curam, lembah sempit, dataran rendah pantai) yang memengaruhi laju aliran air, longsor, dan jangkauan tsunami." },
        { term: "Faktor Aktivitas Manusia", def: "Tindakan manusia dalam mengelola lahan dan ruang—seperti deforestasi, membuang sampah ke saluran air, dan membangun di zona terlarang—yang memperbesar kerentanan." }
      ],
      studentFriendlyExplanation:
        "Ibaratnya, alam menyediakan panggungnya (hujan deras atau lereng curam), tetapi manusia ikut menentukan apakah panggung itu aman atau berbahaya. Jika lereng curam digunduli dan dijadikan permukiman tanpa drainase, atau sungai disempitkan dan penuh sampah, maka hujan yang dulunya biasa saja bisa berubah menjadi banjir dan longsor besar.",
      indonesiaExamples: [
        "Pembakaran dan pengeringan lahan gambut memperparah bencana kabut asap karhutla di Sumatra dan Kalimantan saat kemarau.",
        "Alih fungsi daerah resapan air di bagian hulu dan penyempitan bantaran sungai memperbesar risiko banjir di kawasan perkotaan padat seperti Jabodetabek."
      ],
      diagramId: null,
      diagramCaption: null,
      table: {
        title: "Tabel 4. Faktor penyebab bencana alam",
        headers: ["Faktor", "Penjelasan", "Bencana yang Diperbesar"],
        rows: [
          ["Geologi", "Tumbukan lempeng, sesar aktif, jenis batuan dan tanah.", "Gempa, tsunami, letusan gunung api, longsor, likuefaksi."],
          ["Iklim dan cuaca", "Curah hujan tinggi, muson, El Niño, La Niña, siklon.", "Banjir, longsor, kekeringan, karhutla, puting beliung."],
          ["Topografi", "Lereng curam, lembah sempit, dataran rendah pantai.", "Longsor, banjir bandang, tsunami."],
          ["Aktivitas manusia", "Deforestasi, alih fungsi lahan, permukiman di bantaran sungai, lereng, dan pantai, drainase buruk, pembakaran lahan.", "Banjir, longsor, karhutla, abrasi, kerentanan yang meningkat."]
        ]
      },
      dailyApplication:
        "Dalam kehidupan sehari-hari, langkah sederhana seperti tidak membuang sampah ke selokan atau sungai, menjaga pepohonan di sekitar lereng, serta menghormati garis sempadan sungai adalah wujud nyata mengurangi faktor penyebab bencana dari aktivitas manusia.",
      summary:
        "Empat faktor penyebab bencana alam adalah faktor geologi, iklim dan cuaca, topografi, serta aktivitas manusia. Faktor alam membentuk bahaya, sedangkan pengelolaan ruang yang buruk oleh manusia meningkatkan kerentanan sehingga memperparah dampak bencana.",
      reflectionQuestions: [
        "Setujukah kamu dengan pernyataan bahwa banjir di perkotaan bukan semata-mata salah hujan? Jelaskan argumenmu menggunakan Tabel 4!",
        "Amati lingkungan sekitarmu: aktivitas manusia apa yang berpotensi memperbesar risiko banjir atau longsor?"
      ]
    },
    {
      id: "u2-5",
      code: "2.5",
      title: "Persebaran Wilayah Rawan Bencana di Indonesia",
      lead: "Memetakan karakteristik potensi bencana di tujuh wilayah kepulauan Indonesia (Sumatra hingga Papua) dan membaca matriks serta peta gambaran umum potensi bencana.",
      explanation: [
        "Karena kondisi geologi, iklim, dan topografi yang beragam dari barat hingga timur, setiap wilayah kepulauan di Indonesia menghadapi kombinasi ancaman bencana yang tidak sama. Pulau Sumatra, misalnya, dilalui oleh zona subduksi di pesisir barat sekaligus Sesar Besar Sumatra di daratan, memiliki banyak gunung api aktif, berpotensi banjir dan longsor di perbukitan Bukit Barisan, serta rawan karhutla di kawasan lahan gambut pantai timur.",
        "Pulau Jawa memiliki deretan gunung api aktif di bagian tengah pulau, ancaman gempa dari zona subduksi selatan Jawa maupun sesar daratan (seperti Sesar Lembang, Cimandiri, Opak, dan Kendeng), banjir serta tanah longsor di wilayah berpenduduk sangat padat, serta banjir pasang air laut (banjir rob) di dataran rendah pantai utara. Sementara itu, Bali dan Nusa Tenggara menghadapi potensi gunung api dan gempa tektonik, kondisi iklim lebih kering di wilayah timur yang rawan kekeringan, serta dampak siklon tropis yang tumbuh di perairan selatan.",
        "Pulau Kalimantan relatif lebih jarang mengalami gempa bumi kuat dan tidak memiliki gunung api aktif, tetapi sangat rawan banjir sungai-sungai besar serta kebakaran hutan dan lahan (karhutla) di ekosistem gambut. Sebaliknya, Sulawesi memiliki kompleksitas tektonik tinggi dengan sesar aktif seperti Sesar Palu-Koro, ancaman gempa, tsunami, likuefaksi, gunung api aktif di bagian utara, serta banjir dan longsor.",
        "Di kawasan timur, Kepulauan Maluku merupakan titik pertemuan banyak lempeng sehingga potensi gempa bumi, tsunami, dan letusan gunung api sangat tinggi. Sementara di Papua, wilayah pesisir menghadapi potensi gempa dan tsunami, kawasan pegunungan tengah rawan tanah longsor, dan wilayah dataran rendah rawan banjir. Sebagai informasi penting, peta dan matriks persebaran di bawah ini merupakan gambaran umum skematis yang disusun tim penyusun berdasarkan karakteristik geologi dan iklim—bukan peta kajian risiko resmi. Untuk data resmi hingga tingkat kecamatan, gunakan portal InaRISK BNPB dan MAGMA Indonesia."
      ],
      keyConcepts: [
        { term: "Banjir Rob", def: "Genangan air laut di daratan pesisir pantai rendah akibat pasang air laut tinggi (umum terjadi di pantai utara Jawa)." },
        { term: "Gambaran Umum vs Peta Risiko Resmi", def: "Peta skematis pada bahan ajar digunakan untuk memahami pola geografis kepulauan secara umum; peta risiko resmi untuk perencanaan teknis diakses melalui InaRISK BNPB." }
      ],
      studentFriendlyExplanation:
        "Setiap pulau besar di Indonesia punya 'ciri khas' ancamannya sendiri. Sumatra, Jawa, Sulawesi, dan Maluku sangat akrab dengan gempa dan gunung api; Kalimantan relatif tenang dari gempa dan gunung api tetapi rawan banjir sungai dan karhutla gambut; Nusa Tenggara perlu mewaspadai kekeringan dan siklon. Jadi mitigasi tidak bisa disamakan di semua tempat!",
      indonesiaExamples: [
        "Data BNPB tahun 2025 mencatat 3.176 kejadian bencana alam di Indonesia dengan ~99% hidrometeorologi, namun satu kejadian gempa besar disertai tsunami dapat menimbulkan korban dan kerugian yang jauh melampaui ratusan banjir kecil.",
        "Melalui InaRISK (inarisk.bnpb.go.id) dan MAGMA Indonesia (magma.esdm.go.id), siswa dapat mengecek langsung ancaman resmi di kecamatan tempat tinggalnya."
      ],
      diagramId: "peta-matriks-indonesia",
      diagramCaption: "Gambar 6 & Peta Gambaran Umum: Persebaran potensi bencana menurut wilayah kepulauan Indonesia. Keterangan: ilustrasi gambaran umum berdasarkan karakteristik geologi dan iklim; bukan peta atau hasil kajian risiko resmi.",
      table: {
        title: "Tabel 5. Ciri potensi bencana beberapa wilayah di Indonesia",
        headers: ["Wilayah", "Ciri Potensi Bencana"],
        rows: [
          ["Sumatra", "Dilalui zona subduksi dan Sesar Sumatra; banyak gunung api aktif; banjir dan longsor di pegunungan; karhutla di lahan gambut."],
          ["Jawa", "Gunung api di tengah pulau; gempa dari zona subduksi selatan dan sesar daratan; banjir dan longsor di wilayah padat penduduk; banjir rob di pantai utara."],
          ["Bali dan Nusa Tenggara", "Gunung api dan gempa; wilayah timur lebih kering sehingga rawan kekeringan; berdampak siklon dari selatan."],
          ["Kalimantan", "Gempa relatif lebih jarang; rawan banjir sungai besar dan karhutla gambut."],
          ["Sulawesi", "Sesar aktif (misalnya Palu-Koro), gempa, tsunami, likuefaksi, gunung api di bagian utara, banjir dan longsor."],
          ["Maluku", "Pertemuan banyak lempeng; gempa, tsunami, dan gunung api sangat berpotensi."],
          ["Papua", "Gempa dan tsunami di pesisir; pegunungan rawan longsor; banjir di dataran rendah."]
        ]
      },
      dailyApplication:
        "Saat bepergian atau tinggal di daerah baru di Indonesia, biasakan mengenali profil bencana wilayah tersebut—apakah dekat gunung api, pesisir rawan tsunami, atau dataran banjir—agar kamu tahu rute evakuasi terdekat.",
      summary:
        "Potensi bencana di Indonesia tersebar berbeda di tiap pulau: Sumatra, Jawa, Sulawesi, Maluku, dan Papua menghadapi kombinasi ancaman geologi dan hidrometeorologi, Bali-Nusa Tenggara rentan kekeringan dan siklon di samping gempa/vulkanik, sedangkan Kalimantan dominan menghadapi banjir sungai dan karhutla gambut.",
      reflectionQuestions: [
        "Mengapa Pulau Kalimantan relatif lebih jarang mengalami gempa bumi dibandingkan Sumatra, Jawa, atau Sulawesi?",
        "Buka portal InaRISK BNPB melalui Aktivitas 2 untuk memeriksa apakah kecamatanmu memiliki potensi bencana sesuai gambaran umum pada tabel wilayah di atas!"
      ],
      ctaActivity: {
        label: "Kerjakan Aktivitas 2: Eksplorasi Peta Risiko InaRISK",
        route: "#/aktivitas?tab=2"
      }
    }
  ]
};
