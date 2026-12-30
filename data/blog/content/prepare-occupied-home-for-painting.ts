import type { ArticleDefinition } from "../types";

// Editorial references: Dulux Malaysia's room preparation guide and the US EPA's
// indoor painting safety guide. US-specific lead rules are not asserted here.
export const prepareOccupiedHomeForPainting: ArticleDefinition = {
  slug: "prepare-occupied-home-for-painting",
  category: "planning",
  intents: ["preparation", "decision-guide"],
  published: "2026-12-09",
  relatedServices: ["painting"],
  relatedSubServices: [], relatedProblems: [], relatedLocations: [], relatedProjects: [], pricingIds: [],
  en: {
    title: "Preparing an Occupied Home for Painting | Renovix",
    metaDescription: "Plan room access, furniture protection and ventilation before interior painting in an occupied KL or Selangor home.",
    h1: "How to Prepare an Occupied Home for Interior Painting",
    excerpt: "A practical room-by-room plan for protecting belongings, managing access and discussing ventilation before painters arrive.",
    question: "How can I prepare my home for painters while still living there?",
    answer: "Agree the room sequence and access with the painter, move or protect belongings, arrange a safe space away from the work and discuss ventilation and drying before work begins. The plan depends on the product, household and site conditions.",
    keyPoints: ["Agree who moves furniture and protects floors before accepting the quotation.", "Keep children, pets and vulnerable occupants away from work areas and fumes.", "Report damp, peeling paint or uncertain old coatings before preparation begins.", "Ask when each room can be safely used again; touch-dry is not necessarily ready for normal use."],
    sections: [
      { heading: "Plan the room sequence", blocks: [
        { type: "paragraph", text: "List the rooms, surfaces and colours to be painted and identify a usable sleeping area, bathroom and route through the home during the work. Discuss the sequence, daily access and expected interruption with the painter. In a condominium, check management rules on working hours, lifts and common-area protection before scheduling." },
        { type: "paragraph", text: "If ventilation or separation from the work area cannot be arranged, discuss postponing the work or staying elsewhere temporarily. Plan extra care for young children, pregnant people and anyone with breathing difficulties; consult a healthcare professional about individual concerns." }
      ] },
      { heading: "Protect belongings and agree responsibilities", blocks: [
        { type: "paragraph", text: "Remove portable valuables, food, textiles and fragile items from the room. Discuss how large furniture will be moved or covered and keep exits clear. Confirm who provides floor and furniture protection, handles curtains or fixtures, cleans up and returns items, and whether these tasks are included in the written quotation." },
        { type: "paragraph", text: "Do not remove electrical fittings or cover ventilation equipment yourself. Ask appropriately qualified personnel to deal with electrical work, and agree a safe arrangement for equipment and access with the contractor." }
      ] },
      { heading: "Discuss the walls and ventilation", blocks: [
        { type: "paragraph", text: "Point out leaks, mould, peeling, cracks or previous repairs. A fresh coat does not resolve an active moisture source; arrange assessment and appropriate repairs before finishing. If old coatings or building materials are of uncertain composition, do not sand or disturb them yourself: ask a suitably qualified professional to assess the risk and safe handling." },
        { type: "paragraph", text: "Ask which interior products will be used, request their safety and application instructions, and discuss how fresh air will reach the work area without directing fumes into neighbours' spaces. Keep occupants and pets away from work and freshly painted rooms. Follow product guidance and the contractor's safety plan; do not assume a low-odour product is risk-free." }
      ] },
      { heading: "Before moving back into a room", blocks: [
        { type: "paragraph", text: "Ask about ventilation, drying and the appropriate time to return belongings and resume sleeping in the room. Conditions and products vary, so a fixed universal waiting period is unreliable. Check the completed surfaces and record any agreed touch-ups; keep product details and care instructions for future maintenance." },
        { type: "paragraph", text: "If anyone experiences dizziness, breathing difficulty or other symptoms, leave the area for fresh air and seek appropriate medical help. Do not enter an unsafe area to investigate." }
      ] }
    ],
    faqs: [
      { question: "Can all rooms be painted while we stay at home?", answer: "Sometimes, but it depends on safe separation, ventilation, household needs and the work. Discuss a phased plan or temporary accommodation with the contractor before booking." },
      { question: "Does the quotation automatically include moving furniture?", answer: "Do not assume it does. Ask who moves and protects each item and confirm any charges and exclusions in writing." },
      { question: "Can paint cover a damp patch?", answer: "Painting over an unresolved moisture problem may not address its cause. Have the source assessed and discuss repairs before refinishing." }
    ],
    closing: "A clear room sequence and written scope help both the household and painter prepare for the work."
  },
  ms: {
    title: "Persediaan Rumah Berpenghuni untuk Mengecat | Renovix",
    metaDescription: "Rancang akses bilik, perlindungan perabot dan pengudaraan sebelum kerja mengecat dalaman di rumah berpenghuni di KL atau Selangor.",
    h1: "Cara Menyediakan Rumah Berpenghuni untuk Mengecat Dalaman",
    excerpt: "Rancang setiap bilik untuk melindungi barang, mengurus akses dan membincangkan pengudaraan sebelum tukang cat tiba.",
    question: "Bagaimana menyediakan rumah untuk tukang cat semasa kami masih tinggal di situ?",
    answer: "Persetujui urutan bilik dan akses dengan tukang cat, alih atau lindungi barang, sediakan ruang selamat jauh daripada kerja dan bincangkan pengudaraan serta pengeringan. Rancangan bergantung pada produk, penghuni dan keadaan tapak.",
    keyPoints: ["Sahkan siapa mengalih perabot dan melindungi lantai sebelum menerima sebut harga.", "Jauhkan kanak-kanak, haiwan peliharaan dan penghuni yang lebih sensitif daripada kawasan kerja dan wap cat.", "Maklumkan tentang lembap, cat mengelupas atau lapisan lama yang tidak diketahui sebelum persediaan.", "Tanya bila setiap bilik boleh digunakan semula; kering apabila disentuh tidak semestinya sedia digunakan seperti biasa."],
    sections: [
      { heading: "Rancang urutan bilik", blocks: [
        { type: "paragraph", text: "Senaraikan bilik, permukaan dan warna, serta tentukan tempat tidur, bilik air dan laluan yang boleh digunakan semasa kerja. Bincangkan urutan kerja, akses harian dan gangguan yang dijangka dengan tukang cat. Bagi kondominium, semak peraturan pengurusan tentang waktu kerja, lif dan perlindungan kawasan bersama sebelum menetapkan jadual." },
        { type: "paragraph", text: "Jika pengudaraan atau pengasingan kawasan kerja tidak dapat diatur, bincangkan penangguhan atau penginapan sementara di tempat lain. Beri perhatian tambahan kepada kanak-kanak kecil, individu hamil dan mereka yang mempunyai masalah pernafasan; rujuk profesional kesihatan untuk kebimbangan individu." }
      ] },
      { heading: "Lindungi barang dan persetujui tanggungjawab", blocks: [
        { type: "paragraph", text: "Alihkan barang berharga mudah alih, makanan, tekstil dan barang rapuh dari bilik. Bincangkan cara perabot besar akan dialih atau ditutup dan pastikan laluan keluar tidak terhalang. Sahkan siapa menyediakan perlindungan lantai dan perabot, mengurus langsir atau kelengkapan, membersihkan serta menyusun semula barang, dan sama ada tugas ini termasuk dalam sebut harga bertulis." },
        { type: "paragraph", text: "Jangan tanggalkan kelengkapan elektrik atau tutup peralatan pengudaraan sendiri. Minta kerja elektrik dikendalikan oleh pihak berkelayakan dan persetujui aturan selamat untuk peralatan serta akses dengan kontraktor." }
      ] },
      { heading: "Bincangkan keadaan dinding dan pengudaraan", blocks: [
        { type: "paragraph", text: "Tunjukkan kebocoran, kulat, cat mengelupas, retak atau pembaikan lama. Lapisan cat baharu tidak menyelesaikan punca lembapan yang masih aktif; aturkan penilaian dan pembaikan yang sesuai sebelum kemasan. Jika kandungan lapisan lama atau bahan binaan tidak diketahui, jangan mengampelas atau mengganggunya sendiri: minta profesional yang sesuai menilai risiko dan pengendalian selamat." },
        { type: "paragraph", text: "Tanya produk dalaman yang akan digunakan, minta arahan keselamatan dan penggunaan, serta bincangkan cara udara segar masuk tanpa menghalakan wap ke ruang jiran. Jauhkan penghuni dan haiwan peliharaan daripada kawasan kerja dan bilik yang baru dicat. Ikuti panduan produk serta rancangan keselamatan kontraktor; bau rendah tidak semestinya bebas risiko." }
      ] },
      { heading: "Sebelum menggunakan bilik semula", blocks: [
        { type: "paragraph", text: "Tanya tentang pengudaraan, pengeringan dan masa sesuai untuk memasukkan barang serta tidur semula di bilik tersebut. Keadaan dan produk berbeza, jadi satu tempoh menunggu tetap tidak sesuai untuk semua keadaan. Semak permukaan siap, catat pembetulan yang dipersetujui dan simpan butiran produk serta arahan penjagaan." },
        { type: "paragraph", text: "Jika seseorang mengalami pening, kesukaran bernafas atau gejala lain, tinggalkan kawasan itu untuk mendapatkan udara segar dan dapatkan bantuan perubatan yang sesuai. Jangan masuk ke kawasan berbahaya untuk menyiasat." }
      ] }
    ],
    faqs: [
      { question: "Bolehkah semua bilik dicat semasa kami tinggal di rumah?", answer: "Kadangkala boleh, bergantung pada pengasingan selamat, pengudaraan, keperluan penghuni dan kerja. Bincangkan pelan berperingkat atau penginapan sementara sebelum membuat tempahan." },
      { question: "Adakah mengalih perabot automatik termasuk dalam sebut harga?", answer: "Jangan menganggapnya termasuk. Tanya siapa mengalih dan melindungi setiap barang serta sahkan caj dan pengecualian secara bertulis." },
      { question: "Bolehkah cat menutup kesan lembap?", answer: "Mengecat tanpa menyelesaikan masalah lembapan mungkin tidak menangani puncanya. Dapatkan penilaian punca dan bincangkan pembaikan sebelum kemasan semula." }
    ],
    closing: "Urutan bilik yang jelas dan skop bertulis membantu penghuni dan tukang cat bersedia untuk kerja."
  },
  zh: {
    title: "有人居住的住宅油漆前准备 | Renovix",
    metaDescription: "为吉隆坡或雪兰莪有人居住的住宅安排室内油漆：规划房间通道、家具保护和通风。",
    h1: "有人居住的住宅如何准备室内油漆工程",
    excerpt: "按房间规划物品保护、人员通行和通风安排，做好油漆施工前的准备。",
    question: "继续住在家里时，如何为油漆工进场做准备？",
    answer: "与油漆工确认房间施工顺序和通行安排，搬走或遮盖物品，准备远离施工区域的安全空间，并事先讨论通风与干燥。具体计划取决于产品、住户和现场情况。",
    keyPoints: ["接受报价前，确认由谁搬移家具和保护地板。", "让儿童、宠物及较敏感的住户远离施工区和油漆挥发物。", "施工准备前告知潮湿、漆面脱落或成分不明的旧涂层。", "询问每个房间何时可以重新使用；表面触干不代表可以正常使用。"],
    sections: [
      { heading: "安排房间施工顺序", blocks: [
        { type: "paragraph", text: "列出要施工的房间、表面和颜色，确定施工期间可用的睡眠空间、浴室及室内通道。与油漆工讨论施工顺序、每日进出和预计的生活影响。公寓住户应在排期前向管理处了解施工时间、电梯使用及公共区域保护规定。" },
        { type: "paragraph", text: "如果无法安排通风或将施工区与住户隔开，应讨论延期或暂时到其他地方居住。特别照顾幼儿、孕妇及有呼吸问题的人；个人健康疑虑应咨询医疗专业人员。" }
      ] },
      { heading: "保护物品并确认责任", blocks: [
        { type: "paragraph", text: "将可搬动的贵重物品、食物、纺织品及易碎品移出房间。讨论大型家具如何搬移或遮盖，并保持出口畅通。确认由谁提供地板及家具保护、处理窗帘或设施、清理现场及归位物品，并在书面报价中确认是否包括这些工作。" },
        { type: "paragraph", text: "不要自行拆卸电气配件或遮盖通风设备。电气工作应由具备适当资格的人员处理，并与承包商商定设备和通道的安全安排。" }
      ] },
      { heading: "讨论墙面情况和通风", blocks: [
        { type: "paragraph", text: "指出漏水、霉斑、漆面脱落、裂缝或旧修补处。重新油漆不能解决仍然存在的潮湿源头；应在饰面施工前安排评估和适当维修。旧涂层或建材成分不明时，不要自行打磨或扰动，应请适当的专业人员评估风险和安全处理方式。" },
        { type: "paragraph", text: "询问将使用哪些室内产品，索取安全及施工说明，并讨论如何引入新鲜空气，避免将挥发物吹向邻居空间。让住户和宠物远离施工区及刚刷漆的房间。遵循产品说明和承包商的安全计划；低气味不代表没有风险。" }
      ] },
      { heading: "重新使用房间前", blocks: [
        { type: "paragraph", text: "询问通风、干燥及物品搬回和恢复在房内睡觉的适当时间。产品和环境条件各异，不能套用统一的等待时间。检查完工表面，记录双方同意的补漆事项，并保存产品资料和保养说明。" },
        { type: "paragraph", text: "如有人出现头晕、呼吸困难或其他症状，应离开该区域到空气新鲜处，并寻求适当医疗帮助。不要进入危险区域自行调查。" }
      ] }
    ],
    faqs: [
      { question: "我们住在家里时可以油漆所有房间吗？", answer: "有时可以，但取决于安全隔离、通风、住户需求及工程内容。预约前应与承包商讨论分阶段施工或临时住宿。" },
      { question: "报价是否自动包括搬移家具？", answer: "不要默认包括。应询问每件物品由谁搬移和保护，并以书面确认费用及不包括的项目。" },
      { question: "可以用油漆遮盖潮湿斑点吗？", answer: "在潮湿问题未解决时直接上漆，可能无法处理根本原因。重新饰面前应评估源头并讨论维修方案。" }
    ],
    closing: "清楚的房间顺序和书面工作范围有助于住户与油漆工共同做好准备。"
  }
};
