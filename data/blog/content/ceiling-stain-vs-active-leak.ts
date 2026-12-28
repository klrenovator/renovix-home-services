import type { ArticleDefinition } from "../types";

/**
 * Backlog item 3 — repair/diagnosis guide: ceiling stain vs active leak.
 * Problem-first intent feeding the ceiling, waterproofing and plumbing pillars.
 */
export const ceilingStainVsActiveLeak: ArticleDefinition = {
  slug: "ceiling-stain-vs-active-leak",
  category: "troubleshooting",
  intents: ["troubleshooting", "signs-of-failure", "repair", "when-to-call"],
  published: "2026-09-04",
  relatedServices: ["ceiling-partition", "waterproofing", "plumbing", "painting"],
  relatedSubServices: ["bathroom-waterproofing", "pipe-leak-repair", "pu-injection", "ceiling-repair", "callout-inspection", "concealed-leak-repair"],
  relatedProblems: [
    "ceiling-stains",
    "water-damaged-ceiling",
    "sagging-ceiling",
    "bathroom-leakage",
    "roof-leakage",
    "leaking-pipe",
  ],
  relatedLocations: [
    "kuala-lumpur/wangsa-maju",
    "kuala-lumpur/setapak",
    "selangor/subang-jaya",
    "selangor/klang",
    "selangor/batu-caves",
  ],
  relatedProjects: ["plaster-ceiling-cove-lighting"],
  pricingIds: ["waterproofing-pu-injection", "ceiling-repair", "plumbing-callout", "plumbing-hidden-leak"],
  en: {
    title: "Renovix Home Services | Ceiling Stain or Active Leak? How to Tell",
    metaDescription:
      "Ceiling stains in Kuala Lumpur and Selangor: safe observations, possible sources and when to seek professional assessment.",
    h1: "Ceiling Stain or Active Leak? Safe Observations and Assessment",
    excerpt:
      "A ceiling stain can have several causes. Record changes from a safe position and arrange an assessment; do not touch or test a damaged ceiling.",
    question: "Is my ceiling stain an old mark or an active leak?",
    answer:
      "A stain alone cannot confirm whether a leak is active or identify its source. Observe and photograph changes from a safe position, noting rain or water use. Keep away from sagging, bulging or shedding material and water near electrical fittings; arrange an appropriate professional assessment and contact emergency services if there is immediate danger.",
    keyPoints: ["Photographs and dates can help an assessment, but an unchanged stain does not prove the leak has stopped.","Rain and upstairs water use are useful observations, not proof of a source.","A stain may have multiple causes; concealed services and other locations may need investigation.","Keep people away from damaged, sagging or bulging ceilings and water near electrical fittings.","Confirm investigation, repair, drying and reinstatement in a written quotation."],
    sections: [
      {
        heading: "Safe observations before an assessment",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Observe from a safe position",
                description:
                  "If safe, take dated photographs from the floor without going underneath damaged material.",
              },
              {
                title: "Record relevant timing",
                description:
                  "Note changes, rain or water use; these observations alone do not identify the source.",
              },
              {
                title: "Do not touch the ceiling",
                description:
                  "Do not touch, press or mark a ceiling that may be damaged. Keep away from water near electrical fittings.",
              },
              {
                title: "Discuss possible sources",
                description:
                  "Tell the professional what is above the affected area if known. Do not enter unsafe or inaccessible areas.",
              },
            ],
          },
        ],
      },
      {
        heading: "Matching the pattern to the cause",
        blocks: [
          {
            type: "table",
            columns: ["Observation","Possible consideration","Next step"],
            rows: [["Changes after rain","Roof, external wall or another route may be involved","Arrange an assessment"],["Changes with upstairs water use","Plumbing, wet-area system or another source may be involved","Discuss investigation and access"],["Stain with no obvious pattern","Concealed services or other sources may require investigation","Arrange appropriate assessment"],["Unchanged stain","Appearance alone does not establish whether the source is resolved","Discuss assessment before finishing"],["Sagging, bulging or falling material","Potential ceiling failure","Keep people away and seek urgent help"],["Water near electrical fittings","Possible electrical hazard","Keep away and seek qualified help; contact emergency services if there is immediate danger"]],
          },
          {
            type: "callout",
            title: "A sagging ceiling is not a cosmetic problem",
            text: "A stain alone does not establish safety. Keep people away from sagging, bulging or shedding material and water near electrical fittings. Do not touch the ceiling or affected electrical equipment. Seek appropriate professional help; contact emergency services if there is immediate danger.",
          },
        ],
      },
      {
        heading: "Why the ceiling is repaired last",
        blocks: [
          {
            type: "paragraph",
            text: "A visible stain does not necessarily show where water entered. Investigation, repair and drying depend on the findings; painting alone does not resolve an ongoing moisture source.",
          },
          {
            type: "steps",
            items: [
              {
                title: "1. Trace the source",
                description:
                  "Assess visible signs and possible sources safely; further investigation may be needed.",
              },
              {
                title: "2. Stop the water",
                description:
                  "Discuss the proposed treatment and any access, testing or permissions in the written quotation.",
              },
              {
                title: "3. Let it dry",
                description:
                  "Assess moisture and drying conditions before closing or finishing; damp material can contribute to mould or damage.",
              },
              {
                title: "4. Repair and finish",
                description:
                  "Confirm whether material replacement, preparation, primer and painting are included; follow the selected product requirements.",
              },
            ],
          },
        ],
      },
      {
        heading: "What the relevant work costs",
        blocks: [
          {
            type: "paragraph",
            text: "These are separate catalogue starting prices, not a combined package or confirmation of the cause. Confirm investigation, access, treatment and reinstatement in the written quotation.",
          },
          {
            type: "pricing",
            pricingIds: [
              "plumbing-callout",
              "waterproofing-pu-injection",
              "plumbing-hidden-leak",
              "ceiling-repair",
            ],
          },
        ],
      },
      {
        heading: "If the leak is coming from a neighbour's unit",
        blocks: [
          {
            type: "paragraph",
            text: "For a strata property, notify building management and discuss access, records and responsibility with the relevant parties. The source and responsibility require investigation and depend on the circumstances.",
          },
          {
            type: "list",
            items: ["If safe, photograph the stain from a safe position and record when it changes.","Notify building management and ask how to report the issue.","Discuss safe access for an appropriate professional to investigate, including any permissions.","Confirm investigation, source treatment and reinstatement separately in the written quotation."],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can you find the leak without hacking my ceiling open?",
        answer:
          "Some sources may be investigated without opening the ceiling, but the method depends on access and findings. Confirm any opening, testing and reinstatement in the written quotation.",
      },
      {
        question: "The stain has not changed in a year. Do I still need to investigate?",
        answer:
          "A stain that appears unchanged does not prove a leak has stopped. Arrange an assessment and discuss investigation and finishing before work.",
      },
      {
        question: "Why did my ceiling stain come back after painting?",
        answer:
          "A returning stain may have several causes, including ongoing moisture or a previous mark showing through. Arrange an assessment before choosing treatment.",
      },
      {
        question: "Is a leaking ceiling dangerous?",
        answer:
          "A stain alone cannot establish safety. Keep people away from sagging, bulging or falling material and water near electrical fittings. Do not touch affected equipment; contact emergency services if there is immediate danger and seek qualified help.",
      },
      {
        question: "How long should the ceiling dry before repair?",
        answer:
          "Drying depends on the material, moisture, ventilation and selected repair system. Ask a professional to assess conditions and confirm the proposed work and timing.",
      },
    ],
    closing:
      "If safe, share dated photographs taken from a safe position and describe relevant observations. A site assessment may be needed before the cause or quotation can be confirmed.",
  },
  ms: {
    title: "Renovix Home Services | Kesan Siling atau Bocor Aktif?",
    metaDescription:
      "Kesan siling di Kuala Lumpur dan Selangor: pemerhatian selamat, kemungkinan punca dan masa mendapatkan penilaian profesional.",
    h1: "Kesan Siling atau Bocor Aktif? Pemerhatian Selamat dan Penilaian",
    excerpt:
      "Kesan siling boleh mempunyai beberapa punca. Catat perubahan dari tempat selamat dan aturkan penilaian; jangan sentuh atau uji siling yang rosak.",
    question: "Adakah kesan pada siling saya kesan lama atau kebocoran aktif?",
    answer:
      "Kesan sahaja tidak dapat mengesahkan kebocoran aktif atau puncanya. Perhatikan dan ambil gambar perubahan dari tempat selamat, serta catat hujan atau penggunaan air. Jauhi bahan melendut, membonjol atau gugur dan air berhampiran kelengkapan elektrik; aturkan penilaian profesional yang sesuai dan hubungi perkhidmatan kecemasan jika ada bahaya segera.",
    keyPoints: ["Gambar dan tarikh membantu penilaian, tetapi kesan yang tidak berubah tidak membuktikan kebocoran berhenti.","Hujan dan penggunaan air di atas ialah pemerhatian, bukan bukti punca.","Kesan boleh mempunyai pelbagai punca; saluran tersembunyi dan lokasi lain mungkin perlu disiasat.","Jauhkan orang daripada siling rosak, melendut atau membonjol dan air berhampiran kelengkapan elektrik.","Sahkan siasatan, pembaikan, pengeringan dan pemulihan dalam sebut harga bertulis."],
    sections: [
      {
        heading: "Pemerhatian selamat sebelum penilaian",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Perhatikan dari tempat selamat",
                description:
                  "Jika selamat, ambil gambar bertarikh dari lantai tanpa berada di bawah bahan yang rosak.",
              },
              {
                title: "Catat masa yang berkaitan",
                description:
                  "Catat perubahan, hujan atau penggunaan air; pemerhatian sahaja tidak menentukan punca.",
              },
              {
                title: "Jangan sentuh siling",
                description:
                  "Jangan sentuh, tekan atau tandakan siling yang mungkin rosak. Jauhi air berhampiran kelengkapan elektrik.",
              },
              {
                title: "Bincangkan kemungkinan punca",
                description:
                  "Beritahu profesional apa yang berada di atas kawasan terjejas jika diketahui. Jangan masuk ke kawasan tidak selamat atau sukar diakses.",
              },
            ],
          },
        ],
      },
      {
        heading: "Memadankan corak dengan puncanya",
        blocks: [
          {
            type: "table",
            columns: ["Pemerhatian","Kemungkinan yang perlu dipertimbangkan","Langkah seterusnya"],
            rows: [["Berubah selepas hujan","Bumbung, dinding luar atau laluan lain mungkin terlibat","Aturkan penilaian"],["Berubah ketika air digunakan di atas","Paip, sistem kawasan basah atau punca lain mungkin terlibat","Bincangkan siasatan dan akses"],["Kesan tanpa corak jelas","Saluran tersembunyi atau punca lain mungkin perlu disiasat","Aturkan penilaian sesuai"],["Kesan tidak berubah","Rupa sahaja tidak membuktikan punca sudah selesai","Bincangkan penilaian sebelum kemasan"],["Bahan melendut, membonjol atau gugur","Kemungkinan kegagalan siling","Jauhkan orang dan dapatkan bantuan segera"],["Air berhampiran kelengkapan elektrik","Kemungkinan bahaya elektrik","Jauhi dan dapatkan bantuan berkelayakan; hubungi kecemasan jika bahaya segera"]],
          },
          {
            type: "callout",
            title: "Siling melendut bukan masalah kosmetik",
            text: "Kesan sahaja tidak menentukan keselamatan. Jauhkan orang daripada bahan melendut, membonjol atau gugur dan air berhampiran kelengkapan elektrik. Jangan sentuh siling atau peralatan terjejas. Dapatkan bantuan profesional; hubungi perkhidmatan kecemasan jika ada bahaya segera.",
          },
        ],
      },
      {
        heading: "Kenapa siling dibaiki paling akhir",
        blocks: [
          {
            type: "paragraph",
            text: "Kesan yang kelihatan tidak semestinya menunjukkan tempat air masuk. Siasatan, pembaikan dan pengeringan bergantung pada penemuan; cat sahaja tidak menyelesaikan punca lembapan yang masih ada.",
          },
          {
            type: "steps",
            items: [
              {
                title: "1. Jejak puncanya",
                description:
                  "Nilai tanda dan kemungkinan punca dengan selamat; siasatan lanjut mungkin diperlukan.",
              },
              {
                title: "2. Hentikan airnya",
                description:
                  "Bincangkan rawatan, akses, ujian atau kebenaran dalam sebut harga bertulis.",
              },
              {
                title: "3. Biarkan ia kering",
                description:
                  "Nilai kelembapan dan keadaan pengeringan sebelum menutup atau mengemas; bahan lembap boleh menyumbang kepada kulat atau kerosakan.",
              },
              {
                title: "4. Baiki dan kemaskan",
                description:
                  "Sahkan sama ada penggantian bahan, penyediaan, primer dan cat termasuk; ikut keperluan produk pilihan.",
              },
            ],
          },
        ],
      },
      {
        heading: "Kos kerja yang berkaitan",
        blocks: [
          {
            type: "paragraph",
            text: "Ini harga bermula katalog untuk servis berasingan, bukan pakej gabungan atau pengesahan punca. Sahkan siasatan, akses, rawatan dan pemulihan dalam sebut harga bertulis.",
          },
          {
            type: "pricing",
            pricingIds: [
              "plumbing-callout",
              "waterproofing-pu-injection",
              "plumbing-hidden-leak",
              "ceiling-repair",
            ],
          },
        ],
      },
      {
        heading: "Jika kebocoran datang dari unit jiran",
        blocks: [
          {
            type: "paragraph",
            text: "Bagi hartanah strata, maklumkan pengurusan bangunan dan bincangkan akses, rekod serta tanggungjawab dengan pihak berkaitan. Punca dan tanggungjawab memerlukan siasatan dan bergantung pada keadaan.",
          },
          {
            type: "list",
            items: ["Jika selamat, ambil gambar kesan dari tempat selamat dan catat perubahannya.","Maklumkan pengurusan bangunan dan tanya cara melaporkan masalah.","Bincangkan akses selamat untuk profesional yang sesuai menyiasat, termasuk sebarang kebenaran.","Sahkan siasatan, rawatan punca dan pemulihan secara berasingan dalam sebut harga bertulis."],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Bolehkah anda mencari kebocoran tanpa memecah siling saya?",
        answer:
          "Sesetengah punca mungkin disiasat tanpa membuka siling, tetapi kaedah bergantung pada akses dan penemuan. Sahkan sebarang pembukaan, ujian dan pemulihan dalam sebut harga bertulis.",
      },
      {
        question: "Kesan itu tidak berubah selama setahun. Perlukah saya masih menyiasat?",
        answer:
          "Kesan yang tidak berubah tidak membuktikan kebocoran telah berhenti. Aturkan penilaian dan bincangkan siasatan serta kemasan sebelum kerja.",
      },
      {
        question: "Kenapa kesan pada siling saya muncul semula selepas dicat?",
        answer:
          "Kesan yang muncul semula boleh mempunyai beberapa punca, termasuk lembapan berterusan atau kesan lama menembusi cat. Aturkan penilaian sebelum memilih rawatan.",
      },
      {
        question: "Adakah siling bocor berbahaya?",
        answer:
          "Kesan sahaja tidak menentukan keselamatan. Jauhkan orang daripada bahan melendut, membonjol atau gugur dan air berhampiran kelengkapan elektrik. Jangan sentuh peralatan terjejas; hubungi perkhidmatan kecemasan jika ada bahaya segera dan dapatkan bantuan berkelayakan.",
      },
      {
        question: "Berapa lama siling perlu kering sebelum dibaiki?",
        answer:
          "Pengeringan bergantung pada bahan, kelembapan, pengudaraan dan sistem pembaikan pilihan. Minta profesional menilai keadaan dan sahkan kerja serta tempoh.",
      },
    ],
    closing:
      "Jika selamat, kongsikan gambar bertarikh yang diambil dari tempat selamat dan terangkan pemerhatian berkaitan. Penilaian tapak mungkin diperlukan sebelum punca atau sebut harga disahkan.",
  },
  zh: {
    title: "Renovix Home Services | 天花水渍还是活漏？分辨方法（吉隆坡与雪兰莪）",
    metaDescription:
      "吉隆坡与雪兰莪天花水渍：安全观察、可能来源以及何时寻求专业评估。",
    h1: "天花水渍还是活漏？安全观察与评估",
    excerpt:
      "天花水渍可能有多种原因。请在安全位置记录变化并安排评估；不要触摸或测试受损天花。",
    question: "我家天花的水渍是旧痕还是仍在漏水？",
    answer:
      "单凭水渍不能确定漏水是否持续或其来源。请在安全位置观察并拍照记录变化、降雨或用水时间。远离下垂、鼓起或掉落的材料及电气设备附近的水；安排适当专业评估，如有即时危险请联系紧急服务。",
    keyPoints: ["照片及日期有助评估，但水渍没有变化不代表漏水已经停止。","下雨及楼上用水时间只是观察信息，不能证明来源。","水渍可能有多种原因；可能需要调查暗藏管线及其他位置。","请让人远离受损、下垂或鼓起的天花及电气设备附近的水。","请在书面报价中确认调查、维修、干燥及复原。"],
    sections: [
      {
        heading: "评估前的安全观察",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "从安全位置观察",
                description:
                  "如安全，请在地面安全位置拍摄有日期的照片，不要站在受损材料下方。",
              },
              {
                title: "记录相关时间",
                description:
                  "记录变化、降雨或用水时间；单凭这些观察不能确定来源。",
              },
              {
                title: "不要触摸天花",
                description:
                  "不要触摸、按压或标记可能受损的天花。远离电气设备附近的水。",
              },
              {
                title: "讨论可能来源",
                description:
                  "如知道受影响区域上方的情况，请告知专业人员。不要进入不安全或无法安全进入的区域。",
              },
            ],
          },
        ],
      },
      {
        heading: "把现象对应到成因",
        blocks: [
          {
            type: "table",
            columns: ["观察","可能需要考虑的情况","下一步"],
            rows: [["雨后变化","可能涉及屋顶、外墙或其他路径","安排评估"],["楼上用水时变化","可能涉及水管、湿区系统或其他来源","讨论调查及进入安排"],["水渍没有明显规律","可能需要调查暗藏管线或其他来源","安排适当评估"],["水渍没有变化","单凭外观不能证明来源已解决","饰面施工前讨论评估"],["材料下垂、鼓起或掉落","天花可能坠落","让人远离并寻求紧急帮助"],["水靠近电气设备","可能存在电气危险","远离并寻求合资格帮助；即时危险时联系紧急服务"]],
          },
          {
            type: "callout",
            title: "天花下垂不是外观问题",
            text: "单凭水渍不能确定是否安全。让人远离下垂、鼓起或掉落的材料及电气设备附近的水。不要触摸天花或受影响的电气设备。请寻求适当专业帮助；如有即时危险请联系紧急服务。",
          },
        ],
      },
      {
        heading: "为什么天花要最后才修",
        blocks: [
          {
            type: "paragraph",
            text: "可见水渍不一定显示入水位置。调查、维修及干燥取决于检查结果；单靠粉刷不能解决持续的潮湿来源。",
          },
          {
            type: "steps",
            items: [
              {
                title: "1. 追查源头",
                description:
                  "安全评估可见迹象及可能来源；可能需要进一步调查。",
              },
              {
                title: "2. 止住水源",
                description:
                  "请在书面报价中讨论拟议处理、进入、测试及许可。",
              },
              {
                title: "3. 让它干透",
                description:
                  "封闭或饰面施工前评估潮湿及干燥状况；潮湿材料可能导致霉菌或损坏。",
              },
              {
                title: "4. 修补与收面",
                description:
                  "确认是否包含材料更换、准备、底漆及粉刷，并遵循所选产品要求。",
              },
            ],
          },
        ],
      },
      {
        heading: "相关工程的费用",
        blocks: [
          {
            type: "paragraph",
            text: "这些是不同目录服务的起价，并非组合套餐或原因确认。请在书面报价中确认调查、进入、处理及复原。",
          },
          {
            type: "pricing",
            pricingIds: [
              "plumbing-callout",
              "waterproofing-pu-injection",
              "plumbing-hidden-leak",
              "ceiling-repair",
            ],
          },
        ],
      },
      {
        heading: "如果漏水来自邻居单位",
        blocks: [
          {
            type: "paragraph",
            text: "对于分层物业，请通知楼宇管理方，并与有关各方讨论进入、记录及责任。来源和责任需要调查，取决于具体情况。",
          },
          {
            type: "list",
            items: ["如安全，请从安全位置拍摄水渍并记录变化时间。","通知楼宇管理方并询问如何报告问题。","讨论适当专业人员调查所需的安全进入条件及任何许可。","在书面报价中分别确认调查、来源处理及复原。"],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "可以不拆开天花就找到漏水点吗？",
        answer:
          "某些来源可能无需打开天花即可调查，但方法取决于进入条件及检查结果。请在书面报价中确认开孔、测试及复原。",
      },
      {
        question: "水渍一年都没变化，还需要查吗？",
        answer:
          "水渍没有变化不代表漏水已经停止。施工前请安排评估并讨论调查及饰面。",
      },
      {
        question: "为什么粉刷之后水渍又回来了？",
        answer:
          "水渍再次出现可能有多种原因，包括持续潮湿或旧痕透出。选择处理方式前请安排评估。",
      },
      {
        question: "天花漏水危险吗？",
        answer:
          "单凭水渍不能确定是否安全。让人远离下垂、鼓起或掉落的材料及电气设备附近的水。不要触摸受影响设备；如有即时危险请联系紧急服务并寻求合资格帮助。",
      },
      {
        question: "天花要干多久才能维修？",
        answer:
          "干燥取决于材料、潮湿、通风及所选维修系统。请专业人员评估状况，并确认拟议工作及时间。",
      },
    ],
    closing:
      "如安全，请分享从安全位置拍摄的有日期照片并说明相关观察。确认原因或报价前可能需要现场评估。",
  },
};
