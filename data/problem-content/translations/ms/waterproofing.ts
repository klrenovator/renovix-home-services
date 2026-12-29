import type { ProblemPropertyType } from "../../types";
import type { ProblemTranslations } from "../types";

const propertyTypes: ProblemPropertyType[] = [
  { label: "Rumah Teres", note: "Bumbung, bilik air tingkat atas dan dinding luar yang terdedah kepada hujan." },
  { label: "Kondominium", note: "Bilik air, balkoni dan dinding kongsi antara unit." },
  { label: "Pangsapuri", note: "Kerja kalis air setempat di bilik air dan kawasan basah." },
  { label: "Semi-D & Banglo", note: "Bumbung rata, balkoni dan dinding luar yang lebih luas." },
  { label: "Pejabat & Kedai", note: "Tandas, bumbung dan dinding luar premis komersial." },
  { label: "Projek Renovasi", note: "Lapisan kalis air dipasang sebelum jubin dan kemasan akhir." },
];

const areasNote =
  "Kerja kalis air dan pembaikan bocor tersedia di seluruh Kuala Lumpur, Selangor dan Lembah Klang.";

const propertyTypesIntro =
  "Punca kebocoran berbeza mengikut jenis bangunan, jadi pemeriksaan dibuat sebelum sebarang kerja.";

const base = { propertyTypes, areasNote, propertyTypesIntro };

export const translations: ProblemTranslations = {
  "roof-leakage": {
    ...base,
    name: "Bumbung Bocor",
    title: "Renovix Home Services | Bumbung Bocor di KL & Selangor",
    metaDescription:
      "Bumbung bocor dikesan dan dibaiki di Kuala Lumpur & Selangor dengan kerja kalis air yang betul. Punca, tanda amaran dan penyelesaian.",
    h1: "Bumbung Bocor",
    subtitle:
      "Bumbung bocor merebak secepat hujan turun. Renovix mencari titik masuk air, membuat kalis air dan menghentikan kebocoran di puncanya.",
    whatItMeans: [
      "Bumbung bocor bermaksud air hujan menemui laluan masuk melalui penutup bumbung, sambungan atau lapisan kalis air yang sudah gagal.",
      "Titik masuk air jarang berada tepat di atas tompok pada siling. Air boleh bergerak di sepanjang rasuk sebelum menitis, jadi pemeriksaan perlu dibuat dengan teliti.",
    ],
    commonCauses: [
      "Genting yang retak, beranjak atau pecah.",
      "Membran kalis air pada bumbung rata yang sudah tamat jangka hayat.",
      "Longkang bumbung dan paip turun yang tersumbat.",
      "Flashing yang terangkat di pertemuan bumbung dengan dinding.",
      "Lubang atau sambungan yang gagal pada bumbung logam.",
      "Usia dan cuaca yang merosakkan lapisan pelindung bumbung.",
    ],
    warningSigns: [
      "Tompok air atau kawasan lembap pada siling di bawah bumbung.",
      "Titisan air semasa atau selepas hujan lebat.",
      "Bau hapak atau kulat di ruang atas.",
      "Cat siling menggelembung atau bahagian siling mula melendut.",
    ],
    solutions: [
      { title: "Kesan punca kebocoran", description: "Kami memeriksa bumbung untuk mencari titik masuk sebenar." },
      { title: "Baiki penutup bumbung", description: "Genting, flashing atau panel yang rosak dibaiki atau diganti." },
      { title: "Sapu lapisan kalis air", description: "Kawasan yang terdedah dirawat dengan sistem kalis air yang sesuai." },
      { title: "Baiki kerosakan dalaman", description: "Siling dan dinding yang terjejas dikemas semula selepas bocor berhenti." },
    ],
    whenToCall: [
      "Air menitis dari siling setiap kali hujan lebat.",
      "Tompok pada siling semakin membesar.",
      "Kebocoran kembali walaupun sudah dibaiki sebelum ini.",
      "Bumbung sudah lama dan belum pernah dirawat kalis air.",
    ],
    relatedServiceNote:
      "Kerja ini dikendalikan oleh pasukan kalis air kami, dengan pembaikan siling selepas kebocoran dihentikan.",
    processTitle: "Cara Kami Membaiki Bumbung Bocor",
    processIntro: "Kami merawat punca dahulu, bukan hanya menutup tompok pada siling.",
    processSteps: [
      { title: "Periksa bumbung", description: "Kami menyemak genting, flashing dan longkang bumbung." },
      { title: "Baiki punca", description: "Bahagian yang rosak dibaiki atau diganti." },
      { title: "Uji untuk kebocoran lain", description: "Kawasan diuji semula untuk memastikan tiada titik lain." },
      { title: "Baiki bahagian dalam", description: "Siling dikemas dan dicat semula." },
    ],
    faqs: [
      { question: "Kenapa bocor hanya semasa hujan lebat?", answer: "Sesetengah kebocoran hanya terbuka apabila jumlah air tinggi atau angin menolak air ke arah sambungan tertentu." },
      { question: "Perlukah seluruh bumbung dikalis air?", answer: "Tidak semestinya. Jika kerosakan setempat, rawatan boleh difokuskan pada kawasan berkenaan." },
      { question: "Boleh siling dibaiki dahulu?", answer: "Tidak digalakkan. Selagi air masih masuk, siling baharu akan rosak semula." },
      { question: "Berapa lama lapisan kalis air bertahan?", answer: "Ia bergantung pada sistem yang digunakan dan pendedahan cuaca. Kami akan menerangkan jangkaan sebelum kerja bermula." },
    ],
  },
  "bathroom-leakage": {
    ...base,
    name: "Bilik Air Bocor",
    title: "Renovix Home Services | Bilik Air Bocor di KL & Selangor",
    metaDescription:
      "Tanda kebocoran bilik air di Kuala Lumpur & Selangor: fahami kemungkinan punca dan perkara yang perlu dibincangkan sebelum pembaikan.",
    h1: "Bilik Air Bocor",
    subtitle:
      "Kelembapan berhampiran bilik air mungkin mempunyai beberapa punca. Dapatkan penilaian sebelum memilih pembaikan; jauhi siling rosak dan air berhampiran peralatan elektrik.",
    whatItMeans: [
      "Kelembapan berhampiran bilik air boleh berkaitan dengan paip, saliran, kalis air atau kemasan yang rosak. Tanda yang kelihatan sahaja tidak memastikan puncanya.",
      "Tanda pertama selalunya muncul di siling atau dinding bilik di bawah, bukan di dalam bilik air itu sendiri.",
    ],
    commonCauses: [
      "Lapisan kalis air di bawah jubin yang gagal atau tidak pernah dipasang.",
      "Air meresap melalui grout yang retak atau hilang.",
      "Jubin berongga atau retak yang memberi laluan kepada air.",
      "Kebocoran daripada paip, perangkap atau sambungan tandas.",
      "Kalis air yang hanya menutup lantai tanpa dinding basah.",
      "Kawasan pancuran yang tidak pernah dikalis air dengan betul.",
    ],
    warningSigns: [
      "Tompok atau kawasan lembap pada siling di bawah bilik air.",
      "Bau hapak, kulat atau cat mengelupas pada dinding berdekatan.",
      "Air bertakung di lantai atau aliran yang perlahan.",
      "Jubin berbunyi kosong atau terangkat di kawasan basah.",
    ],
    solutions: [
      { title: "Kesan kebocoran", description: "Kami menentukan sama ada ia paip atau kalis air yang gagal." },
      { title: "Kalis air semula kawasan basah", description: "Jika penilaian menunjukkan sistem kalis air perlu diperbaharui, sahkan bahan, persediaan dan sebarang ujian dalam skop." },
      { title: "Baiki jubin dan grout", description: "Jubin dipasang semula dan grout dibaharui." },
      { title: "Baiki punca paip", description: "Jika kebocoran datang daripada paip, ia dibaiki dahulu." },
    ],
    whenToCall: [
      "Terdapat tompok pada siling di bawah bilik air.",
      "Dinding berhampiran bilik air sentiasa lembap.",
      "Jubin bilik air berbunyi kosong atau terangkat.",
      "Kebocoran kembali selepas pembaikan sebelum ini.",
    ],
    relatedServiceNote:
      "Kerja ini dikendalikan oleh pasukan kalis air kami bersama kerja jubin dan paip apabila perlu.",
    processTitle: "Cara Kami Membaiki Bilik Air Bocor",
    processIntro: "Kaedah bergantung pada punca dan keadaan tapak. Langkah berikut boleh dibincangkan selepas penilaian.",
    processSteps: [
      { title: "Kesan kebocoran", description: "Kami memeriksa paip, grout dan kawasan basah." },
      { title: "Baiki punca", description: "Bincangkan punca yang dikenal pasti dan pembaikan yang sesuai, termasuk kerja paip jika perlu." },
      { title: "Kalis air semula", description: "Jika sistem kalis air diperlukan, persetujui bahan, pemeriksaan dan sebarang ujian sebelum kerja bermula." },
      { title: "Pasang jubin dan kemas", description: "Jika kemasan dibuka, bincangkan pemulihan serta pemeriksaan atau ujian sebelum kerja ditutup." },
    ],
    faqs: [
      { question: "Perlukah semua jubin dibuka untuk kerja kalis air?", answer: "Bergantung pada punca. Kadangkala hanya kawasan basah perlu dibuka, tetapi kalis air penuh memerlukan jubin dibuka." },
      { question: "Bolehkah grout sahaja menghentikan kebocoran?", answer: "Grout membantu, tetapi ia bukan lapisan kalis air. Jika membran gagal, grout baharu tidak akan menyelesaikannya." },
      { question: "Berapa lama bilik air tidak boleh digunakan?", answer: "Ia bergantung pada skop kerja dan masa pengeringan membran. Kami akan menerangkan jadual sebelum bermula." },
      { question: "Bagaimana jika kebocoran datang dari unit atas?", answer: "Kami membantu mengenal pasti punca supaya perbincangan dengan pihak berkaitan menjadi lebih jelas." },
    ],
  },
  "balcony-leakage": {
    ...base,
    name: "Balkoni Bocor",
    title: "Renovix Home Services | Balkoni Bocor di KL & Selangor",
    metaDescription:
      "Balkoni bocor dikalis air semula di Kuala Lumpur & Selangor untuk melindungi ruang di bawahnya. Punca, tanda dan penyelesaian.",
    h1: "Balkoni Bocor",
    subtitle:
      "Tompok atau kelembapan berhampiran balkoni boleh mempunyai beberapa punca. Pemeriksaan dapat membantu mengenal pasti punca sebelum pembaikan dipilih.",
    whatItMeans: [
      "Kelembapan di bawah atau berhampiran balkoni mungkin berkaitan dengan lantai, tepi balkoni, dinding bersebelahan, paip atau punca lain. Tanda yang kelihatan sahaja tidak memastikan puncanya.",
      "Kerana balkoni terdedah kepada panas dan hujan sepanjang tahun, lapisan kalis air dan pengedap di tepinya merosot lebih cepat daripada kawasan dalaman.",
    ],
    commonCauses: [
      "Membran kalis air lantai balkoni yang sudah gagal.",
      "Jubin retak atau berongga yang membenarkan air ke slab.",
      "Retak pada tepi balkoni, skirting atau parapet.",
      "Longkang lantai tersumbat menyebabkan air bertakung.",
      "Pendedahan matahari dan pergerakan haba yang merosakkan pengedap.",
      "Kerja jubin atau kalis air asal yang tidak sempurna.",
    ],
    warningSigns: [
      "Tompok pada siling atau dinding di bawah balkoni.",
      "Air bertakung di lantai balkoni selepas hujan.",
      "Jubin balkoni berongga, longgar atau retak.",
      "Bau lembap atau kulat di bilik bawah.",
    ],
    solutions: [
      { title: "Kesan kebocoran", description: "Kami memeriksa lantai, tepi dan longkang balkoni." },
      { title: "Kalis air semula balkoni", description: "Jika pemeriksaan menunjukkan pembaharuan kalis air diperlukan, kaedah dan skop bergantung pada keadaan tapak." },
      { title: "Baiki jubin dan pengedap", description: "Jubin yang rosak diganti dan sambungan dikedap semula." },
      { title: "Baiki longkang", description: "Longkang lantai dibersihkan atau dibaiki supaya air mengalir keluar." },
    ],
    whenToCall: [
      "Terdapat tompok pada siling di bawah balkoni.",
      "Air bertakung di balkoni selepas hujan.",
      "Jubin balkoni retak atau berbunyi kosong.",
      "Balkoni belum pernah dikalis air semula sejak dibina.",
    ],
    relatedServiceNote:
      "Kerja ini dikendalikan oleh pasukan kalis air kami bersama kerja jubin untuk kemasan akhir.",
    processTitle: "Cara Kami Membaiki Balkoni Bocor",
    processIntro: "Cerun dan tepi adalah bahagian yang paling kerap gagal pada balkoni.",
    processSteps: [
      { title: "Periksa balkoni", description: "Kami menyemak jubin, tepi dan aliran air." },
      { title: "Baiki permukaan", description: "Jubin rosak dibuka dan permukaan disediakan." },
      { title: "Sapu kalis air", description: "Jika diperlukan mengikut skop, sistem kalis air dipasang mengikut spesifikasi produk." },
      { title: "Kedap dan kemas", description: "Jubin dipasang semula dan sambungan dikedap." },
    ],
    faqs: [
      { question: "Perlukah jubin balkoni dibuka?", answer: "Tidak semestinya. Keperluan membuka jubin bergantung pada punca, keadaan dan skop pembaikan selepas pemeriksaan." },
      { question: "Kenapa balkoni bocor walaupun baharu?", answer: "Selalunya kerana cerun tidak betul, longkang tersumbat, atau kalis air asal tidak menutup bahagian tepi." },
      { question: "Bolehkah balkoni digunakan semasa kerja?", answer: "Tidak semasa membran mengering. Kami akan memberitahu tempoh yang diperlukan." },
      { question: "Adakah lapisan kalis air perlu diperbaharui?", answer: "Ya, ia terdedah kepada cuaca dan perlu diperiksa secara berkala." },
    ],
  },
  "wall-seepage": {
    ...base,
    name: "Resapan Air Dinding",
    title: "Renovix Home Services | Resapan Air Dinding di KL & Selangor",
    metaDescription:
      "Resapan air pada dinding dirawat di Kuala Lumpur & Selangor dengan mengenal pasti arah masuk air. Punca, tanda dan penyelesaian.",
    h1: "Resapan Air Dinding",
    subtitle:
      "Tompok lembap boleh mempunyai beberapa punca. Nilai kemungkinan sumber kelembapan dan akses sebelum memilih pembaikan; tiada rawatan menjamin dinding kering secara kekal.",
    whatItMeans: [
      "Tompok lembap, cat menggelembung atau kulat mungkin berkaitan air masuk ke dinding, kebocoran paip, pemeluwapan atau punca lain. Tanda yang kelihatan sahaja tidak menentukan punca.",
      "Salutan atau cat baharu boleh menyembunyikan tanda tanpa menangani sumber kelembapan. Penemuan mungkin memerlukan siasatan lanjut atau pandangan pakar sebelum rawatan dan pemulihan permukaan ditetapkan.",
    ],
    commonCauses: [
      "Hujan yang menampar dinding luar dan meresap melalui kerja bata.",
      "Retak atau sambungan yang gagal pada dinding.",
      "Air daripada kawasan basah di sebalik dinding kongsi.",
      "Kelembapan naik dari tanah pada dinding tanpa lapisan penghalang.",
      "Saliran yang lemah menyebabkan tapak dinding sentiasa basah.",
      "Tekanan air dari luar yang menolak kelembapan masuk.",
    ],
    warningSigns: [
      "Kawasan lembap atau cat menggelembung pada dinding dalaman.",
      "Kulat atau bau hapak pada permukaan dinding.",
      "Tompok yang merebak atau menjadi lebih gelap selepas hujan.",
      "Kelembapan muncul berhampiran dinding luar atau dinding kongsi.",
    ],
    solutions: [
      { title: "Nilai kemungkinan sumber kelembapan", description: "Nilai tanda dan kemungkinan punca dalam kawasan yang selamat dan dibenarkan; siasatan lanjut mungkin diperlukan." },
      { title: "Baiki punca", description: "Bincangkan dapatan, akses, pakar yang diperlukan dan skop pembaikan sebelum kerja dipersetujui." },
      { title: "Pertimbangkan rawatan yang sesuai", description: "Membran, bahan kedap atau rawatan lain tidak sesuai untuk semua punca. Tentukan sistem selepas penilaian dan sahkan batasannya." },
      { title: "Bincangkan pemulihan permukaan", description: "Bincangkan keadaan pengeringan, kemasan yang sesuai serta sama ada kerja plaster dan cat termasuk dalam sebut harga bertulis." },
    ],
    whenToCall: [
      "Dinding dalaman kekal lembap selepas hujan.",
      "Cat mengelupas berulang kali di tempat yang sama.",
      "Kulat kembali walaupun sudah dibersihkan.",
      "Anda tidak pasti dari mana air itu datang.",
    ],
    relatedServiceNote:
      "Kelembapan mungkin memerlukan penilaian kalis air, paip, pengudaraan atau pakar lain. Sahkan tanggungjawab, kebenaran, kerja berasingan dan kos secara bertulis.",
    processTitle: "Cara Kami Merawat Resapan Air Dinding",
    processIntro: "Pendekatan bergantung pada sumber kelembapan, akses dan keadaan dinding. Sahkan skop dan batasannya sebelum kerja bermula.",
    processSteps: [
      { title: "Nilai dinding", description: "Periksa kawasan yang kelihatan dengan akses selamat dan dibenarkan; keadaan tersembunyi mungkin memerlukan siasatan lanjut." },
      { title: "Baiki punca", description: "Bincangkan dapatan dan sama ada tukang paip, kontraktor saliran atau profesional lain diperlukan." },
      { title: "Pertimbangkan pilihan rawatan", description: "Jika sistem kalis air sesuai, sahkan skop, keperluan produk dan batasannya secara bertulis." },
      { title: "Bincangkan pemulihan permukaan", description: "Bincangkan pengeringan, susulan dan sama ada pembaikan dalaman atau cat termasuk dalam sebut harga." },
    ],
    faqs: [
      { question: "Bolehkah dinding dikalis air dari dalam?", answer: "Rawatan dalaman atau luaran bergantung pada punca, keadaan dinding dan akses. Salutan boleh menyembunyikan tanda tanpa menangani sumber; dapatkan penilaian sebelum memilih sistem." },
      { question: "Kenapa cat mengelupas berulang di tempat sama?", answer: "Cat mengelupas boleh mempunyai beberapa punca termasuk kelembapan atau keadaan permukaan. Dapatkan penilaian sebelum memilih kerja pemulihan." },
      { question: "Adakah resapan sama dengan kelembapan naik?", answer: "Kelembapan naik dan resapan ialah kemungkinan yang berbeza, tetapi lokasi tompok sahaja tidak mengesahkan puncanya. Dapatkan penilaian yang sesuai." },
      { question: "Berapa lama dinding perlu kering?", answer: "Tempoh bergantung pada punca, bahan, keadaan tapak dan pengudaraan. Bincangkan pemeriksaan kelembapan dan syarat produk sebelum mengecat; tiada tempoh sejagat." },
    ],
  },
  "damp-walls": {
    ...base,
    name: "Dinding Lembap",
    title: "Renovix Home Services | Dinding Lembap di KL & Selangor",
    metaDescription:
      "Dinding lembap dirawat di Kuala Lumpur & Selangor dengan mengenal pasti jenis kelembapan dan puncanya. Punca, tanda dan penyelesaian.",
    h1: "Dinding Lembap",
    subtitle:
      "Dinding lembap boleh mempunyai beberapa punca. Nilai kemungkinan sumber kelembapan sebelum memilih rawatan; tiada kaedah menjamin dinding kering secara kekal.",
    whatItMeans: [
      "Tompok gelap, kulat atau cat mengelupas mungkin berkaitan dengan kelembapan. Kemungkinan punca termasuk pemeluwapan, air hujan, kebocoran paip atau kelembapan tanah; rupa atau lokasi sahaja tidak menentukan sumber.",
      "Profesional boleh menilai kawasan yang boleh diakses dan menasihatkan jika siasatan lanjut atau pakar lain diperlukan. Salutan dan cat boleh menyembunyikan tanda tanpa menangani punca dan tidak sesuai untuk setiap keadaan.",
    ],
    commonCauses: [
      "Kondensasi akibat kelembapan tinggi dan pengudaraan lemah.",
      "Air bergerak masuk melalui dinding luar atau dinding kongsi.",
      "Kelembapan naik pada tapak dinding tanpa lapisan penghalang.",
      "Kebocoran daripada paip, bumbung atau kelengkapan berdekatan.",
      "Saliran lemah yang membiarkan air bertakung pada tapak dinding.",
      "Dinding yang tidak pernah dikedap atau dikalis air dengan betul.",
    ],
    warningSigns: [
      "Tompok gelap atau berubah warna pada dinding; jangan sentuh peralatan elektrik yang basah atau rosak.",
      "Kulat atau bau hapak pada permukaan dinding.",
      "Cat mengelupas atau bernoda pada tompok yang sama.",
      "Kelembapan berhampiran tapak dinding atau kawasan basah.",
    ],
    solutions: [
      { title: "Kenal pasti jenis kelembapan", description: "Nilai tanda dan kemungkinan punca dalam kawasan yang selamat dan dibenarkan; keadaan tersembunyi mungkin memerlukan siasatan lanjut." },
      { title: "Hentikan sumber kelembapan", description: "Bincangkan dapatan dan sama ada kerja paip, pengudaraan, saliran atau pakar lain diperlukan." },
      { title: "Pertimbangkan pilihan rawatan", description: "Rawatan sesuai bergantung pada dapatan dan keadaan tapak. Bincangkan sistem dan batasannya; kalis air bukan penyelesaian sejagat." },
      { title: "Bincangkan pemulihan permukaan", description: "Bincangkan keadaan pengeringan, kemasan yang sesuai serta sama ada kerja plaster dan cat termasuk dalam sebut harga bertulis." },
    ],
    whenToCall: [
      "Dinding kekal lembap walaupun cuaca kering.",
      "Kulat kembali berulang kali di kawasan yang sama.",
      "Cat mengelupas atau plaster reput.",
      "Anda tidak pasti sama ada ia kondensasi atau kebocoran.",
    ],
    relatedServiceNote:
      "Kelembapan mungkin memerlukan penilaian kalis air, paip, pengudaraan atau pakar lain. Sahkan tanggungjawab, kebenaran, kerja berasingan dan kos secara bertulis.",
    processTitle: "Cara Kami Merawat Dinding Lembap",
    processIntro: "Pendekatan bergantung pada sumber kelembapan, akses dan keadaan dinding. Sahkan skop, batasan dan susulan sebelum kerja bermula.",
    processSteps: [
      { title: "Nilai kelembapan", description: "Periksa kawasan yang kelihatan dengan akses selamat dan dibenarkan; siasatan lanjut mungkin diperlukan." },
      { title: "Baiki punca", description: "Bincangkan dapatan, pakar dan kebenaran yang diperlukan serta skop pembaikan sebelum kerja dipersetujui." },
      { title: "Pertimbangkan pilihan rawatan", description: "Jika rawatan sesuai, sahkan skop, keperluan produk dan batasannya secara bertulis." },
      { title: "Bincangkan pemulihan permukaan", description: "Bincangkan pengeringan, susulan dan sama ada kerja kemasan atau cat termasuk dalam sebut harga." },
    ],
    faqs: [
      { question: "Bagaimana membezakan kondensasi dan resapan?", answer: "Perubahan mengikut cuaca atau masa boleh dilaporkan, tetapi tidak menentukan punca dengan sendirinya. Dapatkan penilaian kemungkinan pemeluwapan, kebocoran dan sumber lain." },
      { question: "Bolehkah cat khas menyelesaikan dinding lembap?", answer: "Cat boleh menyembunyikan tanda tanpa menangani sumber kelembapan. Bincangkan punca, keadaan permukaan dan keperluan produk sebelum mengecat." },
      { question: "Adakah pengudaraan yang lebih baik memadai?", answer: "Pengudaraan boleh membantu jika pemeluwapan disahkan, tetapi kelembapan mungkin mempunyai punca lain. Dapatkan penilaian sebelum memilih rawatan." },
      { question: "Berapa lama dinding mengambil masa untuk kering?", answer: "Tempoh bergantung pada punca, bahan, keadaan tapak dan pengudaraan. Bincangkan pemeriksaan kelembapan dan syarat produk sebelum kemasan; tiada tempoh sejagat." },
      { question: "Bolehkah dinding lembap dibaiki secara kekal?", answer: "Tiada hasil kekal yang boleh dijamin. Siasat punca dan bincangkan rawatan yang sesuai, batasan dan susulan dengan profesional berkelayakan." },
    ],
  },
  "water-stains": {
    ...base,
    name: "Tompok Air",
    title: "Renovix Home Services | Tompok Air di KL & Selangor",
    metaDescription:
      "Tompok air pada dinding dan siling dijejaki serta dirawat di Kuala Lumpur & Selangor. Punca, tanda amaran dan penyelesaian.",
    h1: "Tompok Air",
    subtitle:
      "Tompok boleh mempunyai beberapa punca dan mungkin perlu disiasat sebelum kerja kemasan. Jauhi siling melendut dan air berhampiran peralatan elektrik; dapatkan bantuan profesional, atau hubungi perkhidmatan kecemasan jika ada bahaya segera.",
    whatItMeans: [
      "Perubahan warna pada dinding atau siling mungkin berkaitan kelembapan dahulu atau sekarang, tetapi rupa sahaja tidak menentukan sumber atau sama ada kelembapan masih berlaku.",
      "Kemungkinan sumber termasuk kebocoran bumbung atau paip, air hujan dan pemeluwapan. Cat mungkin menyembunyikan tanda tanpa menangani puncanya. Akses selamat, siasatan lanjut dan pandangan pakar mungkin diperlukan sebelum memilih pembaikan.",
    ],
    commonCauses: [
      "Kebocoran perlahan daripada bumbung, paip atau kelengkapan di atas.",
      "Resapan melalui dinding luar atau dinding kongsi selepas hujan.",
      "Kondensasi dan kelembapan yang berkumpul di satu kawasan.",
      "Lapisan kalis air yang gagal.",
      "Tompok lama yang hanya dicat tanpa dirawat.",
      "Kebocoran daripada bilik air atau kawasan basah di sebelah.",
    ],
    warningSigns: [
      "Tanda kuning kecoklatan atau gelap yang semakin membesar.",
      "Tompok menjadi lebih gelap selepas hujan.",
      "Tompok disertai cat menggelembung atau permukaan lembut.",
      "Beberapa tompok muncul pada dinding atau siling.",
    ],
    solutions: [
      { title: "Nilai kemungkinan sumber kelembapan", description: "Nilai tanda dan kemungkinan punca dalam kawasan yang selamat dan dibenarkan; siasatan lanjut mungkin diperlukan." },
      { title: "Bincangkan dapatan", description: "Bincangkan dapatan, akses selamat, kebenaran, pakar yang diperlukan dan skop sebelum kerja dipersetujui." },
      { title: "Pertimbangkan pilihan rawatan", description: "Primer penghalang tompok mungkin sesuai dalam sesetengah keadaan; bincangkan penyediaan permukaan, syarat produk dan batasannya selepas penilaian." },
      { title: "Cat semula kawasan", description: "Bincangkan pengeringan, padanan warna, batasan kemasan dan sama ada cat semula termasuk dalam sebut harga bertulis." },
    ],
    whenToCall: [
      "Tompok kembali selepas dicat.",
      "Tompok membesar atau menjadi lebih gelap selepas hujan.",
      "Terdapat beberapa tompok pada dinding atau siling.",
      "Anda tidak pasti dari mana air itu datang.",
    ],
    relatedServiceNote:
      "Tompok mungkin memerlukan penilaian bumbung, paip, kalis air, pengudaraan atau pakar lain. Sahkan tanggungjawab, kebenaran, kerja berasingan dan kos secara bertulis.",
    processTitle: "Cara Kami Merawat Tompok Air",
    processIntro: "Pendekatan bergantung pada punca, akses dan keadaan permukaan. Sahkan skop, batasan dan susulan sebelum kerja bermula.",
    processSteps: [
      { title: "Nilai tompok", description: "Periksa kawasan yang kelihatan dengan akses selamat dan dibenarkan; keadaan tersembunyi mungkin memerlukan siasatan lanjut." },
      { title: "Hentikan sumber", description: "Bincangkan dapatan dan sama ada kerja bumbung, paip atau pakar lain diperlukan." },
      { title: "Rawat dan tutup", description: "Jika rawatan sesuai, sahkan skop, keperluan produk dan batasannya secara bertulis." },
      { title: "Cat semula permukaan", description: "Bincangkan pengeringan, susulan, padanan warna dan sama ada kerja cat termasuk dalam sebut harga." },
    ],
    faqs: [
      { question: "Boleh saya cat sahaja di atas tompok air?", answer: "Cat boleh menyembunyikan tanda tanpa menangani kelembapan. Bincangkan punca, keadaan pengeringan dan syarat produk sebelum pemulihan; tiada hasil berkekalan dijamin." },
      { question: "Bagaimana saya tahu tompok masih aktif?", answer: "Perubahan saiz atau warna boleh dilaporkan tetapi tidak mengesahkan kebocoran atau sumbernya. Jangan sentuh peralatan elektrik yang basah; dapatkan penilaian profesional." },
      { question: "Adakah tompok air sentiasa bermakna kebocoran?", answer: "Tidak semestinya. Tanda mungkin berkaitan kelembapan dahulu atau sekarang, pemeluwapan atau keadaan lain; rupa sahaja tidak mengesahkan kebocoran aktif." },
      { question: "Perlukah plaster diganti?", answer: "Plaster yang lembut atau rosak perlu dinilai sebelum kerja ditetapkan. Jika siling melendut, jauhi kawasan itu dan dapatkan bantuan profesional; jangan mengusiknya." },
    ],
  },
};
