import type { ProblemPropertyType } from "../../types";
import type { ProblemTranslations } from "../types";

const propertyTypes: ProblemPropertyType[] = [
  { label: "Kondominium", note: "Semak kebenaran pengurusan bangunan, akses dan peraturan kawasan basah." },
  { label: "Pangsapuri", note: "Sahkan akses, keperluan pengurusan serta sebarang had kerja atau bunyi." },
  { label: "Rumah Teres", note: "Bincangkan ruang terjejas, akses dan skop yang dicadangkan sebelum kerja." },
  { label: "Semi-D & Banglo", note: "Pendedahan luar, akses dan kawasan terjejas mungkin perlu dinilai." },
  { label: "Kedai & Pejabat", note: "Persetujui akses, waktu operasi, aturan keselamatan dan sekatan perniagaan." },
  { label: "Rumah Baharu", note: "Semak keperluan serahan, pemaju atau waranti sebelum mengatur kerja bebas." },
];

const areasNote =
  "Pertanyaan servis jubin di Kuala Lumpur dan Selangor dinilai mengikut kes; sahkan lokasi dan ketersediaan.";

const propertyTypesIntro =
  "Bincangkan akses selamat dan keperluan pengurusan bangunan; ketersediaan di Kuala Lumpur dan Selangor mengikut kes.";

const base = { propertyTypes, areasNote, propertyTypesIntro };

export const translations: ProblemTranslations = {
  "broken-tile-repair": {
    ...base,
    areasNote: "Pertanyaan servis jubin di Kuala Lumpur dan Selangor dinilai mengikut kes; sahkan lokasi dan ketersediaan.",
    propertyTypesIntro: "Bincangkan akses selamat dan keperluan pengurusan bangunan; ketersediaan di Kuala Lumpur dan Selangor mengikut kes.",
    name: "Pembaikan Jubin Pecah",
    title: "Renovix Home Services | Pembaikan Jubin Pecah di KL & Selangor",
    metaDescription:
      "Pembaikan jubin pecah dan terkopek di Kuala Lumpur dan Selangor: bincangkan pembuangan selamat, penggantian, padanan dan sebut harga bertulis.",
    h1: "Pembaikan Jubin Pecah",
    subtitle:
      "Jubin terkopek, pecah atau longgar boleh mempunyai beberapa punca. Nilai jubin dan kawasan sekeliling sebelum memilih pembaikan.",
    whatItMeans: ["Jubin boleh terkopek, retak atau pecah. Tahap dan lokasi menentukan perkara yang boleh dinilai dan pilihan yang sesuai.","Kerosakan boleh berpunca daripada hentakan, pergerakan, pemasangan atau faktor lain. Bunyi kosong sahaja tidak membuktikan kegagalan atau menentukan punca."],
    commonCauses: ["Hentakan, haus atau beban boleh menjejaskan jubin.","Pergerakan substrat atau lantai mungkin berkaitan.","Keadaan pemasangan atau keserasian produk mungkin perlu dinilai.","Suhu dan pendedahan boleh menyumbang bergantung pada tapak.","Kelembapan boleh mempunyai beberapa punca dan mungkin perlu disiasat.","Pergerakan atau kerosakan struktur yang disyaki memerlukan penilaian profesional serta kelulusan yang berkaitan."],
    warningSigns: ["Retak, kopekan atau bahan yang hilang.","Jubin atau sambungan yang longgar atau berubah.","Tepi tajam atau pergerakan apabila dipijak; jauhkan orang dari kawasan tidak selamat.","Lembapan, noda atau perubahan lain berhampiran."],
    solutions: [
      { title: "Nilai jubin", description: "Nilai kerosakan, substrat, kemungkinan punca dan akses selamat; siasatan lanjut mungkin diperlukan." },
      { title: "Bincangkan pembaikan atau penggantian", description: "Pembaikan setempat mungkin boleh dibuat selepas penilaian; sahkan pembuangan, perlindungan dan risiko kerosakan." },
      { title: "Pertimbangkan padanan", description: "Ketersediaan, warna, saiz dan kemasan jubin ganti berbeza; padanan tepat tidak dijamin." },
      { title: "Sahkan kerja berkaitan", description: "Bincangkan persediaan, sambungan, pelupusan, pengerasan dan penilaian kelembapan atau struktur dalam sebut harga." },
    ],
    whenToCall: ["Jubin retak, terkopek, longgar atau berubah.","Tepi tajam atau pergerakan menjadikan kawasan tidak selamat.","Jubin, sambungan atau substrat berhampiran berubah.","Kelembapan atau kerosakan struktur yang disyaki perlu dinilai."],
    relatedServiceNote:
      "Bincangkan pembaikan, penggantian dan kerja pakar sebagai kemungkinan skop berasingan; sahkan ketersediaan, bahan dan caj dalam sebut harga bertulis.",
    processTitle: "Menilai kerosakan jubin",
    processIntro:
      "Kerja bergantung pada penilaian dan bahan pilihan; persetujui skop dalam sebut harga bertulis.",
    processSteps: [
      { title: "Nilai dengan selamat", description: "Perhatikan jubin terjejas, kawasan sekeliling dan kemungkinan punca. Bunyi sahaja tidak membuktikan kegagalan." },
      { title: "Persetujui kerja", description: "Sahkan skop, akses selamat, pembuangan, perlindungan dan kemungkinan kerosakan pada kemasan bersebelahan." },
      { title: "Sahkan bahan", description: "Bincangkan bekalan ganti, keserasian, had padanan dan persediaan substrat." },
      { title: "Kemaskan dan susul", description: "Sahkan rawatan sambungan, pengerasan, pembersihan, pelupusan dan caj; hasil kekal tidak dijamin." },
    ],
    faqs: [
      { question: "Boleh jubin pecah dibaiki tanpa diganti?", answer: "Kopekan kecil mungkin sesuai untuk rawatan kosmetik, tetapi jubin dan substrat perlu dinilai. Bincangkan had dan kos." },
      { question: "Perlukah tukar seluruh lantai jika satu jubin pecah?", answer: "Penggantian setempat mungkin boleh dilakukan bergantung pada jubin, substrat dan akses selamat. Sahkan skop dan pembuangan secara bertulis." },
      { question: "Boleh padankan jubin lama atau yang sudah tidak dikeluarkan?", answer: "Padanan tepat mungkin tidak tersedia. Bincangkan bekalan ganti, perbezaan warna atau saiz, alternatif dan caj dalam sebut harga." },
      { question: "Berapa lama masa untuk mengganti jubin pecah?", answer: "Tempoh bergantung pada akses, persediaan, bahan dan pengerasan produk. Minta jadual khusus projek sebelum kerja." },
      { question: "Kenapa jubin saya pecah walaupun tiada apa-apa terhempas?", answer: "Kerosakan boleh mempunyai beberapa punca termasuk hentakan, pergerakan dan pemasangan. Aturkan penilaian; bunyi kosong sahaja tidak menentukan punca." },
    ],
  },
  "cracked-tile-repair": {
    ...base,
    areasNote: "Pertanyaan servis jubin di Kuala Lumpur dan Selangor dinilai mengikut kes; sahkan lokasi dan ketersediaan.",
    propertyTypesIntro: "Bincangkan akses selamat dan keperluan pengurusan bangunan; ketersediaan di Kuala Lumpur dan Selangor mengikut kes.",
    name: "Pembaikan Jubin Retak",
    title: "Renovix Home Services | Pembaikan Jubin Retak di KL & Selangor",
    metaDescription:
      "Penilaian jubin retak di Kuala Lumpur dan Selangor: bincangkan kemungkinan pergerakan, keadaan substrat dan pilihan pembaikan.",
    h1: "Pembaikan Jubin Retak",
    subtitle:
      "Jubin retak boleh mempunyai beberapa punca. Nilai jubin, substrat dan kemungkinan pergerakan sebelum memilih kerja.",
    whatItMeans: ["Retak mungkin pada permukaan atau melibatkan bahagian jubin yang lebih dalam. Rupa sahaja tidak menentukan punca atau keadaan di bawahnya.","Kerosakan mungkin melibatkan hentakan, pergerakan, pemasangan atau kelembapan. Kerosakan struktur yang disyaki memerlukan penilaian profesional serta kelulusan berkaitan."],
    commonCauses: ["Beban titik, hentakan atau tekanan lain mungkin berkaitan.","Retak merentasi jubin mungkin berkaitan pergerakan, tetapi perlu dinilai.","Keadaan substrat dan butiran pemasangan mungkin perlu disiasat.","Suhu dan pendedahan boleh menyumbang bergantung pada tapak.","Kelembapan boleh mempunyai beberapa punca dan mungkin perlu disiasat.","Pergerakan atau kerosakan struktur yang disyaki memerlukan penilaian profesional serta kelulusan yang berkaitan."],
    warningSigns: ["Retak halus atau lebar yang kelihatan pada jubin.","Retak merentasi jubin bersebelahan atau sambungan berubah.","Jubin longgar atau tepi tajam; jauhi kawasan tidak selamat.","Lembapan, noda atau perubahan substrat berhampiran."],
    solutions: [
      { title: "Siasat retakan", description: "Bincangkan corak, keadaan tapak dan kemungkinan punca; siasatan lanjut mungkin diperlukan." },
      { title: "Pertimbangkan rawatan permukaan", description: "Rawatan kosmetik mungkin sesuai selepas penilaian; bincangkan rupa dan hadnya." },
      { title: "Pertimbangkan penggantian", description: "Jika dicadangkan, sahkan pembuangan, padanan, persediaan substrat dan risiko kerosakan." },
      { title: "Rujuk kebimbangan struktur", description: "Pergerakan atau kerosakan struktur yang disyaki memerlukan penilaian profesional dan kelulusan sesuai." },
    ],
    whenToCall: ["Jubin retak, terkopek, longgar atau berubah.","Tepi tajam atau pergerakan menjadikan kawasan tidak selamat.","Jubin, sambungan atau substrat berhampiran berubah.","Kelembapan atau kerosakan struktur yang disyaki perlu dinilai."],
    relatedServiceNote:
      "Bincangkan pembaikan, penggantian dan kerja pakar sebagai kemungkinan skop berasingan; sahkan ketersediaan, bahan dan caj dalam sebut harga bertulis.",
    processTitle: "Menilai kerosakan jubin",
    processIntro:
      "Kerja bergantung pada penilaian dan bahan pilihan; persetujui skop dalam sebut harga bertulis.",
    processSteps: [
      { title: "Perhatikan corak", description: "Nilai jubin, sambungan bersebelahan dan perubahan tanpa menganggap punca daripada bunyi atau rupa." },
      { title: "Nilai substrat", description: "Bincangkan sama ada siasatan lanjut, akses selamat atau penilaian pakar diperlukan." },
      { title: "Persetujui pembaikan", description: "Sahkan rawatan atau penggantian, bahan, kemungkinan kerosakan dan caj secara bertulis." },
      { title: "Sahkan susulan", description: "Bincangkan pengerasan, kemasan, had dan pemantauan lanjut; hasil kekal tidak dijamin." },
    ],
    faqs: [
      { question: "Boleh retak halus diisi tanpa menukar jubin?", answer: "Rawatan permukaan mungkin boleh dibuat selepas penilaian, tetapi kesesuaian bergantung pada retak, jubin dan substrat. Sahkan kerja dan had secara bertulis." },
      { question: "Adakah jubin retak akhirnya akan pecah?", answer: "Retak boleh berubah atau kekal; kegagalan tidak boleh diramalkan daripada rupa sahaja. Aturkan penilaian jika keadaan berubah atau kawasan tidak selamat." },
      { question: "Kenapa beberapa jubin retak dalam satu garisan?", answer: "Garisan retak boleh mempunyai beberapa punca termasuk pergerakan. Kerosakan struktur yang disyaki memerlukan penilaian profesional yang sesuai." },
      { question: "Perlukah jubin balkoni yang retak dibaiki segera?", answer: "Pendedahan luar mungkin berkaitan, tetapi retak sahaja tidak membuktikan kebocoran atau tahap kecemasan. Jauhi kawasan tidak selamat dan aturkan penilaian sesuai." },
      { question: "Berapa banyak kawasan perlu dibuka untuk membaiki retak?", answer: "Pembuangan bergantung pada jubin, substrat dan kaedah yang dinilai. Sahkan keluasan, kemungkinan kerosakan, pemulihan dan caj dalam sebut harga bertulis." },
    ],
  },
  "loose-tile-repair": {
    ...base,
    propertyTypesIntro: "Bincangkan akses selamat dan keperluan pengurusan bangunan; ketersediaan di Kuala Lumpur dan Selangor mengikut kes.",
    areasNote: "Pertanyaan servis jubin di Kuala Lumpur dan Selangor dinilai mengikut kes; sahkan lokasi dan ketersediaan.",
    name: "Pembaikan Jubin Longgar",
    title: "Renovix Home Services | Pembaikan Jubin Longgar di KL & Selangor",
    metaDescription:
      "Penilaian jubin longgar atau terangkat di Kuala Lumpur dan Selangor: bincangkan pergerakan, kemungkinan punca dan pilihan pembaikan.",
    h1: "Pembaikan Jubin Longgar",
    subtitle:
      "Jubin longgar atau terangkat boleh menyebabkan tersandung atau luka. Jauhi kawasan itu dan aturkan penilaian sebelum memilih pembaikan.",
    whatItMeans: ["Jubin longgar mungkin bergerak atau terangkat, tetapi punca tidak boleh dipastikan daripada rupa atau bunyi sahaja.","Pergerakan, keadaan pemasangan atau kelembapan mungkin berkaitan. Siasatan lanjut mungkin diperlukan, terutama apabila beberapa jubin terjejas."],
    commonCauses: ["Hentakan, haus atau beban boleh menjejaskan jubin.","Pergerakan substrat atau lantai mungkin berkaitan.","Keadaan pemasangan atau keserasian produk mungkin perlu dinilai.","Suhu dan pendedahan boleh menyumbang bergantung pada tapak.","Kelembapan boleh mempunyai beberapa punca dan mungkin perlu disiasat.","Pergerakan atau kerosakan struktur yang disyaki memerlukan penilaian profesional serta kelulusan yang berkaitan."],
    warningSigns: ["Jubin bergerak atau terangkat apabila dipijak; jauhi kawasan tidak selamat.","Tepi terangkat atau serpihan yang boleh menyebabkan tersandung atau luka.","Sambungan berubah atau retak di sekitar jubin.","Lembapan atau noda berhampiran kawasan terjejas."],
    solutions: [
      { title: "Nilai jubin", description: "Nilai kerosakan, substrat, kemungkinan punca dan akses selamat; siasatan lanjut mungkin diperlukan." },
      { title: "Bincangkan pembaikan atau penggantian", description: "Pembaikan setempat mungkin boleh dibuat selepas penilaian; sahkan pembuangan, perlindungan dan risiko kerosakan." },
      { title: "Pertimbangkan padanan", description: "Ketersediaan, warna, saiz dan kemasan jubin ganti berbeza; padanan tepat tidak dijamin." },
      { title: "Sahkan kerja berkaitan", description: "Bincangkan persediaan, sambungan, pelupusan, pengerasan dan penilaian kelembapan atau struktur dalam sebut harga." },
    ],
    whenToCall: ["Jubin bergerak, terangkat atau menyebabkan risiko tersandung.","Beberapa jubin atau sambungan berubah.","Retak atau tepi tajam kelihatan.","Kelembapan atau resapan perlu disiasat."],
    relatedServiceNote:
      "Bincangkan pembaikan, penggantian dan kerja pakar sebagai kemungkinan skop berasingan; sahkan ketersediaan, bahan dan caj dalam sebut harga bertulis.",
    processTitle: "Menilai kerosakan jubin",
    processIntro: "Kerja bergantung pada penilaian dan bahan pilihan; persetujui skop dalam sebut harga bertulis.",
    processSteps: [
      { title: "Nilai dengan selamat", description: "Perhatikan jubin terjejas, kawasan sekeliling dan kemungkinan punca. Bunyi sahaja tidak membuktikan kegagalan." },
      { title: "Persetujui kerja", description: "Sahkan skop, akses selamat, pembuangan, perlindungan dan kemungkinan kerosakan pada kemasan bersebelahan." },
      { title: "Sahkan bahan", description: "Bincangkan bekalan ganti, keserasian, had padanan dan persediaan substrat." },
      { title: "Kemaskan dan susul", description: "Sahkan rawatan sambungan, pengerasan, pembersihan, pelupusan dan caj; hasil kekal tidak dijamin." },
    ],
    faqs: [
      { question: "Boleh jubin longgar dilekat semula tanpa dikeluarkan?", answer: "Kaedah pembaikan bergantung pada penilaian jubin, substrat dan pemasangan. Bincangkan pembuangan, suntikan jika sesuai, had dan kos dengan profesional jubin yang berkelayakan." },
      { question: "Kenapa jubin longgar bertahun-tahun selepas dipasang?", answer: "Pergerakan, keadaan pemasangan, kelembapan atau faktor lain mungkin berkaitan. Penilaian diperlukan; usia sahaja tidak menentukan punca." },
      { question: "Adakah jubin longgar menunjukkan masalah lebih besar?", answer: "Mungkin, tetapi bilangan jubin longgar sahaja tidak mendiagnosis masalah asas. Nilai keadaan berhampiran dan siasat lanjut jika perlu." },
      { question: "Boleh jubin longgar menyebabkan kerosakan air?", answer: "Kelembapan boleh mempunyai beberapa punca; jubin longgar sahaja tidak membuktikan kerosakan air atau kegagalan kalis air. Aturkan siasatan jika terdapat lembapan atau resapan." },
      { question: "Adakah kesan pembaikan akan kelihatan?", answer: "Rupa bergantung pada jubin, sambungan dan bahan. Padanan tepat atau kemasan tanpa kesan mungkin tidak dapat dicapai; sahkan alternatif dan kos dalam sebut harga." },
    ],
  },
  "hollow-tile-problems": {
    ...base,
    propertyTypesIntro: "Bincangkan akses selamat dan keperluan pengurusan bangunan; ketersediaan di Kuala Lumpur dan Selangor mengikut kes.",
    areasNote: "Pertanyaan servis jubin di Kuala Lumpur dan Selangor dinilai mengikut kes; sahkan lokasi dan ketersediaan.",
    name: "Masalah Jubin Berongga",
    title: "Renovix Home Services | Masalah Jubin Berongga di KL & Selangor",
    metaDescription:
      "Jubin berbunyi kosong di Kuala Lumpur & Selangor: kemungkinan punca, tanda amaran dan kepentingan penilaian sebelum memilih pembaikan.",
    h1: "Masalah Jubin Berongga",
    subtitle:
      "Bunyi kosong sahaja tidak mengesahkan lekatan telah gagal. Nilai pergerakan, keretakan, bahagian terangkat atau kelembapan sebelum menentukan kerja yang diperlukan.",
    whatItMeans: [
      "Jubin boleh berbunyi kosong apabila diketuk, tetapi bunyi sahaja tidak mengenal pasti puncanya atau mengesahkan mutu lekatan. Jenis jubin, substrat dan pemasangan boleh mempengaruhi bunyi; penilaian mungkin diperlukan.",
      "Perubahan bunyi tidak membuktikan jubin akan terangkat atau retak. Jubin yang longgar, terangkat atau pecah boleh menyebabkan tersandung atau kecederaan; jauhi kawasan itu dan dapatkan penilaian. Laporkan kelembapan atau resapan supaya keseluruhan sistem dapat disiasat.",
    ],
    commonCauses: ["Hentakan, haus atau beban boleh menjejaskan jubin.","Pergerakan substrat atau lantai mungkin berkaitan.","Keadaan pemasangan atau keserasian produk mungkin perlu dinilai.","Suhu dan pendedahan boleh menyumbang bergantung pada tapak.","Kelembapan boleh mempunyai beberapa punca dan mungkin perlu disiasat.","Pergerakan atau kerosakan struktur yang disyaki memerlukan penilaian profesional serta kelulusan yang berkaitan."],
    warningSigns: [
      "Bunyi kosong apabila jubin diketuk dengan objek ringan.",
      "Bunyi kosong di bahagian tengah jubin, bukan hanya di tepi.",
      "Jubin terasa sedikit melentur apabila ditekan.",
      "Grout retak atau tertanggal di sekeliling jubin yang kelihatan normal.",
    ],
    solutions: [
      { title: "Tinjauan keseluruhan kawasan", description: "Pemeriksaan boleh menilai bunyi bersama pergerakan, retak, kelembapan dan keadaan yang kelihatan. Bunyi sahaja tidak menentukan punca." },
      { title: "Pertimbangkan pembaikan selepas penilaian", description: "Pembuangan dan pemasangan semula mungkin menjadi pilihan jika penilaian menyokongnya. Bincangkan kawasan terlibat, penyediaan substrat dan risikonya sebelum kerja bermula." },
      { title: "Ganti jubin yang retak atau rosak", description: "Jika penggantian sesuai, sahkan ketersediaan dan rupa jubin ganti; padanan tepat mungkin tidak tersedia." },
      { title: "Selaras dengan kerja kalis air", description: "Jika terdapat kelembapan atau resapan, dapatkan siasatan punca dan bincangkan keperluan kerja pakar sebelum kemasan dipasang semula." },
    ],
    whenToCall: [
      "Bunyi kosong kedengaran di kawasan yang luas.",
      "Jubin berongga turut longgar, retak atau terangkat.",
      "Kawasan berongga berada di bilik air, pancuran atau balkoni.",
      "Anda melihat kelembapan atau resapan berhampiran jubin berongga.",
    ],
    relatedServiceNote:
      "Terangkan kerosakan dan kelembapan semasa meminta penilaian. Sahkan skop, ketersediaan pakar, bahan dan caj dalam sebut harga bertulis.",
    processTitle: "Menilai jubin berbunyi kosong",
    processIntro: "Tindakan yang sesuai bergantung pada penilaian. Bincangkan penemuan dan skop yang dicadangkan sebelum sebarang jubin diangkat.",
    processSteps: [
      { title: "Nilai kawasan terjejas", description: "Periksa kerosakan, pergerakan dan kelembapan yang kelihatan; perbezaan bunyi boleh dicatat tetapi tidak mengesahkan keadaan lekatan." },
      { title: "Persetujui sama ada perlu ditanggalkan", description: "Jika pembuangan dicadangkan, bincangkan kawasan terlibat, risiko kepada kemasan bersebelahan dan ketersediaan jubin ganti." },
      { title: "Sediakan semula lapisan", description: "Jika jubin ditanggalkan, nilai dan sediakan substrat yang terdedah untuk sistem pemasangan yang dipilih." },
      { title: "Pasang semula dan grout", description: "Jika pemasangan semula dipersetujui, bincangkan bahan, sambungan dan kemasan yang sesuai. Grout sahaja bukan sistem kalis air." },
    ],
    faqs: [
      { question: "Bagaimana saya boleh menyemak jubin berongga sendiri?", answer: "Perbezaan bunyi sahaja tidak mengesahkan sama ada jubin melekat. Perhatikan pergerakan, retak, tepi terangkat atau kelembapan dan dapatkan penilaian; elakkan berjalan di atas jubin yang longgar atau tajam." },
      { question: "Adakah semua jubin berongga perlu diganti?", answer: "Tidak semestinya. Bunyi sahaja tidak menentukan sama ada pemantauan, pembaikan atau penggantian sesuai; keputusan bergantung pada pemeriksaan, keselamatan dan keadaan pemasangan." },
      { question: "Adakah jubin berongga berbahaya?", answer: "Bunyi sahaja tidak menentukan risiko. Jubin yang longgar, terangkat atau pecah boleh menyebabkan kecederaan atau tersandung; jauhi kawasan itu dan dapatkan penilaian, terutama jika terdapat kelembapan atau perubahan." },
      { question: "Boleh rongga diisi dengan menyuntik pelekat?", answer: "Kaedah pembaikan bergantung pada jubin, substrat dan punca. Minta profesional jubin yang berkelayakan menilai kawasan serta menerangkan pilihan dan batasannya sebelum bersetuju dengan kerja." },
      { question: "Jika keseluruhan lantai berbunyi kosong, apa patut saya buat?", answer: "Bunyi berbeza di kawasan luas tidak dengan sendirinya menunjukkan kerosakan. Dapatkan penilaian lantai, kerosakan yang kelihatan dan kelembapan sebelum memilih pembaikan atau penggantian." },
    ],
  },
  "uneven-tiles": {
    ...base,
    propertyTypesIntro: "Bincangkan akses selamat dan keperluan pengurusan bangunan; ketersediaan di Kuala Lumpur dan Selangor mengikut kes.",
    areasNote: "Pertanyaan servis jubin di Kuala Lumpur dan Selangor dinilai mengikut kes; sahkan lokasi dan ketersediaan.",
    name: "Jubin Tidak Rata",
    title: "Renovix Home Services | Jubin Tidak Rata di KL & Selangor",
    metaDescription:
      "Jubin tidak rata di Kuala Lumpur dan Selangor: bincangkan tepi terangkat, cerun lantai, kemungkinan punca dan pilihan selepas penilaian.",
    h1: "Jubin Tidak Rata",
    subtitle:
      "Tepi jubin terangkat boleh menyebabkan tersandung. Nilai permukaan dan cerun saliran yang dimaksudkan sebelum memilih kerja.",
    whatItMeans: ["Lippage ialah perbezaan ketinggian antara tepi jubin bersebelahan. Kepentingannya bergantung pada jubin, susun atur, ukuran dan keperluan berkaitan.","Lantai juga mungkin sengaja bercerun ke arah saliran. Lippage dan cerun saliran ialah perkara berbeza; jangan anggap lantai kawasan basah perlu rata sepenuhnya."],
    commonCauses: ["Dimensi, bentuk atau susun atur jubin mungkin menyumbang.","Substrat dan penyediaan mungkin perlu dinilai.","Keadaan pelekat dan pemasangan mungkin berkaitan.","Pergerakan atau perubahan selepas pemasangan mungkin terlibat.","Cerun lantai sedia ada dan kedudukan saliran perlu dipertimbangkan.","Pergerakan struktur yang disyaki memerlukan penilaian profesional serta kelulusan berkaitan."],
    warningSigns: ["Tepi terangkat atau perbezaan ketinggian antara jubin bersebelahan.","Perubahan pada permukaan atau sambungan berhampiran.","Kemungkinan risiko tersandung; jauhi kawasan tidak selamat.","Air bertakung di tempat yang prestasi salirannya diragui."],
    solutions: [
      { title: "Nilai permukaan", description: "Ukur kawasan terjejas dan pertimbangkan ciri jubin, cerun sedia ada, saliran dan akses." },
      { title: "Bincangkan pilihan setempat", description: "Bergantung pada penilaian, pembaikan atau penggantian setempat mungkin dipertimbangkan; sahkan risiko pembuangan dan padanan." },
      { title: "Bincangkan kerja lebih luas", description: "Jika sesuai, bincangkan penyediaan atau pemasangan semula, cerun saliran, bahan dan keperluan pakar." },
      { title: "Sahkan had", description: "Persetujui skop, toleransi atau kriteria penerimaan, kemasan dan caj dalam sebut harga bertulis." },
    ],
    whenToCall: ["Tepi terangkat menyebabkan risiko tersandung.","Permukaan atau sambungan berubah.","Air bertakung di tempat yang sepatutnya mengalir.","Kerja dicadangkan melibatkan saliran atau masalah struktur yang disyaki."],
    relatedServiceNote:
      "Bincangkan pembaikan, penggantian dan kerja pakar sebagai kemungkinan skop berasingan; sahkan ketersediaan, bahan dan caj dalam sebut harga bertulis.",
    processTitle: "Menilai jubin tidak rata",
    processIntro: "Tindakan bergantung pada ukuran, cerun yang dimaksudkan, keadaan tapak dan sebut harga yang dipersetujui.",
    processSteps: [
      { title: "Nilai dengan selamat", description: "Perhatikan permukaan terjejas dan jauhi tepi yang tidak selamat." },
      { title: "Ukur dan siasat", description: "Bincangkan ukuran, ciri jubin, cerun, saliran dan sebarang siasatan lanjut." },
      { title: "Persetujui pilihan", description: "Sahkan kerja setempat atau lebih luas yang dicadangkan, termasuk akses, risiko pada kemasan bersebelahan dan padanan." },
      { title: "Sahkan kemasan", description: "Persetujui bahan, keperluan saliran, pengerasan, kriteria penerimaan dan caj sebelum kerja." },
    ],
    faqs: [
      { question: "Apa itu lippage jubin?", answer: "Lippage ialah perbezaan ketinggian antara tepi jubin bersebelahan. Kepentingannya bergantung pada jubin dan keperluan berkaitan; ia tidak menentukan punca dengan sendirinya." },
      { question: "Boleh jubin tidak rata dibetulkan tanpa dibuka?", answer: "Pilihan bergantung pada jubin, substrat, tepi dan kemasan. Mengisar boleh merosakkan kemasan dan mungkin tidak sesuai; minta profesional berkelayakan menilai pilihan sebelum kerja." },
      { question: "Adakah lantai tidak rata berbahaya?", answer: "Tepi terangkat boleh menyebabkan tersandung. Jauhi kawasan tidak selamat; nilai saliran secara berasingan jika air bertakung." },
      { question: "Berapa kos untuk meratakan lantai sebelum menjubin?", answer: "Kos bergantung pada akses, ukuran, persediaan, bahan dan skop. Minta sebut harga bertulis; tiada harga tetap dimaksudkan." },
      { question: "Adakah leveling clip menghalang jubin tidak rata?", answer: "Klip perata boleh membantu pemasangan tetapi tidak menjamin hasil tertentu. Bentuk jubin, substrat, susun atur, mutu kerja dan keperluan produk juga penting." },
    ],
  },
  "tile-grout-problems": {
    ...base,
    areasNote: "Pertanyaan servis jubin di Kuala Lumpur dan Selangor dinilai mengikut kes; sahkan lokasi dan ketersediaan.",
    propertyTypesIntro: "Bincangkan akses selamat dan keperluan pengurusan bangunan; ketersediaan di Kuala Lumpur dan Selangor mengikut kes.",
    name: "Masalah Grout Jubin",
    title: "Renovix Home Services | Masalah Grout Jubin di KL & Selangor",
    metaDescription:
      "Masalah grout jubin di Kuala Lumpur dan Selangor: bincangkan kerosakan, kemungkinan punca lembapan dan sebut harga bagi kerja yang dinilai.",
    h1: "Masalah Grout Jubin",
    subtitle:
      "Grout retak, longgar atau bernoda boleh mempunyai beberapa punca. Nilai sambungan, jubin dan kemungkinan punca lembapan sebelum memilih kerja.",
    whatItMeans: ["Grout mengisi sambungan antara jubin; sifat produk dan reka bentuk sambungan berbeza. Grout dan jubin sahaja bukan sistem kalis air.","Perubahan sambungan atau jubin berhampiran perlu dinilai. Noda atau bunyi kosong sahaja tidak menentukan punca, kegagalan jubin atau keadaan kalis air."],
    commonCauses: ["Haus dan pendedahan pencucian boleh menjejaskan bahan sambungan.","Pemilihan produk, campuran atau keadaan pemasangan mungkin berkaitan.","Pergerakan jubin atau substrat boleh menjejaskan sambungan.","Kelembapan boleh mempunyai lebih daripada satu punca.","Reka bentuk sambungan dan keserasian produk mungkin perlu disemak.","Siasatan lanjut mungkin diperlukan sebelum punca dikenal pasti."],
    warningSigns: ["Bahan sambungan hilang, retak atau rapuh.","Noda yang kelihatan atau kulat yang disyaki.","Perubahan pada sambungan atau jubin berhampiran.","Lembapan atau tompok berhampiran kawasan terjejas."],
    solutions: [
      { title: "Grouting semula kawasan terjejas", description: "Bincangkan kesesuaian grout semula selepas menilai sambungan, jubin dan punca." },
      { title: "Menutup grout", description: "Tanya sama ada penutup sesuai untuk produk pilihan; ia bukan sistem kalis air." },
      { title: "Membaiki sambungan tertentu", description: "Bincangkan pembaikan atau penggantian setempat, padanan, skop dan had." },
      { title: "Menangani puncanya", description: "Siasat kemungkinan lembapan atau pergerakan sebelum memilih rawatan; penilaian pakar lanjut mungkin diperlukan." },
    ],
    whenToCall: ["Bahan sambungan hilang, retak atau berubah.","Terdapat lembapan berterusan, noda atau kulat yang disyaki.","Jubin longgar, rosak atau berubah.","Ada kebimbangan tentang air di bawah atau berhampiran peralatan elektrik; jauhi kawasan tidak selamat dan dapatkan bantuan sesuai."],
    relatedServiceNote:
      "Bincangkan grout semula, pembaikan jubin atau kalis air sebagai kemungkinan skop berasingan; sahkan ketersediaan, penilaian dan caj dalam sebut harga bertulis.",
    processTitle: "Cara Kami Melakukan Grouting Semula",
    processIntro: "Kerja bergantung pada keadaan dan produk pilihan; sahkan skop yang dicadangkan dalam sebut harga bertulis.",
    processSteps: [
      { title: "Periksa sambungan", description: "Nilai sambungan, jubin dan kemungkinan punca lembapan yang kelihatan; siasatan lanjut mungkin diperlukan." },
      { title: "Keluarkan grout lama", description: "Sahkan pembuangan, perlindungan, pelupusan dan risiko kerosakan yang dicadangkan." },
      { title: "Isi grout baharu", description: "Jika dipersetujui, gunakan bahan yang serasi dengan sambungan dan ikut arahan produk." },
      { title: "Tutup dan bersihkan", description: "Sahkan kemasan, penutup jika ada, pengerasan, pembersihan dan caj dalam sebut harga bertulis." },
    ],
    faqs: [
      { question: "Kenapa grout menjadi rapuh dan tertanggal?", answer: "Haus, pilihan produk, pemasangan, kelembapan atau pergerakan boleh menyumbang. Aturkan penilaian sebelum menentukan punca." },
      { question: "Boleh grout lama dibersihkan dan bukan diganti?", answer: "Pembersihan atau penggantian boleh dipertimbangkan mengikut bahan, keadaan dan punca. Bincangkan rawatan selamat dan skop bertulis." },
      { question: "Berapa lama grouting semula bertahan?", answer: "Prestasi berbeza mengikut produk, penggunaan, substrat dan pendedahan. Tiada jangka hayat tertentu atau hasil kekal dijamin." },
      { question: "Perlukah grout diganti sebelum kerja kalis air bilik air?", answer: "Urutan bergantung pada sistem yang dinilai dan kerja kalis air yang dicadangkan. Jubin dan grout sahaja bukan sistem kalis air; sahkan persediaan, pemulihan dan caj secara bertulis." },
      { question: "Berbaloikah menutup grout selepas grouting semula?", answer: "Penutup mungkin sesuai untuk sesetengah produk dan keadaan. Semak arahan pengilang dan sahkan sama ada diperlukan serta termasuk; penutup sahaja tidak menyelesaikan kebocoran di bawahnya." },
    ],
  },
  "bathroom-tile-problems": {
    ...base,
    areasNote: "Pertanyaan servis jubin di Kuala Lumpur dan Selangor dinilai mengikut kes; sahkan lokasi dan ketersediaan.",
    propertyTypesIntro: "Bincangkan akses selamat dan keperluan pengurusan bangunan; ketersediaan di Kuala Lumpur dan Selangor mengikut kes.",
    name: "Masalah Jubin Bilik Air",
    title: "Renovix Home Services | Masalah Jubin Bilik Air di KL & Selangor",
    metaDescription:
      "Masalah jubin bilik air di Kuala Lumpur dan Selangor: bincangkan kerosakan, kemungkinan punca lembapan dan sebut harga kerja yang dinilai.",
    h1: "Masalah Jubin Bilik Air",
    subtitle:
      "Jubin bilik air retak, longgar atau berubah boleh mempunyai punca berbeza. Nilai jubin, substrat, saliran dan kemungkinan punca lembapan sebelum memilih kerja.",
    whatItMeans: ["Kerosakan jubin boleh melibatkan hentakan, pergerakan, keadaan pemasangan, kelembapan atau faktor lain. Bunyi kosong sahaja tidak membuktikan jubin gagal.","Jubin dan grout sahaja bukan sistem kalis air. Tanda yang kelihatan tidak menentukan keadaan membran tersembunyi; siasatan lanjut mungkin diperlukan."],
    commonCauses: ["Hentakan, haus atau pergerakan boleh menjejaskan jubin.","Keadaan substrat dan butiran pemasangan mungkin berkaitan.","Kelembapan boleh mempunyai beberapa punca termasuk paip atau saliran.","Keadaan kalis air mungkin perlu disiasat.","Keserasian sambungan dan produk boleh mempengaruhi kerja.","Pergerakan struktur yang disyaki memerlukan penilaian profesional serta kelulusan yang berkaitan."],
    warningSigns: ["Jubin retak, longgar atau berubah.","Sambungan bernoda atau rosak.","Kelembapan berterusan atau bau lembap.","Tompok atau lembapan pada dinding atau siling bersebelahan."],
    solutions: [
      { title: "Nilai pembaikan jubin", description: "Bincangkan pembaikan setempat, padanan, risiko pembuangan dan pemulihan selepas penilaian." },
      { title: "Nilai sistem kawasan basah", description: "Bincangkan saliran, keadaan kalis air dan keserasian produk; siasatan lanjut mungkin diperlukan." },
      { title: "Bincangkan rawatan sambungan", description: "Sahkan grout atau pengedap pilihan; kedua-duanya sahaja bukan sistem kalis air." },
      { title: "Siasat paip", description: "Bincangkan siasatan dan kerja paip berkelayakan jika diperlukan; sahkan skop dan ketersediaan." },
    ],
    whenToCall: ["Jubin retak, longgar atau berubah.","Lembapan atau tompok muncul pada dinding atau siling berdekatan.","Air bertakung atau saliran berubah.","Kulat yang disyaki atau kerosakan sambungan berterusan."],
    relatedServiceNote:
      "Bincangkan jubin, kalis air dan paip sebagai kemungkinan skop berasingan. Sahkan ketersediaan, tanggungjawab, ujian, pemulihan dan caj dalam sebut harga bertulis.",
    processTitle: "Menilai masalah jubin bilik air",
    processIntro: "Pendekatan bergantung pada penemuan dan sistem pilihan; sahkan kerja dalam sebut harga bertulis.",
    processSteps: [
      { title: "Nilai dengan selamat", description: "Nilai jubin, sambungan, saliran dan kemungkinan punca lembapan; siasatan lanjut mungkin diperlukan." },
      { title: "Bincangkan sistem berkaitan", description: "Pertimbangkan keperluan kalis air, paip dan pengurusan sebelum memilih kerja." },
      { title: "Persetujui skop", description: "Sahkan bekalan produk, pembuangan, perlindungan, risiko kerosakan serta kerja atau caj berkaitan." },
      { title: "Jalankan dan susul", description: "Jalankan kerja dipersetujui; bincangkan pengerasan, ujian jika sesuai dan pemulihan." },
    ],
    faqs: [
      { question: "Kenapa jubin bilik air kerap bermasalah?", answer: "Kerosakan jubin boleh mempunyai beberapa punca termasuk hentakan, pergerakan, pemasangan dan kelembapan. Penilaian profesional membantu menentukan kerja." },
      { question: "Adakah pembaikan jubin bilik air sentiasa memerlukan kerja kalis air?", answer: "Tidak semestinya. Pembaikan bergantung pada jubin, substrat dan sistem kawasan basah; sahkan kalis air, ujian dan pemulihan dalam sebut harga." },
      { question: "Boleh masalah jubin bilik air menjejaskan lantai di bawah?", answer: "Kelembapan yang menjejaskan bilik di bawah boleh mempunyai beberapa punca. Tompok sahaja tidak menentukan laluan; aturkan penilaian dan jauhi siling atau bahaya elektrik yang tidak selamat." },
      { question: "Perlukah seluruh lantai bilik air dibuka untuk membaiki satu jubin?", answer: "Pembaikan setempat mungkin boleh dilakukan, tetapi akses, padanan dan sistem asas perlu dinilai. Sahkan pembuangan, risiko kerosakan, penggantian dan caj secara bertulis." },
      { question: "Bagaimana saya tahu bilik air perlu dikalis air semula?", answer: "Tompok, lembapan atau jubin berubah mungkin memerlukan siasatan tetapi tidak membuktikan membran gagal. Profesional mungkin memerlukan siasatan lanjut untuk menilai keadaan dan pilihan pembaikan." },
    ],
  },
  "kitchen-tile-problems": {
    ...base,
    propertyTypesIntro: "Bincangkan akses selamat dan keperluan pengurusan bangunan; ketersediaan di Kuala Lumpur dan Selangor mengikut kes.",
    areasNote: "Pertanyaan servis jubin di Kuala Lumpur dan Selangor dinilai mengikut kes; sahkan lokasi dan ketersediaan.",
    name: "Masalah Jubin Dapur",
    title: "Renovix Home Services | Masalah Jubin Dapur di KL & Selangor",
    metaDescription:
      "Masalah jubin dapur di Kuala Lumpur dan Selangor: bincangkan kerosakan, kelembapan, akses selamat dan sebut harga bertulis.",
    h1: "Masalah Jubin Dapur",
    subtitle:
      "Jubin retak, sambungan berubah atau lembapan di dapur boleh mempunyai pelbagai punca. Nilai kawasan dan akses sebelum memilih kerja.",
    whatItMeans: ["Lantai dan jubin dinding dapur boleh menunjukkan kopekan, retak, sambungan bernoda atau jubin longgar. Rupa sahaja tidak menentukan punca atau kerja yang diperlukan.","Kelembapan berhampiran sinki atau peralatan boleh mempunyai beberapa punca. Bunyi sahaja tidak membuktikan kegagalan jubin dan siasatan mungkin memerlukan akses atau pakar."],
    commonCauses: ["Hentakan atau beban boleh menjejaskan jubin.","Noda mungkin berpunca daripada penggunaan atau pembersihan.","Keadaan substrat atau pemasangan mungkin berkaitan.","Pergerakan atau perubahan di sekitar sambungan mungkin menyumbang.","Kelembapan mungkin datang daripada paip, peralatan atau sumber lain.","Kerosakan struktur yang disyaki memerlukan penilaian profesional serta kelulusan berkaitan."],
    warningSigns: ["Jubin terkopek, retak, terangkat atau longgar.","Bahan sambungan bernoda, hilang atau berubah.","Lembapan atau noda berhampiran kelengkapan atau peralatan.","Tepi tajam atau risiko tersandung; jauhi kawasan tidak selamat."],
    solutions: [
      { title: "Nilai jubin dan sambungan", description: "Pertimbangkan kerosakan, pergerakan, kemungkinan punca lembapan dan akses selamat." },
      { title: "Bincangkan pilihan jubin", description: "Pembaikan atau penggantian setempat mungkin boleh dibuat; sahkan risiko pembuangan, bekalan dan had padanan." },
      { title: "Bincangkan kerja sambungan", description: "Rawatan sambungan bergantung pada produk, substrat dan penilaian; grout sahaja bukan sistem kalis air." },
      { title: "Siasat kelembapan", description: "Jika diperlukan, bincangkan siasatan paip atau pakar lain, kebenaran dan caj berasingan." },
    ],
    whenToCall: ["Jubin bergerak, terangkat atau mempunyai tepi tajam.","Sambungan atau kemasan berhampiran berubah.","Lembapan atau kebocoran disyaki berhampiran kelengkapan.","Peralatan atau kabinet mungkin mengehadkan akses selamat."],
    relatedServiceNote:
      "Bincangkan pembaikan, penggantian dan kerja pakar sebagai kemungkinan skop berasingan; sahkan ketersediaan, bahan dan caj dalam sebut harga bertulis.",
    processTitle: "Menilai masalah jubin dapur",
    processIntro: "Akses, siasatan dan kerja pilihan bergantung pada keadaan tapak dan sebut harga bertulis.",
    processSteps: [
      { title: "Nilai dengan selamat", description: "Perhatikan jubin, sambungan dan kelembapan tanpa menganggap puncanya." },
      { title: "Rancang akses", description: "Persetujui siapa mengalih atau mengasingkan peralatan dan kelengkapan; gunakan personel berkelayakan apabila diperlukan." },
      { title: "Persetujui kerja", description: "Sahkan pembuangan, persediaan, bekalan ganti, padanan dan sebarang skop paip atau pakar." },
      { title: "Sahkan pemulihan", description: "Bincangkan pengerasan, pembersihan, pelupusan, penggunaan semula dengan selamat dan caj dalam sebut harga bertulis." },
    ],
    faqs: [
      { question: "Boleh jubin di bawah ketuhar atau kabinet diganti?", answer: "Akses di bawah peralatan atau kabinet bergantung pada pemasangan dan pembuangan yang selamat. Persetujui tanggungjawab, personel berkelayakan jika perlu, akses dan pemulihan sebelum kerja." },
      { question: "Kenapa grout dapur saya menjadi gelap dan tidak boleh dibersihkan?", answer: "Noda boleh mempunyai beberapa punca dan tidak dengan sendirinya menentukan keadaan sambungan. Bincangkan pembersihan atau kerja sambungan yang sesuai selepas penilaian." },
      { question: "Adakah jubin backsplash lebih mudah retak?", answer: "Hentakan, pergerakan atau keadaan lain mungkin berkaitan; rupa sahaja tidak menentukan punca. Bincangkan pilihan pembaikan dan jauhi tepi tajam." },
      { question: "Adakah pembaikan jubin dapur mengambil masa yang lama?", answer: "Tempoh bergantung pada akses, siasatan, bahan dan keperluan pengerasan. Minta jadual khusus projek sebelum kerja." },
      { question: "Patutkah saya grout semula atau tukar keseluruhan lantai dapur?", answer: "Kerja setempat atau lebih luas mungkin sesuai bergantung pada penilaian. Bincangkan pilihan, had, skop dan kos dalam sebut harga bertulis." },
    ],
  },
  "water-seepage-through-tiles": {
    ...base,
    areasNote: "Pertanyaan servis jubin di Kuala Lumpur dan Selangor dinilai mengikut kes; sahkan lokasi dan ketersediaan.",
    propertyTypesIntro: "Bincangkan akses selamat dan keperluan pengurusan bangunan; ketersediaan di Kuala Lumpur dan Selangor mengikut kes.",
    name: "Resapan Air Melalui Jubin",
    title: "Renovix Home Services | Resapan Air Melalui Jubin",
    metaDescription:
      "Kelembapan berhampiran jubin di Kuala Lumpur dan Selangor: bincangkan kemungkinan punca, penilaian selamat dan skop sebut harga bertulis.",
    h1: "Resapan Air Melalui Jubin",
    subtitle:
      "Kelembapan berhampiran jubin boleh mempunyai beberapa punca. Nilai kawasan terjejas, saliran dan kemungkinan laluan sebelum memilih pembaikan.",
    whatItMeans: ["Tompok air berhampiran jubin atau di bilik bawah tidak menentukan tempat air masuk. Paip, saliran, dinding dan kalis air ialah antara kemungkinan.","Jubin dan grout sahaja bukan sistem kalis air. Bunyi kosong atau tompok tidak menentukan keadaan kerja tersembunyi; siasatan lanjut mungkin diperlukan."],
    commonCauses: ["Air hujan, paip atau saliran mungkin menyumbang bergantung pada tapak.","Sambungan, penembusan dan permukaan bersebelahan mungkin perlu dinilai.","Sistem kalis air dan substrat sedia ada mungkin perlu disiasat.","Pergerakan atau kerosakan mungkin berkaitan dan perlu dinilai.","Pemeluwapan atau punca lain juga mungkin perlu dipertimbangkan.","Kerosakan struktur yang disyaki memerlukan penilaian profesional serta kelulusan berkaitan."],
    warningSigns: ["Lembapan atau tompok di bawah atau sebelah kawasan berjubin.","Kelembapan berterusan atau bau lembap.","Perubahan pada jubin atau bahan sambungan.","Tompok atau kerosakan pada dinding atau siling bersebelahan."],
    solutions: [
      { title: "Siasat punca", description: "Nilai tanda yang kelihatan dan kemungkinan punca; siasatan lanjut atau akses mungkin diperlukan." },
      { title: "Bincangkan kalis air", description: "Jika sesuai selepas penilaian, bincangkan sistem, persediaan, ujian dan pemulihan." },
      { title: "Bincangkan kerja jubin dan sambungan", description: "Sahkan pembuangan, padanan dan rawatan sambungan; jubin dan grout sahaja bukan kalis air." },
      { title: "Bincangkan paip", description: "Jika berkaitan, sahkan siasatan, kerja dan caj paip oleh personel berkelayakan." },
    ],
    whenToCall: ["Lembapan atau tompok muncul di bawah atau sebelah kawasan.","Kelembapan berterusan selepas kerja sebelumnya.","Jubin, sambungan atau kemasan berhampiran berubah.","Hartanah strata atau jiran mungkin terjejas; hubungi pengurusan dan bincangkan akses serta tanggungjawab."],
    relatedServiceNote:
      "Siasatan, kalis air, jubin dan paip mungkin skop berasingan. Sahkan ketersediaan, kebenaran, tanggungjawab dan caj dalam sebut harga bertulis.",
    processTitle: "Menilai kelembapan berhampiran jubin",
    processIntro: "Punca dan rawatan tidak dapat ditentukan daripada rupa sahaja. Bincangkan kerja dan had sebelum bersetuju dengan sebut harga.",
    processSteps: [
      { title: "Nilai dengan selamat", description: "Perhatikan tanda dan kemungkinan laluan yang boleh diakses; siasatan lanjut mungkin diperlukan." },
      { title: "Persetujui siasatan", description: "Sahkan akses, kebenaran, sebarang pembukaan dan caj secara bertulis." },
      { title: "Pilih kerja yang sesuai", description: "Bincangkan rawatan serasi, personel berkelayakan dan ujian jika sesuai." },
      { title: "Sahkan pemulihan", description: "Sahkan pengerasan, kemasan, pelupusan dan susulan; hasil kekal tidak dijamin." },
    ],
    faqs: [
      { question: "Kenapa jubin bilik air saya nampak elok tetapi siling di bawah bertompok?", answer: "Tompok siling boleh mempunyai beberapa punca walaupun jubin kelihatan baik. Aturkan penilaian; rupa sahaja tidak menentukan laluan kebocoran." },
      { question: "Cukupkah menutup semula grout untuk menghentikan resapan?", answer: "Tidak semestinya. Grout dan penutup sahaja bukan sistem kalis air dan mungkin tidak menangani punca; bincangkan penilaian dan pilihan pembaikan." },
      { question: "Boleh resapan merosakkan struktur bangunan?", answer: "Kelembapan berpanjangan boleh menjejaskan bahan dan mungkin memerlukan penilaian struktur. Minta profesional yang sesuai menilai kerosakan struktur yang disyaki dan kelulusan yang perlu." },
      { question: "Perlukah semua jubin dibuka untuk membaiki resapan?", answer: "Tahap pembuangan bergantung pada punca, substrat dan sistem pilihan. Sahkan siasatan, pembuangan, risiko kerosakan, pemulihan dan caj secara bertulis." },
      { question: "Saya tinggal di kondominium — siapa bertanggungjawab?", answer: "Tanggungjawab bergantung pada keadaan dan aturan hartanah. Maklumkan pengurusan, bincangkan akses dan dapatkan nasihat sesuai; penilaian sahaja tidak menentukan liabiliti." },
    ],
  },
};
