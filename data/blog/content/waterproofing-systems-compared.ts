import type { ArticleDefinition } from "../types";

/**
 * Backlog item 6 — comparison: cementitious vs PU vs torch-on waterproofing.
 * Supports the waterproofing pillar; the systems described are the ones
 * already named on that pillar page.
 */
export const waterproofingSystemsCompared: ArticleDefinition = {
  slug: "waterproofing-systems-compared",
  category: "materials",
  intents: ["material-comparison", "decision-guide", "lifespan", "installation"],
  published: "2026-09-04",
  relatedServices: ["waterproofing", "tiling", "ceiling-partition", "painting"],
  relatedSubServices: ["bathroom-waterproofing", "flat-roof-waterproofing", "balcony-waterproofing", "wall-seepage", "pu-injection"],
  relatedProblems: [
    "roof-leakage",
    "bathroom-leakage",
    "balcony-leakage",
    "wall-seepage",
    "damp-walls",
    "water-stains",
  ],
  relatedLocations: [
    "kuala-lumpur/cheras",
    "kuala-lumpur/kepong",
    "selangor/klang",
    "selangor/rawang",
    "selangor/setia-alam",
    "selangor/bandar-mahkota-cheras",
  ],
  relatedProjects: [],
  pricingIds: [
    "waterproofing-bathroom-hack",
    "waterproofing-flat-roof",
    "waterproofing-balcony",
    "waterproofing-wall-seepage",
    "waterproofing-pu-injection",
  ],
  en: {
    title: "Renovix Home Services | Cementitious vs PU vs Torch-On",
    metaDescription:
      "Compare waterproofing systems for bathrooms, balconies, roofs and walls in Kuala Lumpur and Selangor. Discuss assessment, suitability and quotation scope.",
    h1: "Cementitious vs PU vs Torch-On Waterproofing: Which System for Which Surface",
    excerpt:
      "Compare waterproofing options and their limitations; system selection depends on the assessed source, substrate, exposure and manufacturer instructions.",
    question: "Which waterproofing system should I use — cementitious, PU or torch-on?",
    answer:
      "There is no universal system for every leak or surface. Cementitious, liquid-applied and sheet systems have different product requirements; PU injection targets an assessed leak path rather than waterproofing an entire surface. A suitable professional should assess the source, substrate, drainage, access and selected product before work is specified. Confirm availability, testing, reinstatement and charges in the written quotation.",
    keyPoints: ["System compatibility depends on the specific product, substrate, exposure and installation instructions.","Tiles and grout alone do not replace a suitable wet-area waterproofing system.","PU injection may address an assessed path; it is not a whole-surface membrane or a guaranteed permanent cure.","Torch-on work involves open flame and requires appropriate trained personnel, fire precautions and site permissions.","Catalogue prices below are starting prices for separate services, not prices or guaranteed availability for each system."],
    sections: [
      {
        heading: "The systems compared",
        blocks: [
          {
            type: "table",
            columns: ["System","What to discuss","Potential application","Limitations and checks"],
            rows: [["Cementitious system","Product type, substrate and tile-system compatibility","Some wet areas, subject to assessment","Movement, exposure, curing and manufacturer requirements vary by product"],["Liquid-applied membrane","Product formulation, substrate, preparation and exposure","Some balconies, roofs or other surfaces, subject to assessment","Compatibility, application and UV or traffic resistance vary by product"],["Torch-on sheet","Access, fire precautions, substrate and sheet compatibility","Some roof applications after assessment","Open flame needs appropriate trained personnel, fire precautions and permissions"],["PU injection","Source investigation, injection location and proposed repair","Some identified leakage paths","May treat a path, not the whole surface; results cannot be guaranteed"],["External wall treatment","Moisture source, substrate and proposed coating","Some rain-exposed walls after assessment","A coating is not suitable for every cause, including concealed leaks"]],
          },
        ],
      },
      {
        heading: "Choosing by surface",
        blocks: [
          {
            type: "list",
            items: ["Bathrooms: discuss the wet-area system, drainage, substrate and tile compatibility after assessment.","Balconies: assess leak paths, thresholds, drainage, finishes and building-management requirements.","Roofs: assess access, drainage, substrate, exposure and system compatibility before selection.","Damp walls: investigate rain entry, plumbing, condensation and other possible causes before selecting treatment.","Cracks or joints: discuss investigation and whether injection or another approach is suitable; confirm the proposed scope."],
          },
          {
            type: "callout",
            title: "Details and safety matter",
            text: "Drains, junctions, penetrations and substrate condition need assessment for the selected system. Discuss safe access, building permissions, product compatibility and any testing before work.",
          },
        ],
      },
      {
        heading: "Our waterproofing rates",
        blocks: [
          {
            type: "paragraph",
            text: "The table shows starting prices for separate catalogue services, not prices for individual waterproofing products or a combined package. Confirm the proposed system, preparation, testing, access, reinstatement and charges in the written quotation.",
          },
          {
            type: "pricing",
            pricingIds: [
              "waterproofing-bathroom-hack",
              "waterproofing-flat-roof",
              "waterproofing-balcony",
              "waterproofing-wall-seepage",
              "waterproofing-pu-injection",
            ],
          },
        ],
      },
      {
        heading: "How a proper waterproofing job runs",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Find out where the water is actually coming from",
                description:
                  "Assess visible symptoms and possible sources; further investigation may be necessary before the cause is known.",
              },
              {
                title: "Prepare the substrate",
                description:
                  "Confirm preparation and treatment after assessment, following the selected manufacturer’s instructions.",
              },
              {
                title: "Correct the falls",
                description:
                  "Assess drainage and levels; agree any proposed corrections and responsibility in the quotation.",
              },
              {
                title: "Apply the system to the right thickness",
                description:
                  "Select a compatible system and qualified personnel; confirm materials, application and safe access.",
              },
              {
                title: "Flood test",
                description:
                  "Agree whether testing is appropriate, its method, responsibility, permissions and limitations; testing does not guarantee a permanent result.",
              },
              {
                title: "Protect and finish",
                description:
                  "Confirm curing, protection, finishes, reinstatement, disposal and charges in the written quotation.",
              },
            ],
          },
        ],
      },
      {
        heading: "How long waterproofing lasts",
        blocks: [
          {
            type: "paragraph",
            text: "Performance varies with product, substrate, exposure, application, drainage and maintenance. No permanent result or universal lifespan can be guaranteed. Ask about product instructions, any written warranty terms and their limitations for the proposed work.",
          },
          {
            type: "list",
            items: ["Keep drains clear only where safe to do so; report blocked or inaccessible outlets.","Observe visible joints and finishes from a safe position and report changes.","Arrange an appropriate inspection if new dampness, damage or leakage appears.","Do not access unsafe heights, roofs or damaged areas; consult building management where applicable."],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can I apply PU coating over my bathroom tiles instead of hacking?",
        answer:
          "Some products may be suitable over existing tiles, but the leak path, substrate, exposure and manufacturer instructions must be assessed. Confirm whether removal, testing or another method is needed in the written quotation.",
      },
      {
        question: "Is torch-on better than a liquid membrane?",
        answer:
          "Neither is universally better. Compare the specific products, substrate, exposure, access, fire precautions and professional recommendations before deciding.",
      },
      {
        question: "What is a flood test and why does it matter?",
        answer:
          "A flood test may be considered for some systems and sites, subject to safe conditions, permissions and the selected product. Discuss the method, responsibility and limitations; one test does not guarantee future performance.",
      },
      {
        question: "Do I need to waterproof a balcony that is already tiled?",
        answer:
          "Tiles alone do not establish whether a waterproofing system is present or sound. Assess the balcony, drainage and any leak paths before choosing work; check management requirements where relevant.",
      },
      {
        question: "Will waterproofing fix my damp wall?",
        answer:
          "A damp wall can have several causes, including rain entry, plumbing or condensation. Investigate the source and substrate before selecting treatment; a coating is not a universal solution.",
      },
    ],
    closing:
      "Share safe photos and observations about the affected area. Site assessment and, where applicable, building-management coordination may be needed before a cause, system or written quotation can be confirmed.",
  },
  ms: {
    title: "Renovix Home Services | Kalis Air Simen vs PU vs Torch-On",
    metaDescription:
      "Bandingkan sistem kalis air bilik air, balkoni, bumbung dan dinding di Kuala Lumpur dan Selangor. Bincangkan penilaian, kesesuaian dan skop sebut harga.",
    h1: "Kalis Air Simen vs PU vs Torch-On: Sistem Mana untuk Permukaan Mana",
    excerpt:
      "Bandingkan pilihan kalis air dan hadnya; pemilihan bergantung pada punca, substrat, pendedahan dan arahan pengilang yang dinilai.",
    question: "Sistem kalis air mana yang patut saya guna — simen, PU atau torch-on?",
    answer:
      "Tiada satu sistem yang sesuai untuk setiap kebocoran atau permukaan. Sistem simen, sapuan cecair dan kepingan mempunyai keperluan produk berbeza; suntikan PU menyasarkan laluan bocor yang dinilai, bukan mengalis air seluruh permukaan. Profesional yang sesuai perlu menilai punca, substrat, saliran, akses dan produk sebelum kerja ditentukan. Sahkan ketersediaan, ujian, pemulihan dan caj dalam sebut harga bertulis.",
    keyPoints: ["Keserasian sistem bergantung pada produk, substrat, pendedahan dan arahan pemasangan.","Jubin dan grout sahaja tidak menggantikan sistem kalis air kawasan basah yang sesuai.","Suntikan PU mungkin menangani laluan yang dinilai; ia bukan membran seluruh permukaan atau jaminan penyelesaian kekal.","Kerja torch-on menggunakan api terbuka dan memerlukan personel terlatih, langkah kebakaran serta kebenaran tapak yang sesuai.","Harga katalog di bawah ialah harga bermula untuk servis berasingan, bukan harga atau jaminan ketersediaan bagi setiap sistem."],
    sections: [
      {
        heading: "Perbandingan sistem",
        blocks: [
          {
            type: "table",
            columns: ["Sistem","Perkara untuk dibincangkan","Kemungkinan penggunaan","Had dan semakan"],
            rows: [["Sistem simen","Jenis produk, substrat dan keserasian sistem jubin","Sesetengah kawasan basah, tertakluk pada penilaian","Pergerakan, pendedahan, pengerasan dan keperluan berbeza mengikut produk"],["Membran sapuan cecair","Formulasi produk, substrat, persediaan dan pendedahan","Sesetengah balkoni, bumbung atau permukaan lain selepas penilaian","Keserasian, sapuan dan ketahanan UV atau pijakan berbeza mengikut produk"],["Kepingan torch-on","Akses, langkah kebakaran, substrat dan keserasian kepingan","Sesetengah bumbung selepas penilaian","Api terbuka memerlukan personel terlatih, langkah kebakaran dan kebenaran yang sesuai"],["Suntikan PU","Siasatan punca, lokasi suntikan dan pembaikan dicadangkan","Sesetengah laluan kebocoran yang dikenal pasti","Mungkin merawat satu laluan, bukan seluruh permukaan; hasil tidak dijamin"],["Rawatan dinding luar","Punca lembapan, substrat dan salutan dicadangkan","Sesetengah dinding terdedah hujan selepas penilaian","Salutan tidak sesuai untuk setiap punca, termasuk kebocoran tersembunyi"]],
          },
        ],
      },
      {
        heading: "Memilih mengikut permukaan",
        blocks: [
          {
            type: "list",
            items: ["Bilik air: bincangkan sistem kawasan basah, saliran, substrat dan keserasian jubin selepas penilaian.","Balkoni: nilai laluan bocor, ambang, saliran, kemasan dan keperluan pengurusan bangunan.","Bumbung: nilai akses, saliran, substrat, pendedahan dan keserasian sistem sebelum memilih.","Dinding lembap: siasat kemasukan hujan, paip, pemeluwapan dan punca lain sebelum memilih rawatan.","Retak atau sambungan: bincangkan siasatan dan kesesuaian suntikan atau kaedah lain; sahkan skop dicadangkan."],
          },
          {
            type: "callout",
            title: "Perincian dan keselamatan penting",
            text: "Saliran, sambungan, penembusan dan keadaan substrat perlu dinilai untuk sistem pilihan. Bincangkan akses selamat, kebenaran bangunan, keserasian produk dan sebarang ujian sebelum kerja.",
          },
        ],
      },
      {
        heading: "Kadar kerja kalis air kami",
        blocks: [
          {
            type: "paragraph",
            text: "Jadual menunjukkan harga bermula untuk servis katalog berasingan, bukan harga produk kalis air tertentu atau pakej gabungan. Sahkan sistem, persediaan, ujian, akses, pemulihan dan caj dalam sebut harga bertulis.",
          },
          {
            type: "pricing",
            pricingIds: [
              "waterproofing-bathroom-hack",
              "waterproofing-flat-roof",
              "waterproofing-balcony",
              "waterproofing-wall-seepage",
              "waterproofing-pu-injection",
            ],
          },
        ],
      },
      {
        heading: "Bagaimana kerja kalis air yang betul dijalankan",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Cari dari mana air sebenarnya datang",
                description:
                  "Nilai tanda dan kemungkinan punca; siasatan lanjut mungkin diperlukan sebelum punca diketahui.",
              },
              {
                title: "Sediakan permukaan",
                description:
                  "Sahkan persediaan dan rawatan selepas penilaian, mengikut arahan pengilang produk pilihan.",
              },
              {
                title: "Betulkan kecerunan",
                description:
                  "Nilai saliran dan aras; persetujui pembetulan serta tanggungjawab dalam sebut harga.",
              },
              {
                title: "Sapu sistem pada ketebalan yang betul",
                description:
                  "Pilih sistem serasi dan personel berkelayakan; sahkan bahan, sapuan dan akses selamat.",
              },
              {
                title: "Ujian air bertakung",
                description:
                  "Persetujui sama ada ujian sesuai, kaedah, tanggungjawab, kebenaran dan hadnya; ujian tidak menjamin hasil kekal.",
              },
              {
                title: "Lindungi dan kemaskan",
                description:
                  "Sahkan pengerasan, perlindungan, kemasan, pemulihan, pelupusan dan caj dalam sebut harga bertulis.",
              },
            ],
          },
        ],
      },
      {
        heading: "Berapa lama kalis air bertahan",
        blocks: [
          {
            type: "paragraph",
            text: "Prestasi berbeza mengikut produk, substrat, pendedahan, sapuan, saliran dan penyelenggaraan. Tiada hasil kekal atau jangka hayat sejagat boleh dijamin. Tanya arahan produk, sebarang syarat jaminan bertulis dan hadnya untuk kerja dicadangkan.",
          },
          {
            type: "list",
            items: ["Pastikan saliran tidak tersumbat hanya jika selamat; laporkan saluran yang tersumbat atau tidak boleh diakses.","Perhatikan sambungan dan kemasan yang kelihatan dari tempat selamat dan laporkan perubahan.","Aturkan pemeriksaan sesuai jika lembapan, kerosakan atau kebocoran baharu muncul.","Jangan akses tempat tinggi, bumbung atau kawasan rosak yang tidak selamat; rujuk pengurusan bangunan jika berkaitan."],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Bolehkah saya sapu salutan PU di atas jubin bilik air tanpa memecah?",
        answer:
          "Sesetengah produk mungkin sesuai di atas jubin, tetapi laluan bocor, substrat, pendedahan dan arahan pengilang perlu dinilai. Sahkan sama ada pembuangan, ujian atau kaedah lain diperlukan dalam sebut harga bertulis.",
      },
      {
        question: "Adakah torch-on lebih baik daripada membran cecair?",
        answer:
          "Tiada yang sentiasa lebih baik. Bandingkan produk, substrat, pendedahan, akses, langkah kebakaran dan nasihat profesional sebelum memilih.",
      },
      {
        question: "Apa itu ujian air bertakung dan kenapa ia penting?",
        answer:
          "Ujian takungan mungkin dipertimbangkan untuk sesetengah sistem dan tapak, tertakluk pada keadaan selamat, kebenaran dan produk pilihan. Bincangkan kaedah, tanggungjawab dan hadnya; satu ujian tidak menjamin prestasi masa hadapan.",
      },
      {
        question: "Perlukah saya mengalis-airkan balkoni yang sudah berjubin?",
        answer:
          "Jubin sahaja tidak membuktikan sistem kalis air wujud atau berkeadaan baik. Nilai balkoni, saliran dan laluan bocor sebelum memilih kerja; semak keperluan pengurusan jika berkaitan.",
      },
      {
        question: "Adakah kerja kalis air akan membaiki dinding lembap saya?",
        answer:
          "Dinding lembap boleh mempunyai beberapa punca, termasuk hujan, paip atau pemeluwapan. Siasat punca dan substrat sebelum memilih rawatan; salutan bukan penyelesaian sejagat.",
      },
    ],
    closing:
      "Kongsikan gambar yang diambil dengan selamat dan pemerhatian kawasan terjejas. Penilaian tapak dan penyelarasan pengurusan bangunan jika berkaitan mungkin diperlukan sebelum punca, sistem atau sebut harga bertulis disahkan.",
  },
  zh: {
    title: "Renovix Home Services | 水泥基、PU 与热熔卷材防水对比（马来西亚）",
    metaDescription:
      "比较吉隆坡与雪兰莪浴室、阳台、屋顶及墙面防水系统；请讨论评估、适用性及报价范围。",
    h1: "水泥基、PU 与热熔卷材防水：哪种系统配哪种基面",
    excerpt:
      "比较防水选择及其限制；系统选择取决于评估后的来源、基层、环境及厂家说明。",
    question: "我该用哪种防水系统 —— 水泥基、PU 还是热熔卷材？",
    answer:
      "没有一种系统适用于所有渗漏或表面。水泥基、液态及卷材系统的产品要求不同；PU 注浆针对评估后的渗漏路径，并非为整个表面防水。确定工作前，适当专业人员应评估来源、基层、排水、通道及所选产品。请在书面报价中确认供应、测试、复原及费用。",
    keyPoints: ["系统兼容性取决于具体产品、基层、环境及安装说明。","瓷砖及填缝本身不能替代合适的湿区防水系统。","PU 注浆可能处理评估后的路径；它不是整面防水层，也不保证永久解决。","火烤卷材涉及明火，需要适当受训人员、消防措施及现场许可。","下列目录价格为不同服务的起价，不代表每种系统的价格或保证可提供。"],
    sections: [
      {
        heading: "各系统对比",
        blocks: [
          {
            type: "table",
            columns: ["系统","可讨论事项","可能应用","限制及检查"],
            rows: [["水泥基系统","产品类型、基层及瓷砖系统兼容性","评估后用于部分湿区","位移、环境、固化及厂家要求因产品而异"],["液态防水膜","产品配方、基层、准备及环境","评估后用于部分阳台、屋顶或其他表面","兼容性、施工及抗紫外线或耐踩踏性因产品而异"],["火烤卷材","通道、消防措施、基层及卷材兼容性","评估后用于部分屋顶","明火需要适当受训人员、消防措施及许可"],["PU 注浆","来源调查、注浆位置及拟议维修","部分已确认的渗漏路径","可能处理一条路径，并非整个表面；不保证结果"],["外墙处理","潮湿来源、基层及拟议涂层","评估后用于部分受雨墙面","涂层并不适合所有原因，包括隐藏漏水"]],
          },
        ],
      },
      {
        heading: "按基面选择",
        blocks: [
          {
            type: "list",
            items: ["浴室：评估后讨论湿区系统、排水、基层及瓷砖兼容性。","阳台：评估渗漏路径、门槛、排水、饰面及楼宇管理要求。","屋顶：选择前评估通道、排水、基层、环境及系统兼容性。","潮湿墙面：选择处理前调查雨水、水管、冷凝及其他可能原因。","裂缝或接缝：讨论调查及注浆或其他方法是否适合，并确认拟议范围。"],
          },
          {
            type: "callout",
            title: "细节与安全同样重要",
            text: "排水口、交接处、穿透处及基层状况需按所选系统评估。施工前请讨论安全通道、楼宇许可、产品兼容性及任何测试。",
          },
        ],
      },
      {
        heading: "我们的防水费率",
        blocks: [
          {
            type: "paragraph",
            text: "表格显示不同目录服务的起价，不是特定防水产品价格或组合套餐。请在书面报价中确认拟议系统、准备、测试、通道、复原及费用。",
          },
          {
            type: "pricing",
            pricingIds: [
              "waterproofing-bathroom-hack",
              "waterproofing-flat-roof",
              "waterproofing-balcony",
              "waterproofing-wall-seepage",
              "waterproofing-pu-injection",
            ],
          },
        ],
      },
      {
        heading: "一次规范的防水施工怎么做",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "先弄清水到底从哪来",
                description:
                  "评估可见迹象及可能来源；确定原因前可能需要进一步调查。",
              },
              {
                title: "处理基面",
                description:
                  "评估后根据所选厂家说明确认准备及处理。",
              },
              {
                title: "修正坡度",
                description:
                  "评估排水及标高；在报价中商定任何拟议修正及责任。",
              },
              {
                title: "按规定厚度施作",
                description:
                  "选择兼容系统及合资格人员；确认材料、施工及安全通道。",
              },
              {
                title: "闭水试验",
                description:
                  "商定测试是否合适、方法、责任、许可及限制；测试不保证永久有效。",
              },
              {
                title: "保护与收面",
                description:
                  "在书面报价中确认固化、保护、饰面、复原、废料处理及费用。",
              },
            ],
          },
        ],
      },
      {
        heading: "防水能用多久",
        blocks: [
          {
            type: "paragraph",
            text: "性能随产品、基层、环境、施工、排水及维护而异。无法保证永久有效或统一寿命。请询问产品说明、任何书面保修条款及其限制。",
          },
          {
            type: "list",
            items: ["仅在安全情况下保持排水口畅通；堵塞或无法安全进入时请报告。","从安全位置观察可见接缝及饰面，并报告变化。","出现新的潮湿、损坏或渗漏时安排适当检查。","不要进入不安全的高处、屋顶或受损区域；如适用请咨询楼宇管理方。"],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "可以不打拆，直接在浴室瓷砖上刷 PU 涂层吗？",
        answer:
          "某些产品可能适用于现有瓷砖，但必须评估渗漏路径、基层、环境及厂家说明。请在书面报价中确认是否需要拆除、测试或其他方法。",
      },
      {
        question: "热熔卷材比液体涂膜更好吗？",
        answer:
          "没有一种方法总是更好。决定前请比较具体产品、基层、环境、通道、消防措施及专业建议。",
      },
      {
        question: "什么是闭水试验，为什么重要？",
        answer:
          "某些系统和现场可能考虑蓄水测试，但须符合安全条件、许可及所选产品要求。请讨论方法、责任及限制；一次测试不能保证未来表现。",
      },
      {
        question: "已经铺砖的阳台还需要做防水吗？",
        answer:
          "单凭瓷砖不能证明防水系统存在或状况良好。选择工作前请评估阳台、排水及可能渗漏路径；如适用请确认管理要求。",
      },
      {
        question: "做防水能解决我家的潮湿墙面吗？",
        answer:
          "墙面潮湿可能有多种原因，包括雨水、水管或冷凝。选择处理前应调查来源及基层；涂层并非通用解决方案。",
      },
    ],
    closing:
      "请分享从安全位置拍摄的照片及受影响区域的观察。确认原因、系统或书面报价前，可能需要现场评估及适用的楼宇管理协调。",
  },
};
