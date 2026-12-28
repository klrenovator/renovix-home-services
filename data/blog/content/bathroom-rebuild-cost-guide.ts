import type { ArticleDefinition } from "../types";

/**
 * Backlog item 1 — cost guide: full bathroom rebuild.
 *
 * Commercial-investigation intent feeding the waterproofing, tiling and
 * general-renovation pillars. Every figure the reader sees comes from the
 * catalogue rows declared in `pricingIds`; nothing is authored here.
 */
export const bathroomRebuildCostGuide: ArticleDefinition = {
  slug: "bathroom-rebuild-cost-guide",
  category: "cost-guides",
  intents: ["cost", "price-factors", "preparation", "decision-guide"],
  published: "2026-09-04",
  relatedServices: ["general-renovation", "waterproofing", "tiling", "plumbing"],
  relatedSubServices: ["bathroom-waterproofing", "floor-tile-installation", "bathroom-renovation", "bathroom-tiling", "tap-replacement", "toilet-repair"],
  relatedProblems: [
    "bathroom-leakage",
    "bathroom-tile-problems",
    "water-seepage-through-tiles",
    "toilet-problems",
  ],
  relatedLocations: [
    "kuala-lumpur/cheras",
    "kuala-lumpur/mont-kiara",
    "selangor/petaling-jaya",
    "selangor/subang-jaya",
    "selangor/bandar-kinrara",
  ],
  relatedProjects: ["toilet-and-basin-installation"],
  pricingIds: [
    "renovation-bathroom-full",
    "waterproofing-bathroom-hack",
    "tiling-bathroom-complete",
    "plumbing-tap-replacement",
    "plumbing-toilet-repair",
  ],
  en: {
    title: "Renovix Home Services | Bathroom Rebuild Cost Guide",
    metaDescription:
      "Bathroom rebuild starting prices, cost factors and repair considerations in Kuala Lumpur and Selangor. Confirm the scope and materials in your quotation.",
    h1: "Bathroom Rebuild Cost Guide for Kuala Lumpur & Selangor",
    excerpt:
      "Explore bathroom rebuild and repair considerations, price factors and what to confirm in a quotation.",
    question: "How much does it cost to rebuild a bathroom in KL or Selangor?",
    answer:
      "The starting price for full bathroom renovation is shown per bathroom in the table below. The actual work depends on the condition, layout and materials. Confirm tile removal, waterproofing, testing, sanitary fittings, labour and reinstatement in the written quotation. An assessment can help determine whether a targeted repair is appropriate.",
    keyPoints: [
      "The catalogue starting price for full bathroom renovation is per bathroom; the quoted work and inclusions depend on the project.",
      "Moving plumbing points can affect cost and may require assessment and approvals.",
      "Waterproofing is an important consideration in wet areas; discuss the system, testing and scope after assessment.",
      "Tile choice changes both material cost and labour: large-format and mosaic take longer to lay than standard ceramic.",
      "A leaking bathroom is not automatically a rebuild. Diagnose first; the fix is often narrower than the fear.",
    ],
    sections: [
      {
        heading: "Possible work to discuss for a bathroom rebuild",
        blocks: [
          {
            type: "paragraph",
            text: "The following are examples of work that may be considered, not an approved package or fixed sequence. Site conditions and the selected system determine the work. Confirm all inclusions and charges in the written quotation.",
          },
          {
            type: "steps",
            items: [
              {
                title: "Protection and hacking",
                description:
                  "Discuss protection, tile removal, waste disposal and building rules where applicable.",
              },
              {
                title: "Plumbing first fix",
                description:
                  "Existing pipework and any layout changes should be assessed; confirm the plumbing work and materials in the quotation.",
              },
              {
                title: "Screed and falls",
                description:
                  "Discuss the substrate, drainage and any screed or preparation required for the chosen waterproofing system.",
              },
              {
                title: "Waterproofing and flood test",
                description:
                  "Discuss the proposed waterproofing system, curing and any flood test; confirm whether these are included.",
              },
              {
                title: "Tiling and grouting",
                description:
                  "Confirm tile selection and supply, preparation, installation, grouting and any sealant in the quotation.",
              },
              {
                title: "Sanitary ware and second fix",
                description:
                  "Confirm whether sanitary fittings, installation, testing and cleaning are included.",
              },
            ],
          },
        ],
      },
      {
        heading: "Bathroom rebuild rates from our price list",
        blocks: [
          {
            type: "paragraph",
            text: "These are starting prices for distinct catalogue services. They are not a combined package or a guarantee that the work above is included. Confirm each item and any overlap in the written quotation.",
          },
          {
            type: "pricing",
            pricingIds: [
              "renovation-bathroom-full",
              "waterproofing-bathroom-hack",
              "tiling-bathroom-complete",
            ],
          },
          {
            type: "paragraph",
            text: "The following rows show starting prices for specific plumbing services. Confirm the exact work, fittings, materials and charges in the quotation.",
          },
          { type: "pricing", pricingIds: ["plumbing-tap-replacement", "plumbing-toilet-repair"] },
        ],
      },
      {
        heading: "What moves the price up or down",
        blocks: [
          {
            type: "list",
            items: ["Size and layout affect measured areas, access and proposed work; confirm how the quotation is calculated.","Moving plumbing points depends on the existing system, drainage, access and proposed design; confirm work and charges.","Tile product, size, pattern and substrate can affect materials, cuts and installation.","Concealed conditions may need further assessment. Suspected structural damage requires appropriate professional assessment and any required approvals.","Property rules, safe access, working hours, protection and disposal can affect scope and timing.","Discuss whether the customer or contractor supplies fittings and confirm product, compatibility, labour and charges."],
          },
        ],
      },
      {
        heading: "Do you need a rebuild, or just a repair?",
        blocks: [
          {
            type: "paragraph",
            text: "The appropriate scope depends on assessment; the observations below do not diagnose a cause or guarantee a particular repair.",
          },
          {
            type: "table",
            columns: ["Observation","What to discuss after assessment","Related guide"],
            rows: [["Damp ceiling below a bathroom","Investigate possible sources before choosing work","Bathroom leakage guide"],["Damaged grout or mouldy sealant","Assess joints, moisture source and suitable treatment","Regrout and silicone maintenance guide"],["Cracked, loose or hollow-sounding tiles","Assess tiles and substrate; sound alone does not establish failure","Bathroom tile problems guide"],["Water near a tiled floor","Investigate source, drainage and waterproofing system","Water seepage through tiles guide"],["Layout, fittings or several concerns","Compare assessed repair and renovation options","This guide"]],
          },
          {
            type: "callout",
            title: "Diagnose before you demolish",
            text: "A ceiling stain may have multiple causes. Keep away from damaged or sagging material and water near electrical fittings; arrange appropriate assessment and seek emergency help for immediate danger.",
          },
        ],
      },
      {
        heading: "How long a rebuild takes and how to plan around it",
        blocks: [
          {
            type: "paragraph",
            text: "Timing depends on the agreed work, access, product curing, availability, permissions and whether testing is appropriate. If the bathroom is needed during work, discuss access and temporary arrangements before booking; confirm the schedule and responsibilities in writing.",
          },
          {
            type: "list",
            items: ["Check current building-management requirements, permissions, deposits and working hours where applicable.","Confirm who supplies tiles and fittings, availability, quantities and delivery dates.","Agree how unexpected conditions, additional assessment and changes to scope or charges will be handled before work proceeds."],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is waterproofing really necessary if the bathroom never leaked before?",
        answer:
          "Suitable waterproofing should be considered for wet areas after assessing the existing conditions and proposed work. Discuss the system, preparation and testing with a qualified professional.",
      },
      {
        question: "Can I keep my existing tiles and only redo the waterproofing?",
        answer:
          "Whether existing tiles can remain depends on the leak source, substrate and proposed system. Ask for an assessment and a written scope; a surface treatment is not automatically a substitute for repairing the underlying cause.",
      },
      {
        question: "How much extra does moving the toilet position cost?",
        answer:
          "The cost depends on the existing plumbing, drainage, access, proposed layout and any required permissions. Ask for assessment and confirm work and charges in a written quotation.",
      },
      {
        question: "Do you supply the tiles and sanitary ware, or should I buy them?",
        answer:
          "Discuss whether you or the contractor will supply the tiles and sanitary fittings. Confirm product selection, quantities, labour and responsibility in the written quotation.",
      },
      {
        question: "Will the quotation change after hacking starts?",
        answer:
          "Unexpected conditions may require further assessment or changes. Discuss the findings and agree any revised scope and charges in writing before additional work proceeds.",
      },
    ],
    closing:
      "Share safe photos, the property type and relevant observations. An assessment may be needed before choosing repair or renovation and confirming a written quotation.",
  },
  ms: {
    title: "Renovix Home Services | Panduan Kos Bina Semula Bilik Air",
    metaDescription:
      "Harga bermula bina semula bilik air, faktor kos dan pertimbangan pembaikan di Kuala Lumpur dan Selangor. Sahkan skop dan bahan dalam sebut harga.",
    h1: "Panduan Kos Bina Semula Bilik Air untuk Kuala Lumpur & Selangor",
    excerpt:
      "Ketahui pertimbangan bina semula atau pembaikan bilik air, faktor harga dan perkara untuk disahkan dalam sebut harga.",
    question: "Berapakah kos bina semula bilik air di KL atau Selangor?",
    answer:
      "Harga bermula untuk renovasi penuh bilik air ditunjukkan setiap bilik air dalam jadual di bawah. Kerja sebenar bergantung pada keadaan, susun atur dan bahan. Sahkan pembuangan jubin, kalis air, ujian, kelengkapan sanitari, tenaga kerja dan pemasangan semula dalam sebut harga bertulis. Penilaian dapat membantu menentukan sama ada pembaikan khusus sesuai.",
    keyPoints: [
      "Harga bermula katalog bagi renovasi penuh dikira setiap bilik air; skop dan perkara yang termasuk bergantung pada projek.",
      "Memindahkan titik paip boleh menjejaskan kos dan mungkin memerlukan penilaian dan kelulusan.",
      "Kalis air penting untuk dipertimbangkan di kawasan basah; bincangkan sistem, ujian dan skop selepas penilaian.",
      "Pilihan jubin mengubah kos bahan dan kos buruh: jubin format besar dan mozek mengambil masa lebih lama daripada jubin seramik biasa.",
      "Bilik air bocor tidak semestinya perlu dibina semula. Buat diagnosis dahulu; penyelesaiannya selalunya lebih kecil daripada yang dibayangkan.",
    ],
    sections: [
      {
        heading: "Kerja yang boleh dibincangkan untuk bina semula bilik air",
        blocks: [
          {
            type: "paragraph",
            text: "Berikut ialah contoh kerja yang mungkin dipertimbangkan, bukan pakej diluluskan atau urutan tetap. Keadaan tapak dan sistem pilihan menentukan kerja. Sahkan semua perkara yang termasuk dan caj dalam sebut harga bertulis.",
          },
          {
            type: "steps",
            items: [
              {
                title: "Perlindungan dan pemecahan",
                description:
                  "Bincangkan perlindungan, pembuangan jubin dan sisa serta peraturan bangunan jika berkaitan.",
              },
              {
                title: "Kerja paip peringkat pertama",
                description:
                  "Paip sedia ada dan perubahan susun atur perlu dinilai; sahkan kerja paip dan bahan dalam sebut harga.",
              },
              {
                title: "Screed dan kecerunan",
                description:
                  "Bincangkan substrat, saliran dan screed atau penyediaan yang diperlukan untuk sistem kalis air pilihan.",
              },
              {
                title: "Kalis air dan ujian air bertakung",
                description:
                  "Bincangkan sistem kalis air, masa pengeringan dan ujian banjir; sahkan sama ada ia termasuk.",
              },
              {
                title: "Pemasangan jubin dan grout",
                description:
                  "Sahkan pilihan dan bekalan jubin, penyediaan, pemasangan, grout dan sealant dalam sebut harga.",
              },
              {
                title: "Kelengkapan sanitari dan pemasangan akhir",
                description:
                  "Sahkan sama ada kelengkapan sanitari, pemasangan, ujian dan pembersihan termasuk.",
              },
            ],
          },
        ],
      },
      {
        heading: "Kadar bina semula bilik air daripada senarai harga kami",
        blocks: [
          {
            type: "paragraph",
            text: "Ini harga bermula bagi servis katalog yang berbeza, bukan pakej gabungan atau jaminan kerja di atas termasuk. Sahkan setiap item dan pertindihan dalam sebut harga bertulis.",
          },
          {
            type: "pricing",
            pricingIds: [
              "renovation-bathroom-full",
              "waterproofing-bathroom-hack",
              "tiling-bathroom-complete",
            ],
          },
          {
            type: "paragraph",
            text: "Baris berikut menunjukkan harga bermula untuk servis paip tertentu. Sahkan kerja, kelengkapan, bahan dan caj dalam sebut harga.",
          },
          { type: "pricing", pricingIds: ["plumbing-tap-replacement", "plumbing-toilet-repair"] },
        ],
      },
      {
        heading: "Apa yang menaikkan atau menurunkan harga",
        blocks: [
          {
            type: "list",
            items: ["Saiz dan susun atur mempengaruhi ukuran, akses dan kerja dicadangkan; sahkan cara kiraan sebut harga.","Pemindahan titik paip bergantung pada sistem sedia ada, saliran, akses dan reka bentuk; sahkan kerja dan caj.","Produk, saiz, corak dan substrat jubin boleh mempengaruhi bahan, potongan dan pemasangan.","Keadaan tersembunyi mungkin memerlukan penilaian lanjut. Kerosakan struktur yang disyaki memerlukan penilaian profesional serta kelulusan yang berkaitan.","Peraturan hartanah, akses selamat, waktu kerja, perlindungan dan pelupusan boleh mempengaruhi skop dan masa.","Bincangkan sama ada pelanggan atau kontraktor membekalkan kelengkapan dan sahkan produk, keserasian, tenaga kerja dan caj."],
          },
        ],
      },
      {
        heading: "Perlukah bina semula, atau pembaikan sahaja?",
        blocks: [
          {
            type: "paragraph",
            text: "Skop yang sesuai bergantung pada penilaian; pemerhatian berikut tidak menentukan punca atau menjamin pembaikan tertentu.",
          },
          {
            type: "table",
            columns: ["Pemerhatian","Perkara dibincangkan selepas penilaian","Panduan berkaitan"],
            rows: [["Siling lembap di bawah bilik air","Siasat kemungkinan punca sebelum memilih kerja","Panduan kebocoran bilik air"],["Grout rosak atau pengedap berkulat","Nilai sambungan, punca lembapan dan rawatan sesuai","Panduan penyelenggaraan grout dan silikon"],["Jubin retak, longgar atau berbunyi kosong","Nilai jubin dan substrat; bunyi sahaja tidak membuktikan kegagalan","Panduan masalah jubin bilik air"],["Air berhampiran lantai berjubin","Siasat punca, saliran dan sistem kalis air","Panduan resapan air melalui jubin"],["Susun atur, kelengkapan atau beberapa masalah","Bandingkan pilihan pembaikan dan renovasi selepas penilaian","Panduan ini"]],
          },
          {
            type: "callout",
            title: "Buat diagnosis sebelum memecah",
            text: "Kesan pada siling boleh mempunyai pelbagai punca. Jauhi bahan rosak atau melendut dan air berhampiran kelengkapan elektrik; aturkan penilaian sesuai dan dapatkan bantuan kecemasan jika ada bahaya segera.",
          },
        ],
      },
      {
        heading: "Tempoh kerja dan cara merancang di sekelilingnya",
        blocks: [
          {
            type: "paragraph",
            text: "Tempoh bergantung pada kerja dipersetujui, akses, pengerasan produk, ketersediaan, kebenaran dan kesesuaian ujian. Jika bilik air diperlukan semasa kerja, bincangkan akses dan aturan sementara sebelum menempah; sahkan jadual dan tanggungjawab secara bertulis.",
          },
          {
            type: "list",
            items: ["Semak keperluan semasa pengurusan bangunan, kebenaran, deposit dan waktu kerja jika berkaitan.","Sahkan pembekal jubin dan kelengkapan, ketersediaan, kuantiti dan tarikh penghantaran.","Persetujui cara mengendalikan keadaan tidak dijangka, penilaian tambahan serta perubahan skop atau caj sebelum kerja diteruskan."],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Perlukah kalis air jika bilik air tidak pernah bocor sebelum ini?",
        answer:
          "Kalis air yang sesuai perlu dipertimbangkan untuk kawasan basah selepas menilai keadaan sedia ada dan kerja yang dicadangkan. Bincangkan sistem, penyediaan dan ujian dengan profesional berkelayakan.",
      },
      {
        question: "Bolehkah saya kekalkan jubin sedia ada dan buat kalis air sahaja?",
        answer:
          "Sama ada jubin sedia ada boleh dikekalkan bergantung pada punca kebocoran, substrat dan sistem. Minta penilaian dan skop bertulis; rawatan permukaan tidak semestinya menggantikan pembaikan punca.",
      },
      {
        question: "Berapa kos tambahan untuk memindahkan kedudukan tandas?",
        answer:
          "Kos bergantung pada paip sedia ada, saliran, akses, susun atur dan kebenaran yang diperlukan. Minta penilaian dan sahkan kerja serta caj dalam sebut harga bertulis.",
      },
      {
        question: "Adakah anda membekalkan jubin dan kelengkapan sanitari, atau saya perlu beli sendiri?",
        answer:
          "Bincangkan sama ada anda atau kontraktor membekalkan jubin dan kelengkapan sanitari. Sahkan pilihan produk, kuantiti, tenaga kerja dan tanggungjawab dalam sebut harga bertulis.",
      },
      {
        question: "Adakah sebut harga akan berubah selepas kerja memecah bermula?",
        answer:
          "Keadaan tidak dijangka mungkin memerlukan penilaian lanjut atau perubahan. Bincangkan penemuan dan persetujui skop serta caj yang disemak secara bertulis sebelum kerja tambahan diteruskan.",
      },
    ],
    closing:
      "Kongsikan gambar yang diambil dengan selamat, jenis hartanah dan pemerhatian berkaitan. Penilaian mungkin diperlukan sebelum memilih pembaikan atau renovasi dan mengesahkan sebut harga bertulis.",
  },
  zh: {
    title: "Renovix Home Services | 浴室翻新重建费用指南（吉隆坡与雪兰莪）",
    metaDescription:
      "吉隆坡与雪兰莪浴室重建起价、费用因素及维修考虑。请在报价中确认工程范围与材料。",
    h1: "吉隆坡与雪兰莪浴室重建费用指南",
    excerpt:
      "了解浴室重建与维修的考虑因素、价格影响及报价中需要确认的事项。",
    question: "在吉隆坡或雪兰莪重建一间浴室要多少钱？",
    answer:
      "下表列出整间浴室翻新的每间起价。实际施工取决于状况、布局及材料。请在书面报价中确认拆砖、防水、测试、卫浴配件、人工及复原。评估后可判断是否适合局部维修。",
    keyPoints: [
      "目录中整间浴室翻新按每间列出起价；报价范围及包含项目取决于具体工程。",
      "移动水管点位可能影响费用，也可能需要评估及批准。",
      "湿区需要考虑合适的防水；请在评估后讨论系统、测试及范围。",
      "瓷砖选择同时影响材料与人工：大板砖和马赛克的铺贴时间都比普通瓷砖长。",
      "浴室漏水不等于必须重建。先做诊断，实际需要处理的范围往往比想象中小。",
    ],
    sections: [
      {
        heading: "浴室重建可讨论的工程",
        blocks: [
          {
            type: "paragraph",
            text: "以下是可考虑的工程示例，并非已确认的配套或固定施工顺序。实际工作取决于现场状况和所选系统。请在书面报价中确认所有包含项目及费用。",
          },
          {
            type: "steps",
            items: [
              {
                title: "保护与打拆",
                description:
                  "讨论保护、拆砖、清运及适用的大楼规定。",
              },
              {
                title: "水路一次施工",
                description:
                  "应评估现有水管及任何布局改动；请在报价中确认水管工程和材料。",
              },
              {
                title: "找平与坡度",
                description:
                  "讨论基层、排水以及所选防水系统所需的找平或准备工作。",
              },
              {
                title: "防水与闭水试验",
                description:
                  "讨论建议的防水系统、固化及满水测试，并确认是否包含。",
              },
              {
                title: "铺砖与填缝",
                description:
                  "请在报价中确认瓷砖选择与供应、准备、铺贴、填缝及密封胶。",
              },
              {
                title: "卫浴安装与收尾",
                description:
                  "确认是否包含卫浴配件、安装、测试和清洁。",
              },
            ],
          },
        ],
      },
      {
        heading: "我们价目表中的浴室重建费率",
        blocks: [
          {
            type: "paragraph",
            text: "以下是不同目录服务的起价，并非组合配套，也不保证包含以上工作。请在书面报价中确认每一项及可能的重叠。",
          },
          {
            type: "pricing",
            pricingIds: [
              "renovation-bathroom-full",
              "waterproofing-bathroom-hack",
              "tiling-bathroom-complete",
            ],
          },
          {
            type: "paragraph",
            text: "以下行项目显示特定水管服务的起价。请在报价中确认具体工作、配件、材料及费用。",
          },
          { type: "pricing", pricingIds: ["plumbing-tap-replacement", "plumbing-toilet-repair"] },
        ],
      },
      {
        heading: "哪些因素让价格上升或下降",
        blocks: [
          {
            type: "list",
            items: ["面积及布局影响测量范围、通道及拟议工作；请确认报价计算方式。","移动水管点位取决于现有系统、排水、通道及拟议设计；请确认工作及费用。","瓷砖产品、规格、图案及基层可能影响材料、切割和安装。","隐藏状况可能需要进一步评估。怀疑结构损坏时需要适当专业评估及相关审批。","房产规定、安全通道、施工时间、保护及废料处理可能影响范围及时间。","请讨论洁具由客户还是承包商供应，并确认产品、兼容性、人工及费用。"],
          },
        ],
      },
      {
        heading: "您需要的是重建，还是维修？",
        blocks: [
          {
            type: "paragraph",
            text: "适当范围取决于评估；以下观察不能诊断原因或保证特定维修。",
          },
          {
            type: "table",
            columns: ["观察","评估后可讨论事项","相关指南"],
            rows: [["浴室下方天花潮湿","选择工作前调查可能来源","浴室漏水指南"],["填缝损坏或密封胶发霉","评估接缝、潮湿来源及适当处理","填缝及密封胶维护指南"],["瓷砖开裂、松动或空响","评估瓷砖及基层；单凭声音不能证明失效","浴室瓷砖问题指南"],["瓷砖地面附近有水","调查来源、排水及防水系统","瓷砖渗水指南"],["布局、洁具或多项问题","比较评估后的维修及翻新方案","本指南"]],
          },
          {
            type: "callout",
            title: "先诊断，再动工",
            text: "天花水渍可能有多种原因。远离损坏或下垂材料及电气设备附近的水；安排适当评估，即时危险时寻求紧急帮助。",
          },
        ],
      },
      {
        heading: "工期多久，以及如何安排生活",
        blocks: [
          {
            type: "paragraph",
            text: "时间取决于商定工作、通道、产品固化、供应、许可及测试是否合适。如施工期间需要使用浴室，预约前请讨论通道及临时安排；以书面确认时间及责任。",
          },
          {
            type: "list",
            items: ["如适用，请确认楼宇管理方当前的要求、许可、押金及施工时间。","确认瓷砖和洁具的供应方、供应情况、数量及交货日期。","施工继续前，商定如何处理意外状况、额外评估及范围或费用变更。"],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "如果浴室以前从没漏过水，还需要做防水吗？",
        answer:
          "选择湿区防水方案前，应评估现有状况及拟议工作。请与合资格专业人员讨论系统、基层准备和测试。",
      },
      {
        question: "可以保留现有瓷砖，只重做防水吗？",
        answer:
          "现有瓷砖能否保留取决于漏水来源、基层及拟议系统。请索取评估和书面范围；表面处理不一定能替代底层原因的维修。",
      },
      {
        question: "移动马桶位置要额外多少钱？",
        answer:
          "费用取决于现有水管、排水、通道、拟议布局及所需许可。请索取评估，并在书面报价中确认工作及费用。",
      },
      {
        question: "瓷砖与洁具由你们供应，还是我自己买？",
        answer:
          "请讨论瓷砖及洁具由您还是承包商供应，并在书面报价中确认产品选择、数量、人工及责任。",
      },
      {
        question: "打拆开始后报价会变吗？",
        answer:
          "意外状况可能需要进一步评估或变更。请讨论检查结果，并在额外施工前以书面商定修订范围及费用。",
      },
    ],
    closing:
      "请提供从安全位置拍摄的照片、房产类型及相关观察。选择维修或翻新并确认书面报价前可能需要评估。",
  },
};
