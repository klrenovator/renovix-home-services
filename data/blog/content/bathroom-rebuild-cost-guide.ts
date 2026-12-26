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
            items: [
              "Bathroom size. A master bathroom carries more tile area and more waterproofing than a small guest WC, but the fixed setup cost is nearly the same — which is why small bathrooms look expensive per square foot.",
              "Moving plumbing points. Keeping the toilet, trap and shower where they are is the cheapest possible layout. Every point moved means chasing, rerouting and re-testing.",
              "Tile format and finish. Standard ceramic is quickest. Large-format porcelain needs a flatter substrate and more careful setting; mosaic and feature strips add cutting time.",
              "Condition behind the tiles. Rotten screed, a cracked slab or corroded old pipework is only discovered after hacking, and honest contractors re-quote at that point rather than pretend it was included.",
              "Property type and access. High-floor condominium units mean lift bookings, restricted hacking hours and porterage; landed homes usually allow a faster, cheaper site setup.",
              "Sanitary ware you supply. Many owners buy their own toilet and mixer; we install what you buy, which takes the fittings out of the contractor's margin entirely.",
            ],
          },
        ],
      },
      {
        heading: "Do you need a rebuild, or just a repair?",
        blocks: [
          {
            type: "paragraph",
            text: "Most people arrive at a rebuild because of water, not because of looks. Work through this honestly before committing to the bigger scope.",
          },
          {
            type: "table",
            columns: ["What you are seeing", "Likely scope", "Read next"],
            rows: [
              [
                "Damp patch on the ceiling of the room below the bathroom",
                "Diagnosis first — could be a pipe, could be the membrane",
                "Bathroom leakage guide",
              ],
              [
                "Grout dark, crumbling or missing; silicone mouldy",
                "Regrout and recaulk — no rebuild",
                "Regrout and silicone maintenance guide",
              ],
              [
                "A few cracked or hollow tiles, floor otherwise sound",
                "Tile repair and replacement",
                "Bathroom tile problems guide",
              ],
              [
                "Water seeping through the tiled floor into the slab",
                "Hack, re-waterproof and relay",
                "Water seepage through tiles guide",
              ],
              [
                "Layout no longer works, fittings at end of life, seepage as well",
                "Full rebuild",
                "This guide",
              ],
            ],
          },
          {
            type: "callout",
            title: "Diagnose before you demolish",
            text: "A ceiling stain under a bathroom has several possible causes, and only one of them needs the floor taken up. Our ceiling-stain diagnosis guide walks through how to tell them apart before you spend anything.",
          },
        ],
      },
      {
        heading: "How long a rebuild takes and how to plan around it",
        blocks: [
          {
            type: "paragraph",
            text: "The single biggest scheduling factor is the waterproofing: the membrane has to cure and the flood test has to stand, and neither can be rushed without gambling on the whole job. If your home has only one bathroom, plan for it to be out of use for the duration and tell us at quotation stage — the sequence can be arranged to shorten the unusable window, but it cannot be removed.",
          },
          {
            type: "list",
            items: [
              "Condominium and strata units usually need a renovation permit and a deposit from building management before hacking can start — apply early, as approval is the most common cause of delay.",
              "Choose and buy your tiles and sanitary ware before the works begin; waiting for a back-ordered tile stops everything after the waterproofing.",
              "Agree what happens if the screed or pipework behind the tiles turns out to be worse than expected, in writing, before work starts.",
            ],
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
          "It depends on how far the soil outlet has to travel and whether the fall can be maintained without raising the floor. It is quoted case by case after we see the existing layout, because a 30cm shift and a wall-to-wall relocation are completely different jobs.",
      },
      {
        question: "Do you supply the tiles and sanitary ware, or should I buy them?",
        answer:
          "Discuss whether you or the contractor will supply the tiles and sanitary fittings. Confirm product selection, quantities, labour and responsibility in the written quotation.",
      },
      {
        question: "Will the quotation change after hacking starts?",
        answer:
          "It can, if what is behind the tiles is materially different from what was visible — badly degraded screed, a cracked slab or corroded concealed pipework. We tell you before proceeding and price the additional work as a separate item rather than folding it in quietly.",
      },
    ],
    closing:
      "If you are weighing a rebuild against a repair, send photographs of the bathroom and of anything you can see in the room below, along with the property type and area. We will tell you which scope the evidence points to before quoting.",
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
            items: [
              "Saiz bilik air. Bilik air utama mempunyai lebih banyak luas jubin dan kalis air berbanding tandas tetamu, tetapi kos persediaan tetapnya hampir sama — sebab itulah bilik air kecil kelihatan mahal setiap kaki persegi.",
              "Memindahkan titik paip. Mengekalkan kedudukan tandas, perangkap dan pancuran ialah susun atur paling jimat. Setiap titik yang dipindahkan bermakna kerja memahat, mengalih dan menguji semula.",
              "Format dan kemasan jubin. Seramik biasa paling cepat. Porselin format besar memerlukan permukaan lebih rata dan pemasangan lebih teliti; mozek dan jalur hiasan menambah masa pemotongan.",
              "Keadaan di sebalik jubin. Screed reput, lantai konkrit retak atau paip lama berkarat hanya ditemui selepas pemecahan, dan kontraktor yang jujur akan memberi sebut harga tambahan pada ketika itu, bukan berpura-pura ia sudah termasuk.",
              "Jenis hartanah dan akses. Unit kondominium di tingkat tinggi memerlukan tempahan lif, waktu memecah yang terhad dan kerja mengangkut; rumah bertanah biasanya membolehkan persediaan tapak lebih cepat dan murah.",
              "Kelengkapan yang anda beli sendiri. Ramai pemilik membeli tandas dan pengadun sendiri; kami memasang apa yang anda beli, dan itu mengeluarkan kos kelengkapan daripada margin kontraktor.",
            ],
          },
        ],
      },
      {
        heading: "Perlukah bina semula, atau pembaikan sahaja?",
        blocks: [
          {
            type: "paragraph",
            text: "Kebanyakan pemilik memikirkan bina semula kerana masalah air, bukan kerana rupa. Nilaikan senarai ini dengan jujur sebelum memilih skop yang lebih besar.",
          },
          {
            type: "table",
            columns: ["Apa yang anda lihat", "Skop yang mungkin", "Baca seterusnya"],
            rows: [
              [
                "Kesan lembap pada siling bilik di bawah bilik air",
                "Diagnosis dahulu — mungkin paip, mungkin membran",
                "Panduan kebocoran bilik air",
              ],
              [
                "Grout gelap, hancur atau hilang; silikon berkulat",
                "Grout semula dan silikon semula — tiada bina semula",
                "Panduan penyelenggaraan grout dan silikon",
              ],
              [
                "Beberapa jubin retak atau berongga, lantai lain masih kukuh",
                "Pembaikan dan penggantian jubin",
                "Panduan masalah jubin bilik air",
              ],
              [
                "Air meresap melalui lantai berjubin ke dalam lantai konkrit",
                "Pecah, kalis air semula dan pasang semula",
                "Panduan resapan air melalui jubin",
              ],
              [
                "Susun atur tidak sesuai lagi, kelengkapan lama, ditambah masalah resapan",
                "Bina semula sepenuhnya",
                "Panduan ini",
              ],
            ],
          },
          {
            type: "callout",
            title: "Buat diagnosis sebelum memecah",
            text: "Kesan air pada siling di bawah bilik air ada beberapa punca, dan hanya satu daripadanya memerlukan lantai dibuka. Panduan diagnosis kesan siling kami menerangkan cara membezakannya sebelum anda berbelanja.",
          },
        ],
      },
      {
        heading: "Tempoh kerja dan cara merancang di sekelilingnya",
        blocks: [
          {
            type: "paragraph",
            text: "Faktor jadual terbesar ialah kerja kalis air: membran perlu mengering dan ujian air bertakung perlu dibiarkan, dan kedua-duanya tidak boleh dipercepatkan tanpa mempertaruhkan keseluruhan kerja. Jika rumah anda hanya ada satu bilik air, jangkakan ia tidak boleh digunakan sepanjang tempoh kerja dan beritahu kami semasa sebut harga — urutan kerja boleh disusun untuk memendekkan tempoh itu, tetapi tidak boleh dihapuskan.",
          },
          {
            type: "list",
            items: [
              "Unit kondominium dan strata biasanya memerlukan permit renovasi dan deposit daripada pengurusan bangunan sebelum kerja memecah bermula — mohon awal, kerana kelulusan ialah punca kelewatan paling biasa.",
              "Pilih dan beli jubin serta kelengkapan sanitari sebelum kerja bermula; menunggu jubin kehabisan stok akan menghentikan semua kerja selepas peringkat kalis air.",
              "Persetujui secara bertulis apa yang berlaku jika screed atau paip di sebalik jubin lebih teruk daripada jangkaan, sebelum kerja dimulakan.",
            ],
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
          "Ia bergantung pada sejauh mana saluran kumbahan perlu dipanjangkan dan sama ada kecerunan boleh dikekalkan tanpa menaikkan lantai. Ia disebut harga mengikut kes selepas kami melihat susun atur sedia ada, kerana anjakan 30cm dan pemindahan ke dinding bertentangan ialah dua kerja yang berbeza sama sekali.",
      },
      {
        question: "Adakah anda membekalkan jubin dan kelengkapan sanitari, atau saya perlu beli sendiri?",
        answer:
          "Bincangkan sama ada anda atau kontraktor membekalkan jubin dan kelengkapan sanitari. Sahkan pilihan produk, kuantiti, tenaga kerja dan tanggungjawab dalam sebut harga bertulis.",
      },
      {
        question: "Adakah sebut harga akan berubah selepas kerja memecah bermula?",
        answer:
          "Boleh berubah, jika keadaan di sebalik jubin berbeza secara ketara daripada yang kelihatan — screed yang teruk rosak, lantai konkrit retak atau paip tersembunyi berkarat. Kami memaklumkan anda sebelum meneruskan dan mengira kerja tambahan sebagai item berasingan, bukan memasukkannya secara senyap.",
      },
    ],
    closing:
      "Jika anda menimbang antara bina semula dan pembaikan, hantarkan gambar bilik air dan apa-apa yang kelihatan di bilik bawah, bersama jenis hartanah dan kawasan anda. Kami akan beritahu skop mana yang disokong oleh bukti sebelum memberi sebut harga.",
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
            items: [
              "浴室面积。主卧浴室的铺砖与防水面积都比客用小卫更大，但固定的进场成本几乎相同 —— 这也是小浴室换算成每平方尺显得偏贵的原因。",
              "移动水路点位。马桶、地漏与花洒维持原位是最省钱的布局。每移动一个点位，都意味着开槽、改道与重新试压。",
              "瓷砖规格与饰面。普通瓷砖最快。大板瓷砖需要更平整的基层与更细致的铺贴；马赛克与装饰腰线会增加切割时间。",
              "瓷砖背后的实际状况。砂浆层酥烂、楼板开裂或暗管锈蚀，都只有打拆后才会发现；负责任的承包商会在那时另行报价，而不是假装原本就已包含。",
              "房产类型与出入条件。高楼层公寓需预约电梯、限制打拆时段并安排搬运；有地住宅通常可以更快、更省地完成进场准备。",
              "由您自购的洁具。许多屋主自行选购马桶与龙头，我们负责安装，这样洁具费用就完全不进承包商的利润里。",
            ],
          },
        ],
      },
      {
        heading: "您需要的是重建，还是维修？",
        blocks: [
          {
            type: "paragraph",
            text: "多数人考虑重建是因为漏水，而不是因为外观。在决定更大的工程范围之前，先如实对照以下情况。",
          },
          {
            type: "table",
            columns: ["您看到的状况", "可能的工程范围", "延伸阅读"],
            rows: [
              [
                "浴室楼下房间的天花出现湿斑",
                "先做诊断 —— 可能是管道，也可能是防水层",
                "浴室漏水指南",
              ],
              [
                "填缝发黑、粉化或脱落；玻璃胶发霉",
                "重新填缝与打胶 —— 无需重建",
                "填缝与玻璃胶保养指南",
              ],
              [
                "几块瓷砖开裂或空鼓，其余地面仍牢固",
                "瓷砖维修与更换",
                "浴室瓷砖问题指南",
              ],
              [
                "水从铺砖地面渗入楼板",
                "打拆、重做防水并重铺",
                "瓷砖渗水指南",
              ],
              [
                "布局不再合用、洁具老旧，同时还有渗水",
                "完整重建",
                "本篇指南",
              ],
            ],
          },
          {
            type: "callout",
            title: "先诊断，再动工",
            text: "浴室下方的天花水渍可能有好几种成因，其中只有一种需要掀开地面。我们的天花水渍诊断指南说明如何在花钱之前分辨它们。",
          },
        ],
      },
      {
        heading: "工期多久，以及如何安排生活",
        blocks: [
          {
            type: "paragraph",
            text: "影响工期最大的因素是防水：防水层需要养护，闭水试验需要静置，两者都不能赶工，否则等于拿整个工程去赌。如果家中只有一间浴室，请预计整个施工期间都无法使用，并在报价阶段告诉我们 —— 工序可以调整以缩短不可用的时段，但无法完全避免。",
          },
          {
            type: "list",
            items: [
              "公寓与分层地契单位通常需要先向管理处申请装修准证并缴付按金，才能开始打拆 —— 请尽早申请，审批是最常见的延误原因。",
              "在开工前选定并买好瓷砖与洁具；等待缺货瓷砖会让防水之后的所有工序停摆。",
              "在开工前以书面约定：若瓷砖背后的砂浆层或管道状况比预期更差，该如何处理与计价。",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "如果浴室以前从没漏过水，还需要做防水吗？",
        answer:
          "应在评估现有状况及建议工程后考虑适合湿区的防水系统。请与合资格专业人员讨论系统、准备和测试。",
      },
      {
        question: "可以保留现有瓷砖，只重做防水吗？",
        answer:
          "能否保留现有瓷砖取决于渗漏来源、基面和建议系统。请要求评估及书面范围；表面处理不能自动替代对根本原因的修复。",
      },
      {
        question: "移动马桶位置要额外多少钱？",
        answer:
          "取决于排污管需要延伸多远，以及在不垫高地面的前提下能否保持坡度。我们会在查看现有布局后按个案报价，因为移动 30 公分与整面墙的位移，是完全不同的两件工程。",
      },
      {
        question: "瓷砖与洁具由你们供应，还是我自己买？",
        answer:
          "请讨论由您或承包商供应瓷砖及卫浴配件，并在书面报价中确认产品、数量、人工与责任。",
      },
      {
        question: "打拆开始后报价会变吗？",
        answer:
          "有可能，前提是瓷砖背后的状况与表面所见有实质差异 —— 例如砂浆层严重劣化、楼板开裂或暗管锈蚀。我们会在继续施工前告知您，并将增加的工作列为独立项目计价，而不是悄悄并入原价。",
      },
    ],
    closing:
      "如果您正在重建与维修之间犹豫，请把浴室以及楼下可见状况的照片，连同房产类型与所在区域发给我们。我们会先根据证据告诉您应该选择哪种工程范围，再谈报价。",
  },
};
