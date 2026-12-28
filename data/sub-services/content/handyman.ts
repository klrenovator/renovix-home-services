import type { SubServiceDefinition } from "../types";

/**
 * Handyman sub-services that have genuine standalone search intent and, where
 * applicable, a priced row in the central pricing registry. English copy is the
 * source of truth; `ms` and `zh` are genuine translations of the same scope.
 */
export const handymanSubServices: SubServiceDefinition[] = [
  {
    slug: "hourly-service",
    serviceSlug: "handyman",
    pricingId: "handyman-hourly",
    standaloneSearchIntent: true,
    relatedProblems: ["minor-home-repairs", "shelf-installation", "curtain-installation"],
    en: {
      name: "Hourly Handyman Service",
      h1: "Hourly Handyman Service in Kuala Lumpur & Selangor",
      metaDescription:
        "Hourly handyman service starts from RM80 per hour. Confirm eligible work, minimum booking, parts and charges in the written quotation.",
      title: "Renovix Home Services | Hourly Handyman in KL & Selangor",
      lead:
        "Discuss the jobs and site conditions before booking. Confirm the work, hourly rate, minimum booking, parts and any travel or other charges in the written quotation.",
      suitableFor: [
        "A list of small, independent jobs better handled in one visit.",
        "Rental or older homes with everyday wear and tear.",
        "Jobs too big for DIY but too small for a full contractor.",
      ],
      includes: ["Confirm task list, suitable personnel and estimated time","Confirm hourly rate, minimum booking, parts and labour","Confirm travel, call-out and other charges"],
      excludes: ["Confirm which tasks and parts are included","Confirm specialist work and any separate charges"],
      costFactors: [{"title":"Time and tasks","description":"Task type, duration and minimum booking can affect the quotation."},{"title":"Parts and labour","description":"Compatibility, supply and labour are confirmed for each job."},{"title":"Travel and access","description":"Location, parking, access and any call-out fees require confirmation."}],
      materials: [{"title":"Parts and materials","description":"Discuss owner-supplied or contractor-supplied parts, suitability and any charges before work."}],
      process: [{"title":"Assess","description":"Describe the tasks and discuss site conditions and suitable personnel."},{"title":"Agree the work","description":"Confirm the hourly rate, minimum booking, parts, travel and charges in the written quotation."},{"title":"Work and hand over","description":"Carry out agreed work and discuss checks and any remaining issues."}],
      faqs: [
        {
          question: "What is the minimum booking?",
          answer:
            "The catalogue starting price is RM80 per hour. Minimum booking, travel and any other charges depend on the quotation; confirm them before the visit.",
        },
        {
          question: "Can I supply my own parts?",
          answer:
            "Discuss whether owner-supplied parts are suitable and accepted. Confirm compatibility, responsibilities and charges in the written quotation.",
        },
        {
          question: "Will one visit cover several small jobs?",
          answer:
            "Several jobs may be discussed for one visit, subject to scope, time and personnel. Confirm the list and charges in the written quotation.",
        },
      ],
    },
    ms: {
      name: "Servis Handyman Mengikut Jam",
      h1: "Servis Handyman Mengikut Jam di Kuala Lumpur & Selangor",
      metaDescription:
        "Servis handyman mengikut jam bermula dari RM80 setiap jam. Sahkan kerja, tempahan minimum, alat ganti dan caj dalam sebut harga bertulis.",
      title: "Renovix Home Services | Handyman Mengikut Jam di KL & Selangor",
      lead:
        "Bincangkan kerja dan keadaan tapak sebelum tempahan. Sahkan kerja, kadar sejam, tempahan minimum, alat ganti dan caj perjalanan atau caj lain dalam sebut harga bertulis.",
      suitableFor: [
        "Senarai kerja kecil yang bebas dan lebih baik disiapkan dalam satu lawatan.",
        "Rumah sewa atau rumah lama yang mengalami haus dan lusuh harian.",
        "Kerja terlalu besar untuk DIY tetapi terlalu kecil untuk kontraktor penuh.",
      ],
      includes: ["Sahkan senarai tugas, pekerja sesuai dan anggaran masa","Sahkan kadar sejam, tempahan minimum, alat ganti dan tenaga kerja","Sahkan perjalanan, panggilan dan caj lain"],
      excludes: ["Sahkan tugas dan alat ganti yang termasuk","Sahkan kerja pakar dan caj berasingan"],
      costFactors: [{"title":"Masa dan tugas","description":"Jenis tugas, tempoh dan tempahan minimum boleh mempengaruhi sebut harga."},{"title":"Alat ganti dan tenaga kerja","description":"Keserasian, bekalan dan tenaga kerja disahkan bagi setiap kerja."},{"title":"Perjalanan dan akses","description":"Lokasi, parkir, akses dan caj panggilan perlu disahkan."}],
      materials: [{"title":"Alat ganti dan bahan","description":"Bincangkan alat ganti bekalan pemilik atau kontraktor, kesesuaian dan caj sebelum kerja."}],
      process: [{"title":"Nilai","description":"Terangkan tugas dan bincangkan keadaan tapak serta pekerja sesuai."},{"title":"Persetujui kerja","description":"Sahkan kadar sejam, tempahan minimum, alat ganti, perjalanan dan caj dalam sebut harga bertulis."},{"title":"Jalankan dan serah","description":"Jalankan kerja dipersetujui dan bincangkan semakan serta isu yang masih ada."}],
      faqs: [
        { question: "Apakah tempahan minimum?", answer: "Harga bermula katalog ialah RM80 setiap jam. Tempahan minimum, perjalanan dan caj lain bergantung pada sebut harga; sahkan sebelum lawatan." },
        { question: "Bolehkah saya bekalkan alat ganti sendiri?", answer: "Bincangkan sama ada alat ganti yang dibekalkan pemilik sesuai dan diterima. Sahkan keserasian, tanggungjawab dan caj dalam sebut harga bertulis." },
        { question: "Boleh satu lawatan selesaikan beberapa kerja?", answer: "Beberapa kerja boleh dibincangkan untuk satu lawatan, tertakluk pada skop, masa dan tenaga kerja. Sahkan senarai dan caj dalam sebut harga bertulis." },
      ],
    },
    zh: {
      name: "按小时家居维修服务",
      h1: "吉隆坡与雪兰莪按小时家居维修服务",
      metaDescription:
        "按小时计算的家居维修服务每小时从 RM80 起。请在书面报价中确认适用工作、最低预订时间、零件及费用。",
      title: "Renovix Home Services | 吉隆坡与雪兰莪按小时维修",
      lead:
        "预订前请讨论工作及现场情况，并在书面报价中确认工作、时薪、最低预订时间、零件、交通及其他费用。",
      suitableFor: [
        "多项独立小修，适合一次上门一并处理。",
        "出租或较旧房屋的日常磨损。",
        "自己动手太难、但找承包商又太大的工作。",
      ],
      includes: ["确认工作清单、合适人员及预计时间","确认时薪、最低预订、零件及人工","确认交通、上门及其他费用"],
      excludes: ["确认包含哪些工作和零件","确认专业工程及任何单独费用"],
      costFactors: [{"title":"时间与工作","description":"工作类型、时长及最低预订可能影响报价。"},{"title":"零件与人工","description":"每项工作的兼容性、供应和人工需确认。"},{"title":"交通与通道","description":"位置、停车、通道及上门费用需要确认。"}],
      materials: [{"title":"零件及材料","description":"施工前请讨论屋主或承包商供应的零件、适用性及费用。"}],
      process: [{"title":"评估","description":"说明工作，并讨论现场条件及合适人员。"},{"title":"确认工作","description":"在书面报价中确认时薪、最低预订、零件、交通及费用。"},{"title":"施工与交付","description":"进行约定工作，并讨论检查及任何尚存问题。"}],
      faqs: [
        { question: "最低预订多久？", answer: "目录起价为每小时 RM80。最低预订时间、交通及其他费用取决于报价；请在上门前确认。" },
        { question: "我可以自备零件吗？", answer: "请讨论是否接受屋主自备零件及其是否合适，并在书面报价中确认兼容性、责任及费用。" },
        { question: "一次上门能处理多项小修吗？", answer: "可讨论一次上门处理多项工作，但须视范围、时间及人员而定。请在书面报价中确认清单及费用。" },
      ],
    },
  },
  {
    slug: "door-repair",
    serviceSlug: "handyman",
    pricingId: "handyman-door",
    standaloneSearchIntent: true,
    relatedProblems: ["door-problems", "lock-problems"],
    en: {
      name: "Door Repair & Lock Replacement",
      h1: "Door Repair & Lock Replacement in Kuala Lumpur & Selangor",
      metaDescription:
        "Door repair and lock replacement start from RM280 per job. Confirm assessment, parts, labour and charges in the written quotation.",
      title: "Renovix Home Services | Door Repair & Lock Replacement",
      lead:
        "Door and lock problems can have different causes. Assess the door, frame and hardware, then confirm the repair, parts and charges in the written quotation.",
      suitableFor: [
        "Doors that drag on the frame, stick or will not close properly.",
        "Squeaky or dropped hinges and misaligned strike plates.",
        "Faulty, stiff or broken locks, latches and handles.",
      ],
      includes: ["Confirm door, frame and lock assessment","Confirm repair, replacement parts and compatibility","Confirm labour and charges"],
      excludes: ["Confirm whether door, frame, hardware or smart-lock supply is included","Confirm any additional repair and charges"],
      costFactors: [{"title":"Door and frame","description":"Condition, alignment and access affect the work."},{"title":"Hardware","description":"Lock type, compatibility, supply and available parts affect the quotation."},{"title":"Repair extent","description":"Repair or replacement depends on assessment and agreed scope."}],
      materials: [{"title":"Parts and materials","description":"Discuss compatibility and availability of the selected lock or hardware; confirm who supplies it and all charges in writing."}],
      process: [{"title":"Assess","description":"Assess the door, frame and hardware before selecting a repair."},{"title":"Agree the work","description":"Confirm repair, parts, compatibility, testing and charges in the written quotation."},{"title":"Repair and check","description":"Carry out agreed work and discuss operation and any remaining issues."}],
      faqs: [
        { question: "Do I need a new door, or can it be repaired?", answer: "Repair or replacement depends on the condition of the door and frame. Discuss the options and quotation after assessment." },
        { question: "Can you fit a lock I already bought?", answer: "Discuss whether the owner-supplied lock is compatible and suitable. Confirm installation, parts and charges in the written quotation." },
        { question: "My door sticks when it rains.", answer: "Sticking can have several causes, including moisture or alignment. Have the door and frame assessed before selecting a repair." },
      ],
    },
    ms: {
      name: "Pembaikan Pintu & Penggantian Kunci",
      h1: "Pembaikan Pintu & Penggantian Kunci di Kuala Lumpur & Selangor",
      metaDescription:
        "Pembaikan pintu dan penggantian kunci bermula dari RM280 setiap kerja. Sahkan penilaian, alat ganti, tenaga kerja dan caj dalam sebut harga bertulis.",
      title: "Renovix Home Services | Pembaikan Pintu & Kunci di KL & Selangor",
      lead:
        "Masalah pintu dan kunci boleh mempunyai punca berbeza. Nilai pintu, bingkai dan kelengkapan, kemudian sahkan pembaikan, alat ganti dan caj dalam sebut harga bertulis.",
      suitableFor: [
        "Pintu yang menggesel bingkai, macet atau tidak boleh ditutup dengan betul.",
        "Engsel berdecit atau kendur dan plat kunci tidak sejajar.",
        "Kunci, selak atau pemegang yang rosak, keras atau patah.",
      ],
      includes: ["Sahkan penilaian pintu, bingkai dan kunci","Sahkan pembaikan, alat ganti dan keserasian","Sahkan tenaga kerja dan caj"],
      excludes: ["Sahkan sama ada bekalan pintu, bingkai, kelengkapan atau kunci pintar termasuk","Sahkan pembaikan tambahan dan caj"],
      costFactors: [{"title":"Pintu dan bingkai","description":"Keadaan, penjajaran dan akses mempengaruhi kerja."},{"title":"Kelengkapan","description":"Jenis kunci, keserasian, bekalan dan alat ganti mempengaruhi sebut harga."},{"title":"Tahap pembaikan","description":"Pembaikan atau penggantian bergantung pada penilaian dan skop dipersetujui."}],
      materials: [{"title":"Alat ganti dan bahan","description":"Bincangkan keserasian dan ketersediaan kunci atau kelengkapan; sahkan pembekal dan semua caj secara bertulis."}],
      process: [{"title":"Nilai","description":"Nilai pintu, bingkai dan kelengkapan sebelum memilih pembaikan."},{"title":"Persetujui kerja","description":"Sahkan pembaikan, alat ganti, keserasian, ujian dan caj dalam sebut harga bertulis."},{"title":"Baiki dan semak","description":"Jalankan kerja dipersetujui dan bincangkan operasi serta isu yang masih ada."}],
      faqs: [
        { question: "Perlukah pintu baharu atau boleh dibaiki?", answer: "Pembaikan atau penggantian bergantung pada keadaan pintu dan bingkai. Bincangkan pilihan dan sebut harga selepas penilaian." },
        { question: "Bolehkah anda pasang kunci yang saya beli?", answer: "Bincangkan sama ada kunci bekalan pemilik serasi dan sesuai. Sahkan pemasangan, alat ganti dan caj dalam sebut harga bertulis." },
        { question: "Pintu saya macet bila hujan.", answer: "Pintu macet boleh berpunca daripada kelembapan, penjajaran atau sebab lain. Nilai pintu dan bingkai sebelum memilih pembaikan." },
      ],
    },
    zh: {
      name: "门维修与锁具更换",
      h1: "吉隆坡与雪兰莪门维修与锁具更换",
      metaDescription:
        "门维修及换锁每项从 RM280 起。请在书面报价中确认评估、零件、人工及费用。",
      title: "Renovix Home Services | 吉隆坡与雪兰莪门维修与锁具更换",
      lead:
        "门和锁的问题可能有不同原因。请先评估门、门框及五金，再在书面报价中确认维修、零件及费用。",
      suitableFor: [
        "门拖擦门框、卡住或无法关紧。",
        "铰链异响、下垂或锁舌片错位。",
        "故障、生硬或损坏的锁、插销与把手。",
      ],
      includes: ["确认门、门框及门锁评估","确认维修、替换零件及兼容性","确认人工及费用"],
      excludes: ["确认是否包含门、门框、五金或智能锁供应","确认额外维修及费用"],
      costFactors: [{"title":"门与门框","description":"状况、对位及通道影响工作。"},{"title":"五金","description":"锁具类型、兼容性、供应及零件影响报价。"},{"title":"维修范围","description":"维修或更换取决于评估及约定范围。"}],
      materials: [{"title":"零件及材料","description":"请讨论所选锁具或五金的兼容性及供应情况，并书面确认供应方和所有费用。"}],
      process: [{"title":"评估","description":"选择维修前评估门、门框及五金。"},{"title":"确认工作","description":"在书面报价中确认维修、零件、兼容性、测试及费用。"},{"title":"维修与检查","description":"进行约定工作，并讨论操作及任何尚存问题。"}],
      faqs: [
        { question: "需要换新门还是可以维修？", answer: "维修还是更换取决于门及门框的状况。请在评估后讨论方案和报价。" },
        { question: "可以安装我自己买的锁吗？", answer: "请讨论屋主自备门锁是否兼容及合适，并在书面报价中确认安装、零件及费用。" },
        { question: "下雨时门会卡住。", answer: "门卡住可能由潮湿、对位或其他原因造成。选择维修方式前请评估门和门框。" },
      ],
    },
  },
  {
    slug: "mounting-installation",
    serviceSlug: "handyman",
    pricingId: "handyman-mounting",
    standaloneSearchIntent: true,
    relatedProblems: ["tv-mounting", "shelf-installation", "curtain-installation"],
    en: {
      name: "TV Mounting & Shelf Installation",
      h1: "TV Mounting & Shelf Installation in Kuala Lumpur & Selangor",
      metaDescription:
        "TV mounting and shelf installation start from RM380 per unit. Confirm wall assessment, brackets, installation and charges in the written quotation.",
      title: "Renovix Home Services | TV Mounting & Shelf Installation",
      lead:
        "Mounting suitability depends on the wall, support, load, fixings and concealed services. Have the site assessed before installation and confirm the work and materials in the written quotation.",
      suitableFor: [
        "Wall-mounting a television at a comfortable viewing height.",
        "Fitting shelves, curtain tracks, mirrors and hooks securely.",
        "Plasterboard, brick or concrete walls where the correct anchor matters.",
      ],
      includes: ["Confirm wall, support, intended load and concealed services assessment","Confirm bracket, fixings, installation and testing","Confirm cable work, access and charges"],
      excludes: ["Confirm who supplies the bracket and fixings","Confirm any qualified electrical work and separate charges"],
      costFactors: [{"title":"Wall and support","description":"Wall material, support and concealed services require site assessment."},{"title":"Load and fixings","description":"The item, bracket and intended load affect the proposed fixing system."},{"title":"Access and cable work","description":"Height, access and any electrical work affect the quotation."}],
      materials: [{"title":"Parts and materials","description":"A bracket or anchor rating alone does not establish wall suitability. Assess the complete support and confirm the chosen hardware and supply in the quotation."}],
      process: [{"title":"Assess","description":"Assess the wall, supporting structure, intended load, concealed services and safe access before selecting fixings."},{"title":"Agree the work","description":"Confirm hardware, installation, cable arrangements and charges in the written quotation."},{"title":"Install and check","description":"Carry out agreed work and checks; electrical work must be performed by appropriately qualified personnel."}],
      faqs: [
        { question: "Can you mount on a plasterboard wall?", answer: "Not every plasterboard wall is suitable. Have the wall, supporting structure and intended load assessed before choosing fixings; do not rely on anchor ratings alone." },
        { question: "Do you supply the bracket?", answer: "Discuss bracket compatibility and supply after assessment. Confirm the bracket, installation and charges in the written quotation." },
        { question: "Can you hide the cables?", answer: "Discuss cable routing and the scope before work. Electrical work must be assessed and performed by appropriately qualified personnel; confirm any separate charges." },
      ],
    },
    ms: {
      name: "Pemasangan TV & Rak di Dinding",
      h1: "Pemasangan TV & Rak di Dinding di Kuala Lumpur & Selangor",
      metaDescription:
        "Pemasangan TV dan rak bermula dari RM380 setiap unit. Sahkan penilaian dinding, pendakap, pemasangan dan caj dalam sebut harga bertulis.",
      title: "Renovix Home Services | Pemasangan TV & Rak di KL & Selangor",
      lead:
        "Kesesuaian pemasangan bergantung pada dinding, sokongan, beban, pengikat dan perkhidmatan tersembunyi. Nilai tapak sebelum pemasangan dan sahkan kerja serta bahan dalam sebut harga bertulis.",
      suitableFor: [
        "Memasang televisyen di dinding pada ketinggian tontonan yang selesa.",
        "Memasang rak, trek langsir, cermin dan cangkuk dengan kukuh.",
        "Dinding plaster, bata atau konkrit di mana jenis anchor yang betul penting.",
      ],
      includes: ["Sahkan penilaian dinding, sokongan, beban dan servis tersembunyi","Sahkan pendakap, pengikat, pemasangan dan ujian","Sahkan kerja kabel, akses dan caj"],
      excludes: ["Sahkan pembekal pendakap dan pengikat","Sahkan kerja elektrik berkelayakan dan caj berasingan"],
      costFactors: [{"title":"Dinding dan sokongan","description":"Bahan dinding, sokongan dan servis tersembunyi memerlukan penilaian tapak."},{"title":"Beban dan pengikat","description":"Item, pendakap dan beban mempengaruhi sistem pengikat."},{"title":"Akses dan kerja kabel","description":"Ketinggian, akses dan kerja elektrik mempengaruhi sebut harga."}],
      materials: [{"title":"Alat ganti dan bahan","description":"Kadar pendakap atau penambat sahaja tidak menentukan kesesuaian dinding. Nilai keseluruhan sokongan dan sahkan kelengkapan serta bekalan dalam sebut harga."}],
      process: [{"title":"Nilai","description":"Nilai dinding, struktur sokongan, beban, servis tersembunyi dan akses selamat sebelum memilih pengikat."},{"title":"Persetujui kerja","description":"Sahkan kelengkapan, pemasangan, aturan kabel dan caj dalam sebut harga bertulis."},{"title":"Pasang dan semak","description":"Jalankan kerja dan semakan dipersetujui; kerja elektrik mesti dilakukan oleh orang berkelayakan yang sesuai."}],
      faqs: [
        { question: "Boleh pasang pada dinding plaster?", answer: "Tidak semua dinding plasterboard sesuai. Nilai dinding, struktur sokongan dan beban sebelum memilih pengikat; jangan bergantung pada kadar penambat sahaja." },
        { question: "Adakah anda bekalkan pendakap?", answer: "Bincangkan keserasian dan bekalan pendakap selepas penilaian. Sahkan pendakap, pemasangan dan caj dalam sebut harga bertulis." },
        { question: "Boleh sembunyikan kabel?", answer: "Bincangkan laluan kabel dan skop sebelum kerja. Kerja elektrik mesti dinilai dan dilakukan oleh orang berkelayakan yang sesuai; sahkan caj berasingan." },
      ],
    },
    zh: {
      name: "电视挂架与层架安装",
      h1: "吉隆坡与雪兰莪电视挂架与层架安装",
      metaDescription:
        "电视挂装及层架安装每件从 RM380 起。请在书面报价中确认墙面评估、支架、安装及费用。",
      title: "Renovix Home Services | 吉隆坡与雪兰莪电视挂架与层架安装",
      lead:
        "能否挂装取决于墙体、支撑、荷载、固定件及暗藏管线。安装前请评估现场，并在书面报价中确认工作及材料。",
      suitableFor: [
        "将电视以舒适的观看高度挂上墙。",
        "牢固安装层架、窗帘轨、镜子与挂钩。",
        "石膏板、砖墙或混凝土墙，正确锚固尤为关键。",
      ],
      includes: ["确认墙体、支撑、预期荷载及暗藏管线评估","确认支架、固定件、安装及测试","确认线缆工作、施工通道及费用"],
      excludes: ["确认支架和固定件供应方","确认合资格电气工程及单独费用"],
      costFactors: [{"title":"墙体与支撑","description":"墙材、支撑和暗藏管线需要现场评估。"},{"title":"荷载与固定件","description":"物件、支架及预期荷载影响建议固定系统。"},{"title":"通道与线缆","description":"高度、通道及任何电气工程影响报价。"}],
      materials: [{"title":"零件及材料","description":"支架或锚栓额定值本身不能确定墙体是否适合。请评估完整支撑，并在报价中确认所选五金及供应。"}],
      process: [{"title":"评估","description":"选择固定件前评估墙体、支撑结构、预期荷载、暗藏管线及安全通道。"},{"title":"确认工作","description":"在书面报价中确认五金、安装、线缆安排及费用。"},{"title":"安装与检查","description":"进行约定工作及检查；电气工程须由适当合资格人员实施。"}],
      faqs: [
        { question: "可以在石膏板墙上挂装吗？", answer: "并非所有石膏板墙都适合挂装。选择固定件前应评估墙体、支撑结构及预期荷载；不要只依赖锚栓的额定值。" },
        { question: "你们提供支架吗？", answer: "评估后请讨论支架兼容性及供应，并在书面报价中确认支架、安装及费用。" },
        { question: "可以隐藏电线吗？", answer: "施工前请讨论线缆走向及范围。电气工程须由适当合资格人员评估及实施；请确认另收费项目。" },
      ],
    },
  },
  {
    slug: "grout-silicone",
    serviceSlug: "handyman",
    pricingId: "handyman-grout-silicone",
    standaloneSearchIntent: true,
    relatedProblems: ["minor-home-repairs", "bathroom-tile-problems", "tile-grout-problems"],
    en: {
      name: "Regrout & Silicone Recaulking",
      h1: "Regrout & Silicone Recaulking in Kuala Lumpur & Selangor",
      metaDescription:
        "Regrouting and silicone work start from RM280 per job. Confirm assessment, preparation, materials and charges in the written quotation.",
      title: "Renovix Home Services | Regrout & Silicone Recaulking",
      lead:
        "Damaged joints or sealant may have different causes. Assess the area and any moisture source before selecting treatment; grout or silicone alone is not a waterproofing system.",
      suitableFor: [
        "Grout that is cracked, crumbling, stained or harbouring mould.",
        "Blackened or lifting silicone around baths, basins, sinks and showers.",
        "Preparing a bathroom or kitchen before listing or before a full re-tile.",
      ],
      includes: ["Confirm joint, tile and moisture assessment","Confirm grout or sealant selection, preparation and curing","Confirm repairs, cleaning and charges"],
      excludes: ["Confirm whether tile replacement, leak investigation or waterproofing is included","Confirm mould remediation and any additional charges"],
      costFactors: [{"title":"Joint condition","description":"The area, existing joints and tile condition affect the proposed work."},{"title":"Moisture and mould","description":"Moisture sources or mould require assessment and suitable treatment."},{"title":"Product and access","description":"Selected product, curing requirements and access affect scope and timing."}],
      materials: [{"title":"Parts and materials","description":"Discuss product compatibility, colour, moisture exposure and manufacturer curing instructions; confirm supply and charges in the quotation."}],
      process: [{"title":"Assess","description":"Assess joints, tiles and possible moisture sources before selecting work."},{"title":"Agree the work","description":"Confirm preparation, grout or silicone, curing, any remediation and charges in the written quotation."},{"title":"Work and hand over","description":"Carry out agreed work and discuss curing and when the area can be used; removal can damage tiles or expose defects."}],
      faqs: [
        { question: "Do I need to re-tile instead of regrouting?", answer: "The appropriate repair depends on tile condition, substrate and moisture source. Have the area assessed before choosing regrouting or replacement." },
        { question: "Will the new silicone stay clean?", answer: "Cleanliness and mould growth depend on moisture, ventilation, product and maintenance. Discuss preparation and the selected product; mould resistance is not a guarantee." },
        { question: "How long does regrouting take?", answer: "Timing and curing depend on the area, conditions and product. Confirm the programme and manufacturer curing requirements before use." },
      ],
    },
    ms: {
      name: "Kerja Semula Grout & Silikon",
      h1: "Kerja Semula Grout & Silikon di Kuala Lumpur & Selangor",
      metaDescription:
        "Kerja grout dan silikon bermula dari RM280 setiap kerja. Sahkan penilaian, penyediaan, bahan dan caj dalam sebut harga bertulis.",
      title: "Renovix Home Services | Kerja Semula Grout & Silikon",
      lead:
        "Sambungan atau pengedap rosak boleh mempunyai punca berbeza. Nilai kawasan dan punca kelembapan sebelum memilih rawatan; grout atau silikon sahaja bukan sistem kalis air.",
      suitableFor: [
        "Grout yang retak, hancur, bernoda atau berkulat.",
        "Silikon yang menghitam atau terangkat di sekeliling tab, besen, sinki dan pancuran.",
        "Menyediakan bilik air atau dapur sebelum disenaraikan atau sebelum jubin semula penuh.",
      ],
      includes: ["Sahkan penilaian sambungan, jubin dan kelembapan","Sahkan grout atau pengedap, penyediaan dan pengerasan","Sahkan pembaikan, pembersihan dan caj"],
      excludes: ["Sahkan sama ada penggantian jubin, siasatan kebocoran atau kalis air termasuk","Sahkan pemulihan kulat dan caj tambahan"],
      costFactors: [{"title":"Keadaan sambungan","description":"Kawasan, sambungan dan keadaan jubin mempengaruhi kerja."},{"title":"Kelembapan dan kulat","description":"Punca kelembapan atau kulat memerlukan penilaian dan rawatan sesuai."},{"title":"Produk dan akses","description":"Produk, pengerasan dan akses mempengaruhi skop serta masa."}],
      materials: [{"title":"Alat ganti dan bahan","description":"Bincangkan keserasian produk, warna, pendedahan lembapan dan arahan pengerasan pengilang; sahkan bekalan serta caj dalam sebut harga."}],
      process: [{"title":"Nilai","description":"Nilai sambungan, jubin dan kemungkinan punca kelembapan sebelum memilih kerja."},{"title":"Persetujui kerja","description":"Sahkan penyediaan, grout atau silikon, pengerasan, pemulihan dan caj dalam sebut harga bertulis."},{"title":"Jalankan dan serah","description":"Jalankan kerja dipersetujui dan bincangkan pengerasan serta penggunaan kawasan; pembuangan boleh merosakkan jubin atau mendedahkan kecacatan."}],
      faqs: [
        { question: "Perlukah jubin semula?", answer: "Pembaikan sesuai bergantung pada keadaan jubin, substrat dan punca kelembapan. Nilai kawasan sebelum memilih grout semula atau penggantian." },
        { question: "Silikon baharu kekal bersih?", answer: "Kebersihan dan pertumbuhan kulat bergantung pada kelembapan, pengudaraan, produk dan penjagaan. Bincangkan penyediaan dan produk; ketahanan kulat bukan jaminan." },
        { question: "Berapa lama kerja semula grout?", answer: "Masa kerja dan pengerasan bergantung pada kawasan, keadaan dan produk. Sahkan jadual dan keperluan pengerasan pengilang sebelum digunakan." },
      ],
    },
    zh: {
      name: "重新填缝与硅胶密封",
      h1: "吉隆坡与雪兰莪重新填缝与硅胶密封",
      metaDescription:
        "重新填缝及硅胶施工每项从 RM280 起。请在书面报价中确认评估、准备、材料及费用。",
      title: "Renovix Home Services | 吉隆坡与雪兰莪重新填缝与硅胶密封",
      lead:
        "接缝或密封胶损坏可能有不同原因。选择处理方式前请评估区域及潮湿来源；填缝剂或硅胶本身不是防水系统。",
      suitableFor: [
        "开裂、粉化、有污渍或发霉的填缝剂。",
        "浴缸、面盆、水槽与花洒周围发黑或翘起的硅胶。",
        "在挂牌出售或整体重铺瓷砖前整理浴室或厨房。",
      ],
      includes: ["确认接缝、瓷砖及潮湿评估","确认填缝剂或密封胶、准备及固化","确认维修、清洁及费用"],
      excludes: ["确认是否包含换砖、漏水调查或防水","确认霉菌处理及额外费用"],
      costFactors: [{"title":"接缝状况","description":"面积、现有接缝及瓷砖状况影响拟议工作。"},{"title":"潮湿与霉菌","description":"潮湿来源或霉菌需要评估和适当处理。"},{"title":"产品及通道","description":"所选产品、固化要求及通道影响范围和时间。"}],
      materials: [{"title":"零件及材料","description":"请讨论产品兼容性、颜色、潮湿环境及厂家固化说明，并在报价中确认供应和费用。"}],
      process: [{"title":"评估","description":"选择工作前评估接缝、瓷砖及可能的潮湿来源。"},{"title":"确认工作","description":"在书面报价中确认准备、填缝剂或硅胶、固化、任何处理及费用。"},{"title":"施工与交付","description":"进行约定工作并讨论固化及何时可使用；拆除可能损坏瓷砖或暴露缺陷。"}],
      faqs: [
        { question: "需要重铺瓷砖而不是重新填缝吗？", answer: "合适维修取决于瓷砖、基层及潮湿来源。选择重新填缝或更换前请评估现场。" },
        { question: "新的硅胶能保持干净吗？", answer: "清洁程度及霉菌生长取决于潮湿、通风、产品和保养。请讨论准备工作及所选产品；防霉性能并非保证。" },
        { question: "重新填缝需要多久？", answer: "施工及固化时间取决于面积、环境及产品。使用前请确认时间安排及厂家固化要求。" },
      ],
    },
  },
  {
    slug: "minor-repairs",
    serviceSlug: "handyman",
    pricingId: "handyman-small-repair",
    standaloneSearchIntent: true,
    relatedProblems: ["minor-home-repairs", "door-problems", "lock-problems"],
    en: {
      name: "Minor Home Repairs",
      h1: "Minor Home Repairs in Kuala Lumpur & Selangor",
      metaDescription:
        "Minor home repairs start from RM280 per job. Confirm the tasks, parts, labour, minimum booking and charges in the written quotation.",
      title: "Renovix Home Services | Minor Home Repairs in KL & Selangor",
      lead:
        "Small repair needs vary by site. Describe the tasks for assessment and confirm suitable personnel, parts, labour and any call-out charges in the written quotation.",
      suitableFor: [
        "Collections of small fixes better done in one visit.",
        "Rental homes where small faults need quick attention.",
        "Everyday wear-and-tear that DIY has not solved.",
      ],
      includes: ["Confirm each task, suitable personnel and assessment","Confirm parts, labour, testing and reinstatement","Confirm minimum booking, travel and charges"],
      excludes: ["Confirm whether specialist, electrical or structural work is included","Confirm who supplies parts and any separate fees"],
      costFactors: [{"title":"Task and time","description":"The nature and number of tasks and minimum booking affect the quotation."},{"title":"Parts and labour","description":"Availability, compatibility and supply need confirmation; charges are not assumed at cost."},{"title":"Travel and access","description":"Location, parking, access and any call-out fees affect arrangements."}],
      materials: [{"title":"Parts and materials","description":"Confirm the parts required, who supplies them and all charges in the written quotation."}],
      process: [{"title":"Assess","description":"Describe each task so scope and suitable personnel can be assessed."},{"title":"Agree the work","description":"Confirm tasks, parts, labour, travel and charges in the written quotation."},{"title":"Repair and hand over","description":"Carry out agreed work and discuss checks and outstanding issues; specialist work requires appropriately qualified personnel."}],
      faqs: [
        { question: "What counts as a minor repair?", answer: "The scope depends on the task and assessment. Describe each job; electrical and other specialist work require appropriately qualified personnel." },
        { question: "Do you carry parts with you?", answer: "Parts availability depends on the task. Confirm who supplies them, compatibility and charges in the written quotation." },
        { question: "Can you come for just one small job?", answer: "A single task may be possible subject to availability and site assessment. Confirm minimum booking, travel and any other charges before the visit." },
      ],
    },
    ms: {
      name: "Pembaikan Kecil Rumah",
      h1: "Pembaikan Kecil Rumah di Kuala Lumpur & Selangor",
      metaDescription:
        "Pembaikan kecil rumah bermula dari RM280 setiap kerja. Sahkan tugas, alat ganti, tenaga kerja, tempahan minimum dan caj dalam sebut harga bertulis.",
      title: "Renovix Home Services | Pembaikan Kecil Rumah di KL & Selangor",
      lead:
        "Keperluan pembaikan kecil berbeza mengikut tapak. Terangkan tugas untuk penilaian dan sahkan tenaga kerja sesuai, alat ganti serta caj panggilan dalam sebut harga bertulis.",
      suitableFor: [
        "Kumpulan pembaikan kecil yang lebih baik dalam satu lawatan.",
        "Rumah sewa dengan kerosakan kecil yang perlu perhatian segera.",
        "Haus dan lusuh harian yang belum diselesaikan sendiri.",
      ],
      includes: ["Sahkan setiap tugas, pekerja sesuai dan penilaian","Sahkan alat ganti, tenaga kerja, ujian dan pemulihan","Sahkan tempahan minimum, perjalanan dan caj"],
      excludes: ["Sahkan sama ada kerja pakar, elektrik atau struktur termasuk","Sahkan pembekal alat ganti dan yuran berasingan"],
      costFactors: [{"title":"Tugas dan masa","description":"Jenis dan bilangan tugas serta tempahan minimum mempengaruhi sebut harga."},{"title":"Alat ganti dan tenaga kerja","description":"Ketersediaan, keserasian dan bekalan perlu disahkan; caj tidak dianggap pada kos."},{"title":"Perjalanan dan akses","description":"Lokasi, parkir, akses dan caj panggilan mempengaruhi aturan."}],
      materials: [{"title":"Alat ganti dan bahan","description":"Sahkan alat ganti diperlukan, pembekal dan semua caj dalam sebut harga bertulis."}],
      process: [{"title":"Nilai","description":"Terangkan setiap tugas supaya skop dan pekerja sesuai dapat dinilai."},{"title":"Persetujui kerja","description":"Sahkan tugas, alat ganti, tenaga kerja, perjalanan dan caj dalam sebut harga bertulis."},{"title":"Baiki dan serah","description":"Jalankan kerja dipersetujui dan bincangkan semakan serta isu tertunggak; kerja pakar memerlukan orang berkelayakan yang sesuai."}],
      faqs: [
        { question: "Apa itu pembaikan kecil?", answer: "Skop bergantung pada tugas dan penilaian. Terangkan setiap kerja; kerja elektrik dan bidang khusus memerlukan orang berkelayakan yang sesuai." },
        { question: "Adakah anda bawa alat ganti?", answer: "Ketersediaan alat ganti bergantung pada tugas. Sahkan pembekal, keserasian dan caj dalam sebut harga bertulis." },
        { question: "Boleh datang untuk satu kerja kecil?", answer: "Satu tugas mungkin boleh dilakukan tertakluk pada ketersediaan dan penilaian tapak. Sahkan tempahan minimum, perjalanan dan caj lain sebelum lawatan." },
      ],
    },
    zh: {
      name: "家居小修",
      h1: "吉隆坡与雪兰莪家居小修",
      metaDescription:
        "家居小修每项从 RM280 起。请在书面报价中确认工作、零件、人工、最低预订及费用。",
      title: "Renovix Home Services | 吉隆坡与雪兰莪家居小修",
      lead:
        "小修需求因现场而异。请说明工作以便评估，并在书面报价中确认合适人员、零件、人工及上门费用。",
      suitableFor: [
        "多项小修，适合一次上门完成。",
        "出租房屋需尽快处理的小故障。",
        "自己动手仍未解决的日常磨损。",
      ],
      includes: ["确认每项工作、合适人员及评估","确认零件、人工、测试及复原","确认最低预订、交通及费用"],
      excludes: ["确认是否包含专业、电气或结构工程","确认零件供应方及单独费用"],
      costFactors: [{"title":"工作与时间","description":"工作性质、数量及最低预订影响报价。"},{"title":"零件与人工","description":"供应情况、兼容性及供应方需要确认；不假定按成本收费。"},{"title":"交通与通道","description":"位置、停车、通道及上门费影响安排。"}],
      materials: [{"title":"零件及材料","description":"请在书面报价中确认所需零件、供应方及所有费用。"}],
      process: [{"title":"评估","description":"请说明每项工作，以便评估范围及合适人员。"},{"title":"确认工作","description":"在书面报价中确认工作、零件、人工、交通及费用。"},{"title":"维修与交付","description":"进行约定工作，并讨论检查及尚存问题；专业工程需要适当合资格人员。"}],
      faqs: [
        { question: "什么算小修？", answer: "范围取决于工作及评估。请说明每项工作；电气及其他专业工程需要适当合资格人员。" },
        { question: "你们随身带零件吗？", answer: "零件供应取决于工作。请在书面报价中确认供应方、兼容性及费用。" },
        { question: "只来做一个很小的工作可以吗？", answer: "视乎人员及现场评估，可能可以处理单项工作。请在上门前确认最低预订、交通及其他费用。" },
      ],
    },
  },
];
