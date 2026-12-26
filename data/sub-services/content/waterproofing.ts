import type { SubServiceDefinition } from "../types";

export const waterproofingSubServices: SubServiceDefinition[] = [
  {
    slug: "bathroom-waterproofing",
    serviceSlug: "waterproofing",
    pricingId: "waterproofing-bathroom-hack",
    standaloneSearchIntent: true,
    relatedProblems: ["bathroom-leakage", "water-leakage", "bathroom-tile-problems"],
    en: {
      name: "Bathroom Waterproofing with Tile Hack & Relay",
      h1: "Bathroom Waterproofing in Kuala Lumpur & Selangor",
      metaDescription:
        "Bathroom waterproofing with tile hacking and relay from RM2,200 per bathroom. Confirm inspection, materials, testing and scope in the quotation.",
      title: "Renovix Home Services | Bathroom Waterproofing in KL & Selangor",
      lead:
        "Bathroom leaks need assessment to identify the source and decide on a suitable repair. Discuss whether tile removal, waterproofing, testing and reinstatement are needed, and confirm the work in your written quotation.",
      suitableFor: [
        "A bathroom leaking into the ceiling or room below.",
        "Damp walls or grout lines that keep staining despite cleaning.",
        "Rebuilding a bathroom where the old waterproofing has failed.",
      ],
      includes: ["Confirm whether existing tiles will be removed and surfaces prepared","Confirm the waterproofing system and wet areas","Confirm whether flood testing is included","Confirm screeding, tile supply and reinstatement"],
      excludes: ["Confirm whether sanitary ware, plumbing and fittings are part of the work","Confirm whether work outside the tiled bathroom is covered"],
      costFactors: [
        {
          title: "Bathroom size",
          description:
            "Pricing is per bathroom — a small guest toilet costs far less than a large master bathroom.",
        },
        {
          title: "Tile condition and removal",
          description:
            "Hacking old tiles and cleaning the base is heavier when adhesive is stubborn.",
        },
        {
          title: "Extent of wet areas",
          description:
            "The number of walls that need the membrane up to a certain height changes the job.",
        },
      ],
      materials: [
        {
          title: "Cementitious membrane",
          description:
            "A two-part cementitious coating is the standard, durable choice for bathroom floors and walls.",
        },
        {
          title: "Replacement tiles",
          description:
            "You can supply new tiles, or we quote supply-and-lay with advice on slip resistance.",
        },
      ],
      process: [
        { title: "Hack out tiles", description: "Old tiles and adhesive are removed to expose the concrete base." },
        { title: "Apply membrane", description: "A waterproof membrane is applied to the floor and wet walls." },
        { title: "Flood test", description: "The area is flooded and watched to confirm no water escapes." },
        { title: "Screed and tile", description: "The floor is screeded and new tiles are laid for a clean finish." },
      ],
      faqs: [
        { question: "Can I waterproof over the existing tiles?", answer: "The appropriate method depends on the source of the leak and the condition of the existing tiles and substrate. Ask for an assessment and confirm the proposed method in the quotation." },
        { question: "Do you include the flood test?", answer: "Flood testing should be discussed for the proposed system. Confirm whether it is included, how it will be done and any associated charges in the written quotation." },
        { question: "How long does a full bathroom waterproofing take?", answer: "Count on roughly 5–8 working days including membrane and grout curing." },
      ],
    },
    ms: {
      name: "Kalis Air Bilik Air (Pecah & Pasang Jubin)",
      h1: "Kalis Air Bilik Air di Kuala Lumpur & Selangor",
      metaDescription:
        "Kalis air bilik air dengan pecah dan pasang semula jubin dari RM2,200 setiap bilik air. Sahkan pemeriksaan, bahan, ujian dan skop dalam sebut harga.",
      title: "Renovix Home Services | Kalis Air Bilik Air di KL & Selangor",
      lead:
        "Kebocoran bilik air perlu dinilai untuk mengenal pasti punca dan pembaikan yang sesuai. Bincangkan keperluan membuang jubin, kalis air, ujian dan pemasangan semula, dan sahkan kerja dalam sebut harga bertulis.",
      suitableFor: [
        "Bilik air bocor ke siling atau ruang bawah.",
        "Dinding lembap atau grout yang sentiasa bernoda.",
        "Membina semula bilik air yang kalis airnya gagal.",
      ],
      includes: ["Sahkan sama ada jubin sedia ada dibuang dan permukaan disediakan","Sahkan sistem kalis air dan kawasan basah","Sahkan sama ada ujian banjir termasuk","Sahkan screed, bekalan jubin dan pemasangan semula"],
      excludes: ["Sahkan sama ada sanitari, paip dan kelengkapan termasuk dalam kerja","Sahkan sama ada kerja di luar kawasan jubin bilik air diliputi"],
      costFactors: [
        { title: "Saiz bilik air", description: "Harga per bilik air — tandas kecil lebih murah berbanding bilik air utama besar." },
        { title: "Keadaan dan penyingkiran jubin", description: "Pecah jubin lebih berat apabila pelekat sukar." },
        { title: "Kawasan basah", description: "Bilangan dinding yang perlu membran mengubah skop." },
      ],
      faqs: [
        { question: "Boleh kalis air di atas jubin sedia ada?", answer: "Kaedah sesuai bergantung pada punca kebocoran dan keadaan jubin serta substrat. Minta penilaian dan sahkan kaedah yang dicadangkan dalam sebut harga." },
        { question: "Adakah ujian banjir disertakan?", answer: "Bincangkan ujian banjir untuk sistem yang dicadangkan. Sahkan sama ada ia termasuk, cara ujian dan sebarang caj dalam sebut harga bertulis." },
        { question: "Berapa lama kalis air bilik air penuh?", answer: "Kira-kira 5–8 hari bekerja termasuk masa membran dan grout kering." },
      ],
    },
    zh: {
      name: "浴室防水（铲砖重铺）",
      h1: "吉隆坡与雪兰莪浴室防水",
      metaDescription:
        "浴室防水连拆砖重铺，每间从 RM2,200 起。请在报价中确认检查、材料、测试及施工范围。",
      title: "Renovix Home Services | 吉隆坡与雪兰莪浴室防水",
      lead:
        "浴室渗漏需要评估，以确定来源和合适的维修方法。请讨论是否需要拆砖、防水、测试和复原，并在书面报价中确认工作范围。",
      suitableFor: [
        "浴室渗漏到下方天花板或房间。",
        "墙面潮湿或填缝反复发黑，清洗仍无效。",
        "旧防水层已失效、需整体重做的浴室。",
      ],
      includes: ["确认是否拆除原有瓷砖及处理表面","确认防水系统和湿区范围","确认是否包含满水测试","确认找平、瓷砖供应及复原"],
      excludes: ["确认卫浴洁具、水管和配件是否属于工程范围","确认是否涵盖浴室瓷砖范围以外的工作"],
      costFactors: [
        { title: "浴室大小", description: "按每间浴室计费——小型卫生间远低于大型主卫。" },
        { title: "瓷砖状况与铲除", description: "旧瓷砖胶黏牢固时，铲除更费力。" },
        { title: "湿区范围", description: "需防水上墙的墙面数量会影响工程。" },
      ],
      faqs: [
        { question: "可以在原有瓷砖上做防水吗？", answer: "合适的方法取决于渗漏来源、现有瓷砖和基面的状况。请要求评估并在报价中确认建议的方法。" },
        { question: "包括满水测试吗？", answer: "应针对建议的系统讨论满水测试。请在书面报价中确认是否包含测试、测试方法及相关费用。" },
        { question: "整间浴室防水需多久？", answer: "约 5–8 个工作日，包括防水层与填缝的固化时间。" },
      ],
    },
  },
  {
    slug: "pu-injection",
    serviceSlug: "waterproofing",
    pricingId: "waterproofing-pu-injection",
    standaloneSearchIntent: true,
    relatedProblems: ["water-damaged-ceiling", "water-leakage", "damp-walls", "water-stains"],
    en: {
      name: "PU Injection Crack Sealing",
      h1: "PU Injection Crack Sealing in Kuala Lumpur & Selangor",
      metaDescription: "Polyurethane injection to seal active leaking cracks in concrete slabs and walls across Kuala Lumpur & Selangor. Works from inside without hacking. PU injection from RM250 per injection point.",
      title: "Renovix Home Services | PU Injection Crack Sealing",
      lead: "PU injection is the method for a leak you can point at: a crack that is actively passing water. The resin is injected under pressure, expands on contact with the water and fills the crack from inside.",
      suitableFor: [
        "An active leaking crack in a concrete slab, beam or wall.",
        "A ceiling leak below a bathroom or a flat roof where the crack is identifiable.",
        "Situations where hacking up the floor above is not practical.",
      ],
      includes: [
        "Locating the crack and setting injection ports",
        "Injecting polyurethane resin under pressure",
        "Removing the ports and patching the injection points",
        "Observation to confirm the leak has stopped",
      ],
      excludes: [
        "Repainting or reskimming the damaged ceiling or wall",
        "Full membrane waterproofing of the area above",
        "Structural repair where a crack is a structural concern",
      ],
      costFactors: [
        { title: "Crack length and number", description: "A single short crack is one price; several separate cracks each need their own port line." },
        { title: "Water pressure behind it", description: "A crack under constant head takes more resin than a slow seep." },
        { title: "Access", description: "Working overhead in a confined ceiling void is slower than an accessible wall." },
      ],
      materials: [
        { title: "Polyurethane injection resin", description: "Expands on contact with water to fill the crack from within rather than bridging it on the surface." },
        { title: "Injection ports", description: "Set at intervals along the crack so resin can be driven the full depth." },
      ],
      process: [
        { title: "Identify the active crack", description: "We confirm which crack is actually passing water, not just which one is visible." },
        { title: "Set the ports", description: "Ports are drilled and fitted at intervals along the crack." },
        { title: "Inject", description: "Resin is injected under pressure until it travels the length of the crack." },
        { title: "Remove and patch", description: "Ports are removed and the injection points patched flush." },
        { title: "Observe", description: "The area is checked after the resin has cured to confirm the leak has stopped." },
      ],
      faqs: [
        { question: "Is PU injection a permanent fix?", answer: "PU injection may be suitable for a particular leak path, depending on the cause and site conditions. It does not waterproof the whole slab, and no permanent outcome is guaranteed. Have the source assessed and discuss suitable repair and follow-up checks with a qualified professional." },
        { question: "Do you need to hack my floor to do it?", answer: "No, and that is the main reason people choose it. Injection is done from the leaking side, usually the ceiling below, so the finished floor above stays intact. That matters most when the leak is under a tiled bathroom floor." },
        { question: "How is this different from applying waterproofing on top?", answer: "Injection seals one specific crack from within; a membrane protects a whole surface from above. Injection suits a defined, active leak. If the slab has widespread failure or the area is due for retiling anyway, a full membrane system is more appropriate." },
        { question: "Will the stain on my ceiling disappear after injection?", answer: "No. Injection stops the water; it does not remove the mark it left. Once the area has dried out fully, the ceiling can be sealed with a stain-blocking primer and repainted, which is quoted separately as painting work." },
      ],
    },
    ms: {
      name: "Suntikan PU Menutup Retak",
      h1: "Suntikan PU Menutup Retak di Kuala Lumpur & Selangor",
      metaDescription: "Suntikan poliuretana untuk menutup retak bocor aktif pada papak dan dinding konkrit di Kuala Lumpur & Selangor. Tanpa memecah lantai. Suntikan PU dari RM250 setiap titik suntikan.",
      title: "Renovix Home Services | Suntikan PU Menutup Retak",
      lead: "Suntikan PU ialah kaedah untuk kebocoran yang boleh ditunjuk: retak yang sedang melepaskan air. Resin disuntik bertekanan, mengembang apabila bersentuhan air dan mengisi retak dari dalam.",
      suitableFor: [
        "Retak bocor aktif pada papak, rasuk atau dinding konkrit.",
        "Kebocoran siling di bawah bilik air atau bumbung rata dengan retak yang dapat dikenal pasti.",
        "Keadaan di mana memecah lantai di atas tidak praktikal.",
      ],
      includes: [
        "Mengesan retak dan memasang port suntikan",
        "Menyuntik resin poliuretana bertekanan",
        "Menanggalkan port dan menampal titik suntikan",
        "Pemerhatian untuk mengesahkan kebocoran berhenti",
      ],
      excludes: [
        "Mengecat atau skim semula siling atau dinding yang rosak",
        "Kalis air membran penuh pada kawasan di atas",
        "Pembaikan struktur apabila retak itu kebimbangan struktur",
      ],
      costFactors: [
        { title: "Panjang dan bilangan retak", description: "Satu retak pendek satu harga; beberapa retak berasingan masing-masing perlukan barisan port sendiri." },
        { title: "Tekanan air di belakangnya", description: "Retak di bawah turus air tetap memerlukan lebih resin berbanding rembesan perlahan." },
        { title: "Akses", description: "Bekerja di atas kepala dalam rongga siling sempit lebih perlahan berbanding dinding mudah dicapai." },
      ],
      materials: [
        { title: "Resin suntikan poliuretana", description: "Mengembang apabila bersentuhan air untuk mengisi retak dari dalam, bukan menampalnya di permukaan." },
        { title: "Port suntikan", description: "Dipasang berselang di sepanjang retak supaya resin boleh ditolak ke seluruh kedalaman." },
      ],
      process: [
        { title: "Kenal pasti retak aktif", description: "Kami mengesahkan retak mana yang benar-benar melepaskan air, bukan sekadar yang kelihatan." },
        { title: "Pasang port", description: "Port digerudi dan dipasang berselang di sepanjang retak." },
        { title: "Suntik", description: "Resin disuntik bertekanan sehingga ia bergerak sepanjang retak." },
        { title: "Tanggal dan tampal", description: "Port ditanggalkan dan titik suntikan ditampal rata." },
        { title: "Perhati", description: "Kawasan diperiksa selepas resin mengeras untuk mengesahkan kebocoran berhenti." },
      ],
      faqs: [
        { question: "Adakah suntikan PU pembaikan kekal?", answer: "Suntikan PU mungkin sesuai untuk laluan kebocoran tertentu, bergantung pada punca dan keadaan tapak. Ia tidak menjadikan seluruh papak kalis air, dan hasil kekal tidak boleh dijamin. Dapatkan pemeriksaan punca dan bincangkan pembaikan serta pemeriksaan susulan dengan profesional yang sesuai." },
        { question: "Perlukah anda memecah lantai saya untuk melakukannya?", answer: "Tidak, dan itulah sebab utama orang memilihnya. Suntikan dibuat dari sisi bocor, biasanya siling di bawah, jadi lantai siap di atas kekal utuh. Itu paling penting apabila kebocoran berada di bawah lantai bilik air berjubin." },
        { question: "Apa bezanya dengan menyapu kalis air di atas?", answer: "Suntikan menutup satu retak khusus dari dalam; membran melindungi seluruh permukaan dari atas. Suntikan sesuai untuk kebocoran aktif yang jelas. Jika papak mengalami kegagalan meluas atau kawasan itu memang akan dijubin semula, sistem membran penuh lebih sesuai." },
        { question: "Adakah kesan pada siling saya akan hilang selepas suntikan?", answer: "Tidak. Suntikan menghentikan air; ia tidak menghilangkan kesan yang ditinggalkan. Setelah kawasan kering sepenuhnya, siling boleh disapu primer penghalang kesan dan dicat semula, yang disebut harga berasingan sebagai kerja mengecat." },
      ],
    },
    zh: {
      name: "PU 灌浆裂缝封堵",
      h1: "吉隆坡与雪兰莪 PU 灌浆裂缝封堵",
      metaDescription: "在吉隆坡与雪兰莪以聚氨酯灌浆封堵混凝土楼板与墙体的活动渗漏裂缝，从室内施作、不需打掉地砖。PU 灌浆每个注浆点从 RM250 起。",
      title: "Renovix Home Services | 吉隆坡与雪兰莪 PU 灌浆封堵",
      lead: "PU 灌浆适合那种指得出来的渗漏：一条正在过水的裂缝。树脂以压力注入，遇水膨胀，从内部把裂缝填满。",
      suitableFor: [
        "混凝土楼板、梁或墙体上正在渗水的裂缝。",
        "浴室或平屋顶下方的天花渗漏，且裂缝位置可辨识。",
        "不方便打掉上层地面的情况。",
      ],
      includes: [
        "定位裂缝并设置灌浆咀",
        "加压注入聚氨酯树脂",
        "拆除灌浆咀并修补注浆孔",
        "观察确认渗漏已止住",
      ],
      excludes: [
        "受损天花或墙面的重新批荡与油漆",
        "上方区域的整体防水膜施工",
        "裂缝涉及结构安全时的结构补强",
      ],
      costFactors: [
        { title: "裂缝长度与数量", description: "单一短裂缝是一个价；数条各自独立的裂缝各需自己的一排灌浆咀。" },
        { title: "背后的水压", description: "持续水头下的裂缝比缓慢渗水耗用更多树脂。" },
        { title: "施工条件", description: "在狭窄天花夹层内仰头作业，比可直接触及的墙面慢。" },
      ],
      materials: [
        { title: "聚氨酯灌浆树脂", description: "遇水膨胀，从内部填满裂缝，而不是在表面盖过去。" },
        { title: "灌浆咀", description: "沿裂缝间隔设置，让树脂能被推进整个深度。" },
      ],
      process: [
        { title: "确认活动裂缝", description: "我们确认真正在过水的是哪一条，而不只是哪一条看得见。" },
        { title: "设置灌浆咀", description: "沿裂缝间隔钻孔并装上灌浆咀。" },
        { title: "灌注", description: "加压注入树脂，直到它沿裂缝走通整段。" },
        { title: "拆除与修补", description: "取下灌浆咀，把注浆孔修补齐平。" },
        { title: "观察", description: "树脂固化后复查该区域，确认渗漏已止。" },
      ],
      faqs: [
        { question: "PU 灌浆是永久性的吗？", answer: "PU 灌浆可能适合处理特定的漏水路径，具体取决于原因和现场状况。它不能让整块楼板防水，也不能保证永久有效。请先检查漏水源头，并与适当的专业人员讨论维修方案和后续检查。" },
        { question: "要打掉我的地板才能做吗？", answer: "不用，这也是大家选它的主因。灌浆是从渗漏那一侧施作，通常是下方天花，所以上方已完成的地面保持完整。当渗漏位于贴砖浴室地板下方时，这一点尤其重要。" },
        { question: "这和在上面做防水有什么不同？", answer: "灌浆是从内部封堵某一条特定裂缝；防水膜是从上方保护整个面。灌浆适合明确、正在渗漏的点。若楼板已普遍劣化，或该区域本来就要重新贴砖，整体防水系统更合适。" },
        { question: "灌浆后天花上的水渍会不见吗？", answer: "不会。灌浆止住的是水，不会消除它留下的痕迹。等该区域彻底干透后，天花可以先上封渍底漆再重新油漆，这部分会另行以油漆工程报价。" },
      ],
    },
  },
  {
    slug: "flat-roof-waterproofing",
    serviceSlug: "waterproofing",
    pricingId: "waterproofing-flat-roof",
    standaloneSearchIntent: true,
    relatedProblems: ["water-damaged-ceiling", "roof-leakage", "water-leakage", "damp-walls"],
    en: {
      name: "Flat Roof Waterproofing",
      h1: "Flat Roof Waterproofing in Kuala Lumpur & Selangor",
      metaDescription: "Membrane waterproofing for flat concrete roofs and rooftop slabs in Kuala Lumpur & Selangor, including surface preparation and coving. Flat roof waterproofing from RM9 per sqft.",
      title: "Renovix Home Services | Flat Roof Waterproofing in KL & Selangor",
      lead: "On a flat roof in the Klang Valley, the membrane is doing a hard job: standing water after a downpour, then intense UV once the sun returns. Preparation and detailing at the edges decide how long it lasts.",
      suitableFor: [
        "A flat concrete roof or rooftop slab that has started leaking below.",
        "An existing membrane that is blistering, cracking or lifting at the edges.",
        "A roof slab being resurfaced as part of a wider renovation.",
      ],
      includes: [
        "Cleaning and preparing the slab surface",
        "Priming and treating cracks before the membrane goes on",
        "Applying the waterproofing membrane to the specified coverage",
        "Coving and detailing at upstands, edges and outlets",
      ],
      excludes: [
        "Structural repair to a cracked or spalling slab",
        "Re-screeding to correct falls, unless quoted",
        "Repair of the ceiling below and internal finishes",
      ],
      costFactors: [
        { title: "Area in square feet", description: "Priced by area, so the roof size is the main driver." },
        { title: "Condition of the existing surface", description: "A sound slab needs cleaning; a failing old membrane must be removed first." },
        { title: "Detailing complexity", description: "Upstands, parapets, pipe penetrations and outlets each need detailing, and a roof with many of them takes longer than an open slab." },
      ],
      materials: [
        { title: "Waterproofing membrane", description: "Applied to the specified coverage rate — coverage matters more than the number of coats." },
        { title: "Primer and crack treatment", description: "The slab is primed and cracks treated first, because a membrane over a dusty or cracked surface fails at the bond." },
      ],
      process: [
        { title: "Inspect and prepare", description: "The slab is cleaned back to a sound surface and any failing existing membrane removed." },
        { title: "Treat cracks and prime", description: "Cracks are treated and the surface primed for adhesion." },
        { title: "Apply the membrane", description: "The system is applied at the specified coverage across the full area." },
        { title: "Detail the edges", description: "Upstands, outlets and penetrations are coved and detailed." },
        { title: "Water test", description: "Where practical the roof is ponded or observed after rain to confirm performance." },
      ],
      faqs: [
        { question: "Why do flat roof membranes fail so often here?", answer: "Two reasons specific to our climate. Standing water after heavy rain sits on any low spot, and then UV exposure degrades the surface once the sun is back. Most failures we see are at edges and outlets rather than in the open field — which is why detailing is where the value is." },
        { question: "Does the water need to drain away completely?", answer: "Ideally yes. A membrane will tolerate occasional ponding, but a permanent puddle shortens its life significantly. If your slab has a low spot that never dries, correcting the fall with a screed before waterproofing is worth discussing, even though it adds cost." },
        { question: "Can you waterproof over the existing membrane?", answer: "Only if the existing layer is sound and compatible. If it is blistering, lifting or of unknown type, applying over it means the new system is only as good as the old bond underneath. In that case removal first is the honest recommendation." },
        { question: "How long before I can use the roof again?", answer: "The membrane needs to cure before it is walked on or loaded, and the time depends on the system and the weather. We will tell you the specific curing period for your job, and we would rather delay a day than have a fresh membrane damaged." },
      ],
    },
    ms: {
      name: "Kalis Air Bumbung Rata",
      h1: "Kalis Air Bumbung Rata di Kuala Lumpur & Selangor",
      metaDescription: "Kalis air membran untuk bumbung konkrit rata dan papak atas bumbung di Kuala Lumpur & Selangor, termasuk penyediaan permukaan dan coving. Dari RM9 sekaki persegi.",
      title: "Renovix Home Services | Kalis Air Bumbung Rata di KL & Selangor",
      lead: "Di bumbung rata Lembah Klang, membran melakukan kerja berat: air bertakung selepas hujan lebat, kemudian UV kuat sebaik matahari kembali. Penyediaan dan perincian di tepi menentukan berapa lama ia bertahan.",
      suitableFor: [
        "Bumbung konkrit rata atau papak atas yang mula bocor ke bawah.",
        "Membran sedia ada yang melepuh, retak atau terangkat di tepi.",
        "Papak bumbung yang dibaharui sebagai sebahagian pengubahsuaian lebih besar.",
      ],
      includes: [
        "Membersih dan menyediakan permukaan papak",
        "Primer dan rawatan retak sebelum membran disapu",
        "Menyapu membran kalis air pada liputan ditetapkan",
        "Coving dan perincian pada upstand, tepi dan saluran keluar",
      ],
      excludes: [
        "Pembaikan struktur pada papak retak atau terkelupas",
        "Screed semula untuk membetulkan kecerunan, melainkan disebut harga",
        "Pembaikan siling di bawah dan kemasan dalaman",
      ],
      costFactors: [
        { title: "Luas kaki persegi", description: "Disebut harga mengikut luas, jadi saiz bumbung ialah pemacu utama." },
        { title: "Keadaan permukaan sedia ada", description: "Papak kukuh perlu dibersihkan; membran lama yang gagal mesti ditanggalkan dahulu." },
        { title: "Kerumitan perincian", description: "Upstand, parapet, penembusan paip dan saluran keluar masing-masing perlukan perincian, dan bumbung dengan banyak elemen ini lebih lama berbanding papak terbuka." },
      ],
      materials: [
        { title: "Membran kalis air", description: "Disapu pada kadar liputan ditetapkan — liputan lebih penting daripada bilangan lapisan." },
        { title: "Primer dan rawatan retak", description: "Papak diprimer dan retak dirawat dahulu, kerana membran atas permukaan berhabuk atau retak gagal pada ikatannya." },
      ],
      process: [
        { title: "Periksa dan sedia", description: "Papak dibersihkan sehingga permukaan kukuh dan sebarang membran sedia ada yang gagal ditanggalkan." },
        { title: "Rawat retak dan primer", description: "Retak dirawat dan permukaan diprimer untuk lekatan." },
        { title: "Sapu membran", description: "Sistem disapu pada liputan ditetapkan merentasi seluruh kawasan." },
        { title: "Perinci tepi", description: "Upstand, saluran keluar dan penembusan dicoving dan diperinci." },
        { title: "Ujian air", description: "Jika praktikal bumbung ditakung atau diperhatikan selepas hujan untuk mengesahkan prestasi." },
      ],
      faqs: [
        { question: "Kenapa membran bumbung rata kerap gagal di sini?", answer: "Dua sebab khusus iklim kita. Air bertakung selepas hujan lebat duduk pada mana-mana bahagian rendah, kemudian pendedahan UV merosakkan permukaan sebaik matahari kembali. Kebanyakan kegagalan yang kami lihat berada di tepi dan saluran keluar, bukan di tengah — sebab itulah perincian ialah tempat nilainya." },
        { question: "Perlukah air mengalir keluar sepenuhnya?", answer: "Sebaiknya ya. Membran boleh bertolak ansur dengan takungan sekali-sekala, tetapi lopak kekal memendekkan hayatnya dengan ketara. Jika papak anda ada bahagian rendah yang tidak pernah kering, membetulkan kecerunan dengan screed sebelum kalis air berbaloi dibincangkan, walaupun ia menambah kos." },
        { question: "Bolehkah anda kalis air atas membran sedia ada?", answer: "Hanya jika lapisan sedia ada kukuh dan serasi. Jika ia melepuh, terangkat atau tidak diketahui jenisnya, menyapu di atasnya bermakna sistem baharu hanya sebaik ikatan lama di bawahnya. Dalam kes itu, menanggalkan dahulu ialah saranan jujur." },
        { question: "Berapa lama sebelum saya boleh guna bumbung semula?", answer: "Membran perlu mengeras sebelum dipijak atau dibebani, dan masanya bergantung pada sistem dan cuaca. Kami akan memberitahu tempoh pengerasan khusus untuk kerja anda, dan kami lebih rela tertangguh sehari daripada membran baharu rosak." },
      ],
    },
    zh: {
      name: "平屋顶防水",
      h1: "吉隆坡与雪兰莪平屋顶防水",
      metaDescription: "为吉隆坡与雪兰莪的平顶混凝土屋面与天台楼板施作防水膜，含表面处理与阴角加强。平屋顶防水每平方尺从 RM9 起。",
      title: "Renovix Home Services | 吉隆坡与雪兰莪平屋顶防水",
      lead: "在巴生谷的平屋顶上，防水膜的工作并不轻松：暴雨后积水，太阳一出又是强烈紫外线。基层处理与边缘细部，决定了它能撑多久。",
      suitableFor: [
        "平顶混凝土屋面或天台楼板已开始向下渗漏。",
        "现有防水层起泡、开裂或边缘翘起。",
        "作为整体翻新一部分而重做的屋面楼板。",
      ],
      includes: [
        "清理并处理楼板基面",
        "上底漆并在铺膜前处理裂缝",
        "按规定用量施作防水膜",
        "在返边、边缘与排水口做阴角与细部处理",
      ],
      excludes: [
        "开裂或剥落楼板的结构补强",
        "为修正排水坡度而重做水泥找平层，另行报价除外",
        "下方天花与室内饰面的修复",
      ],
      costFactors: [
        { title: "面积（平方尺）", description: "按面积计价，屋面大小是主要因素。" },
        { title: "既有面层状况", description: "完好的楼板只需清理；已失效的旧防水层必须先铲除。" },
        { title: "细部复杂度", description: "返边、女儿墙、穿管与排水口都需要细部处理，这类节点多的屋面比空旷楼板费时。" },
      ],
      materials: [
        { title: "防水膜", description: "按规定的用量施作——用量比涂几道更关键。" },
        { title: "底漆与裂缝处理", description: "先上底漆并处理裂缝，因为铺在起尘或开裂面上的防水膜，会在粘结层先失效。" },
      ],
      process: [
        { title: "检查与基层处理", description: "把楼板清理至坚实基面，铲除任何已失效的既有防水层。" },
        { title: "处理裂缝并上底漆", description: "处理裂缝，并对表面上底漆以确保附着。" },
        { title: "施作防水膜", description: "按规定用量在整个面积上施作。" },
        { title: "处理边缘细部", description: "返边、排水口与穿管做阴角与细部加强。" },
        { title: "蓄水测试", description: "条件允许时做蓄水试验，或在雨后观察以确认效果。" },
      ],
      faqs: [
        { question: "为什么这里的平屋顶防水层特别容易失效？", answer: "有两个跟我们气候直接相关的原因。大雨后积水会滞留在任何低洼处，太阳一回来紫外线又开始劣化表层。我们看到的失效多半发生在边缘与排水口，而不是中间大面——所以真正的价值在细部处理。" },
        { question: "水一定要能完全排掉吗？", answer: "最好是。防水膜能容忍偶发积水，但长期不干的水洼会明显缩短寿命。若您的楼板有个永远不干的低洼处，在做防水前先用找平层修正坡度是值得讨论的，尽管会增加费用。" },
        { question: "能直接盖在现有防水层上面吗？", answer: "只有在旧层完好且材料相容时才可以。若它起泡、翘边或材质不明，盖上去等于新系统的寿命取决于底下那层旧粘结。这种情况下，先铲除才是诚实的建议。" },
        { question: "多久之后可以再上屋顶使用？", answer: "防水膜需要养护到位才能踩踏或承载，时间视材料系统与天气而定。我们会告知您这次工程的具体养护期；我们宁可多等一天，也不愿新做的防水层被踩坏。" },
      ],
    },
  },
  {
    slug: "balcony-waterproofing",
    serviceSlug: "waterproofing",
    pricingId: "waterproofing-balcony",
    standaloneSearchIntent: true,
    // Phase 46 — balcony-leakage added: the problem guide itself states that
    // balcony leakage is a waterproofing job, and the suitableFor copy of this
    // scope describes the exact symptom (a balcony above a room that is showing
    // damp on the ceiling below). It was the only balcony problem with no
    // sub-service link. Keep these comments free of quote characters: the
    // audits parse this file with a quote-aware object splitter.
    relatedProblems: ["balcony-leakage", "water-leakage", "water-damaged-ceiling", "damp-walls", "loose-tile-repair"],
    en: {
      name: "Balcony & Terrace Waterproofing",
      h1: "Balcony & Terrace Waterproofing in Kuala Lumpur & Selangor",
      metaDescription: "Balcony and terrace waterproofing in Kuala Lumpur and Selangor. Discuss the leak assessment, drainage and written scope before work.",
      title: "Renovix Home Services | Balcony & Terrace Waterproofing",
      lead: "Balcony leaks can have several sources. Assess the drainage, surface, door threshold, wall junctions and outlet before selecting a repair; the visible stain does not establish the entry point.",
      suitableFor: [
        "A balcony above a room that is showing damp on the ceiling below.",
        "Water tracking back inside past the sliding door threshold.",
        "A balcony being retiled, where waterproofing goes in underneath.",
      ],
      includes: [
        "Preparing the slab and removing any failed layer",
        "Waterproofing membrane to the specified coverage",
        "Coving at wall junctions and detailing the drain outlet",
        "Detailing at the door threshold",
      ],
      excludes: [
        "Tiling or reinstatement if not specified in the written quotation",
        "Correcting structural falls where a screed is needed, unless quoted",
        "Balustrade or railing works",
      ],
      costFactors: [
        { title: "Balcony area", description: "Area is one factor; confirm how the work is measured, the minimum charge and the scope in the written quotation." },
        { title: "Number of junctions", description: "A small balcony with a door, two upstands and an outlet has almost as much detailing as a large one." },
        { title: "Whether tiles must come off", description: "Waterproofing under existing tiles means hacking first, which is quoted separately." },
      ],
      process: [
        { title: "Strip and prepare", description: "Any failed layer is removed and the slab cleaned to a sound surface." },
        { title: "Check the falls", description: "We confirm water will actually run to the outlet before covering anything up." },
        { title: "Membrane", description: "The waterproofing is applied at the specified coverage." },
        { title: "Cove and detail", description: "Wall junctions, the outlet and the door threshold are coved and detailed." },
        { title: "Test", description: "Where possible the balcony is water-tested before any finish goes on top." },
      ],
      faqs: [
        { question: "Why does my balcony leak at the door and not in the middle?", answer: "Water near a door may enter through the threshold, adjacent wall, drainage or another route. Arrange an assessment before deciding on the repair, and check building management requirements where relevant." },
        { question: "Can waterproofing be done without removing the tiles?", answer: "Some products are designed for application over existing tiles, but suitability depends on the actual leak path, substrate and product instructions. An assessment should determine whether removal or another approach is needed; no method guarantees a permanent result." },
        { question: "How important are the falls?", answer: "Very. Waterproofing keeps water out of the structure, but water still has to leave the balcony. If it ponds against the door or in a corner, you are relying on the membrane permanently rather than occasionally, and that is when small defects turn into leaks." },
        { question: "What should I prepare before a balcony leak assessment?", answer: "Record where and when damp appears and arrange safe access with affected occupants. For a strata property, notify management and check its current requirements before testing or altering shared areas. Keep clear of unstable finishes and seek appropriate emergency help if there is immediate danger." },
        { question: "My downstairs neighbour has a ceiling stain. Is my balcony the cause?", answer: "It may be, but do not assume it. A stain below a balcony can also come from the wall above, a service pipe in the slab, or the neighbour's own bathroom. We would want to trace it properly before anyone starts hacking, because the wrong repair costs money and does not stop the leak." },
      ],
    },
    ms: {
      name: "Kalis Air Balkoni & Teres",
      h1: "Kalis Air Balkoni & Teres di Kuala Lumpur & Selangor",
      metaDescription: "Kalis air balkoni dan teres di Kuala Lumpur dan Selangor. Bincangkan penilaian kebocoran, saliran dan skop bertulis sebelum kerja.",
      title: "Renovix Home Services | Kalis Air Balkoni & Teres",
      lead: "Kebocoran balkoni boleh mempunyai beberapa punca. Nilai saliran, permukaan, ambang pintu, sambungan dinding dan saluran keluar sebelum memilih pembaikan; kesan yang kelihatan tidak menentukan titik kemasukan.",
      suitableFor: [
        "Balkoni di atas bilik yang menunjukkan lembap pada siling di bawah.",
        "Air menyusup semula ke dalam melepasi ambang pintu gelangsar.",
        "Balkoni yang dijubin semula, dengan kalis air dipasang di bawahnya.",
      ],
      includes: [
        "Menyediakan papak dan menanggalkan lapisan yang gagal",
        "Membran kalis air pada liputan ditetapkan",
        "Coving pada simpang dinding dan perincian saluran keluar",
        "Perincian pada ambang pintu",
      ],
      excludes: [
        "Penjubinan atau pemasangan semula jika tidak dinyatakan dalam sebut harga bertulis",
        "Membetulkan kecerunan struktur yang perlukan screed, melainkan disebut harga",
        "Kerja balustrad atau pemegang tangan",
      ],
      costFactors: [
        { title: "Luas balkoni", description: "Luas ialah salah satu faktor; sahkan cara pengukuran, caj minimum dan skop dalam sebut harga bertulis." },
        { title: "Bilangan simpang", description: "Balkoni kecil dengan pintu, dua upstand dan satu saluran keluar hampir sama banyak perinciannya dengan yang besar." },
        { title: "Sama ada jubin perlu ditanggalkan", description: "Kalis air di bawah jubin sedia ada bermakna memecah dahulu, yang disebut harga berasingan." },
      ],
      process: [
        { title: "Tanggal dan sedia", description: "Sebarang lapisan gagal ditanggalkan dan papak dibersihkan sehingga permukaan kukuh." },
        { title: "Semak kecerunan", description: "Kami mengesahkan air benar-benar akan mengalir ke saluran keluar sebelum apa-apa ditutup." },
        { title: "Membran", description: "Kalis air disapu pada liputan ditetapkan." },
        { title: "Coving dan perincian", description: "Simpang dinding, saluran keluar dan ambang pintu dicoving dan diperinci." },
        { title: "Uji", description: "Jika boleh balkoni diuji air sebelum sebarang kemasan dipasang di atas." },
      ],
      faqs: [
        { question: "Kenapa balkoni saya bocor di pintu dan bukan di tengah?", answer: "Air berhampiran pintu mungkin masuk melalui ambang, dinding bersebelahan, saliran atau laluan lain. Dapatkan penilaian sebelum memilih pembaikan dan semak keperluan pengurusan bangunan jika berkaitan." },
        { question: "Bolehkah kalis air dibuat tanpa menanggalkan jubin?", answer: "Sesetengah produk direka untuk jubin sedia ada, tetapi kesesuaian bergantung pada laluan kebocoran, substrat dan arahan produk. Penilaian perlu menentukan sama ada pembuangan atau kaedah lain diperlukan; tiada kaedah menjamin hasil kekal." },
        { question: "Sepenting mana kecerunan?", answer: "Sangat penting. Kalis air menghalang air daripada masuk ke struktur, tetapi air masih perlu meninggalkan balkoni. Jika ia bertakung pada pintu atau di sudut, anda bergantung pada membran secara kekal dan bukan sekali-sekala, dan ketika itulah kecacatan kecil menjadi kebocoran." },
        { question: "Apa perlu disediakan sebelum penilaian kebocoran balkoni?", answer: "Catat tempat dan masa kelembapan muncul serta aturkan akses selamat bersama penghuni terlibat. Bagi hartanah strata, maklumkan pengurusan dan semak keperluan semasa sebelum ujian atau perubahan kawasan bersama. Jauhi kemasan yang tidak stabil dan dapatkan bantuan kecemasan sesuai jika ada bahaya segera." },
        { question: "Jiran bawah saya ada kesan air pada siling. Adakah balkoni saya puncanya?", answer: "Mungkin, tetapi jangan andaikan. Kesan di bawah balkoni juga boleh datang dari dinding di atas, paip perkhidmatan dalam papak, atau bilik air jiran itu sendiri. Kami mahu menjejakinya dengan betul sebelum sesiapa mula memecah, kerana pembaikan yang salah membazir wang dan tidak menghentikan kebocoran." },
      ],
    },
    zh: {
      name: "阳台与露台防水",
      h1: "吉隆坡与雪兰莪阳台与露台防水",
      metaDescription: "吉隆坡与雪兰莪的阳台及露台防水；施工前请讨论渗漏评估、排水和书面工作范围。",
      title: "Renovix Home Services | 吉隆坡与雪兰莪阳台与露台防水",
      lead: "阳台渗漏可能有多个来源。选择修复方式前，应评估排水、表面、门槛、墙体交接及地漏；可见水渍不能确定进水点。",
      suitableFor: [
        "阳台下方房间的天花出现潮湿。",
        "雨水沿着推拉门门槛倒渗进室内。",
        "阳台重新贴砖，防水在面层底下一并做掉。",
      ],
      includes: [
        "处理楼板基面并铲除失效层",
        "按规定用量施作防水膜",
        "墙脚交接做阴角，并处理地漏出口细部",
        "门槛处的收边细部处理",
      ],
      excludes: [
        "书面报价未注明的铺砖或饰面恢复工程",
        "需要重做找平层来修正结构坡度，另行报价除外",
        "栏杆或扶手相关工程",
      ],
      costFactors: [
        { title: "阳台面积", description: "面积只是其中一个因素；请在书面报价中确认计量方式、最低收费及工作范围。" },
        { title: "节点数量", description: "一个有门、两处返边与一个地漏的小阳台，细部工作量几乎与大阳台相当。" },
        { title: "是否需要敲掉瓷砖", description: "要在现有瓷砖下做防水就得先打掉，这部分另行报价。" },
      ],
      process: [
        { title: "拆除与基层处理", description: "铲除任何失效层，把楼板清理至坚实基面。" },
        { title: "检查排水坡度", description: "在覆盖任何东西之前，先确认水确实会流向地漏。" },
        { title: "施作防水膜", description: "按规定用量施作防水层。" },
        { title: "阴角与细部", description: "墙脚交接、地漏与门槛做阴角与细部处理。" },
        { title: "测试", description: "条件允许时，在铺设任何面层之前先做蓄水测试。" },
      ],
      faqs: [
        { question: "为什么我的阳台是门口漏，而不是中间？", answer: "门口附近的水可能来自门槛、相邻墙体、排水处或其他路径。决定修复方式前请安排评估；如适用，也要查阅大楼管理要求。" },
        { question: "不敲瓷砖能做防水吗？", answer: "有些产品适用于现有瓷砖表面，但是否合适取决于实际渗水路径、基层及产品说明。应先评估是否需要拆除或采用其他方法；任何方法都不能保证永久有效。" },
        { question: "排水坡度有多重要？", answer: "非常重要。防水层挡住水进入结构，但水终究得离开阳台。若它积在门口或角落，您就是长期而非偶尔地依赖防水层，小缺陷正是在这种情况下变成渗漏。" },
        { question: "阳台渗漏评估前应准备什么？", answer: "记录潮湿出现的位置和时间，并与受影响住户安排安全出入。分层物业在测试或改动共有区域前，应通知管理层并确认现行要求。避开不稳定饰面；如有即时危险，应寻求适当的紧急援助。" },
        { question: "楼下邻居天花有水渍，是我的阳台造成的吗？", answer: "有可能，但别直接假定。阳台下方的水渍也可能来自上方墙体、埋在楼板里的管线，或邻居自家的浴室。我们会希望先确实追查，再让任何人动手打凿，因为修错地方既花钱又止不住漏。" },
      ],
    },
  },
  {
    slug: "wall-seepage",
    serviceSlug: "waterproofing",
    pricingId: "waterproofing-wall-seepage",
    standaloneSearchIntent: true,
    // Phase 46 — the wall-seepage problem guide had no sub-service link even
    // though this scope shares its slug and treats exactly that symptom (an
    // internal wall that darkens or blisters after heavy rain).
    relatedProblems: ["wall-seepage", "damp-walls", "water-leakage", "peeling-paint", "water-stains"],
    en: {
      name: "Wall Seepage & Damp Treatment",
      h1: "Wall Seepage & Damp Treatment in Kuala Lumpur & Selangor",
      metaDescription: "Wall dampness and seepage assessment in Kuala Lumpur and Selangor. Discuss the possible source, safe access and proposed treatment.",
      title: "Renovix Home Services | Wall Seepage & Damp Treatment",
      lead: "Damp on an internal wall can have several causes, including rain entry, plumbing leaks and condensation. Have the source assessed before selecting treatment; repainting alone does not establish that moisture has been resolved.",
      suitableFor: [
        "An internal wall that darkens or blisters after heavy rain.",
        "Hairline cracking on an external wall face.",
        "Paint peeling repeatedly in the same spot despite being redone.",
      ],
      includes: [
        "Assessment of visible damp and possible sources, subject to access",
        "Crack assessment and treatment if specified in the agreed scope",
        "External coating if suitable after assessment and specified in the quotation",
        "Discuss any follow-up inspection and its limits in the quotation",
      ],
      excludes: [
        "Internal replastering and repainting",
        "Rising damp from ground level, which needs a different approach",
        "Repairs to leaking pipework inside the wall",
      ],
      costFactors: [
        { title: "Wall area treated", description: "Priced per square foot of external face covered." },
        { title: "Access height", description: "Access and work at height need site-specific planning and appropriate safety measures; confirm access requirements in the quotation." },
        { title: "Extent of cracking", description: "Isolated hairlines are quick; widespread crazing needs full raking and filling first." },
      ],
      process: [
        { title: "Assess possible sources", description: "Assess the visible symptoms and possible sources; further investigation may be necessary before a cause can be identified." },
        { title: "Prepare the surface", description: "Where treatment is agreed, prepare the surface using the method suited to the findings and selected system." },
        { title: "Treat the cracks", description: "Discuss the cause, type of crack and whether specialist assessment is needed before specifying treatment." },
        { title: "Coat", description: "Only specify a coating where appropriate for the assessed cause, substrate and exposure." },
        { title: "Observe after rain", description: "Discuss any follow-up observation and conditions with the contractor; one inspection or rainfall cannot guarantee future performance." },
      ],
      faqs: [
        { question: "Why can't you just seal it from inside?", answer: "An internal coating may conceal symptoms without addressing the moisture source. Assess the cause, substrate and suitable treatment first; external coating is not appropriate for every source of damp." },
        { question: "How do I know it is seepage and not a leaking pipe?", answer: "Changes after rain or during dry weather are useful observations, but they do not identify the source on their own. Ask a qualified professional to investigate possible rain entry, plumbing leaks, condensation and other relevant causes." },
        { question: "Can I repaint the inside straight away?", answer: "Not straight away. The wall needs to dry out fully first, and how long that takes depends on how wet it got and how well the room ventilates. Painting over a wall that is still damp is the most common reason the same patch reappears." },
        { question: "Does this work for damp at the bottom of a wall?", answer: "Damp near the bottom of a wall can have several causes. Have the location and possible moisture sources assessed before choosing a treatment; an external coating is not a universal solution." },
      ],
    },
    ms: {
      name: "Rawatan Rembesan & Lembap Dinding",
      h1: "Rawatan Rembesan & Lembap Dinding di Kuala Lumpur & Selangor",
      metaDescription: "Penilaian lembap dan rembesan dinding di Kuala Lumpur dan Selangor. Bincangkan kemungkinan punca, akses selamat dan rawatan yang dicadangkan.",
      title: "Renovix Home Services | Rawatan Rembesan Dinding di KL & Selangor",
      lead: "Kelembapan dinding dalaman boleh berpunca daripada hujan, kebocoran paip, pemeluwapan atau sebab lain. Dapatkan penilaian punca sebelum memilih rawatan; mengecat semula sahaja tidak membuktikan kelembapan telah selesai.",
      suitableFor: [
        "Dinding dalaman yang bertukar gelap atau melepuh selepas hujan lebat.",
        "Retak halus pada muka dinding luar.",
        "Cat mengelupas berulang di tempat sama walaupun sudah dicat semula.",
      ],
      includes: [
        "Penilaian kelembapan yang kelihatan dan kemungkinan punca, tertakluk pada akses",
        "Penilaian dan rawatan retak jika dinyatakan dalam skop yang dipersetujui",
        "Salutan luar jika sesuai selepas penilaian dan dinyatakan dalam sebut harga",
        "Bincangkan pemeriksaan susulan dan batasannya dalam sebut harga",
      ],
      excludes: [
        "Plaster dan cat semula bahagian dalam",
        "Lembap naik dari aras tanah, yang perlukan pendekatan berbeza",
        "Pembaikan paip bocor di dalam dinding",
      ],
      costFactors: [
        { title: "Luas dinding dirawat", description: "Disebut harga sekaki persegi muka luar yang diliputi." },
        { title: "Ketinggian akses", description: "Akses dan kerja di tempat tinggi memerlukan perancangan mengikut tapak serta langkah keselamatan yang sesuai; sahkan keperluan akses dalam sebut harga." },
        { title: "Tahap keretakan", description: "Retak halus terpencil cepat; retak meluas perlukan korekan dan tampalan penuh dahulu." },
      ],
      process: [
        { title: "Nilai kemungkinan punca", description: "Nilai tanda yang kelihatan dan kemungkinan punca; siasatan lanjut mungkin diperlukan sebelum punca dikenal pasti." },
        { title: "Sediakan permukaan", description: "Jika rawatan dipersetujui, sediakan permukaan mengikut penemuan dan sistem yang dipilih." },
        { title: "Rawat retak", description: "Bincangkan punca, jenis retak dan sama ada penilaian pakar diperlukan sebelum menetapkan rawatan." },
        { title: "Salut", description: "Tentukan salutan hanya jika sesuai dengan punca, substrat dan pendedahan yang dinilai." },
        { title: "Perhati selepas hujan", description: "Bincangkan pemerhatian susulan dan syaratnya dengan kontraktor; satu pemeriksaan atau hujan tidak menjamin prestasi masa depan." },
      ],
      faqs: [
        { question: "Kenapa tidak boleh kedap dari dalam sahaja?", answer: "Salutan dalaman mungkin menyembunyikan tanda tanpa menangani punca kelembapan. Nilai punca, substrat dan rawatan yang sesuai dahulu; salutan luar tidak sesuai untuk semua punca lembap." },
        { question: "Bagaimana saya tahu ia rembesan dan bukan paip bocor?", answer: "Perubahan selepas hujan atau ketika cuaca kering boleh diperhatikan, tetapi tidak menentukan punca dengan sendirinya. Minta profesional yang berkelayakan menyiasat kemungkinan air hujan, kebocoran paip, pemeluwapan dan punca lain yang berkaitan." },
        { question: "Bolehkah saya cat semula bahagian dalam terus?", answer: "Tidak serta-merta. Dinding perlu kering sepenuhnya dahulu, dan tempohnya bergantung pada tahap basahnya dan pengudaraan bilik. Mengecat dinding yang masih lembap ialah sebab paling biasa tompok sama muncul semula." },
        { question: "Adakah ini berkesan untuk lembap di bahagian bawah dinding?", answer: "Kelembapan berhampiran bahagian bawah dinding boleh mempunyai beberapa punca. Dapatkan penilaian lokasi dan kemungkinan sumber kelembapan sebelum memilih rawatan; salutan luar bukan penyelesaian sejagat." },
      ],
    },
    zh: {
      name: "墙体渗水与受潮处理",
      h1: "吉隆坡与雪兰莪墙体渗水与受潮处理",
      metaDescription: "吉隆坡与雪兰莪墙体受潮及渗水评估；请讨论可能的来源、安全作业条件及拟议处理方式。",
      title: "Renovix Home Services | 吉隆坡与雪兰莪墙体渗水处理",
      lead: "室内墙面受潮可能由雨水渗入、水管漏水、冷凝或其他原因造成。选择处理方式前应评估来源；单靠重新粉刷不能证明潮湿问题已解决。",
      suitableFor: [
        "大雨后会变深色或起泡的室内墙面。",
        "外墙面出现细微裂纹。",
        "同一处油漆反覆脱落，重做几次仍旧如此。",
      ],
      includes: [
        "在可安全进入的条件下评估可见潮湿及可能来源",
        "按商定范围评估及处理裂缝",
        "评估后如合适且报价注明，可进行外墙涂层施工",
        "在报价中讨论后续检查及其限制",
      ],
      excludes: [
        "室内的重新批荡与油漆",
        "来自地面的上升潮气，需要另一种做法",
        "墙体内漏水管路的维修",
      ],
      costFactors: [
        { title: "处理的墙体面积", description: "按所覆盖外墙面的平方尺计价。" },
        { title: "作业高度", description: "出入和高处作业须按现场情况规划并采取适当安全措施；请在报价中确认出入要求。" },
        { title: "开裂范围", description: "零星细纹处理很快；大面积龟裂需要先全面开槽填补。" },
      ],
      process: [
        { title: "评估可能来源", description: "评估可见迹象及可能来源；确定原因前可能需要进一步调查。" },
        { title: "处理基面", description: "若已商定处理，应根据检查结果和所选系统准备表面。" },
        { title: "修补裂缝", description: "确定处理方式前，请讨论裂缝原因、类型及是否需要专业评估。" },
        { title: "施作涂层", description: "仅在评估后的原因、基层和环境适合时，才选用涂层。" },
        { title: "雨后观察", description: "与承包商讨论后续观察及条件；一次检查或降雨不能保证未来表现。" },
      ],
      faqs: [
        { question: "为什么不能直接从室内封住？", answer: "室内涂层可能遮住迹象，却未处理潮湿来源。应先评估原因、基层和合适的处理方式；外墙涂层并不适用于所有受潮原因。" },
        { question: "怎么分辨是外墙渗水还是水管漏水？", answer: "雨后或干燥天气中的变化值得记录，但单凭时间不能确定来源。请合适的专业人员调查雨水渗入、管道漏水、冷凝及其他相关原因。" },
        { question: "可以马上重新粉刷室内吗？", answer: "不能马上。墙体得先彻底干透，需要多久取决于当初湿到什么程度以及房间的通风。在仍然潮湿的墙上刷漆，是同一处反覆再现最常见的原因。" },
        { question: "墙脚附近的潮湿也适用这个做法吗？", answer: "墙脚潮湿可能有多种原因。选择处理方式前应评估位置和可能的潮湿来源；外墙涂层并非通用解决方案。" },
      ],
    },
  },
];
