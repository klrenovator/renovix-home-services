import type { ArticleDefinition } from "../types";

/**
 * Coverage guide — flooring subfloor preparation.
 *
 * CONTENT_MAP §5 named this as the flooring depth gap: the pillar page says a
 * floor is "only as good as its subfloor" but no guide explained what that
 * preparation actually involves. This guide fills that gap without inventing
 * prices (all figures come from the flooring rows in pricing.ts) and without
 * inventing project proof (it links the one genuine floor-hacking project).
 */
export const flooringSubfloorPreparation: ArticleDefinition = {
  slug: "flooring-subfloor-preparation",
  category: "planning",
  intents: ["preparation", "decision-guide", "when-to-call"],
  published: "2026-09-04",
  relatedServices: ["flooring", "tiling"],
  relatedSubServices: [
    "floor-hacking",
    "spc-flooring",
    "vinyl-flooring",
    "laminate-flooring",
    "floor-repair",
  ],
  relatedProblems: [
    "swollen-flooring",
    "lifting-floor-planks",
    "hollow-flooring",
    "squeaky-flooring",
  ],
  relatedLocations: [
    "kuala-lumpur/mont-kiara",
    "kuala-lumpur/bangsar",
    "selangor/subang-jaya",
    "selangor/puchong",
  ],
  relatedProjects: ["floor-tile-removal-hacking"],
  pricingIds: ["flooring-hacking", "flooring-spc", "flooring-vinyl", "flooring-laminate"],
  en: {
    title: "Renovix Home Services | Flooring Subfloor Preparation Guide",
    metaDescription:
      "Subfloor preparation for flooring in Kuala Lumpur and Selangor: assess existing surfaces, moisture, product suitability and quotation scope.",
    h1: "Subfloor Preparation: The Step That Decides How Long Your Floor Lasts",
    excerpt:
      "Learn which subfloor conditions to discuss before choosing flooring, and how preparation and supply affect a quotation.",
    question: "Do I need to prepare the subfloor before installing new flooring?",
    answer:
      "Preparation depends on the existing base and the chosen flooring system. Assess levels, moisture, soundness and product requirements before deciding whether cleaning, repair, levelling or removal is needed. Confirm investigation, materials, labour and charges in the written quotation.",
    keyPoints: ["The selected flooring manufacturer’s substrate and moisture requirements matter.","Existing tiles, concrete or timber each need assessment; sound alone does not prove a defect.","Subfloor preparation, drying and old-floor removal are not automatically included.","Moisture and suspected structural issues require appropriate investigation before covering.","Compare quotations for the same work, materials, access and reinstatement."],
    sections: [
      {
        heading: "What the subfloor is, and why it decides everything",
        blocks: [
          {
            type: "paragraph",
            text: "The subfloor is the supporting surface beneath the selected floor, such as a slab, screed or existing covering. Different flooring systems have different substrate, installation and moisture requirements; check the chosen product and site conditions.",
          },
          {
            type: "list",
            items: ["Concrete or screed: assess surface condition, flatness and moisture against product requirements.","Existing tiles: assess adhesion, levels, height and compatibility before deciding whether to retain or remove them.","Existing timber or parquet: assess condition, movement and moisture; decide on treatment or removal after inspection.","New screed: confirm curing, moisture assessment and manufacturer requirements; warranty terms depend on the relevant product and supplier."],
          },
        ],
      },
      {
        heading: "The three checks before any board goes down",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Check the level",
                description:
                  "Assess flatness and levels against the selected product and installation system; discuss proposed corrections.",
              },
              {
                title: "Check the moisture",
                description:
                  "Investigate possible moisture sources and confirm an appropriate assessment method against product requirements; smell or sound alone is not conclusive.",
              },
              {
                title: "Check the soundness",
                description:
                  "Assess loose or deteriorated materials and any movement. A hollow sound alone does not establish failure; suspected structural issues need appropriate professional assessment.",
              },
            ],
          },
        ],
      },
      {
        heading: "How an uneven or failing base is made ready",
        blocks: [
          {
            type: "paragraph",
            text: "Preparation depends on the findings and selected system. The table shows separate catalogue starting prices, not a combined package or an automatic preparation charge. Confirm the work, materials, access and costs in the written quotation.",
          },
          {
            type: "pricing",
            pricingIds: ["flooring-hacking", "flooring-spc", "flooring-vinyl", "flooring-laminate"],
            note: "Confirm whether levelling, screeding, removal, drying and any associated charges are included in the quotation.",
          },
          {
            type: "callout",
            title: "Comparing quotations",
            text: "Compare the proposed products, assessment, preparation, labour, access, disposal and any reinstatement. A site assessment may be needed before a written scope is finalised.",
          },
        ],
      },
      {
        heading: "Matching the preparation to the floor",
        blocks: [
          {
            type: "table",
            columns: ["Flooring","Product requirements to check","Site questions"],
            rows: [["SPC","Manufacturer’s substrate and installation requirements","Flatness, moisture, movement and underlay"],["Vinyl (LVT)","Product-specific substrate and adhesive requirements","Smoothness, moisture and compatibility"],["Laminate","Product-specific substrate and moisture limits","Dryness, flatness and expansion requirements"],["Parquet / timber","Product and installation requirements","Moisture, substrate condition and fastening method"]],
          },
          {
            type: "paragraph",
            text: "Discuss assessment, preparation, installation and drying as appropriate to the selected system; confirm responsibilities and any separate fees in writing.",
          },
        ],
      },
      {
        heading: "When to leave it to someone who can see the problem",
        blocks: [
          {
            type: "list",
            items: ["Visible unevenness, movement or surface deterioration.","Loose tiles, changes in the floor or a hollow sound that warrants assessment.","Damp, stains or a history of leaks near the floor.","Questions about moisture protection, drainage or wet-area suitability.","Swollen or damaged flooring, or uncertainty about the underlying structure."],
          },
          {
            type: "paragraph",
            text: "An appropriate professional can assess the condition, investigate possible causes and discuss preparation; no particular result is guaranteed.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can I lay new flooring over my existing tiles without hacking?",
        answer:
          "It may be possible after assessing existing tiles, levels, moisture and product compatibility. Sound alone is not proof of failure. Confirm preparation or removal in the written quotation.",
      },
      {
        question: "How long should new screed dry before flooring is laid?",
        answer:
          "Drying depends on the screed, site and selected flooring system. Follow relevant manufacturer requirements and confirm the appropriate moisture assessment before installation.",
      },
      {
        question: "Why do two similar homes get different flooring quotes?",
        answer:
          "Quotes can differ with product, measured area, preparation, access, labour and disposal. Compare the written scope and ask whether separate work is included.",
      },
      {
        question: "My floor sounds hollow when I walk on it. Is that a subfloor problem?",
        answer:
          "A hollow sound can have several causes and does not by itself prove a defect. If concerned, arrange an assessment of the floor and underlying conditions.",
      },
      {
        question: "What does subfloor levelling actually involve?",
        answer:
          "The method depends on measured levels, substrate condition and product requirements. Confirm any preparation, levelling, curing, materials and charges in the written quotation.",
      },
    ],
    closing:
      "Share the room, approximate area and any known damp or damage. An assessment may be needed before materials, preparation and a written quotation can be confirmed.",
  },
  ms: {
    title: "Renovix Home Services | Panduan Penyediaan Subfloor Lantai",
    metaDescription:
      "Penyediaan lantai asas di Kuala Lumpur dan Selangor: nilai permukaan sedia ada, kelembapan, kesesuaian produk dan skop sebut harga.",
    h1: "Penyediaan Subfloor: Langkah yang Menentukan Berapa Lama Lantai Anda Tahan",
    excerpt:
      "Ketahui keadaan lantai asas yang perlu dibincangkan sebelum memilih lantai serta kesan persediaan dan bekalan pada sebut harga.",
    question: "Perlukah saya menyediakan subfloor sebelum memasang lantai baharu?",
    answer:
      "Persediaan bergantung pada tapak sedia ada dan sistem lantai yang dipilih. Nilai aras, kelembapan, kekukuhan dan keperluan produk sebelum menentukan pembersihan, pembaikan, perataan atau pembuangan. Sahkan siasatan, bahan, tenaga kerja dan caj dalam sebut harga bertulis.",
    keyPoints: ["Keperluan substrat dan kelembapan pengilang produk pilihan penting.","Jubin, konkrit atau kayu sedia ada perlu dinilai; bunyi sahaja tidak membuktikan kecacatan.","Persediaan lantai asas, pengeringan dan pembuangan lantai lama tidak secara automatik termasuk.","Kelembapan dan isu struktur yang disyaki perlu disiasat dengan sesuai sebelum ditutup.","Bandingkan sebut harga untuk kerja, bahan, akses dan pemulihan yang sama."],
    sections: [
      {
        heading: "Apa itu subfloor, dan kenapa ia menentukan segalanya",
        blocks: [
          {
            type: "paragraph",
            text: "Lantai asas ialah permukaan sokongan di bawah lantai pilihan seperti papak, screed atau kemasan sedia ada. Sistem yang berbeza mempunyai keperluan substrat, pemasangan dan kelembapan berbeza; semak produk serta keadaan tapak.",
          },
          {
            type: "list",
            items: ["Konkrit atau screed: nilai keadaan permukaan, kerataan dan kelembapan mengikut keperluan produk.","Jubin sedia ada: nilai lekatan, aras, ketinggian dan keserasian sebelum menentukan sama ada dikekalkan atau dibuang.","Kayu atau parket sedia ada: nilai keadaan, pergerakan dan kelembapan; pilih rawatan atau pembuangan selepas pemeriksaan.","Screed baharu: sahkan pengerasan, penilaian kelembapan dan keperluan pengilang; syarat jaminan bergantung pada produk dan pembekal."],
          },
        ],
      },
      {
        heading: "Tiga semakan sebelum sebarang papan dipasang",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Semak aras",
                description:
                  "Nilai kerataan dan aras mengikut produk dan sistem pemasangan pilihan; bincangkan pembetulan yang dicadangkan.",
              },
              {
                title: "Semak kelembapan",
                description:
                  "Siasat kemungkinan punca kelembapan dan sahkan kaedah penilaian mengikut keperluan produk; bau atau bunyi sahaja tidak menentukan punca.",
              },
              {
                title: "Semak kekukuhan",
                description:
                  "Nilai bahan longgar atau rosak dan sebarang pergerakan. Bunyi kosong sahaja tidak membuktikan kegagalan; isu struktur yang disyaki memerlukan penilaian profesional yang sesuai.",
              },
            ],
          },
        ],
      },
      {
        heading: "Bagaimana tapak yang tidak rata atau rosak disediakan",
        blocks: [
          {
            type: "paragraph",
            text: "Persediaan bergantung pada penemuan dan sistem pilihan. Jadual menunjukkan harga bermula katalog untuk servis berasingan, bukan pakej gabungan atau caj persediaan automatik. Sahkan kerja, bahan, akses dan kos dalam sebut harga bertulis.",
          },
          {
            type: "pricing",
            pricingIds: ["flooring-hacking", "flooring-spc", "flooring-vinyl", "flooring-laminate"],
            note: "Sahkan sama ada perataan, screeding, pembuangan, pengeringan dan caj berkaitan termasuk dalam sebut harga.",
          },
          {
            type: "callout",
            title: "Membandingkan sebut harga",
            text: "Bandingkan produk, penilaian, persediaan, tenaga kerja, akses, pelupusan dan sebarang pemulihan. Penilaian tapak mungkin diperlukan sebelum skop bertulis dimuktamadkan.",
          },
        ],
      },
      {
        heading: "Memadankan penyediaan dengan jenis lantai",
        blocks: [
          {
            type: "table",
            columns: ["Jenis lantai","Keperluan produk untuk disemak","Persoalan tapak"],
            rows: [["SPC","Keperluan substrat dan pemasangan pengilang","Kerataan, kelembapan, pergerakan dan underlay"],["Vinil (LVT)","Keperluan substrat dan pelekat mengikut produk","Kelancaran, kelembapan dan keserasian"],["Lamina","Had substrat dan kelembapan mengikut produk","Kekeringan, kerataan dan keperluan pengembangan"],["Parket / kayu","Keperluan produk dan pemasangan","Kelembapan, keadaan substrat dan kaedah pengikatan"]],
          },
          {
            type: "paragraph",
            text: "Bincangkan penilaian, persediaan, pemasangan dan pengeringan mengikut sistem pilihan; sahkan tanggungjawab dan sebarang yuran berasingan secara bertulis.",
          },
        ],
      },
      {
        heading: "Bila perlu serahkan kepada yang dapat melihat masalahnya",
        blocks: [
          {
            type: "list",
            items: ["Ketidaksamaan, pergerakan atau kerosakan permukaan yang kelihatan.","Jubin longgar, perubahan lantai atau bunyi kosong yang perlu dinilai.","Lembap, kesan atau sejarah kebocoran berhampiran lantai.","Persoalan tentang perlindungan lembapan, saliran atau kesesuaian kawasan basah.","Lantai menggelembung atau rosak, atau ketidakpastian tentang struktur di bawahnya."],
          },
          {
            type: "paragraph",
            text: "Profesional yang sesuai boleh menilai keadaan, menyiasat kemungkinan punca dan membincangkan persediaan; hasil tertentu tidak dijamin.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Bolehkah saya pasang lantai baharu di atas jubin sedia ada tanpa dipecah?",
        answer:
          "Mungkin boleh selepas menilai jubin sedia ada, aras, kelembapan dan keserasian produk. Bunyi sahaja bukan bukti kegagalan. Sahkan persediaan atau pembuangan dalam sebut harga bertulis.",
      },
      {
        question: "Berapa lama screed baharu perlu kering sebelum lantai dipasang?",
        answer:
          "Pengeringan bergantung pada screed, tapak dan sistem lantai pilihan. Ikut keperluan pengilang berkaitan dan sahkan penilaian kelembapan yang sesuai sebelum pemasangan.",
      },
      {
        question: "Kenapa dua rumah yang serupa mendapat sebut harga lantai berbeza?",
        answer:
          "Sebut harga boleh berbeza mengikut produk, luas ukuran, persediaan, akses, tenaga kerja dan pelupusan. Bandingkan skop bertulis dan tanya sama ada kerja berasingan termasuk.",
      },
      {
        question: "Lantai saya berbunyi berongga apabila dipijak. Adakah itu masalah subfloor?",
        answer:
          "Bunyi kosong boleh mempunyai beberapa punca dan tidak membuktikan kecacatan dengan sendirinya. Jika bimbang, aturkan penilaian lantai dan keadaan di bawahnya.",
      },
      {
        question: "Apa sebenarnya yang terlibat dalam meratakan subfloor?",
        answer:
          "Kaedah bergantung pada aras ukuran, keadaan substrat dan keperluan produk. Sahkan persediaan, perataan, pengerasan, bahan dan caj dalam sebut harga bertulis.",
      },
    ],
    closing:
      "Kongsikan bilik, anggaran luas dan kelembapan atau kerosakan yang diketahui. Penilaian mungkin diperlukan sebelum bahan, persediaan dan sebut harga bertulis disahkan.",
  },
  zh: {
    title: "Renovix Home Services | 地板基层准备指南（吉隆坡与雪兰莪）",
    metaDescription:
      "吉隆坡与雪兰莪地板基层准备：评估现有表面、潮湿、产品适用性及报价范围。",
    h1: "地板基层准备：决定地板寿命的关键一步",
    excerpt:
      "了解选购地板前需讨论的基层状况，以及准备工作和供应如何影响报价。",
    question: "铺设新地板前需要准备基层吗？",
    answer:
      "准备工作取决于现有基层及所选地板系统。决定是否清洁、维修、找平或拆除前，应评估标高、潮湿、坚固程度及产品要求。请在书面报价中确认调查、材料、人工及费用。",
    keyPoints: ["所选地板厂家的基层及潮湿要求很重要。","现有瓷砖、混凝土或木地板均需评估；单凭声音不能证明缺陷。","基层准备、干燥及旧地板拆除并非自动包含。","覆盖前应适当调查潮湿及疑似结构问题。","请按相同工作、材料、通道及复原范围比较报价。"],
    sections: [
      {
        heading: "什么是基层，为什么它决定一切",
        blocks: [
          {
            type: "paragraph",
            text: "基层是所选地板下面的支撑表面，例如楼板、找平层或现有地面。不同系统的基层、安装及潮湿要求不同；请核对所选产品和现场状况。",
          },
          {
            type: "list",
            items: ["混凝土或找平层：根据产品要求评估表面状况、平整度及潮湿。","现有瓷砖：决定保留或拆除前评估粘结、标高、高度及兼容性。","现有木地板或拼花地板：评估状况、移动及潮湿；检查后决定处理或拆除。","新找平层：确认养护、潮湿评估及厂家要求；保修条款取决于相关产品及供应商。"],
          },
        ],
      },
      {
        heading: "铺任何板之前的三项检查",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "检查平整度",
                description:
                  "根据所选产品及安装系统评估平整度和标高；讨论拟议修正。",
              },
              {
                title: "检查潮气",
                description:
                  "调查可能的潮湿来源，并根据产品要求确认适当评估方法；单凭气味或声音不能确定原因。",
              },
              {
                title: "检查坚实度",
                description:
                  "评估松动或劣化材料及任何移动。单凭空响不能证明失效；怀疑结构问题时须由适当专业人员评估。",
              },
            ],
          },
        ],
      },
      {
        heading: "如何把不平整或失效的基面准备好",
        blocks: [
          {
            type: "paragraph",
            text: "准备工作取决于检查结果及所选系统。表格显示不同目录服务的起价，并非组合套餐或自动加收准备费。请在书面报价中确认工作、材料、通道及费用。",
          },
          {
            type: "pricing",
            pricingIds: ["flooring-hacking", "flooring-spc", "flooring-vinyl", "flooring-laminate"],
            note: "请在报价中确认是否包含找平、批荡、拆除、干燥及相关费用。",
          },
          {
            type: "callout",
            title: "比较报价",
            text: "请比较拟议产品、评估、准备、人工、通道、废料处理及任何复原。确定书面范围前可能需要现场评估。",
          },
        ],
      },
      {
        heading: "按地板类型匹配准备工作",
        blocks: [
          {
            type: "table",
            columns: ["地板类型","需核对的产品要求","现场问题"],
            rows: [["SPC","厂家基层及安装要求","平整度、潮湿、移动及垫层"],["乙烯基（LVT）","具体产品的基层及胶粘剂要求","平滑度、潮湿及兼容性"],["复合地板","具体产品的基层及潮湿限制","干燥、平整度及伸缩要求"],["拼花 / 木地板","产品及安装要求","潮湿、基层状况及固定方法"]],
          },
          {
            type: "paragraph",
            text: "请根据所选系统讨论适当的评估、准备、安装及干燥；以书面确认责任及任何单独费用。",
          },
        ],
      },
      {
        heading: "什么时候该交给能看出问题的人",
        blocks: [
          {
            type: "list",
            items: ["可见不平、移动或表面劣化。","瓷砖松动、地面变化或需要评估的空响。","地板附近潮湿、污渍或曾经漏水。","对防潮、排水或湿区适用性有疑问。","地板膨胀或损坏，或不清楚底层结构状况。"],
          },
          {
            type: "paragraph",
            text: "适当的专业人员可评估状况、调查可能原因并讨论准备工作；不保证特定结果。",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "不拆除现有瓷砖，能直接在上面铺新地板吗？",
        answer:
          "评估现有瓷砖、标高、潮湿及产品兼容性后可能可以。单凭声音不能证明失效。请在书面报价中确认准备或拆除。",
      },
      {
        question: "新做的水泥找平要干多久才能铺地板？",
        answer:
          "干燥取决于找平层、现场及所选地板系统。安装前遵循相关厂家要求，并确认适当的潮湿评估。",
      },
      {
        question: "为什么两户相似的房子，地板报价不一样？",
        answer:
          "报价可能因产品、测量面积、准备、通道、人工及废料处理而不同。请比较书面范围并询问是否包含单独工作。",
      },
      {
        question: "踩上去地板有空鼓声，这是基层的问题吗？",
        answer:
          "空响可能有多种原因，本身不能证明缺陷。如有疑虑，请安排评估地板及底层状况。",
      },
      {
        question: "基层找平具体包括什么？",
        answer:
          "方法取决于测量标高、基层状况及产品要求。请在书面报价中确认任何准备、找平、养护、材料及费用。",
      },
    ],
    closing:
      "请提供房间、估计面积及已知潮湿或损坏情况。确认材料、准备及书面报价前可能需要评估。",
  },
};
