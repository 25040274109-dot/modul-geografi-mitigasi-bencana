window.APP_DIAGRAMS = (function () {
  function heroIllustration() {
    return (
      '<svg viewBox="0 0 520 360" role="img" aria-label="Ilustrasi Geografi dan Mitigasi Bencana Alam di Indonesia">' +
      '<defs>' +
      '<linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#0B2545" />' +
      '<stop offset="100%" stop-color="#1E4E8C" />' +
      '</linearGradient>' +
      '<linearGradient id="seaGrad" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0%" stop-color="#0284C7" />' +
      '<stop offset="100%" stop-color="#0EA5E9" />' +
      '</linearGradient>' +
      '</defs>' +
      '<rect width="520" height="360" rx="18" fill="url(#skyGrad)" />' +
      /* Sun & Compass Ring */
      '<circle cx="430" cy="68" r="34" fill="#F59E0B" opacity="0.22" />' +
      '<circle cx="430" cy="68" r="22" fill="#FBBF24" />' +
      /* Raincloud (Hidrometeorologi) */
      '<g transform="translate(55,44)">' +
      '<path d="M24 38h68a16 16 0 0 0 2-31.8A24 24 0 0 0 47 8a18 18 0 0 0-23 30z" fill="#BAE2FD" opacity="0.92" />' +
      '<line x1="36" y1="46" x2="31" y2="58" stroke="#7CC8FB" stroke-width="3" stroke-linecap="round" />' +
      '<line x1="56" y1="46" x2="51" y2="58" stroke="#7CC8FB" stroke-width="3" stroke-linecap="round" />' +
      '<line x1="76" y1="46" x2="71" y2="58" stroke="#7CC8FB" stroke-width="3" stroke-linecap="round" />' +
      '</g>' +
      /* Volcano (Geologi) */
      '<path d="M165 245 L235 120 L265 120 L335 245 Z" fill="#1E293B" />' +
      '<path d="M235 120 L265 120 L258 135 L242 135 Z" fill="#F97316" />' +
      '<ellipse cx="250" cy="96" rx="22" ry="12" fill="#E2E8F0" opacity="0.7" />' +
      '<ellipse cx="268" cy="78" rx="28" ry="14" fill="#CBD5E1" opacity="0.55" />' +
      /* Green hills & safer settlement */
      '<path d="M0 245 Q90 210 185 245 L185 270 L0 270 Z" fill="#0D9488" />' +
      '<path d="M310 245 Q415 205 520 240 L520 270 L310 270 Z" fill="#059669" />' +
      /* Houses & Evacuation Sign */
      '<rect x="372" y="210" width="32" height="24" rx="2" fill="#FFFFFF" />' +
      '<polygon points="368,210 388,194 408,210" fill="#F59E0B" />' +
      '<rect x="416" y="216" width="26" height="18" rx="2" fill="#E0F1FE" />' +
      '<polygon points="413,216 429,203 445,216" fill="#EA580C" />' +
      /* Sea & Tectonic Wave */
      '<rect x="0" y="262" width="520" height="98" fill="url(#seaGrad)" />' +
      '<path d="M0 278 Q65 262 130 278 T260 278 T390 278 T520 278" fill="none" stroke="#E0F1FE" stroke-width="3" opacity="0.8" />' +
      '<path d="M0 302 Q70 288 140 302 T280 302 T420 302 T520 302" fill="none" stroke="#BAE2FD" stroke-width="2" opacity="0.55" />' +
      /* Subduction arrow hint */
      '<path d="M40 330 L170 330 L215 348" fill="none" stroke="#FBBF24" stroke-width="3" stroke-dasharray="6 4" />' +
      '<polygon points="222,350 210,342 213,353" fill="#FBBF24" />' +
      /* Badges inside SVG */
      '<g transform="translate(18,295)">' +
      '<rect width="152" height="26" rx="13" fill="#071529" opacity="0.85" />' +
      '<text x="76" y="17" text-anchor="middle" fill="#FBBF24" font-size="11" font-weight="700">CINCIN API PASIFIK</text>' +
      '</g>' +
      '<g transform="translate(328,295)">' +
      '<rect width="174" height="26" rx="13" fill="#071529" opacity="0.85" />' +
      '<text x="87" y="17" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">SIAP &amp; TANGGUH BENCANA</text>' +
      '</g>' +
      '</svg>'
    );
  }

  function petaKonsep(interactive) {
    var cursor = interactive ? "pointer" : "default";
    return (
      '<svg viewBox="0 0 860 410" role="img" aria-label="Peta Konsep Materi Mitigasi Bencana Alam di Indonesia">' +
      '<rect width="860" height="410" rx="14" fill="#F8FAFC" stroke="#DCE7F3" />' +
      /* Center/Left Root */
      '<rect x="24" y="162" width="160" height="84" rx="12" fill="#0B1F3A" />' +
      '<text x="104" y="196" text-anchor="middle" fill="#FBBF24" font-size="12" font-weight="700">MODUL GEOGRAFI</text>' +
      '<text x="104" y="216" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700">Mitigasi Bencana</text>' +
      '<text x="104" y="233" text-anchor="middle" fill="#BAE2FD" font-size="11">Alam di Indonesia</text>' +
      /* Connectors */
      '<path d="M184 204 H235 V60 H268 M235 204 V156 H268 M235 204 V252 H268 M235 204 V348 H268" fill="none" stroke="#64748B" stroke-width="2.5" />' +
      '<path d="M478 60 H518 M478 156 H518 M478 252 H518 M478 348 H518" fill="none" stroke="#64748B" stroke-width="2.5" />' +
      /* Unit 1 */
      '<g class="concept-node" data-unit="unit-1" style="cursor:' + cursor + '">' +
      '<rect x="268" y="22" width="210" height="76" rx="10" fill="#E0F1FE" stroke="#0284C7" stroke-width="2" />' +
      '<text x="373" y="47" text-anchor="middle" fill="#0369A1" font-size="11" font-weight="700">UNIT 1</text>' +
      '<text x="373" y="67" text-anchor="middle" fill="#0B1F3A" font-size="13" font-weight="700">Konsep Dasar Kebencanaan</text>' +
      '<text x="373" y="85" text-anchor="middle" fill="#475569" font-size="11">4 Submateri</text>' +
      '</g>' +
      '<rect x="518" y="22" width="318" height="76" rx="10" fill="#FFFFFF" stroke="#CBD5E1" />' +
      '<text x="534" y="44" fill="#1E293B" font-size="12">• Pengertian bencana (UU No. 24/2007)</text>' +
      '<text x="534" y="63" fill="#1E293B" font-size="12">• Bahaya, paparan, kerentanan, kapasitas, R = (H×V)÷C</text>' +
      '<text x="534" y="82" fill="#1E293B" font-size="12">• Jenis (geologi, hidrometeorologi) &amp; karakteristik</text>' +
      /* Unit 2 */
      '<g class="concept-node" data-unit="unit-2" style="cursor:' + cursor + '">' +
      '<rect x="268" y="118" width="210" height="76" rx="10" fill="#FFF7ED" stroke="#EA580C" stroke-width="2" />' +
      '<text x="373" y="143" text-anchor="middle" fill="#C2410C" font-size="11" font-weight="700">UNIT 2</text>' +
      '<text x="373" y="163" text-anchor="middle" fill="#0B1F3A" font-size="13" font-weight="700">Potensi &amp; Persebaran</text>' +
      '<text x="373" y="181" text-anchor="middle" fill="#475569" font-size="11">5 Submateri</text>' +
      '</g>' +
      '<rect x="518" y="118" width="318" height="76" rx="10" fill="#FFFFFF" stroke="#CBD5E1" />' +
      '<text x="534" y="140" fill="#1E293B" font-size="12">• Kondisi geografis &amp; pertemuan 3 lempeng (subduksi)</text>' +
      '<text x="534" y="159" fill="#1E293B" font-size="12">• Iklim tropis, muson, El Niño, La Niña, siklon</text>' +
      '<text x="534" y="178" fill="#1E293B" font-size="12">• Faktor penyebab &amp; persebaran Sumatra–Papua</text>' +
      /* Unit 3 */
      '<g class="concept-node" data-unit="unit-3" style="cursor:' + cursor + '">' +
      '<rect x="268" y="214" width="210" height="76" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2" />' +
      '<text x="373" y="239" text-anchor="middle" fill="#B91C1C" font-size="11" font-weight="700">UNIT 3</text>' +
      '<text x="373" y="259" text-anchor="middle" fill="#0B1F3A" font-size="13" font-weight="700">Risiko &amp; Dampak Bencana</text>' +
      '<text x="373" y="277" text-anchor="middle" fill="#475569" font-size="11">4 Submateri</text>' +
      '</g>' +
      '<rect x="518" y="214" width="318" height="76" rx="10" fill="#FFFFFF" stroke="#CBD5E1" />' +
      '<text x="534" y="236" fill="#1E293B" font-size="12">• Analisis rumus risiko R = (H × V) ÷ C (Desa A vs B)</text>' +
      '<text x="534" y="255" fill="#1E293B" font-size="12">• Kerentanan fisik, sosial, ekonomi, lingkungan</text>' +
      '<text x="534" y="274" fill="#1E293B" font-size="12">• Dampak &amp; studi kasus Palu 2018 &amp; Aceh 2004</text>' +
      /* Unit 4 */
      '<g class="concept-node" data-unit="unit-4" style="cursor:' + cursor + '">' +
      '<rect x="268" y="310" width="210" height="76" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="2" />' +
      '<text x="373" y="335" text-anchor="middle" fill="#047857" font-size="11" font-weight="700">UNIT 4</text>' +
      '<text x="373" y="355" text-anchor="middle" fill="#0B1F3A" font-size="13" font-weight="700">Mitigasi &amp; Kesiapsiagaan</text>' +
      '<text x="373" y="373" text-anchor="middle" fill="#475569" font-size="11">7 Submateri</text>' +
      '</g>' +
      '<rect x="518" y="310" width="318" height="76" rx="10" fill="#FFFFFF" stroke="#CBD5E1" />' +
      '<text x="534" y="332" fill="#1E293B" font-size="12">• Mitigasi struktural &amp; nonstruktural; siklus bencana</text>' +
      '<text x="534" y="351" fill="#1E293B" font-size="12">• Upaya sebelum, tindakan saat, &amp; pascabencana</text>' +
      '<text x="534" y="370" fill="#1E293B" font-size="12">• Peringatan dini BMKG/PVMBG, evakuasi &amp; peran warga</text>' +
      '</svg>'
    );
  }

  function renderById(id) {
    switch (id) {
      case "tiga-unsur-bencana":
        return (
          '<svg viewBox="0 0 760 190" role="img" aria-label="Tiga Unsur Bencana">' +
          '<rect width="760" height="190" rx="12" fill="#F8FAFC" />' +
          '<rect x="20" y="32" width="195" height="122" rx="12" fill="#E0F1FE" stroke="#0284C7" stroke-width="2" />' +
          '<text x="117" y="64" text-anchor="middle" fill="#0369A1" font-size="12" font-weight="700">UNSUR 1</text>' +
          '<text x="117" y="88" text-anchor="middle" fill="#0B1F3A" font-size="14" font-weight="700">Peristiwa / Ancaman</text>' +
          '<text x="117" y="112" text-anchor="middle" fill="#334155" font-size="11">Alam, nonalam, atau</text>' +
          '<text x="117" y="128" text-anchor="middle" fill="#334155" font-size="11">faktor manusia</text>' +
          '<text x="238" y="98" text-anchor="middle" fill="#EA580C" font-size="24" font-weight="800">+</text>' +
          '<rect x="262" y="32" width="195" height="122" rx="12" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2" />' +
          '<text x="359" y="64" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">UNSUR 2</text>' +
          '<text x="359" y="88" text-anchor="middle" fill="#0B1F3A" font-size="14" font-weight="700">Masyarakat Terdampak</text>' +
          '<text x="359" y="112" text-anchor="middle" fill="#334155" font-size="11">Ada penduduk, aset, atau</text>' +
          '<text x="359" y="128" text-anchor="middle" fill="#334155" font-size="11">aktivitas yang terpapar</text>' +
          '<text x="480" y="98" text-anchor="middle" fill="#EA580C" font-size="24" font-weight="800">=</text>' +
          '<rect x="504" y="32" width="236" height="122" rx="12" fill="#FEF2F2" stroke="#DC2626" stroke-width="2" />' +
          '<text x="622" y="64" text-anchor="middle" fill="#B91C1C" font-size="12" font-weight="700">UNSUR 3 (BENCANA)</text>' +
          '<text x="622" y="88" text-anchor="middle" fill="#0B1F3A" font-size="14" font-weight="700">Korban &amp; Kerugian</text>' +
          '<text x="622" y="112" text-anchor="middle" fill="#334155" font-size="11">Korban jiwa, kerusakan lingkungan,</text>' +
          '<text x="622" y="128" text-anchor="middle" fill="#334155" font-size="11">kerugian harta, dampak psikologis</text>' +
          '</svg>'
        );

      case "komponen-risiko":
        return (
          '<svg viewBox="0 0 760 205" role="img" aria-label="Gambar 3 Komponen Risiko Bencana">' +
          '<rect width="760" height="205" rx="12" fill="#F8FAFC" />' +
          '<circle cx="115" cy="95" r="68" fill="#FEF2F2" stroke="#DC2626" stroke-width="2.5" />' +
          '<text x="115" y="78" text-anchor="middle" fill="#991B1B" font-size="13" font-weight="800">BAHAYA (H)</text>' +
          '<text x="115" y="100" text-anchor="middle" fill="#334155" font-size="11">Ancaman yang</text>' +
          '<text x="115" y="116" text-anchor="middle" fill="#334155" font-size="11">mungkin terjadi</text>' +
          '<text x="212" y="103" text-anchor="middle" fill="#0B1F3A" font-size="26" font-weight="800">×</text>' +
          '<circle cx="305" cy="95" r="68" fill="#FFFBEB" stroke="#D97706" stroke-width="2.5" />' +
          '<text x="305" y="78" text-anchor="middle" fill="#92400E" font-size="13" font-weight="800">KERENTANAN (V)</text>' +
          '<text x="305" y="100" text-anchor="middle" fill="#334155" font-size="11">Kondisi yang mudah</text>' +
          '<text x="305" y="116" text-anchor="middle" fill="#334155" font-size="11">terdampak</text>' +
          '<text x="402" y="103" text-anchor="middle" fill="#0B1F3A" font-size="26" font-weight="800">÷</text>' +
          '<circle cx="495" cy="95" r="68" fill="#ECFDF5" stroke="#059669" stroke-width="2.5" />' +
          '<text x="495" y="78" text-anchor="middle" fill="#065F46" font-size="13" font-weight="800">KAPASITAS (C)</text>' +
          '<text x="495" y="100" text-anchor="middle" fill="#334155" font-size="11">Kemampuan</text>' +
          '<text x="495" y="116" text-anchor="middle" fill="#334155" font-size="11">menghadapi</text>' +
          '<text x="592" y="103" text-anchor="middle" fill="#0B1F3A" font-size="26" font-weight="800">=</text>' +
          '<rect x="625" y="45" width="105" height="100" rx="14" fill="#0B1F3A" stroke="#F59E0B" stroke-width="2.5" />' +
          '<text x="677" y="88" text-anchor="middle" fill="#FBBF24" font-size="26" font-weight="800">R</text>' +
          '<text x="677" y="114" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="600">RISIKO</text>' +
          '<text x="380" y="188" text-anchor="middle" fill="#475569" font-size="12" font-weight="600">R = Risiko = (Bahaya × Kerentanan) ÷ Kapasitas</text>' +
          '</svg>'
        );

      case "klasifikasi-bencana":
        return (
          '<svg viewBox="0 0 780 290" role="img" aria-label="Gambar 4 Klasifikasi Bencana Menurut Penyebabnya">' +
          '<rect width="780" height="290" rx="12" fill="#F8FAFC" />' +
          '<rect x="305" y="16" width="170" height="42" rx="8" fill="#0B1F3A" />' +
          '<text x="390" y="42" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="700">BENCANA (UU 24/2007)</text>' +
          '<path d="M390 58 V82 M175 82 H645 M175 82 V102 M430 82 V102 M645 82 V102" fill="none" stroke="#475569" stroke-width="2" />' +
          /* Bencana Alam */
          '<rect x="85" y="102" width="180" height="38" rx="8" fill="#0284C7" />' +
          '<text x="175" y="126" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700">Bencana Alam</text>' +
          '<path d="M175 140 V158 M95 158 H255 M95 158 V176 M255 158 V176" fill="none" stroke="#475569" stroke-width="2" />' +
          '<rect x="20" y="176" width="150" height="94" rx="8" fill="#E0F1FE" stroke="#0284C7" stroke-width="1.5" />' +
          '<text x="95" y="198" text-anchor="middle" fill="#0369A1" font-size="12" font-weight="700">Geologi</text>' +
          '<text x="95" y="218" text-anchor="middle" fill="#1E293B" font-size="11">Gempa bumi, tsunami,</text>' +
          '<text x="95" y="234" text-anchor="middle" fill="#1E293B" font-size="11">letusan gunung api,</text>' +
          '<text x="95" y="250" text-anchor="middle" fill="#1E293B" font-size="11">tanah longsor</text>' +
          '<rect x="180" y="176" width="160" height="94" rx="8" fill="#E0F1FE" stroke="#0284C7" stroke-width="1.5" />' +
          '<text x="260" y="198" text-anchor="middle" fill="#0369A1" font-size="12" font-weight="700">Hidrometeorologi</text>' +
          '<text x="260" y="218" text-anchor="middle" fill="#1E293B" font-size="11">Banjir, banjir bandang,</text>' +
          '<text x="260" y="234" text-anchor="middle" fill="#1E293B" font-size="11">cuaca ekstrem, kekeringan,</text>' +
          '<text x="260" y="250" text-anchor="middle" fill="#1E293B" font-size="11">karhutla, abrasi</text>' +
          /* Bencana Nonalam */
          '<rect x="355" y="102" width="150" height="38" rx="8" fill="#F59E0B" />' +
          '<text x="430" y="126" text-anchor="middle" fill="#0B1F3A" font-size="13" font-weight="700">Bencana Nonalam</text>' +
          '<line x1="430" y1="140" x2="430" y2="176" stroke="#475569" stroke-width="2" />' +
          '<rect x="355" y="176" width="150" height="94" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5" />' +
          '<text x="430" y="214" text-anchor="middle" fill="#1E293B" font-size="11">Gagal teknologi,</text>' +
          '<text x="430" y="232" text-anchor="middle" fill="#1E293B" font-size="11">wabah penyakit,</text>' +
          '<text x="430" y="250" text-anchor="middle" fill="#1E293B" font-size="11">gagal modernisasi</text>' +
          /* Bencana Sosial */
          '<rect x="570" y="102" width="150" height="38" rx="8" fill="#EA580C" />' +
          '<text x="645" y="126" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700">Bencana Sosial</text>' +
          '<line x1="645" y1="140" x2="645" y2="176" stroke="#475569" stroke-width="2" />' +
          '<rect x="570" y="176" width="150" height="94" rx="8" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.5" />' +
          '<text x="645" y="220" text-anchor="middle" fill="#1E293B" font-size="11">Konflik sosial,</text>' +
          '<text x="645" y="238" text-anchor="middle" fill="#1E293B" font-size="11">aksi terorisme</text>' +
          '</svg>'
        );

      case "karakteristik-kecepatan":
        return (
          '<svg viewBox="0 0 760 210" role="img" aria-label="Infografis Waktu Peringatan Bencana">' +
          '<rect width="760" height="210" rx="12" fill="#F8FAFC" />' +
          '<text x="380" y="28" text-anchor="middle" fill="#0B1F3A" font-size="14" font-weight="700">Spektrum Kecepatan Datang &amp; Waktu Peringatan Bencana</text>' +
          '<defs><linearGradient id="speedBar" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#DC2626"/><stop offset="50%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#059669"/></linearGradient></defs>' +
          '<rect x="40" y="48" width="680" height="12" rx="6" fill="url(#speedBar)" />' +
          '<text x="40" y="76" fill="#B91C1C" font-size="11" font-weight="700">MENDADAK (Hampir tanpa peringatan)</text>' +
          '<text x="720" y="76" text-anchor="end" fill="#047857" font-size="11" font-weight="700">PERLAHAN (Minggu–Bulan)</text>' +
          '<g transform="translate(30,96)">' +
          '<rect width="130" height="92" rx="8" fill="#FEF2F2" stroke="#DC2626" />' +
          '<text x="65" y="25" text-anchor="middle" fill="#991B1B" font-size="12" font-weight="700">Gempa Bumi</text>' +
          '<text x="65" y="47" text-anchor="middle" fill="#334155" font-size="11">Mendadak</text>' +
          '<text x="65" y="67" text-anchor="middle" fill="#334155" font-size="10">Waktu peringatan:</text>' +
          '<text x="65" y="81" text-anchor="middle" fill="#B91C1C" font-size="10" font-weight="700">Hampir tidak ada</text>' +
          '</g>' +
          '<g transform="translate(172,96)">' +
          '<rect width="130" height="92" rx="8" fill="#FFF7ED" stroke="#EA580C" />' +
          '<text x="65" y="25" text-anchor="middle" fill="#C2410C" font-size="12" font-weight="700">Tsunami</text>' +
          '<text x="65" y="47" text-anchor="middle" fill="#334155" font-size="11">Cepat</text>' +
          '<text x="65" y="67" text-anchor="middle" fill="#334155" font-size="10">Waktu peringatan:</text>' +
          '<text x="65" y="81" text-anchor="middle" fill="#C2410C" font-size="10" font-weight="700">Menit–puluhan menit</text>' +
          '</g>' +
          '<g transform="translate(314,96)">' +
          '<rect width="130" height="92" rx="8" fill="#FFFBEB" stroke="#D97706" />' +
          '<text x="65" y="25" text-anchor="middle" fill="#92400E" font-size="12" font-weight="700">Banjir &amp; Longsor</text>' +
          '<text x="65" y="47" text-anchor="middle" fill="#334155" font-size="11">Cepat saat hujan</text>' +
          '<text x="65" y="67" text-anchor="middle" fill="#334155" font-size="10">Waktu peringatan:</text>' +
          '<text x="65" y="81" text-anchor="middle" fill="#92400E" font-size="10" font-weight="700">Jam hingga hari</text>' +
          '</g>' +
          '<g transform="translate(456,96)">' +
          '<rect width="130" height="92" rx="8" fill="#E0F1FE" stroke="#0284C7" />' +
          '<text x="65" y="25" text-anchor="middle" fill="#0369A1" font-size="12" font-weight="700">Gunung Api</text>' +
          '<text x="65" y="47" text-anchor="middle" fill="#334155" font-size="11">Bertahap–mendadak</text>' +
          '<text x="65" y="67" text-anchor="middle" fill="#334155" font-size="10">Waktu peringatan:</text>' +
          '<text x="65" y="81" text-anchor="middle" fill="#0369A1" font-size="10" font-weight="700">Hari–minggu</text>' +
          '</g>' +
          '<g transform="translate(598,96)">' +
          '<rect width="130" height="92" rx="8" fill="#ECFDF5" stroke="#059669" />' +
          '<text x="65" y="25" text-anchor="middle" fill="#065F46" font-size="12" font-weight="700">Kekeringan</text>' +
          '<text x="65" y="47" text-anchor="middle" fill="#334155" font-size="11">Perlahan</text>' +
          '<text x="65" y="67" text-anchor="middle" fill="#334155" font-size="10">Waktu peringatan:</text>' +
          '<text x="65" y="81" text-anchor="middle" fill="#065F46" font-size="10" font-weight="700">Minggu–bulan</text>' +
          '</g>' +
          '</svg>'
        );

      case "posisi-geologis-indonesia":
        return (
          '<svg viewBox="0 0 760 220" role="img" aria-label="Posisi Geografis dan Geologis Indonesia">' +
          '<rect width="760" height="220" rx="12" fill="#0B1F3A" />' +
          '<text x="380" y="30" text-anchor="middle" fill="#FBBF24" font-size="14" font-weight="700">Posisi Strategis &amp; Dinamika Geologis Indonesia</text>' +
          '<rect x="24" y="50" width="225" height="146" rx="10" fill="#12305A" stroke="#38BDF8" />' +
          '<text x="136" y="76" text-anchor="middle" fill="#7CC8FB" font-size="12" font-weight="700">LETK GEOGRAFIS</text>' +
          '<text x="136" y="102" text-anchor="middle" fill="#FFFFFF" font-size="12">Sekitar Khatulistiwa</text>' +
          '<text x="136" y="122" text-anchor="middle" fill="#CBD5E1" font-size="11">Antara Benua Asia &amp; Australia</text>' +
          '<text x="136" y="140" text-anchor="middle" fill="#CBD5E1" font-size="11">Antara S. Hindia &amp; S. Pasifik</text>' +
          '<text x="136" y="168" text-anchor="middle" fill="#FBBF24" font-size="11" font-weight="700">→ Iklim Tropis &amp; Angin Muson</text>' +
          '<rect x="268" y="50" width="225" height="146" rx="10" fill="#12305A" stroke="#F59E0B" />' +
          '<text x="380" y="76" text-anchor="middle" fill="#FBBF24" font-size="12" font-weight="700">LETAK GEOLOGIS</text>' +
          '<text x="380" y="102" text-anchor="middle" fill="#FFFFFF" font-size="12">Pertemuan 3 Lempeng Besar</text>' +
          '<text x="380" y="122" text-anchor="middle" fill="#CBD5E1" font-size="11">Indo-Australia • Eurasia • Pasifik</text>' +
          '<text x="380" y="140" text-anchor="middle" fill="#CBD5E1" font-size="11">+ Lempeng Laut Filipina</text>' +
          '<text x="380" y="168" text-anchor="middle" fill="#FBBF24" font-size="11" font-weight="700">→ Gempa, Tsunami, Gunung Api</text>' +
          '<rect x="512" y="50" width="224" height="146" rx="10" fill="#12305A" stroke="#34D399" />' +
          '<text x="624" y="76" text-anchor="middle" fill="#6EE7B7" font-size="12" font-weight="700">SABUK PEGUNUNGAN</text>' +
          '<text x="624" y="102" text-anchor="middle" fill="#FFFFFF" font-size="12">Sirkum Pasifik (Cincin Api)</text>' +
          '<text x="624" y="122" text-anchor="middle" fill="#FFFFFF" font-size="12">&amp; Sirkum Mediterania</text>' +
          '<text x="624" y="148" text-anchor="middle" fill="#FBBF24" font-size="20" font-weight="800">127</text>' +
          '<text x="624" y="168" text-anchor="middle" fill="#CBD5E1" font-size="11">Gunung Api Aktif (Badan Geologi)</text>' +
          '</svg>'
        );

      case "zona-subduksi":
        return (
          '<svg viewBox="0 0 760 320" role="img" aria-label="Gambar 5 Penampang Skema Zona Subduksi">' +
          /* Sky */
          '<rect width="760" height="145" fill="#EFF6FF" />' +
          /* Ocean */
          '<path d="M0 100 H440 L370 155 H0 Z" fill="#BAE2FD" />' +
          '<text x="165" y="84" text-anchor="middle" fill="#0369A1" font-size="12" font-weight="700">Tsunami: air laut terdorong mendadak</text>' +
          '<text x="165" y="99" text-anchor="middle" fill="#0369A1" font-size="11">saat dasar laut bergeser</text>' +
          '<path d="M55 112 Q95 96 135 112 T215 112 T295 112" fill="none" stroke="#0284C7" stroke-width="2.5" />' +
          '<text x="345" y="138" text-anchor="middle" fill="#0B1F3A" font-size="11" font-weight="700">Palung Laut</text>' +
          /* Subducting Oceanic Plate (Indo-Australia) */
          '<polygon points="0,155 340,155 565,305 515,320 310,192 0,192" fill="#9A6B42" />' +
          '<rect x="0" y="192" width="760" height="128" fill="#C6986E" opacity="0.45" />' +
          '<polygon points="0,155 340,155 565,305 515,320 310,192 0,192" fill="#8C5A32" />' +
          /* Continental Plate (Eurasia) */
          '<polygon points="340,155 415,120 760,120 760,260 495,260" fill="#D4A373" />' +
          /* Volcano & Magma */
          '<polygon points="555,120 605,46 627,46 677,120" fill="#334155" />' +
          '<polygon points="605,46 627,46 622,58 610,58" fill="#EA580C" />' +
          '<path d="M616 260 Q610 190 616 58" fill="none" stroke="#EA580C" stroke-width="6" stroke-dasharray="8 4" />' +
          '<ellipse cx="628" cy="30" rx="22" ry="10" fill="#CBD5E1" />' +
          '<ellipse cx="648" cy="20" rx="24" ry="11" fill="#E2E8F0" />' +
          '<text x="616" y="16" text-anchor="middle" fill="#0B1F3A" font-size="12" font-weight="700">Gunung Api</text>' +
          /* Hypocenter */
          '<circle cx="430" cy="212" r="14" fill="#DC2626" opacity="0.28" />' +
          '<circle cx="430" cy="212" r="7" fill="#DC2626" stroke="#FFFFFF" stroke-width="2" />' +
          '<text x="450" y="210" fill="#991B1B" font-size="11" font-weight="700">Pusat Gempa</text>' +
          '<text x="450" y="224" fill="#991B1B" font-size="11">(Hiposenter)</text>' +
          /* Plate Labels & Arrows */
          '<text x="125" y="177" fill="#FFFFFF" font-size="12" font-weight="700">Lempeng Samudra (Indo-Australia)</text>' +
          '<path d="M260 173 H320" stroke="#FBBF24" stroke-width="2.5" />' +
          '<polygon points="326,173 316,168 316,178" fill="#FBBF24" />' +
          '<text x="640" y="205" text-anchor="middle" fill="#0B1F3A" font-size="12" font-weight="700">Lempeng Benua</text>' +
          '<text x="640" y="221" text-anchor="middle" fill="#0B1F3A" font-size="12" font-weight="700">(Eurasia)</text>' +
          '<text x="380" y="308" text-anchor="middle" fill="#475569" font-size="11" font-style="italic">Penampang skema zona subduksi (tidak menurut skala)</text>' +
          '</svg>'
        );

      case "iklim-muson-elnino":
        return (
          '<svg viewBox="0 0 760 220" role="img" aria-label="Pengaruh Iklim Muson dan El Nino La Nina">' +
          '<rect width="760" height="220" rx="12" fill="#F8FAFC" />' +
          '<rect x="20" y="20" width="350" height="180" rx="12" fill="#E0F1FE" stroke="#0284C7" stroke-width="2" />' +
          '<text x="195" y="48" text-anchor="middle" fill="#0369A1" font-size="13" font-weight="800">MUSIM HUJAN (Muson Barat &amp; La Niña)</text>' +
          '<text x="40" y="78" fill="#1E293B" font-size="12">• Udara tropis kaya uap air &amp; curah hujan tinggi</text>' +
          '<text x="40" y="100" fill="#1E293B" font-size="12">• La Niña cenderung menambah intensitas hujan</text>' +
          '<text x="40" y="122" fill="#1E293B" font-size="12">• Siklon tropis selatan (contoh: Siklon Seroja 2021)</text>' +
          '<rect x="40" y="142" width="310" height="40" rx="8" fill="#FFFFFF" />' +
          '<text x="195" y="166" text-anchor="middle" fill="#0369A1" font-size="12" font-weight="700">Potensi: Banjir, Banjir Bandang, Tanah Longsor</text>' +
          '<rect x="390" y="20" width="350" height="180" rx="12" fill="#FFF7ED" stroke="#EA580C" stroke-width="2" />' +
          '<text x="565" y="48" text-anchor="middle" fill="#C2410C" font-size="13" font-weight="800">MUSIM KEMARAU (Muson Timur &amp; El Niño)</text>' +
          '<text x="410" y="78" fill="#1E293B" font-size="12">• Angin kering dari Australia menurunkan hujan</text>' +
          '<text x="410" y="100" fill="#1E293B" font-size="12">• El Niño membuat kemarau lebih kering &amp; panjang</text>' +
          '<text x="410" y="122" fill="#1E293B" font-size="12">• Lahan gambut mengering &amp; sangat mudah terbakar</text>' +
          '<rect x="410" y="142" width="310" height="40" rx="8" fill="#FFFFFF" />' +
          '<text x="565" y="166" text-anchor="middle" fill="#C2410C" font-size="12" font-weight="700">Potensi: Kekeringan &amp; Karhutla (2015)</text>' +
          '</svg>'
        );

      case "peta-matriks-indonesia":
        return (
          '<div>' +
          '<svg viewBox="0 0 820 270" role="img" aria-label="Peta Gambaran Umum Persebaran Potensi Bencana di Indonesia">' +
          '<rect width="820" height="270" rx="12" fill="#E0F1FE" />' +
          /* Schematic Islands */
          /* Sumatra */
          '<polygon points="45,45 85,35 165,125 145,155 60,95" fill="#F97316" stroke="#FFFFFF" stroke-width="2" />' +
          '<text x="102" y="100" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">Sumatra</text>' +
          /* Jawa */
          '<polygon points="168,168 310,178 308,198 165,188" fill="#DC2626" stroke="#FFFFFF" stroke-width="2" />' +
          '<text x="238" y="187" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">Jawa</text>' +
          /* Bali & NT */
          '<polygon points="318,186 455,192 452,208 318,202" fill="#EA580C" stroke="#FFFFFF" stroke-width="2" />' +
          '<text x="386" y="224" text-anchor="middle" fill="#0B1F3A" font-size="11" font-weight="700">Bali &amp; Nusa Tenggara</text>' +
          /* Kalimantan */
          '<polygon points="240,52 338,44 360,96 318,136 244,126" fill="#D97706" stroke="#FFFFFF" stroke-width="2" />' +
          '<text x="298" y="96" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">Kalimantan</text>' +
          /* Sulawesi */
          '<path d="M405,60 L470,56 L465,86 L432,95 L455,135 L432,145 L408,112 L396,140 L382,126 Z" fill="#DC2626" stroke="#FFFFFF" stroke-width="2" />' +
          '<text x="422" y="84" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">Sulawesi</text>' +
          /* Maluku */
          '<circle cx="528" cy="96" r="14" fill="#DC2626" stroke="#FFFFFF" stroke-width="2" />' +
          '<circle cx="546" cy="132" r="12" fill="#DC2626" stroke="#FFFFFF" stroke-width="2" />' +
          '<text x="536" y="162" text-anchor="middle" fill="#0B1F3A" font-size="11" font-weight="700">Maluku</text>' +
          /* Papua */
          '<polygon points="600,98 675,86 765,126 760,175 685,165 628,136" fill="#EA580C" stroke="#FFFFFF" stroke-width="2" />' +
          '<text x="692" y="136" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">Papua</text>' +
          /* Subduction Trench Arc */
          '<path d="M25,105 Q100,190 250,218 T475,222" fill="none" stroke="#0B1F3A" stroke-width="2.5" stroke-dasharray="7 5" />' +
          '<text x="155" y="236" fill="#0B1F3A" font-size="11" font-weight="700">Jalur Subduksi Barat Sumatra – Selatan Jawa &amp; NT</text>' +
          /* Disclaimer box */
          '<rect x="520" y="16" width="282" height="44" rx="8" fill="#0B1F3A" opacity="0.9" />' +
          '<text x="661" y="34" text-anchor="middle" fill="#FBBF24" font-size="10" font-weight="700">PETA GAMBARAN UMUM SKEMATIS</text>' +
          '<text x="661" y="50" text-anchor="middle" fill="#FFFFFF" font-size="10">Bukan peta risiko resmi (cek resmi: InaRISK)</text>' +
          '</svg>' +
          '<div class="table-wrap" style="margin-top:14px">' +
          '<table class="data-table" aria-label="Gambar 6 Matriks Potensi Bencana menurut Wilayah">' +
          '<thead><tr><th>Wilayah</th><th>Gempa</th><th>Tsunami</th><th>Gunung Api</th><th>Banjir</th><th>Longsor</th><th>Kekeringan</th><th>Karhutla</th></tr></thead>' +
          '<tbody>' +
          renderMatrixRow("Sumatra", ["Tinggi", "Tinggi", "Tinggi", "Tinggi", "Tinggi", "Sedang", "Tinggi"]) +
          renderMatrixRow("Jawa", ["Tinggi", "Tinggi", "Tinggi", "Tinggi", "Tinggi", "Sedang", "Rendah"]) +
          renderMatrixRow("Bali & NT", ["Tinggi", "Tinggi", "Tinggi", "Sedang", "Sedang", "Tinggi", "Rendah"]) +
          renderMatrixRow("Kalimantan", ["Rendah", "Rendah", "Rendah", "Tinggi", "Sedang", "Sedang", "Tinggi"]) +
          renderMatrixRow("Sulawesi", ["Tinggi", "Tinggi", "Tinggi", "Tinggi", "Tinggi", "Sedang", "Rendah"]) +
          renderMatrixRow("Maluku", ["Tinggi", "Tinggi", "Tinggi", "Sedang", "Sedang", "Sedang", "Rendah"]) +
          renderMatrixRow("Papua", ["Tinggi", "Tinggi", "Rendah", "Tinggi", "Tinggi", "Rendah", "Rendah"]) +
          '</tbody></table></div>' +
          '</div>'
        );

      case "perbandingan-dua-desa":
        return (
          '<svg viewBox="0 0 700 280" role="img" aria-label="Gambar 7 Perbandingan Risiko Dua Desa Ilustrasi">' +
          '<rect width="700" height="280" rx="12" fill="#F8FAFC" />' +
          /* Legend */
          '<rect x="50" y="18" width="16" height="12" rx="2" fill="#EA580C" />' +
          '<text x="72" y="28" fill="#1E293B" font-size="12" font-weight="600">Desa A (Kerentanan tinggi, kapasitas rendah)</text>' +
          '<rect x="360" y="18" width="16" height="12" rx="2" fill="#0D9488" />' +
          '<text x="382" y="28" fill="#1E293B" font-size="12" font-weight="600">Desa B (Kerentanan rendah, kapasitas tinggi)</text>' +
          /* Axes */
          '<line x1="70" y1="230" x2="660" y2="230" stroke="#64748B" stroke-width="2" />' +
          '<line x1="70" y1="48" x2="70" y2="230" stroke="#64748B" stroke-width="2" />' +
          /* Grid lines for 2, 4, 6, 8 */
          '<line x1="70" y1="188" x2="660" y2="188" stroke="#E2E8F0" /><text x="58" y="192" text-anchor="end" fill="#64748B" font-size="11">2</text>' +
          '<line x1="70" y1="146" x2="660" y2="146" stroke="#E2E8F0" /><text x="58" y="150" text-anchor="end" fill="#64748B" font-size="11">4</text>' +
          '<line x1="70" y1="104" x2="660" y2="104" stroke="#E2E8F0" /><text x="58" y="108" text-anchor="end" fill="#64748B" font-size="11">6</text>' +
          '<line x1="70" y1="62" x2="660" y2="62" stroke="#E2E8F0" /><text x="58" y="66" text-anchor="end" fill="#64748B" font-size="11">8</text>' +
          /* Group 1: H (4 vs 4) */
          '<rect x="105" y="146" width="42" height="84" fill="#EA580C" rx="4" /><text x="126" y="138" text-anchor="middle" font-size="12" font-weight="700">4</text>' +
          '<rect x="153" y="146" width="42" height="84" fill="#0D9488" rx="4" /><text x="174" y="138" text-anchor="middle" font-size="12" font-weight="700">4</text>' +
          '<text x="150" y="252" text-anchor="middle" fill="#0B1F3A" font-size="12" font-weight="700">Bahaya (H)</text>' +
          /* Group 2: V (4 vs 2) */
          '<rect x="245" y="146" width="42" height="84" fill="#EA580C" rx="4" /><text x="266" y="138" text-anchor="middle" font-size="12" font-weight="700">4</text>' +
          '<rect x="293" y="188" width="42" height="42" fill="#0D9488" rx="4" /><text x="314" y="180" text-anchor="middle" font-size="12" font-weight="700">2</text>' +
          '<text x="290" y="252" text-anchor="middle" fill="#0B1F3A" font-size="12" font-weight="700">Kerentanan (V)</text>' +
          /* Group 3: C (2 vs 4) */
          '<rect x="385" y="188" width="42" height="42" fill="#EA580C" rx="4" /><text x="406" y="180" text-anchor="middle" font-size="12" font-weight="700">2</text>' +
          '<rect x="433" y="146" width="42" height="84" fill="#0D9488" rx="4" /><text x="454" y="138" text-anchor="middle" font-size="12" font-weight="700">4</text>' +
          '<text x="430" y="252" text-anchor="middle" fill="#0B1F3A" font-size="12" font-weight="700">Kapasitas (C)</text>' +
          /* Group 4: R (8 vs 2) */
          '<rect x="525" y="62" width="42" height="168" fill="#DC2626" rx="4" /><text x="546" y="54" text-anchor="middle" fill="#B91C1C" font-size="13" font-weight="800">8</text>' +
          '<rect x="573" y="188" width="42" height="42" fill="#059669" rx="4" /><text x="594" y="180" text-anchor="middle" fill="#047857" font-size="13" font-weight="800">2</text>' +
          '<text x="570" y="252" text-anchor="middle" fill="#0B1F3A" font-size="12" font-weight="700">Risiko (R)</text>' +
          '</svg>'
        );

      case "empat-dimensi-kerentanan":
        return (
          '<div class="grid-4">' +
          '<div class="card" style="border-top:4px solid #0284C7"><strong>Kerentanan Fisik</strong><p style="font-size:.86rem;margin:6px 0 0">Kualitas bangunan, infrastruktur, lokasi di bantaran sungai/lereng/pantai.</p></div>' +
          '<div class="card" style="border-top:4px solid #F59E0B"><strong>Kerentanan Sosial</strong><p style="font-size:.86rem;margin:6px 0 0">Kepadatan penduduk, anak-anak, lansia, disabilitas, literasi bencana.</p></div>' +
          '<div class="card" style="border-top:4px solid #EA580C"><strong>Kerentanan Ekonomi</strong><p style="font-size:.86rem;margin:6px 0 0">Kemiskinan, ketergantungan satu mata pencaharian, minim tabungan.</p></div>' +
          '<div class="card" style="border-top:4px solid #059669"><strong>Kerentanan Lingkungan</strong><p style="font-size:.86rem;margin:6px 0 0">Hutan gundul, kurang resapan air, rusaknya mangrove &amp; terumbu karang.</p></div>' +
          '</div>'
        );

      case "dampak-bencana-tiga-aspek":
        return (
          '<div class="grid-3">' +
          '<div class="card" style="border-left:4px solid #DC2626"><strong>Dampak Sosial</strong><p style="font-size:.86rem;margin:6px 0 0"><strong>Langsung:</strong> Korban jiwa, luka, orang hilang, pengungsian.<br><strong>Tidak langsung:</strong> Putusnya pendidikan &amp; trauma psikologis.</p></div>' +
          '<div class="card" style="border-left:4px solid #F59E0B"><strong>Dampak Ekonomi</strong><p style="font-size:.86rem;margin:6px 0 0"><strong>Langsung:</strong> Rusaknya rumah, jalan, jembatan, fasilitas umum.<br><strong>Tidak langsung:</strong> Hilangnya mata pencaharian &amp; biaya pemulihan besar.</p></div>' +
          '<div class="card" style="border-left:4px solid #059669"><strong>Dampak Lingkungan</strong><p style="font-size:.86rem;margin:6px 0 0"><strong>Langsung:</strong> Erosi, longsor, rusaknya hutan &amp; pesisir.<br><strong>Tidak langsung:</strong> Pencemaran air/tanah &amp; perubahan bentang alam.</p></div>' +
          '</div>'
        );

      case "peta-kasus-aceh-palu":
        return (
          '<svg viewBox="0 0 760 240" role="img" aria-label="Peta Ilustratif Lokasi Kasus Tsunami Aceh 2004 dan Palu Donggala 2018">' +
          '<rect width="760" height="240" rx="12" fill="#E0F1FE" />' +
          /* Left card: Aceh */
          '<rect x="20" y="20" width="350" height="200" rx="12" fill="#FFFFFF" stroke="#0284C7" stroke-width="2" />' +
          '<text x="195" y="46" text-anchor="middle" fill="#0B1F3A" font-size="13" font-weight="800">1. Tsunami Aceh (26 Desember 2004)</text>' +
          '<polygon points="65,90 120,75 160,125 135,145 75,118" fill="#0D9488" />' +
          '<path d="M40,95 Q68,145 135,165" fill="none" stroke="#DC2626" stroke-width="3" stroke-dasharray="5 3" />' +
          '<circle cx="62" cy="128" r="10" fill="#DC2626" opacity="0.3" /><circle cx="62" cy="128" r="5" fill="#DC2626" />' +
          '<text x="195" y="92" fill="#1E293B" font-size="11">• Zona subduksi barat Sumatra</text>' +
          '<text x="195" y="112" fill="#1E293B" font-size="11">• Tsunami melanda Samudra Hindia</text>' +
          '<text x="195" y="132" fill="#1E293B" font-size="11">• Mendorong lahirnya InaTEWS</text>' +
          '<text x="195" y="152" fill="#1E293B" font-size="11">  &amp; pembentukan BNPB</text>' +
          '<text x="195" y="198" text-anchor="middle" fill="#0369A1" font-size="11" font-weight="700">Tradisi smong di Pulau Simeulue selamatkan warga</text>' +
          /* Right card: Palu */
          '<rect x="390" y="20" width="350" height="200" rx="12" fill="#FFFFFF" stroke="#EA580C" stroke-width="2" />' +
          '<text x="565" y="46" text-anchor="middle" fill="#0B1F3A" font-size="13" font-weight="800">2. Palu-Donggala (28 September 2018)</text>' +
          '<path d="M440,78 L492,76 L488,104 L462,110 L478,145 L458,150 L444,122 L434,142 Z" fill="#F59E0B" />' +
          '<line x1="452" y1="68" x2="466" y2="158" stroke="#DC2626" stroke-width="3" />' +
          '<circle cx="458" cy="108" r="7" fill="#DC2626" />' +
          '<text x="512" y="92" fill="#1E293B" font-size="11">• Gempa M 7,4 (Sesar Palu-Koro)</text>' +
          '<text x="512" y="112" fill="#1E293B" font-size="11">• Tsunami di Teluk Palu</text>' +
          '<text x="512" y="132" fill="#1E293B" font-size="11">• Likuefaksi Petobo &amp; Balaroa</text>' +
          '<text x="512" y="152" fill="#1E293B" font-size="11">• ±4.300 korban meninggal/hilang</text>' +
          '<text x="565" y="198" text-anchor="middle" fill="#C2410C" font-size="11" font-weight="700">Pelajaran: tata ruang hindari sesar &amp; tanah jenuh air</text>' +
          '</svg>'
        );

      case "siklus-manajemen-bencana":
        return (
          '<svg viewBox="0 0 740 270" role="img" aria-label="Gambar 8 Siklus Manajemen Bencana">' +
          '<rect width="740" height="270" rx="12" fill="#F8FAFC" />' +
          /* Arrows triangle */
          '<path d="M465 78 L560 172" stroke="#0284C7" stroke-width="3" marker-end="url(#arrow)" />' +
          '<path d="M440 214 H300" stroke="#0284C7" stroke-width="3" />' +
          '<path d="M180 172 L275 78" stroke="#0284C7" stroke-width="3" />' +
          '<polygon points="565,176 552,172 561,162" fill="#0284C7" />' +
          '<polygon points="292,214 304,208 304,220" fill="#0284C7" />' +
          '<polygon points="280,74 268,78 277,88" fill="#0284C7" />' +
          /* Center label */
          '<text x="370" y="146" text-anchor="middle" fill="#0B1F3A" font-size="14" font-weight="800">Siklus Manajemen</text>' +
          '<text x="370" y="166" text-anchor="middle" fill="#0B1F3A" font-size="14" font-weight="800">Bencana</text>' +
          /* Top: Prabencana */
          '<rect x="240" y="18" width="260" height="68" rx="10" fill="#E0F1FE" stroke="#0284C7" stroke-width="2" />' +
          '<text x="370" y="42" text-anchor="middle" fill="#0369A1" font-size="13" font-weight="800">PRABENCANA</text>' +
          '<text x="370" y="64" text-anchor="middle" fill="#1E293B" font-size="12">Pencegahan, mitigasi, kesiapsiagaan,</text>' +
          '<text x="370" y="79" text-anchor="middle" fill="#1E293B" font-size="12">peringatan dini</text>' +
          /* Bottom right: Saat bencana */
          '<rect x="445" y="176" width="260" height="72" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2" />' +
          '<text x="575" y="200" text-anchor="middle" fill="#B91C1C" font-size="13" font-weight="800">SAAT BENCANA</text>' +
          '<text x="575" y="220" text-anchor="middle" fill="#1E293B" font-size="12">Tanggap darurat: evakuasi, SAR,</text>' +
          '<text x="575" y="236" text-anchor="middle" fill="#1E293B" font-size="12">logistik, layanan dasar</text>' +
          /* Bottom left: Pascabencana */
          '<rect x="35" y="176" width="260" height="72" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="2" />' +
          '<text x="165" y="200" text-anchor="middle" fill="#047857" font-size="13" font-weight="800">PASCABENCANA</text>' +
          '<text x="165" y="220" text-anchor="middle" fill="#1E293B" font-size="12">Rehabilitasi dan rekonstruksi:</text>' +
          '<text x="165" y="236" text-anchor="middle" fill="#1E293B" font-size="12">pemulihan, membangun kembali</text>' +
          '</svg>'
        );

      case "tas-siaga-bencana":
        var items = [
          "Dokumen penting (wadah kedap air)",
          "Air minum & makanan siap saji",
          "Senter & baterai cadangan",
          "Obat pribadi & kotak P3K",
          "Radio portabel & peluit",
          "Masker, pakaian ganti & uang tunai"
        ];
        return (
          '<div class="grid-3">' +
          items.map(function (it, idx) {
            return '<div class="concept-pill-card"><strong>#' + (idx + 1) + ' Perlengkapan</strong><span>' + it + '</span></div>';
          }).join("") +
          '</div>'
        );

      case "tindakan-saat-bencana":
        var actions = [
          { title: "Gempa Bumi", color: "#DC2626", text: "Di dalam ruangan: Merunduk (Drop), berlindung di bawah meja kokoh & lindungi kepala (Cover), berpegangan (Hold On). Setelah berhenti, keluar tertib ke tempat terbuka." },
          { title: "Tsunami", color: "#0284C7", text: "Di pantai & merasakan gempa kuat/lama: segera menuju tempat tinggi atau bangunan evakuasi tanpa menunggu sirene. Jangan kembali sebelum ada info aman resmi." },
          { title: "Letusan Gunung Api", color: "#EA580C", text: "Patuhi radius & rekomendasi PVMBG/petugas, pakai masker & kacamata pelindung abu, dan jauhi lembah sungai berhulu gunung api (jalur lahar)." },
          { title: "Banjir", color: "#0369A1", text: "Matikan listrik jika aman, pindah ke tempat lebih tinggi, jangan menerobos arus air deras, dan ikuti jalur evakuasi." },
          { title: "Tanah Longsor", color: "#059669", text: "Waspadai retakan tanah, mata air keruh, atau pohon miring saat hujan lebat, lalu segera menjauhi lereng." }
        ];
        return (
          '<div class="grid-2">' +
          actions.map(function (a) {
            return '<div class="card" style="border-left:4px solid ' + a.color + '"><strong>' + a.title + '</strong><p style="font-size:.88rem;margin:6px 0 0">' + a.text + '</p></div>';
          }).join("") +
          '</div>'
        );

      case "tahap-pascabencana":
        return (
          '<div class="grid-3">' +
          '<div class="card" style="border-top:4px solid #DC2626"><span class="badge-danger">Tahap 1</span><h4 style="margin:8px 0 4px">Tanggap Darurat</h4><p style="font-size:.88rem;margin:0">Pencarian &amp; penyelamatan (SAR), air bersih, makanan, hunian sementara, layanan kesehatan, penanganan pengungsi.</p></div>' +
          '<div class="card" style="border-top:4px solid #F59E0B"><span class="badge-amber">Tahap 2</span><h4 style="margin:8px 0 4px">Rehabilitasi</h4><p style="font-size:.88rem;margin:0">Pemulihan layanan dasar kesehatan, pendidikan, sarana umum, serta pemulihan psikologis penyintas.</p></div>' +
          '<div class="card" style="border-top:4px solid #059669"><span class="badge-success">Tahap 3</span><h4 style="margin:8px 0 4px">Rekonstruksi</h4><p style="font-size:.88rem;margin:0">Pembangunan kembali prasarana &amp; sarana berprinsip <em>build back better</em> (bangunan tahan bencana &amp; tata ruang aman).</p></div>' +
          '</div>'
        );

      case "gunung-api-dan-denah":
        return (
          '<div>' +
          '<h4 style="text-align:center;margin-bottom:10px">Tingkat Aktivitas Gunung Api Menurut PVMBG (Gambar 9)</h4>' +
          '<div class="grid-4" style="margin-bottom:22px">' +
          '<div class="card" style="text-align:center;background:#ECFDF5;border-color:#059669"><div style="font-size:.78rem;font-weight:700;color:#047857">LEVEL I</div><div style="font-size:1.1rem;font-weight:800;color:#065F46;margin:4px 0">NORMAL</div><div style="font-size:.84rem">Aktivitas dasar</div></div>' +
          '<div class="card" style="text-align:center;background:#FFFBEB;border-color:#F59E0B"><div style="font-size:.78rem;font-weight:700;color:#B45309">LEVEL II</div><div style="font-size:1.1rem;font-weight:800;color:#92400E;margin:4px 0">WASPADA</div><div style="font-size:.84rem">Peningkatan aktivitas</div></div>' +
          '<div class="card" style="text-align:center;background:#FFF7ED;border-color:#EA580C"><div style="font-size:.78rem;font-weight:700;color:#C2410C">LEVEL III</div><div style="font-size:1.1rem;font-weight:800;color:#9A3412;margin:4px 0">SIAGA</div><div style="font-size:.84rem">Potensi erupsi meningkat</div></div>' +
          '<div class="card" style="text-align:center;background:#FEF2F2;border-color:#DC2626"><div style="font-size:.78rem;font-weight:700;color:#B91C1C">LEVEL IV</div><div style="font-size:1.1rem;font-weight:800;color:#991B1B;margin:4px 0">AWAS</div><div style="font-size:.84rem">Erupsi berlangsung / segera terjadi</div></div>' +
          '</div>' +
          schoolMapSvg(false) +
          '</div>'
        );

      case "peran-masyarakat-siaga":
        return (
          '<div class="callout callout-emerald">' +
          '<div class="callout-title">Tahukah Kamu?</div>' +
          '<p style="margin:0">Setiap tanggal <strong>26 April</strong> diperingati sebagai <strong>Hari Kesiapsiagaan Bencana</strong> di Indonesia untuk mengingatkan pentingnya kewaspadaan dan latihan kesiapsiagaan bersama, mulai dari sekolah (SPAB) hingga desa (Destana).</p>' +
          '</div>'
        );

      default:
        return "";
    }
  }

  function renderMatrixRow(region, levels) {
    var cells = levels.map(function (lv) {
      var bg = "#E2E8F0";
      var color = "#334155";
      if (lv === "Tinggi") {
        bg = "#DC2626";
        color = "#FFFFFF";
      } else if (lv === "Sedang") {
        bg = "#F59E0B";
        color = "#0B1F3A";
      }
      return '<td style="text-align:center;background:' + bg + ';color:' + color + ';font-weight:700;font-size:.78rem">' + lv + '</td>';
    }).join("");
    return "<tr><td><strong>" + region + "</strong></td>" + cells + "</tr>";
  }

  function schoolMapSvg(interactive) {
    var cls = interactive ? "evac-node" : "";
    var cur = interactive ? "cursor:pointer" : "";
    return (
      '<svg viewBox="0 0 760 320" role="img" aria-label="Gambar 10 Denah Sekolah dan Jalur Evakuasi">' +
      '<rect width="760" height="320" rx="12" fill="#F8FAFC" stroke="#CBD5E1" />' +
      /* School Building Outline */
      '<rect x="24" y="24" width="490" height="272" rx="6" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="2.5" />' +
      /* Top Rooms */
      '<g class="' + cls + '" data-evac="kelas-a" style="' + cur + '">' +
      '<rect x="44" y="40" width="128" height="68" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.8" />' +
      '<text x="108" y="78" text-anchor="middle" fill="#0B1F3A" font-size="13" font-weight="700">Kelas A</text>' +
      '</g>' +
      '<g class="' + cls + '" data-evac="kelas-b" style="' + cur + '">' +
      '<rect x="192" y="40" width="128" height="68" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.8" />' +
      '<text x="256" y="78" text-anchor="middle" fill="#0B1F3A" font-size="13" font-weight="700">Kelas B</text>' +
      '</g>' +
      '<g class="' + cls + '" data-evac="perpustakaan" style="' + cur + '">' +
      '<rect x="340" y="40" width="142" height="68" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.8" />' +
      '<text x="411" y="78" text-anchor="middle" fill="#0B1F3A" font-size="13" font-weight="700">Perpustakaan</text>' +
      '</g>' +
      /* Corridor */
      '<g class="' + cls + '" data-evac="koridor" style="' + cur + '">' +
      '<rect x="44" y="136" width="446" height="46" rx="4" fill="#DBEAFE" stroke="#60A5FA" stroke-dasharray="4 3" />' +
      '<text x="256" y="164" text-anchor="middle" fill="#1E3A8A" font-size="13" font-weight="800" letter-spacing="1">KORIDOR / JALUR EVAKUASI</text>' +
      '</g>' +
      /* Bottom Rooms */
      '<g class="' + cls + '" data-evac="kelas-c" style="' + cur + '">' +
      '<rect x="44" y="210" width="150" height="68" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="1.8" />' +
      '<text x="119" y="248" text-anchor="middle" fill="#0B1F3A" font-size="13" font-weight="700">Kelas C</text>' +
      '</g>' +
      '<g class="' + cls + '" data-evac="laboratorium" style="' + cur + '">' +
      '<rect x="268" y="210" width="180" height="68" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.8" />' +
      '<text x="358" y="243" text-anchor="middle" fill="#9A3412" font-size="13" font-weight="700">Laboratorium</text>' +
      '<text x="358" y="260" text-anchor="middle" fill="#C2410C" font-size="10">(Waspadai kaca &amp; bahan)</text>' +
      '</g>' +
      /* Exit Door */
      '<g class="' + cls + '" data-evac="pintu-keluar" style="' + cur + '">' +
      '<rect x="494" y="138" width="42" height="42" rx="4" fill="#059669" />' +
      '<text x="515" y="157" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">Pintu</text>' +
      '<text x="515" y="170" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">Keluar</text>' +
      '</g>' +
      /* Assembly Point */
      '<g class="' + cls + '" data-evac="titik-kumpul" style="' + cur + '">' +
      '<rect x="564" y="24" width="172" height="272" rx="8" fill="#ECFDF5" stroke="#059669" stroke-width="2.5" />' +
      '<circle cx="650" cy="126" r="24" fill="#059669" />' +
      '<text x="650" y="131" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">AMAN</text>' +
      '<text x="650" y="174" text-anchor="middle" fill="#065F46" font-size="15" font-weight="800">TITIK</text>' +
      '<text x="650" y="194" text-anchor="middle" fill="#065F46" font-size="15" font-weight="800">KUMPUL</text>' +
      '</g>' +
      /* Directional Arrows */
      '<path d="M108 112 V132 M256 112 V132 M411 112 V132 M119 206 V186 M358 206 V186 M460 159 H490 M538 159 H560" stroke="#059669" stroke-width="3" />' +
      '<polygon points="108,136 103,127 113,127" fill="#059669" />' +
      '<polygon points="256,136 251,127 261,127" fill="#059669" />' +
      '<polygon points="411,136 406,127 416,127" fill="#059669" />' +
      '<polygon points="119,182 114,191 124,191" fill="#059669" />' +
      '<polygon points="358,182 353,191 363,191" fill="#059669" />' +
      '<polygon points="564,159 555,154 555,164" fill="#059669" />' +
      '</svg>'
    );
  }

  return {
    heroIllustration: heroIllustration,
    petaKonsep: petaKonsep,
    renderById: renderById,
    schoolMapSvg: schoolMapSvg
  };
})();
