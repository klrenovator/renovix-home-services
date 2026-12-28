import type { ArticleDefinition } from "../types";

/**
 * Backlog item 7 — maintenance guide: regrout and silicone intervals.
 * Supports the handyman pillar and the grout/silicone sub-service.
 */
export const regroutSiliconeMaintenance: ArticleDefinition = {
  slug: "regrout-silicone-maintenance",
  category: "maintenance",
  intents: ["maintenance", "lifespan", "signs-of-failure", "repair", "when-to-call"],
  published: "2026-09-04",
  relatedServices: ["handyman", "tiling", "waterproofing"],
  relatedSubServices: ["grout-silicone", "tile-repair", "bathroom-waterproofing"],
  relatedProblems: [
    "tile-grout-problems",
    "bathroom-tile-problems",
    "mouldy-walls",
    "water-seepage-through-tiles",
    "loose-tile-repair",
  ],
  relatedLocations: [
    "kuala-lumpur/setapak",
    "kuala-lumpur/sri-petaling",
    "selangor/puchong",
    "selangor/kajang",
  ],
  relatedProjects: [],
  pricingIds: ["handyman-grout-silicone", "tiling-repair", "waterproofing-bathroom-hack"],
  en: {
    title: "Renovix Home Services | Regrouting & Silicone Maintenance Guide",
    metaDescription:
      "Grout and silicone maintenance in Kuala Lumpur and Selangor: visible signs, leak assessment and quotation considerations.",
    h1: "Regrouting and Silicone: When to Maintain, and When It Is Something Worse",
    excerpt:
      "Understand grout and sealant condition, when to seek an assessment, and what to confirm in a written quotation.",
    question: "How often should bathroom grout and silicone be replaced?",
    answer:
      "There is no universal replacement interval. Visually check accessible joints from a safe position for damage, staining or changes. The right response depends on the joint, product and moisture source. Tiles, grout and sealant alone are not a waterproofing system; arrange an appropriate assessment if leakage or underlying damage is suspected.",
    keyPoints: ["Grout and sealant have different uses; the joint design and selected product determine the appropriate treatment.","Damaged or stained joints warrant assessment rather than automatic replacement or a fixed maintenance interval.","A hollow sound alone does not prove tile failure, and regrouting alone may not resolve an underlying leak.","Avoid disturbing mould or unstable finishes; keep away from damaged ceilings and water near electrical fittings.","Catalogue prices below are starting prices for separate services; confirm scope and charges in writing."],
    sections: [
      {
        heading: "Grout and silicone do different jobs",
        blocks: [
          {
            type: "table",
            columns: ["Consideration","Grout","Sealant"],
            rows: [["Typical role","Fills joints between tiles, depending on the system","May seal suitable junctions or movement joints"],["Product choice","Cementitious and other formulations vary","Silicone and other sealants vary"],["Signs to discuss","Missing, cracked, loose or stained material","Lifting, splitting or staining"],["Important limitation","Not a substitute for a suitable waterproofing system","Not a substitute for a suitable waterproofing system"],["Selection","Check joint design, substrate and manufacturer instructions","Check movement, compatibility, exposure and manufacturer instructions"]],
          },
          {
            type: "paragraph",
            text: "Joint treatment depends on movement, substrate and the selected products. Assess the condition and follow the relevant manufacturer instructions rather than assuming every corner uses the same material.",
          },
        ],
      },
      {
        heading: "Safe observations before an assessment",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Observe accessible joints",
                description:
                  "From a safe position, look for missing, loose, split or stained joint material without disturbing it.",
              },
              {
                title: "Record visible changes",
                description:
                  "Photograph changes where safe; staining alone does not identify its cause or establish whether mould is present.",
              },
              {
                title: "Do not scrape or press damaged material",
                description:
                  "Avoid scraping, cutting or pressing unstable material; arrange an appropriate assessment.",
              },
              {
                title: "Do not diagnose from tapping",
                description:
                  "A hollow sound can have several causes and does not by itself prove poor bonding or failure.",
              },
              {
                title: "Check for concerns safely",
                description:
                  "If visible from a safe place, record damp or stains; keep away from sagging ceilings and water near electrical fittings. Seek urgent help for immediate danger.",
              },
            ],
          },
        ],
      },
      {
        heading: "What the work costs",
        blocks: [
          {
            type: "paragraph",
            text: "The following is a catalogue starting price for a distinct regrouting or sealant service, not a fixed package. Confirm measured work, materials, labour and any charges in the written quotation.",
          },
          { type: "pricing", pricingIds: ["handyman-grout-silicone"] },
          {
            type: "paragraph",
            text: "Tile repair and bathroom waterproofing are separate services. Their starting prices do not establish the cause or imply that all work is required or included.",
          },
          { type: "pricing", pricingIds: ["tiling-repair", "waterproofing-bathroom-hack"] },
        ],
      },
      {
        heading: "Discuss the proposed work",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Assess the joints and source",
                description:
                  "Assess the joints, tile condition and possible moisture sources before deciding whether maintenance or further investigation is appropriate.",
              },
              {
                title: "Agree preparation",
                description:
                  "Confirm removal, protection, cleaning, disposal and the risk of damage in the written quotation.",
              },
              {
                title: "Confirm grout where appropriate",
                description:
                  "Discuss the grout product, substrate compatibility and installation instructions where regrouting is appropriate.",
              },
              {
                title: "Confirm joint treatment",
                description:
                  "Discuss the joint design, movement and compatible sealant rather than assuming a universal treatment.",
              },
              {
                title: "Discuss curing and use",
                description:
                  "Follow the selected product instructions and confirm curing conditions, access and when the area can be used.",
              },
            ],
          },
        ],
      },
      {
        heading: "When it is not a maintenance job",
        blocks: [
          {
            type: "paragraph",
            text: "Grout or sealant work alone does not establish that a leak or underlying moisture source has been resolved. Arrange an appropriate assessment when concerns include:",
          },
          {
            type: "list",
            items: ["A damp patch or stain below or beside the bathroom.","Loose, cracked or changing tiles, or sounds that warrant assessment.","Persistent moisture or changing stains around joints.","Damage or moisture on an adjacent wall or ceiling.","Recurring visible staining or suspected mould."],
          },
          {
            type: "callout",
            title: "Investigate possible leakage",
            text: "Water may follow several routes. Assess the source, substrate, drainage and waterproofing system before selecting a repair; no permanent result is guaranteed.",
          },
        ],
      },
      {
        heading: "Making it last longer",
        blocks: [
          {
            type: "list",
            items: ["Discuss safe ventilation and cleaning methods suited to the surface and product instructions.","Observe accessible joints from a safe position and report visible changes.","Do not mix cleaning chemicals; follow product instructions and avoid disturbing suspected mould.","Ask an appropriate professional to assess a leak or persistent dampness.","Do not access unsafe areas or touch damaged ceilings or electrical equipment."],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can I just paint over or bleach mouldy silicone?",
        answer:
          "Staining can have several causes. Do not assume bleach or paint resolves mould or moisture; avoid disturbing affected material and seek appropriate assessment where needed.",
      },
      {
        question: "Should the corner between the floor and the wall be grouted or siliconed?",
        answer:
          "Joint treatment depends on the design, movement, substrate and product. Ask a suitable professional to assess the junction and confirm the proposed materials in the quotation.",
      },
      {
        question: "Will regrouting stop water leaking to the unit below?",
        answer:
          "Not necessarily. Water below can have several sources, and tiles, grout and sealant alone are not a waterproofing system. Arrange an assessment of the source and affected areas.",
      },
      {
        question: "How long before I can use the shower after resealing?",
        answer:
          "Follow the selected product’s curing instructions and the installer’s project-specific guidance. Confirm when the area can be used and any access arrangements.",
      },
      {
        question: "Is it worth regrouting an old bathroom I plan to renovate anyway?",
        answer:
          "That depends on the condition, moisture source, planned work and timing. Discuss options and written quotations; maintenance is not a guaranteed temporary waterproofing solution.",
      },
    ],
    closing:
      "Share safe photographs and observations of accessible joints and surrounding areas. A site assessment may be needed before the cause, work and written quotation can be confirmed.",
  },
  ms: {
    title: "Renovix Home Services | Panduan Penyelenggaraan Grout & Silikon",
    metaDescription:
      "Penyelenggaraan grout dan silikon di Kuala Lumpur dan Selangor: tanda yang kelihatan, penilaian kebocoran dan perkara dalam sebut harga.",
    h1: "Grout dan Silikon: Bila Perlu Diselenggara, dan Bila Ia Masalah Lebih Besar",
    excerpt:
      "Fahami keadaan grout dan pengedap, bila perlu mendapatkan penilaian dan perkara yang perlu disahkan dalam sebut harga bertulis.",
    question: "Berapa kerap grout dan silikon bilik air perlu diganti?",
    answer:
      "Tiada tempoh penggantian sejagat. Perhatikan sambungan yang boleh diakses dari tempat selamat untuk kerosakan, kesan atau perubahan. Tindakan sesuai bergantung pada sambungan, produk dan punca kelembapan. Jubin, grout dan pengedap sahaja bukan sistem kalis air; aturkan penilaian sesuai jika kebocoran atau kerosakan di bawahnya disyaki.",
    keyPoints: ["Grout dan pengedap mempunyai kegunaan berbeza; reka bentuk sambungan dan produk menentukan rawatan sesuai.","Sambungan rosak atau bertompok perlu dinilai, bukan diganti secara automatik atau mengikut tempoh tetap.","Bunyi kosong sahaja tidak membuktikan jubin gagal, dan grout semula mungkin tidak menyelesaikan kebocoran di bawahnya.","Jangan ganggu kulat atau kemasan tidak stabil; jauhi siling rosak dan air berhampiran kelengkapan elektrik.","Harga katalog di bawah ialah harga bermula bagi servis berasingan; sahkan skop dan caj secara bertulis."],
    sections: [
      {
        heading: "Grout dan silikon melakukan tugas berbeza",
        blocks: [
          {
            type: "table",
            columns: ["Pertimbangan","Grout","Pengedap"],
            rows: [["Peranan biasa","Mengisi sambungan antara jubin mengikut sistem","Boleh mengedap sambungan atau sambungan pergerakan yang sesuai"],["Pilihan produk","Formulasi simen dan lain-lain berbeza","Silikon dan pengedap lain berbeza"],["Tanda untuk dibincangkan","Bahan hilang, retak, longgar atau bertompok","Terangkat, pecah atau bertompok"],["Had penting","Bukan pengganti sistem kalis air yang sesuai","Bukan pengganti sistem kalis air yang sesuai"],["Pemilihan","Semak reka bentuk sambungan, substrat dan arahan pengilang","Semak pergerakan, keserasian, pendedahan dan arahan pengilang"]],
          },
          {
            type: "paragraph",
            text: "Rawatan sambungan bergantung pada pergerakan, substrat dan produk pilihan. Nilai keadaan dan ikut arahan pengilang, bukan menganggap setiap sudut menggunakan bahan yang sama.",
          },
        ],
      },
      {
        heading: "Pemerhatian selamat sebelum penilaian",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Perhatikan sambungan yang boleh diakses",
                description:
                  "Dari tempat selamat, lihat bahan sambungan yang hilang, longgar, pecah atau bertompok tanpa mengganggunya.",
              },
              {
                title: "Catat perubahan yang kelihatan",
                description:
                  "Ambil gambar perubahan jika selamat; kesan sahaja tidak menentukan punca atau membuktikan adanya kulat.",
              },
              {
                title: "Jangan kikis atau tekan bahan rosak",
                description:
                  "Jangan kikis, potong atau tekan bahan tidak stabil; aturkan penilaian sesuai.",
              },
              {
                title: "Jangan tentukan punca melalui ketukan",
                description:
                  "Bunyi kosong boleh mempunyai beberapa punca dan tidak membuktikan lekatan lemah atau kegagalan dengan sendirinya.",
              },
              {
                title: "Semak kebimbangan dengan selamat",
                description:
                  "Jika kelihatan dari tempat selamat, catat lembapan atau kesan; jauhi siling melendut dan air berhampiran kelengkapan elektrik. Dapatkan bantuan segera jika ada bahaya segera.",
              },
            ],
          },
        ],
      },
      {
        heading: "Kos kerja ini",
        blocks: [
          {
            type: "paragraph",
            text: "Berikut ialah harga bermula katalog untuk servis grout semula atau pengedap yang berasingan, bukan pakej tetap. Sahkan ukuran kerja, bahan, tenaga kerja dan caj dalam sebut harga bertulis.",
          },
          { type: "pricing", pricingIds: ["handyman-grout-silicone"] },
          {
            type: "paragraph",
            text: "Pembaikan jubin dan kalis air bilik air ialah servis berasingan. Harga bermula tidak menentukan punca atau membuktikan semua kerja diperlukan atau termasuk.",
          },
          { type: "pricing", pricingIds: ["tiling-repair", "waterproofing-bathroom-hack"] },
        ],
      },
      {
        heading: "Bincangkan kerja yang dicadangkan",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Nilai sambungan dan punca",
                description:
                  "Nilai sambungan, keadaan jubin dan kemungkinan punca lembapan sebelum memilih penyelenggaraan atau siasatan lanjut.",
              },
              {
                title: "Persetujui persediaan",
                description:
                  "Sahkan pembuangan, perlindungan, pembersihan, pelupusan dan risiko kerosakan dalam sebut harga bertulis.",
              },
              {
                title: "Sahkan grout jika sesuai",
                description:
                  "Bincangkan produk grout, keserasian substrat dan arahan pemasangan jika sesuai.",
              },
              {
                title: "Sahkan rawatan sambungan",
                description:
                  "Bincangkan reka bentuk sambungan, pergerakan dan pengedap yang serasi tanpa menganggap rawatan sejagat.",
              },
              {
                title: "Bincangkan pengerasan dan penggunaan",
                description:
                  "Ikut arahan produk pilihan dan sahkan keadaan pengerasan, akses dan masa kawasan boleh digunakan.",
              },
            ],
          },
        ],
      },
      {
        heading: "Bila ia bukan kerja penyelenggaraan",
        blocks: [
          {
            type: "paragraph",
            text: "Kerja grout atau pengedap sahaja tidak membuktikan kebocoran atau punca kelembapan telah selesai. Aturkan penilaian sesuai jika ada:",
          },
          {
            type: "list",
            items: ["Kesan lembap atau tompok di bawah atau sebelah bilik air.","Jubin longgar, retak atau berubah, atau bunyi yang perlu dinilai.","Kelembapan berterusan atau kesan berubah di sekitar sambungan.","Kerosakan atau lembapan pada dinding atau siling bersebelahan.","Kesan yang berulang atau kulat yang disyaki."],
          },
          {
            type: "callout",
            title: "Siasat kemungkinan kebocoran",
            text: "Air boleh melalui beberapa laluan. Nilai punca, substrat, saliran dan sistem kalis air sebelum memilih pembaikan; hasil kekal tidak dijamin.",
          },
        ],
      },
      {
        heading: "Cara memanjangkan jangka hayatnya",
        blocks: [
          {
            type: "list",
            items: ["Bincangkan pengudaraan dan kaedah pembersihan selamat yang sesuai dengan permukaan dan arahan produk.","Perhatikan sambungan yang boleh diakses dari tempat selamat dan laporkan perubahan.","Jangan campurkan bahan kimia pembersih; ikut arahan produk dan jangan ganggu kulat yang disyaki.","Minta profesional yang sesuai menilai kebocoran atau kelembapan berterusan.","Jangan akses kawasan tidak selamat atau sentuh siling rosak atau peralatan elektrik."],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Bolehkah saya cat atau luntur sahaja silikon yang berkulat?",
        answer:
          "Kesan boleh mempunyai beberapa punca. Jangan anggap peluntur atau cat menyelesaikan kulat atau kelembapan; jangan ganggu bahan terjejas dan dapatkan penilaian sesuai jika perlu.",
      },
      {
        question: "Sudut antara lantai dan dinding perlu digrout atau disilikon?",
        answer:
          "Rawatan bergantung pada reka bentuk, pergerakan, substrat dan produk. Minta profesional yang sesuai menilai sambungan dan sahkan bahan dalam sebut harga.",
      },
      {
        question: "Adakah grout semula akan menghentikan air bocor ke unit di bawah?",
        answer:
          "Tidak semestinya. Air di bawah boleh mempunyai beberapa punca, dan jubin, grout serta pengedap sahaja bukan sistem kalis air. Aturkan penilaian punca dan kawasan terjejas.",
      },
      {
        question: "Berapa lama sebelum saya boleh guna pancuran selepas silikon baharu?",
        answer:
          "Ikut arahan pengerasan produk pilihan dan panduan pemasang bagi projek. Sahkan masa kawasan boleh digunakan dan aturan akses.",
      },
      {
        question: "Berbaloikah grout semula bilik air lama yang saya rancang untuk direnovasi?",
        answer:
          "Ia bergantung pada keadaan, punca lembapan, rancangan kerja dan masa. Bincangkan pilihan dan sebut harga bertulis; penyelenggaraan bukan penyelesaian kalis air sementara yang dijamin.",
      },
    ],
    closing:
      "Kongsikan gambar yang diambil dengan selamat dan pemerhatian sambungan serta kawasan sekeliling. Penilaian tapak mungkin diperlukan sebelum punca, kerja dan sebut harga bertulis disahkan.",
  },
  zh: {
    title: "Renovix Home Services | 瓷砖填缝与玻璃胶保养指南（吉隆坡与雪兰莪）",
    metaDescription:
      "吉隆坡与雪兰莪填缝及密封胶维护：可见迹象、渗漏评估及报价事项。",
    h1: "填缝与玻璃胶：什么时候是保养，什么时候是更严重的问题",
    excerpt:
      "了解填缝及密封胶状况、何时寻求评估，以及书面报价中需要确认的事项。",
    question: "浴室填缝与玻璃胶多久该更换一次？",
    answer:
      "没有统一的更换周期。请从安全位置观察可见且可安全接近的接缝是否损坏、染色或变化。适当处理取决于接缝、产品及潮湿来源。瓷砖、填缝和密封胶本身不是防水系统；怀疑渗漏或底层损坏时应安排适当评估。",
    keyPoints: ["填缝与密封胶用途不同；适当处理取决于接缝设计及所选产品。","接缝损坏或染色需要评估，不应自动更换或按固定周期处理。","单凭空响不能证明瓷砖失效；重新填缝本身可能无法解决底层渗漏。","不要扰动疑似霉菌或不稳定饰面；远离损坏天花及电气设备附近的水。","下列目录价格为不同服务的起价；请以书面确认范围及费用。"],
    sections: [
      {
        heading: "填缝与玻璃胶职责不同",
        blocks: [
          {
            type: "table",
            columns: ["考虑因素","填缝材料","密封胶"],
            rows: [["常见作用","按系统填充瓷砖之间的接缝","可密封适当交接处或伸缩缝"],["产品选择","水泥基及其他配方各有不同","硅胶及其他密封胶各有不同"],["可讨论的迹象","材料缺失、开裂、松动或染色","翘起、开裂或染色"],["重要限制","不能替代合适的防水系统","不能替代合适的防水系统"],["选择","核对接缝设计、基层及厂家说明","核对位移、兼容性、环境及厂家说明"]],
          },
          {
            type: "paragraph",
            text: "接缝处理取决于位移、基层及所选产品。应评估状况并遵循厂家说明，不应假定每个角落都使用同一材料。",
          },
        ],
      },
      {
        heading: "评估前的安全观察",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "观察可安全接近的接缝",
                description:
                  "从安全位置观察是否有接缝材料缺失、松动、开裂或染色，不要扰动。",
              },
              {
                title: "记录可见变化",
                description:
                  "如安全，可拍照记录变化；单凭染色不能确定原因或证明存在霉菌。",
              },
              {
                title: "不要刮擦或按压受损材料",
                description:
                  "不要刮擦、切割或按压不稳定材料；请安排适当评估。",
              },
              {
                title: "不要凭敲击诊断",
                description:
                  "空响可能有多种原因，本身不能证明粘结不良或失效。",
              },
              {
                title: "安全检查相关情况",
                description:
                  "如可从安全位置看见，请记录潮湿或污渍；远离下垂天花及电气设备附近的水。即时危险时寻求紧急帮助。",
              },
            ],
          },
        ],
      },
      {
        heading: "这项工作的费用",
        blocks: [
          {
            type: "paragraph",
            text: "以下是单独填缝或密封胶服务的目录起价，并非固定套餐。请在书面报价中确认工作测量、材料、人工及任何费用。",
          },
          { type: "pricing", pricingIds: ["handyman-grout-silicone"] },
          {
            type: "paragraph",
            text: "瓷砖维修及浴室防水属于不同服务。起价不能确定原因，也不代表所有工作都需要或已包含。",
          },
          { type: "pricing", pricingIds: ["tiling-repair", "waterproofing-bathroom-hack"] },
        ],
      },
      {
        heading: "讨论拟议工作",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "评估接缝及来源",
                description:
                  "选择维护或进一步调查前，评估接缝、瓷砖状况及可能的潮湿来源。",
              },
              {
                title: "商定准备工作",
                description:
                  "请在书面报价中确认拆除、保护、清洁、废料处理及损坏风险。",
              },
              {
                title: "适当时确认填缝",
                description:
                  "适合重新填缝时，请讨论填缝产品、基层兼容性及安装说明。",
              },
              {
                title: "确认接缝处理",
                description:
                  "请讨论接缝设计、位移及兼容密封胶，不应假定处理方式通用。",
              },
              {
                title: "讨论固化及使用",
                description:
                  "遵循所选产品说明，并确认固化条件、通道及何时可使用该区域。",
              },
            ],
          },
        ],
      },
      {
        heading: "什么情况下这不是保养工作",
        blocks: [
          {
            type: "paragraph",
            text: "单靠填缝或密封胶工作不能证明渗漏或底层潮湿来源已经解决。如有以下情况，请安排适当评估：",
          },
          {
            type: "list",
            items: ["浴室下方或旁边有潮湿或污渍。","瓷砖松动、开裂、变化或出现需要评估的声音。","接缝附近持续潮湿或污渍变化。","相邻墙面或天花有损坏或潮湿。","可见污渍反复出现或怀疑有霉菌。"],
          },
          {
            type: "callout",
            title: "调查可能的渗漏",
            text: "水可能通过多种路径进入。选择维修前请评估来源、基层、排水及防水系统；不保证永久有效。",
          },
        ],
      },
      {
        heading: "如何让它更耐用",
        blocks: [
          {
            type: "list",
            items: ["讨论适合表面和产品说明的安全通风及清洁方法。","从安全位置观察可接近的接缝并报告可见变化。","不要混合清洁化学品；遵循产品说明，不要扰动疑似霉菌。","请适当专业人员评估渗漏或持续潮湿。","不要进入不安全区域或触摸损坏天花及电气设备。"],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "发霉的玻璃胶可以直接漂白或刷涂盖住吗？",
        answer:
          "染色可能有多种原因。不要假定漂白剂或油漆能解决霉菌或潮湿；不要扰动受影响材料，必要时寻求适当评估。",
      },
      {
        question: "墙地交接的阴角该用填缝还是玻璃胶？",
        answer:
          "接缝处理取决于设计、位移、基层及产品。请适当专业人员评估交接处，并在报价中确认拟议材料。",
      },
      {
        question: "重做填缝能止住渗到楼下的漏水吗？",
        answer:
          "不一定。下方的水可能有多种来源，瓷砖、填缝及密封胶本身不是防水系统。请安排评估来源及受影响区域。",
      },
      {
        question: "重新打胶后多久可以使用淋浴？",
        answer:
          "遵循所选产品的固化说明及安装人员针对项目的指导。请确认何时可使用该区域及通道安排。",
      },
      {
        question: "反正打算翻新的旧浴室，还值得重做填缝吗？",
        answer:
          "这取决于状况、潮湿来源、计划工作及时间。请讨论方案及书面报价；维护不保证暂时防水。",
      },
    ],
    closing:
      "请分享从安全位置拍摄的照片及可接近接缝和周围区域的观察。确认原因、工作及书面报价前可能需要现场评估。",
  },
};
