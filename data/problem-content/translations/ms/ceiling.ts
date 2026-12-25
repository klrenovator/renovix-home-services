import type { ProblemPropertyType } from "../../types";
import type { ProblemTranslations } from "../types";

const propertyTypes: ProblemPropertyType[] = [
  { label: "Rumah Teres", note: "Siling plaster dan siling gypsum yang menunjukkan kesan usia serta kebocoran bumbung." },
  { label: "Kondominium", note: "Kerja siling dalam unit termasuk kes bocor daripada unit di atas." },
  { label: "Pangsapuri", note: "Pembaikan siling setempat dan penggantian panel yang rosak." },
  { label: "Semi-D & Banglo", note: "Rentang siling yang lebih luas dan siling dengan pelbagai aras." },
  { label: "Pejabat & Kedai", note: "Siling gantung dan panel yang perlu dibaiki tanpa mengganggu operasi." },
  { label: "Projek Renovasi", note: "Kerja siling yang diselaraskan dengan lampu, penghawa dingin dan kerja cat." },
];

const areasNote =
  "Kerja pembaikan dan penggantian siling tersedia di seluruh Kuala Lumpur, Selangor dan Lembah Klang.";

const propertyTypesIntro =
  "Jenis siling dan punca kerosakan menentukan sama ada ia perlu dibaiki atau diganti.";

const base = { propertyTypes, areasNote, propertyTypesIntro };

export const translations: ProblemTranslations = {
  "cracked-ceiling": {
    ...base,
    name: "Siling Retak",
    title: "Renovix Home Services | Siling Retak di KL & Selangor",
    metaDescription:
      "Siling retak di Kuala Lumpur & Selangor? Ketahui tanda bahaya, kemungkinan punca dan bila perlu mendapatkan penilaian profesional.",
    h1: "Siling Retak",
    subtitle:
      "Retak siling boleh mempunyai beberapa punca. Jika terdapat lendutan, bonjolan atau bahan gugur, jauhi kawasan itu dan dapatkan penilaian profesional segera; keluar dan hubungi perkhidmatan kecemasan jika ada bahaya segera.",
    whatItMeans: [
      "Retak boleh muncul pada pelbagai bahan siling dan mempunyai beberapa kemungkinan punca, termasuk pergerakan, sokongan rosak atau kelembapan. Lebar atau rupa sahaja tidak menentukan punca atau keselamatan siling.",
      "Jika siling melendut, membonjol atau mengeluarkan serpihan, ia boleh gugur tanpa amaran. Jauhkan orang; jangan berdiri di bawah, sentuh, sokong, periksa sendiri atau masuk untuk mengambil barang. Jauhi air berhampiran peralatan elektrik dan dapatkan bantuan segera.",
    ],
    commonCauses: [
      "Enapan dan pergerakan bangunan dari masa ke masa.",
      "Rangka siling yang mengecut atau bergerak sedikit.",
      "Bahan sambungan yang terlalu nipis atau kering terlalu cepat.",
      "Pergerakan pada pertemuan siling dengan dinding.",
      "Kerosakan air yang melemahkan papan sehingga ia melendut dan retak.",
      "Siling lama yang sudah menjadi rapuh.",
    ],
    warningSigns: [
      "Retak yang semakin panjang atau lebar dari masa ke masa.",
      "Retak disertai tompok air atau bahagian yang membonjol.",
      "Retak pada sambungan yang terbuka di hujung atau tepi.",
      "Sebahagian siling kelihatan mula melendut.",
    ],
    solutions: [
      { title: "Nilai retakan", description: "Profesional yang sesuai boleh menilai risiko, keadaan yang boleh diakses dan kemungkinan punca; keadaan tersembunyi mungkin memerlukan siasatan lanjut." },
      { title: "Baiki sambungan atau papan", description: "Pembaikan atau penggantian bergantung pada penilaian profesional, bahan dan sokongan. Jangan cuba sendiri; sahkan skop dan kos secara bertulis." },
      { title: "Selesaikan isu air", description: "Jika kelembapan disyaki, bincangkan dapatan dan sama ada pakar bumbung, paip, elektrik atau lain diperlukan. Jangan dekati air berhampiran peralatan elektrik." },
      { title: "Kemas dan cat semula", description: "Bincangkan batasan kemasan dan padanan warna serta sama ada cat termasuk dalam sebut harga bertulis." },
    ],
    whenToCall: [
      "Retak siling semakin melebar atau muncul dalam corak tertentu.",
      "Retak disertai lendutan, tompok atau bonjolan.",
      "Sebahagian siling mula turun.",
      "Siling sudah lama dan anda bimbang tentang keadaannya.",
    ],
    relatedServiceNote:
      "Bergantung pada dapatan, kepakaran siling, struktur, bumbung, paip atau elektrik mungkin diperlukan. Sahkan profesional, kebenaran, skop dan kos secara bertulis.",
    processTitle: "Cara Kami Membaiki Siling Retak",
    processIntro: "Jauhi bahaya sehingga profesional yang sesuai menilai kawasan itu dan menyediakan pelan selamat. Kerja bergantung pada dapatan.",
    processSteps: [
      { title: "Periksa retak dan papan", description: "Profesional perlu menilai risiko segera, akses selamat dan kemungkinan punca tanpa meminta penghuni masuk ke kawasan terjejas." },
      { title: "Baiki atau ganti", description: "Bincangkan dapatan dan pilihan; kebimbangan struktur memerlukan penilaian profesional serta kelulusan yang sesuai." },
      { title: "Kemas permukaan", description: "Jika kerja disyorkan, sahkan bahan, penyediaan, skop dan kos secara bertulis." },
      { title: "Cat dan serahkan", description: "Bincangkan sama ada kerja cat dan pembersihan termasuk dalam skop serta batasan padanan warna." },
    ],
    faqs: [
      { question: "Adakah retak siling perkara biasa?", answer: "Retak boleh mempunyai beberapa punca; saiz sahaja tidak menentukan keselamatan atau sama ada ia sekadar kemasan. Dapatkan penilaian profesional dan jauhi kawasan jika ada lendutan, bonjolan atau bahan gugur." },
      { question: "Bolehkah siling retak gugur?", answer: "Lebar retak sahaja tidak menolak bahaya. Jika siling melendut, membonjol atau mengeluarkan serpihan, jauhi kawasan dan dapatkan penilaian segera; keluar dan hubungi perkhidmatan kecemasan jika ada bahaya segera." },
      { question: "Kenapa retak muncul di garis sambungan?", answer: "Retak pada sambungan mungkin mempunyai beberapa punca, termasuk pergerakan atau perubahan bahan. Lokasi sahaja tidak menentukan punca." },
      { question: "Perlukah retak dibaiki sebelum mengecat?", answer: "Cat mungkin menyembunyikan retak tanpa menangani puncanya. Nilai keadaan dan bincangkan pembaikan, kemasan serta batasannya sebelum bersetuju; tiada hasil kekal dijamin." },
    ],
  },
  "sagging-ceiling": {
    ...base,
    name: "Siling Melendut",
    title: "Renovix Home Services | Siling Melendut di KL & Selangor",
    metaDescription:
      "Siling melendut di Kuala Lumpur & Selangor? Jauhi kawasan terjejas dan dapatkan penilaian profesional segera.",
    h1: "Siling Melendut",
    subtitle:
      "Siling melendut boleh gugur tanpa amaran. Jauhkan orang, jangan berdiri di bawah atau menyentuhnya, dan dapatkan penilaian profesional segera. Jika ada bahaya segera, tinggalkan kawasan itu dan hubungi perkhidmatan kecemasan.",
    whatItMeans: [
      "Siling yang jelas melendut atau membonjol mungkin mempunyai bahan atau sokongan yang rosak dan boleh gugur. Punca dan risikonya tidak dapat ditentukan daripada rupa sahaja. Jauhi kawasan itu dan jangan cuba menyokong, menebuk atau memeriksanya sendiri.",
      "Kemungkinan punca termasuk kerosakan lembapan, pengikat atau sokongan yang lemah, dan beban tambahan. Jangan masuk ke kawasan terjejas untuk memeriksa air atau mengambil barang. Dapatkan penilaian segera oleh profesional yang sesuai.",
    ],
    commonCauses: [
      "Air bertakung di atas atau di sebalik papan akibat bumbung atau paip bocor.",
      "Papan yang tidak disokong dengan betul pada rentang yang panjang.",
      "Pengikat lama yang tidak lagi mampu menahan berat siling.",
      "Siling plaster lama yang hilang kekuatan.",
      "Papan menjadi lembut akibat kelembapan berpanjangan.",
      "Beban tambahan daripada lampu atau kelengkapan lain.",
    ],
    warningSigns: [
      "Lentur atau lekukan yang jelas kelihatan pada siling.",
      "Bonjolan atau tompok air yang semakin membesar.",
      "Retak yang terbentuk di sekeliling kawasan melendut.",
      "Serbuk atau serpihan plaster gugur dari siling. Jangan sentuh atau berdiri di bawah kawasan yang melendut.",
    ],
    solutions: [
      { title: "Nilai tahap dan punca", description: "Profesional yang sesuai perlu menilai risiko, kemungkinan punca dan akses selamat; keadaan tersembunyi mungkin memerlukan siasatan lanjut." },
      { title: "Bincangkan kemungkinan sumber air", description: "Jika air terlibat, bincangkan dapatan dan sama ada pakar paip, bumbung atau lain diperlukan. Jangan dekati air berhampiran peralatan elektrik." },
      { title: "Baiki atau ganti siling", description: "Pembaikan atau penggantian bergantung pada penilaian, bahan dan keadaan sokongan. Jangan cuba sendiri; sahkan skop dan kos secara bertulis." },
      { title: "Pasang semula dan kemas", description: "Bincangkan sama ada kerja kemasan dan cat termasuk dalam skop, batasan padanan warna dan sebarang kos berasingan." },
    ],
    whenToCall: [
      "Siling melendut atau membonjol dengan jelas.",
      "Terdapat bonjolan atau tompok air di kawasan lendutan.",
      "Serbuk plaster gugur daripada bahagian yang turun.",
      "Anda bimbang siling itu boleh gugur.",
    ],
    relatedServiceNote:
      "Puncanya mungkin memerlukan kepakaran siling, struktur, bumbung, paip atau elektrik. Sahkan profesional yang sesuai, kebenaran akses, skop dan kos sebelum kerja.",
    processTitle: "Cara Kami Membaiki Siling Melendut",
    processIntro: "Jauhi kawasan itu sehingga profesional yang sesuai menilai keadaan dan menyediakan pelan selamat. Kerja yang sesuai bergantung pada dapatan.",
    processSteps: [
      { title: "Nilai siling", description: "Profesional perlu menilai risiko segera, akses dan kemungkinan punca tanpa meminta penghuni masuk ke kawasan terjejas." },
      { title: "Tangani puncanya", description: "Bincangkan dapatan, pakar yang diperlukan dan urutan kerja; kebimbangan struktur memerlukan penilaian profesional serta kelulusan yang sesuai." },
      { title: "Bincangkan pembaikan atau penggantian", description: "Jika penggantian disyorkan, sahkan bahan, sokongan, skop dan kos secara bertulis sebelum bersetuju dengan kerja." },
      { title: "Kemas dan cat", description: "Sahkan sama ada kemasan, cat dan pembersihan termasuk dalam skop, serta bincangkan batasan padanan warna." },
    ],
    faqs: [
      { question: "Adakah siling melendut satu kecemasan?", answer: "Siling melendut boleh gugur tanpa amaran. Jauhkan orang; jangan masuk ke bawahnya, sentuh atau ambil barang. Tinggalkan kawasan itu dan hubungi perkhidmatan kecemasan jika ada bahaya segera, serta dapatkan penilaian profesional segera." },
      { question: "Apa punca siling melendut?", answer: "Kemungkinan punca termasuk kerosakan lembapan, sokongan lemah atau beban tambahan. Rupa sahaja tidak menentukan punca; jauhi kawasan itu dan dapatkan penilaian profesional segera." },
      { question: "Boleh siling melendut dibaiki atau perlu diganti?", answer: "Pilihan bergantung pada penilaian profesional terhadap bahan dan sokongan. Jauhi kawasan itu dan jangan cuba menyokong atau menggantikannya sendiri." },
      { question: "Adakah lendutan akan bertambah teruk?", answer: "Ia boleh bertambah teruk atau gugur tanpa amaran, tetapi masanya tidak dapat diramal daripada rupa. Jauhi kawasan itu dan dapatkan penilaian segera; hubungi perkhidmatan kecemasan jika ada bahaya segera." },
    ],
  },
  "water-damaged-ceiling": {
    ...base,
    name: "Siling Rosak Air",
    title: "Renovix Home Services | Siling Rosak Air di KL & Selangor",
    metaDescription:
      "Tompok atau kerosakan siling di Kuala Lumpur & Selangor? Ketahui tanda bahaya, kemungkinan punca dan penilaian yang sesuai.",
    h1: "Siling Rosak Air",
    subtitle:
      "Tompok atau kelembapan siling boleh mempunyai beberapa punca. Jauhi kawasan melendut atau membonjol dan air berhampiran peralatan elektrik; dapatkan penilaian profesional segera. Jika ada bahaya segera, keluar dan hubungi perkhidmatan kecemasan.",
    whatItMeans: [
      "Tompok, cat mengelupas atau kerosakan yang kelihatan mungkin berkaitan dengan kelembapan dahulu atau sekarang, pemeluwapan atau keadaan lain. Rupa sahaja tidak menentukan punca atau sama ada kebocoran masih aktif.",
      "Siling melendut atau membonjol boleh gugur tanpa amaran. Jangan berdiri di bawah, sentuh, tebuk, sokong atau masuk ke kawasan terjejas untuk mengambil barang. Air berhampiran peralatan elektrik juga berbahaya; jauhi kawasan itu dan dapatkan bantuan profesional yang sesuai.",
    ],
    commonCauses: [
      "Bumbung bocor atau rosak yang membenarkan air hujan masuk.",
      "Paip, longkang bumbung atau tangki air yang bocor di atas siling.",
      "Kebocoran penghawa dingin atau kelengkapan paip di tingkat atas.",
      "Air bertakung di atas slab rata dan meresap ke bawah.",
      "Bilik air di unit atas yang bocor melalui lantai.",
      "Kondensasi dan kelembapan berpanjangan dalam rongga siling.",
    ],
    warningSigns: [
      "Tompok coklat, kuning atau gelap muncul pada siling.",
      "Cat menggelembung, mengelupas atau retak di sekitar tompok.",
      "Kawasan siling yang lembut, membonjol atau lembap.",
      "Titisan air, bau hapak atau bahagian yang mula melendut.",
    ],
    solutions: [
      { title: "Nilai kemungkinan sumber kelembapan", description: "Profesional yang sesuai perlu menilai bahaya, akses selamat dan kemungkinan punca; keadaan tersembunyi mungkin memerlukan siasatan lanjut." },
      { title: "Baiki siling yang rosak", description: "Pembaikan atau penggantian bergantung pada penilaian profesional, bahan dan sokongan. Jangan cuba sendiri; sahkan skop dan kos secara bertulis." },
      { title: "Rawat kulat jika ada", description: "Jangan usik kulat yang disyaki. Bincangkan kebimbangan pendedahan dan sama ada pakar pemulihan kulat yang sesuai diperlukan." },
      { title: "Kemas dan cat semula", description: "Bincangkan pengeringan, batasan kemasan dan sama ada kerja cat termasuk dalam sebut harga bertulis." },
    ],
    whenToCall: [
      "Terdapat tompok air atau siling yang menitis.",
      "Siling kelihatan membonjol atau melendut; jangan sentuh atau berdiri di bawahnya.",
      "Kebocoran kembali walaupun tompok sudah dicat.",
      "Anda perlu punca dikesan, terutamanya jika ia datang dari unit atas.",
    ],
    relatedServiceNote:
      "Puncanya mungkin memerlukan kepakaran siling, struktur, bumbung, paip atau elektrik. Sahkan profesional, kebenaran, skop dan kos secara bertulis.",
    processTitle: "Cara Kami Membaiki Siling Rosak Air",
    processIntro: "Jauhi bahaya sehingga profesional yang sesuai menilai kawasan itu dan menyediakan pelan selamat. Kerja bergantung pada dapatan.",
    processSteps: [
      { title: "Kesan punca air", description: "Nilai risiko segera, akses selamat dan kemungkinan sumber kelembapan; siasatan lanjut mungkin diperlukan." },
      { title: "Bincangkan dapatan", description: "Bincangkan dapatan, pakar dan urutan kerja; kebimbangan struktur memerlukan penilaian profesional serta kelulusan yang sesuai." },
      { title: "Baiki siling", description: "Jika pembaikan atau penggantian disyorkan, sahkan bahan, sokongan, skop dan kos secara bertulis." },
      { title: "Cat semula kawasan", description: "Bincangkan pengeringan, kemasan sesuai, batasan padanan warna dan sama ada cat termasuk dalam skop." },
    ],
    faqs: [
      { question: "Kenapa tompok coklat muncul di siling saya?", answer: "Tompok boleh mempunyai beberapa punca termasuk kelembapan dahulu atau sekarang atau pemeluwapan. Warna sahaja tidak menentukan sumber atau sama ada kebocoran masih aktif." },
      { question: "Perlu baiki kebocoran atau siling dahulu?", answer: "Pertama, jauhi bahaya dan dapatkan penilaian profesional. Bincangkan sumber kelembapan, kerja pakar yang diperlukan dan urutan pembaikan sebelum bersetuju." },
      { question: "Boleh siling rosak air dibaiki tanpa diganti?", answer: "Pembaikan atau penggantian bergantung pada penilaian profesional terhadap bahan, sokongan dan kelembapan. Jangan sentuh atau berdiri di bawah siling melendut atau membonjol." },
      { question: "Siapa bertanggungjawab jika bocor dari unit atas?", answer: "Tanggungjawab bergantung pada dapatan, peraturan dan keadaan. Hubungi pengurusan bangunan atau pemilik serta dapatkan kebenaran yang diperlukan; dapatkan nasihat yang sesuai jika dipertikaikan." },
    ],
  },
  "ceiling-stains": {
    ...base,
    name: "Tompok pada Siling",
    title: "Renovix Home Services | Tompok pada Siling di KL & Selangor",
    metaDescription:
      "Tompok siling dirawat di Kuala Lumpur & Selangor dengan mengesan punca kelembapan dan menutup tompok dengan betul. Punca dan penyelesaian.",
    h1: "Tompok pada Siling",
    subtitle:
      "Tompok siling selalunya kesan kelembapan, bukan sekadar masalah rupa. Renovix merawat puncanya dan memulihkan siling yang bersih.",
    whatItMeans: [
      "Tompok siling ialah perubahan warna pada siling, paling kerap tanda air berwarna kuning kecoklatan, tetapi juga boleh berupa tompok gelap akibat kulat atau kawasan kelabu akibat habuk dan usia.",
      "Tanda air adalah jenis paling biasa dan bermakna kelembapan sedang masuk dari atas. Jika dibiarkan, ia boleh melemahkan papan siling.",
    ],
    commonCauses: [
      "Kebocoran perlahan daripada bumbung, paip atau kelengkapan di atas.",
      "Kondensasi dan kelembapan di siling bilik air atau dapur.",
      "Kerosakan air lama yang tidak pernah dirawat sepenuhnya.",
      "Kulat yang tumbuh di kawasan lembap.",
      "Kesan asap atau minyak masakan pada siling dapur.",
      "Habuk dan usia yang mengubah warna siling.",
    ],
    warningSigns: [
      "Tompok kuning kecoklatan atau gelap yang membesar perlahan-lahan.",
      "Tompok menjadi lebih gelap selepas hujan lebat.",
      "Tompok disertai cat menggelembung atau bau lembap.",
      "Beberapa tompok muncul, atau tompok terasa lembut apabila disentuh.",
    ],
    solutions: [
      { title: "Kenal pasti jenis tompok", description: "Kami membezakan tanda air, kulat dan kotoran biasa." },
      { title: "Kesan dan hentikan kelembapan", description: "Punca air dikesan sebelum kerja kemasan dibuat." },
      { title: "Rawat dan tutup tompok", description: "Primer penghalang tompok digunakan supaya ia tidak menembusi cat." },
      { title: "Cat semula siling", description: "Kawasan dicat sehingga sekata dengan siling sedia ada." },
    ],
    whenToCall: [
      "Tompok kembali atau membesar walaupun sudah dicat.",
      "Tompok disertai kebocoran, bau atau kawasan lembut.",
      "Terdapat tompok di beberapa tempat pada siling.",
      "Anda tidak pasti apa yang menyebabkan perubahan warna itu.",
    ],
    relatedServiceNote:
      "Kerja ini dikendalikan oleh pasukan siling dan cat kami, dengan sokongan kerja kalis air jika perlu.",
    processTitle: "Cara Kami Merawat Tompok Siling",
    processIntro: "Tompok yang masih aktif akan menembusi cat baharu jika puncanya tidak dihentikan.",
    processSteps: [
      { title: "Nilai tompok", description: "Kami menyemak sama ada tompok masih aktif atau sudah kering." },
      { title: "Kesan punca kelembapan", description: "Ruang di atas siling diperiksa untuk mencari sumber air." },
      { title: "Rawat dan tutup", description: "Kawasan dibersihkan dan primer penghalang tompok disapu." },
      { title: "Cat semula kawasan", description: "Cat akhir disapu sehingga warna sekata." },
    ],
    faqs: [
      { question: "Boleh saya cat sahaja di atas tompok siling?", answer: "Jika tompok masih aktif, ia akan menembusi cat baharu. Punca perlu dihentikan dan primer khas digunakan." },
      { question: "Kenapa tompok coklat asyik kembali?", answer: "Kerana air masih masuk. Tompok hanya berhenti selepas kebocoran dibaiki." },
      { question: "Adakah semua tompok siling bermakna kerosakan air?", answer: "Tidak semua. Ada tompok akibat kulat, asap dapur atau habuk, tetapi tanda air adalah yang paling biasa." },
      { question: "Bagaimana saya tahu tompok itu masih aktif?", answer: "Jika ia membesar atau menjadi lebih gelap selepas hujan, atau terasa lembap, ia masih aktif." },
    ],
  },
  "old-plaster-ceiling": {
    ...base,
    name: "Siling Plaster Lama",
    title: "Renovix Home Services | Siling Plaster Lama di KL & Selangor",
    metaDescription:
      "Siling plaster lama dibaiki atau diganti di Kuala Lumpur & Selangor dengan sistem siling moden yang lebih selamat. Punca dan penyelesaian.",
    h1: "Siling Plaster Lama",
    subtitle:
      "Siling plaster lama retak, melendut dan hilang kekuatan dengan usia. Renovix membaiki atau menggantikannya dengan siling moden yang selamat.",
    whatItMeans: [
      "Siling plaster lama ialah siling tradisional berkemasan plaster, biasa ditemui di rumah teres lama dan bangunan era terdahulu. Dengan usia, plaster menjadi rapuh, berdebu dan boleh hilang cengkaman pada rangka di sebaliknya.",
      "Siling jenis ini juga lebih sukar diubah suai apabila anda mahu menambah lampu tersembunyi atau siling palsu moden.",
    ],
    commonCauses: [
      "Usia, dengan plaster dan rangka yang merosot selepas bertahun-tahun.",
      "Sistem siling lama yang sudah hilang ikatan dengan rangka.",
      "Kelembapan dan air yang melemahkan plaster.",
      "Pergerakan bangunan yang membuka retak pada plaster.",
      "Berat plaster yang tidak disokong dengan baik pada rentang panjang.",
      "Kaedah pembinaan lama yang tidak lagi digunakan hari ini.",
    ],
    warningSigns: [
      "Permukaan plaster yang berdebu, retak atau mengelupas.",
      "Retak yang merentasi siling dan semakin melebar.",
      "Siling melendut atau bahagian yang terasa longgar.",
      "Serbuk atau serpihan plaster gugur ke lantai.",
    ],
    solutions: [
      { title: "Nilai keadaan siling", description: "Kami menyemak kekuatan plaster dan rangka di atasnya." },
      { title: "Tampal semula atau ganti", description: "Bergantung pada keadaan, siling ditampal atau diganti sepenuhnya." },
      { title: "Pasang siling moden", description: "Siling gypsum baharu dipasang dengan rangka yang betul." },
      { title: "Kemas dan cat", description: "Permukaan diratakan dan dicat untuk kemasan bersih." },
    ],
    whenToCall: [
      "Plaster siling retak, berdebu atau mengelupas.",
      "Sebahagian siling melendut atau terasa longgar.",
      "Anda menggantikan siling sebagai sebahagian daripada renovasi.",
      "Anda mahu menambah lampu tersembunyi pada siling lama.",
    ],
    relatedServiceNote:
      "Penggantian siling dikendalikan oleh pasukan siling kami dan diselaraskan dengan kerja elektrik serta cat.",
    processTitle: "Cara Kami Menggantikan Siling Plaster Lama",
    processIntro: "Kami merancang urutan kerja supaya rumah kekal boleh didiami sepanjang projek.",
    processSteps: [
      { title: "Nilai dan rancang", description: "Kami menyemak keadaan siling dan mencadangkan skop kerja." },
      { title: "Sediakan ruang", description: "Perabot dilindungi dan kawasan kerja ditutup." },
      { title: "Pasang siling baharu", description: "Rangka dan papan baharu dipasang mengikut aras yang betul." },
      { title: "Kemas dan cat", description: "Sambungan ditampal, dicat dan tapak dibersihkan." },
    ],
    faqs: [
      { question: "Patutkah saya baiki atau ganti siling plaster lama?", answer: "Jika kerosakan setempat dan plaster masih kukuh, pembaikan memadai. Jika ia rapuh atau melendut, penggantian lebih selamat." },
      { question: "Kenapa siling plaster lama diganti?", answer: "Kerana ia lebih berat, lebih mudah retak, dan lebih sukar diubah suai untuk lampu dan pendawaian moden." },
      { question: "Boleh saya tambah lampu tersembunyi pada siling lama?", answer: "Kadangkala boleh, tetapi selalunya lebih mudah dan kemas dengan memasang siling gypsum baharu." },
      { question: "Berapa lama kerja penggantian siling mengganggu rumah?", answer: "Ia berhabuk dan bising, jadi kami bekerja mengikut bilik supaya bahagian lain rumah kekal boleh digunakan." },
    ],
  },
};
