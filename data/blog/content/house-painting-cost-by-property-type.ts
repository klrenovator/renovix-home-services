import type { ArticleDefinition } from "../types";

/**
 * Backlog item 2 — cost guide: full house painting by property type.
 * Supports the painting pillar; property-type framing is what makes it
 * distinct from the pillar's own pricing section.
 */
export const housePaintingCostByPropertyType: ArticleDefinition = {
  slug: "house-painting-cost-by-property-type",
  category: "cost-guides",
  intents: ["cost", "price-factors", "preparation", "decision-guide"],
  published: "2026-09-04",
  relatedServices: ["painting", "general-renovation", "waterproofing"],
  relatedSubServices: ["full-house-painting", "interior-painting", "exterior-painting", "wall-repair-painting"],
  relatedProblems: ["peeling-paint", "faded-paint", "uneven-paint", "cracked-walls", "mouldy-walls"],
  relatedLocations: [
    "kuala-lumpur/cheras",
    "kuala-lumpur/bangsar",
    "selangor/shah-alam",
    "selangor/puchong",
  ],
  relatedProjects: [],
  pricingIds: ["painting-full-house", "painting-interior", "painting-exterior", "painting-touchup-repair"],
  en: {
    title: "Renovix Home Services | House Painting Cost by Property Type",
    metaDescription:
      "Painting cost factors for homes in Kuala Lumpur and Selangor: compare catalogue starting prices, site conditions and the written quotation.",
    h1: "Full House Painting Cost by Property Type in Kuala Lumpur & Selangor",
    excerpt:
      "Compare property types, surface conditions, safe access and the quotation details that can affect a painting project.",
    question: "How much does it cost to paint a whole house in KL or Selangor?",
    answer:
      "The table shows catalogue starting prices for separate painting services, not an approved combined package. Area, surface condition, access, materials and preparation affect the actual quotation. Confirm measurement, work, labour, paint and any additional charges in writing.",
    keyPoints: ["The catalogue lists full-house painting per job and interior and exterior wall painting per square foot; confirm how the area is measured.","Preparation, materials, access and property condition can affect a quotation; a low price alone does not establish what is included.","The published interior and exterior starting rates apply to different services; the final prices depend on the assessed scope.","Peeling, mould or damp have possible underlying causes that should be assessed before finishes are selected.","Check building management requirements, permissions, working hours and protection where applicable."],
    sections: [
      {
        heading: "How painting is priced",
        blocks: [
          {
            type: "paragraph",
            text: "The table gives separate catalogue starting prices. They do not guarantee a particular package, amount of preparation or material supply. Confirm how surfaces are measured and the full scope in the written quotation.",
          },
          {
            type: "pricing",
            pricingIds: ["painting-full-house", "painting-interior", "painting-exterior"],
          },
          {
            type: "paragraph",
            text: "Repair and touch-up painting has a separate starting price. Ask whether the proposed work, preparation and materials are included in your quotation.",
          },
          { type: "pricing", pricingIds: ["painting-touchup-repair"] },
        ],
      },
      {
        heading: "What each property type usually involves",
        blocks: [
          {
            type: "paragraph",
            text: "Property type can help identify questions about surfaces, access and building rules, but it does not determine the work or price. Examples below are considerations, not included scopes.",
          },
          {
            type: "table",
            columns: ["Property type","Considerations to discuss","Confirm in quotation"],
            rows: [["Condominium / serviced apartment","Access, management rules and surface condition","Areas, protection and any permissions or fees"],["Terrace / link house","Interior, exterior and access conditions","Surfaces, preparation and materials"],["Semi-detached","Exposed elevations and safe access","Areas, equipment and preparation"],["Bungalow","Height, exterior exposure and safe access","Areas, equipment, stages and charges"],["Shop lot / small office","Operations, building rules and access","Areas, schedule, protection and fees"]],
          },
          {
            type: "callout",
            title: "Planning safe access for high areas",
            text: "High areas and stairwells require an appropriate site-specific access and safety assessment. Confirm equipment, permissions and any charges before work.",
          },
        ],
      },
      {
        heading: "Preparation: where quotations really differ",
        blocks: [
          {
            type: "paragraph",
            text: "Preparation depends on the assessed surface and selected coating. The steps below are examples to discuss, not a guaranteed sequence or included package.",
          },
          {
            type: "steps",
            items: [
              {
                title: "Inspect and identify the cause",
                description:
                  "Investigate peeling, mould, damp or other damage; appropriate specialist assessment may be needed before a treatment is selected.",
              },
              {
                title: "Scrape and sand back",
                description:
                  "Discuss whether removal, sanding, dust control and protection are needed and included.",
              },
              {
                title: "Fill, patch and skim",
                description:
                  "Assess cracks and damage before specifying filling, repairs or levelling. Suspected structural issues require appropriate professional assessment.",
              },
              {
                title: "Seal or prime",
                description:
                  "Choose compatible primer or sealer where appropriate for the surface and product; confirm supply and application.",
              },
              {
                title: "Apply the finish coats",
                description:
                  "Confirm the selected paint, number of coats and drying conditions in the written quotation and follow the product instructions.",
              },
            ],
          },
        ],
      },
      {
        heading: "Common wall problems that change the job",
        blocks: [
          {
            type: "list",
            items: ["Peeling has several possible causes; assess the surface and moisture before selecting preparation.","Mould and dark patches need appropriate investigation and treatment; paint alone does not address an unresolved moisture source.","Cracks may have different causes; suspected structural movement requires appropriate professional assessment before covering.","Fading or chalking requires assessment before selecting cleaning, preparation and paint.","Uneven finishes have multiple possible causes; discuss the proposed treatment after assessment."],
          },
        ],
      },
      {
        heading: "Planning your repaint",
        blocks: [
          {
            type: "list",
            items: ["Discuss furniture protection and access in the quotation.","Occupancy and access can affect the schedule and cost; confirm the arrangements.","Weather and product requirements may affect exterior work and drying.","Check applicable building-management permissions and working-hour requirements before scheduling."],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Do you quote per room or for the whole house?",
        answer:
          "Discuss whether individual rooms or a wider scope can be quoted. Confirm the surfaces, measurement and charges in the written quotation.",
      },
      {
        question: "How many coats of paint are included?",
        answer:
          "The number of coats and any primer depend on the surface and selected system. Confirm product, labour, preparation and coats in the written quotation.",
      },
      {
        question: "Can you paint over mouldy walls?",
        answer:
          "Do not simply cover mould. Arrange appropriate assessment of the affected area and moisture source; confirm investigation, treatment and repainting separately in the quotation.",
      },
      {
        question: "Should I buy the paint myself?",
        answer:
          "Ask whether customer-supplied paint can be used or whether supply is available. Confirm product, quantity, responsibility and charges in the written quotation.",
      },
      {
        question: "How long does painting a whole house take?",
        answer:
          "Timing depends on scope, access, condition, drying and occupancy. Request a project-specific estimate and confirm any scheduling constraints.",
      },
    ],
    closing:
      "Share the property type, approximate area and photos of the affected surfaces. A site assessment may be needed before scope, timing and a written quotation can be confirmed.",
  },
  ms: {
    title: "Renovix Home Services | Kos Cat Rumah Mengikut Jenis Hartanah",
    metaDescription:
      "Faktor kos cat rumah di Kuala Lumpur dan Selangor: bandingkan harga bermula katalog, keadaan tapak dan sebut harga bertulis.",
    h1: "Kos Cat Seluruh Rumah Mengikut Jenis Hartanah di Kuala Lumpur & Selangor",
    excerpt:
      "Bandingkan jenis hartanah, keadaan permukaan, akses selamat dan butiran sebut harga yang mempengaruhi kerja cat.",
    question: "Berapakah kos mengecat seluruh rumah di KL atau Selangor?",
    answer:
      "Jadual menunjukkan harga bermula katalog untuk servis cat berasingan, bukan pakej gabungan yang diluluskan. Luas, keadaan permukaan, akses, bahan dan persediaan mempengaruhi sebut harga sebenar. Sahkan ukuran, kerja, tenaga kerja, cat dan caj tambahan secara bertulis.",
    keyPoints: ["Katalog menyenaraikan cat seluruh rumah per kerja dan cat dinding dalaman serta luaran per kaki persegi; sahkan cara pengukuran.","Persediaan, bahan, akses dan keadaan hartanah mempengaruhi sebut harga; harga rendah sahaja tidak menentukan apa yang termasuk.","Harga bermula dalaman dan luaran adalah untuk servis berbeza; harga akhir bergantung pada skop yang dinilai.","Cat mengelupas, kulat atau lembap mempunyai kemungkinan punca yang perlu dinilai sebelum memilih kemasan.","Semak keperluan pengurusan bangunan, kebenaran, waktu kerja dan perlindungan jika berkaitan."],
    sections: [
      {
        heading: "Bagaimana kerja cat dikira",
        blocks: [
          {
            type: "paragraph",
            text: "Jadual menunjukkan harga bermula katalog bagi servis berasingan. Ia tidak menjamin pakej, tahap persediaan atau bekalan bahan tertentu. Sahkan cara ukuran dan skop penuh dalam sebut harga bertulis.",
          },
          {
            type: "pricing",
            pricingIds: ["painting-full-house", "painting-interior", "painting-exterior"],
          },
          {
            type: "paragraph",
            text: "Pembaikan dan cat sentuhan mempunyai harga bermula berasingan. Tanya sama ada kerja, persediaan dan bahan yang dicadangkan termasuk dalam sebut harga.",
          },
          { type: "pricing", pricingIds: ["painting-touchup-repair"] },
        ],
      },
      {
        heading: "Apa yang biasa terlibat bagi setiap jenis hartanah",
        blocks: [
          {
            type: "paragraph",
            text: "Jenis hartanah membantu mengenal pasti persoalan tentang permukaan, akses dan peraturan bangunan, tetapi tidak menentukan kerja atau harga. Contoh berikut ialah pertimbangan, bukan skop yang dijamin termasuk.",
          },
          {
            type: "table",
            columns: ["Jenis hartanah","Pertimbangan untuk dibincangkan","Sahkan dalam sebut harga"],
            rows: [["Kondominium / apartmen servis","Akses, peraturan pengurusan dan keadaan permukaan","Kawasan, perlindungan dan kebenaran atau yuran"],["Rumah teres","Keadaan dalaman, luaran dan akses","Permukaan, persediaan dan bahan"],["Rumah berkembar","Permukaan terdedah dan akses selamat","Kawasan, peralatan dan persediaan"],["Banglo","Ketinggian, pendedahan luar dan akses selamat","Kawasan, peralatan, peringkat dan caj"],["Lot kedai / pejabat kecil","Operasi, peraturan bangunan dan akses","Kawasan, jadual, perlindungan dan yuran"]],
          },
          {
            type: "callout",
            title: "Merancang akses selamat ke kawasan tinggi",
            text: "Kawasan tinggi dan ruang tangga memerlukan penilaian akses dan keselamatan mengikut tapak. Sahkan peralatan, kebenaran dan sebarang caj sebelum kerja.",
          },
        ],
      },
      {
        heading: "Persediaan: di sinilah sebut harga sebenarnya berbeza",
        blocks: [
          {
            type: "paragraph",
            text: "Persediaan bergantung pada permukaan yang dinilai dan salutan pilihan. Langkah berikut ialah contoh untuk dibincangkan, bukan urutan atau pakej yang dijamin termasuk.",
          },
          {
            type: "steps",
            items: [
              {
                title: "Periksa dan kenal pasti punca",
                description:
                  "Siasat cat mengelupas, kulat, lembap atau kerosakan lain; penilaian pakar yang sesuai mungkin diperlukan sebelum rawatan dipilih.",
              },
              {
                title: "Kikis dan ampelas",
                description:
                  "Bincangkan sama ada penanggalan, pengampelasan, kawalan habuk dan perlindungan diperlukan dan termasuk.",
              },
              {
                title: "Tampal dan ratakan",
                description:
                  "Nilai retak dan kerosakan sebelum menentukan tampalan, pembaikan atau perataan. Isu struktur yang disyaki memerlukan penilaian profesional yang sesuai.",
              },
              {
                title: "Sapu penutup atau primer",
                description:
                  "Pilih primer atau penutup yang serasi jika sesuai dengan permukaan dan produk; sahkan bekalan serta penggunaannya.",
              },
              {
                title: "Sapu lapisan akhir",
                description:
                  "Sahkan cat pilihan, bilangan lapisan dan keadaan pengeringan dalam sebut harga bertulis serta ikut arahan produk.",
              },
            ],
          },
        ],
      },
      {
        heading: "Masalah dinding biasa yang mengubah kerja",
        blocks: [
          {
            type: "list",
            items: ["Cat mengelupas mempunyai beberapa kemungkinan punca; nilai permukaan dan lembapan sebelum memilih persediaan.","Kulat dan tompok gelap memerlukan siasatan serta rawatan yang sesuai; cat sahaja tidak menyelesaikan punca lembapan yang masih ada.","Retak boleh mempunyai pelbagai punca; pergerakan struktur yang disyaki memerlukan penilaian profesional sebelum ditutup.","Permukaan pudar atau berdebu perlu dinilai sebelum memilih pembersihan, persediaan dan cat.","Kemasan tidak sekata mempunyai pelbagai kemungkinan punca; bincangkan rawatan selepas penilaian."],
          },
        ],
      },
      {
        heading: "Merancang kerja cat semula anda",
        blocks: [
          {
            type: "list",
            items: ["Bincangkan perlindungan perabot dan akses dalam sebut harga.","Penghuni dan akses boleh mempengaruhi jadual serta kos; sahkan aturan.","Cuaca dan keperluan produk boleh mempengaruhi kerja luar dan pengeringan.","Semak kebenaran pengurusan bangunan dan syarat waktu kerja yang berkaitan sebelum menjadualkan kerja."],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Adakah anda mengira mengikut bilik atau seluruh rumah?",
        answer:
          "Bincangkan sama ada bilik individu atau skop lebih luas boleh disebut harga. Sahkan permukaan, ukuran dan caj dalam sebut harga bertulis.",
      },
      {
        question: "Berapa lapisan cat yang termasuk?",
        answer:
          "Bilangan lapisan dan primer bergantung pada permukaan dan sistem pilihan. Sahkan produk, tenaga kerja, persediaan dan lapisan dalam sebut harga bertulis.",
      },
      {
        question: "Bolehkah anda mengecat di atas dinding berkulat?",
        answer:
          "Jangan sekadar menutup kulat. Aturkan penilaian sesuai bagi kawasan terjejas dan punca lembapan; sahkan siasatan, rawatan dan cat semula secara berasingan dalam sebut harga.",
      },
      {
        question: "Perlukah saya membeli cat sendiri?",
        answer:
          "Tanya sama ada cat pelanggan boleh digunakan atau bekalan tersedia. Sahkan produk, kuantiti, tanggungjawab dan caj dalam sebut harga bertulis.",
      },
      {
        question: "Berapa lama masa untuk mengecat seluruh rumah?",
        answer:
          "Tempoh bergantung pada skop, akses, keadaan, pengeringan dan penghuni. Minta anggaran khusus projek dan sahkan kekangan jadual.",
      },
    ],
    closing:
      "Kongsikan jenis hartanah, anggaran luas dan gambar permukaan terjejas. Penilaian tapak mungkin diperlukan sebelum skop, masa dan sebut harga bertulis disahkan.",
  },
  zh: {
    title: "Renovix Home Services | 吉隆坡与雪兰莪全屋油漆费用（按房产类型）",
    metaDescription:
      "吉隆坡与雪兰莪住宅油漆费用因素：比较目录起价、现场状况和书面报价。",
    h1: "吉隆坡与雪兰莪全屋油漆费用（按房产类型）",
    excerpt:
      "比较房产类型、表面状况、安全作业条件及影响油漆工程的报价细节。",
    question: "在吉隆坡或雪兰莪粉刷整间房子要多少钱？",
    answer:
      "下表显示各项油漆服务的目录起价，并非已批准的组合套餐。面积、表面状况、通道、材料及准备工作影响实际报价。请以书面确认计量方式、工作、人工、油漆及额外费用。",
    keyPoints: ["目录列出全屋油漆每项工程起价，以及室内、外墙油漆每平方尺起价；请确认面积计量方式。","准备、材料、通道及房产状况会影响报价；单凭低价不能判断包含什么。","公布的室内及外墙起价属于不同服务；最终价格取决于评估后的工作范围。","起皮、霉斑或潮湿可能有底层原因，选择饰面前应先评估。","如适用，请确认楼宇管理要求、许可、施工时间及保护措施。"],
    sections: [
      {
        heading: "油漆如何计价",
        blocks: [
          {
            type: "paragraph",
            text: "下表显示各项服务的目录起价，不保证包含特定套餐、准备工作或材料供应。请在书面报价中确认表面计量方式及完整范围。",
          },
          {
            type: "pricing",
            pricingIds: ["painting-full-house", "painting-interior", "painting-exterior"],
          },
          {
            type: "paragraph",
            text: "墙面维修及补漆另有起价。请确认拟议工作、准备及材料是否包含在报价中。",
          },
          { type: "pricing", pricingIds: ["painting-touchup-repair"] },
        ],
      },
      {
        heading: "各类房产通常涉及的范围",
        blocks: [
          {
            type: "paragraph",
            text: "房产类型可帮助了解表面、通道及楼宇规定，但不能决定工作范围或价格。下列只是讨论事项，不代表已包含的工作。",
          },
          {
            type: "table",
            columns: ["房产类型","可讨论的因素","在报价中确认"],
            rows: [["公寓 / 服务式公寓","通道、管理规定及表面状况","区域、保护及许可或费用"],["排屋","室内、室外及通道状况","表面、准备及材料"],["半独立式住宅","外露墙面及安全通道","区域、设备及准备"],["独立住宅","高度、室外环境及安全通道","区域、设备、阶段及费用"],["店屋 / 小型办公室","运营、楼宇规定及通道","区域、时间、保护及费用"]],
          },
          {
            type: "callout",
            title: "规划高处安全通道",
            text: "高处及楼梯区域需要按现场情况评估通道和安全。开工前请确认设备、许可及任何费用。",
          },
        ],
      },
      {
        heading: "基层处理：报价差异的真正所在",
        blocks: [
          {
            type: "paragraph",
            text: "准备工作取决于评估后的表面及所选涂层。以下步骤仅供讨论，并非保证包含的固定流程或套餐。",
          },
          {
            type: "steps",
            items: [
              {
                title: "检查并找出成因",
                description:
                  "调查起皮、霉斑、潮湿或其他损坏；选择处理方式前可能需要适当的专业评估。",
              },
              {
                title: "铲除与打磨",
                description:
                  "讨论是否需要及包含拆除、打磨、防尘及保护。",
              },
              {
                title: "填补与批灰",
                description:
                  "确定填补、维修或找平前先评估裂纹及损坏。怀疑结构问题须由适当专业人员评估。",
              },
              {
                title: "封闭底漆",
                description:
                  "在适合表面及产品时选择兼容的底漆或封闭剂；确认供应及施工。",
              },
              {
                title: "施作面漆",
                description:
                  "在书面报价中确认所选油漆、涂层数及干燥条件，并遵循产品说明。",
              },
            ],
          },
        ],
      },
      {
        heading: "会改变工程内容的常见墙面问题",
        blocks: [
          {
            type: "list",
            items: ["起皮可能有多种原因；选择准备工作前请评估表面及潮湿状况。","霉斑及暗块需要适当调查及处理；单靠油漆不能解决未处理的潮湿来源。","裂纹可能有多种原因；怀疑结构位移时应请适当专业人员评估后再覆盖。","褪色或粉化需要评估后才能选择清洁、准备及油漆。","饰面不均可能有多种原因；请在评估后讨论拟议处理。"],
          },
        ],
      },
      {
        heading: "规划您的重新粉刷",
        blocks: [
          {
            type: "list",
            items: ["在报价中讨论家具保护及通道。","居住和通道情况可能影响时间及费用；请确认安排。","天气及产品要求可能影响室外施工及干燥。","安排施工前请确认适用的楼宇管理许可及施工时间要求。"],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "你们按房间报价还是按整间屋报价？",
        answer:
          "请讨论能否为单个房间或较大范围报价，并在书面报价中确认表面、计量及费用。",
      },
      {
        question: "包含几道漆？",
        answer:
          "涂层数及是否使用底漆取决于表面和所选系统。请在书面报价中确认产品、人工、准备及涂层数。",
      },
      {
        question: "发霉的墙可以直接刷漆吗？",
        answer:
          "不要直接遮盖霉斑。请安排适当评估受影响区域及潮湿来源，并在报价中分别确认调查、处理及重新粉刷。",
      },
      {
        question: "油漆该我自己买吗？",
        answer:
          "请询问能否使用客户自备油漆或是否提供供应，并在书面报价中确认产品、数量、责任及费用。",
      },
      {
        question: "粉刷整间屋要多久？",
        answer:
          "时间取决于范围、通道、状况、干燥及居住情况。请索取项目具体估算并确认时间限制。",
      },
    ],
    closing:
      "请提供房产类型、大致面积及受影响表面的照片。确认范围、时间和书面报价前可能需要现场评估。",
  },
};
