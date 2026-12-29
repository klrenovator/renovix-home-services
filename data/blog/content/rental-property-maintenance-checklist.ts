import type { ArticleDefinition } from "../types";

/** Owner-directed rental property maintenance guide. */
export const rentalPropertyMaintenanceChecklist: ArticleDefinition = {
  slug: "rental-property-maintenance-checklist",
  category: "maintenance",
  intents: [
    "maintenance",
    "preparation",
    "when-to-call"
  ],
  published: "2026-12-09",
  relatedServices: [
    "handyman",
    "plumbing"
  ],
  relatedSubServices: [
    "minor-repairs",
    "door-repair"
  ],
  relatedProblems: [
    "minor-home-repairs",
    "water-stains"
  ],
  relatedLocations: [],
  relatedProjects: [],
  pricingIds: [],
  en: {
    title: "Renovix Home Services | Rental Property Maintenance Checklist",
    metaDescription: "A rental-property maintenance checklist for KL and Selangor: handover, reported faults, safe access and quotation considerations.",
    h1: "Rental Property Maintenance: Inspection and Handover Checklist",
    excerpt: "Plan a safe inspection, record reported issues and discuss maintenance before, during and between tenancies.",
    question: "What should a rental-property maintenance checklist cover?",
    answer: "Record visible condition and reported faults, agree safe access and seek appropriate help for hazards. Review tenancy terms and building rules, and confirm repair scope and charges in writing.",
    keyPoints: [
      "Record visible condition and reported faults without disturbing unsafe materials.",
      "Agree access and protect personal information when sharing photographs.",
      "Electrical faults need appropriately qualified assessment; do not open fittings.",
      "Keep people away from immediate danger and seek appropriate help.",
      "Repair responsibility and quotation scope depend on the actual circumstances."
    ],
    closing: "List the issues and discuss access, scope and any charges before agreeing to work.",
    sections: [
      {
        heading: "What should a rental-property inspection cover?",
        blocks: [
          {
            type: "paragraph",
            text: "Start with a walk-through that records the condition of fixtures, visible surfaces and any reported faults. A short, dated checklist and photographs can help the owner and occupant discuss what needs attention. Follow the tenancy agreement, building rules, privacy requirements and applicable law when arranging access, recording information or allocating responsibilities."
          }
        ]
      },
      {
        heading: "Before a tenant moves in",
        blocks: [
          {
            type: "table",
            columns: [
              "Area",
              "What to record or discuss"
            ],
            rows: [
              [
                "Doors and windows",
                "Visible damage, alignment and whether locks and handles operate as expected."
              ],
              [
                "Bathroom and kitchen",
                "Dripping taps, visible leaks, drainage problems, loose fittings and damaged grout."
              ],
              [
                "Walls and ceilings",
                "Cracks, moisture marks, peeling paint or signs of mould; identify the source before covering stains."
              ],
              [
                "Flooring",
                "Loose tiles, lifting planks, damage or uneven areas that may create a trip hazard."
              ],
              [
                "Electrical",
                "Visible damage or reported faults. Do not open electrical fittings; arrange qualified assessment when needed."
              ],
              [
                "Fixtures",
                "Condition of installed shelves, blinds or other items included in the tenancy."
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Do not record photographs of personal documents or belongings unnecessarily. Obtain appropriate permission before sharing photographs with a contractor."
          }
        ]
      },
      {
        heading: "During the tenancy",
        blocks: [
          {
            type: "paragraph",
            text: "Give tenants a clear way to report faults and ask them to describe when the problem appeared, whether it is changing and which room is affected. Agree an access appointment and check the applicable notice requirements rather than assuming immediate entry is permitted. Keep a written record of the reported issue, agreed scope, quotation and completed work."
          },
          {
            type: "paragraph",
            text: "Treat an unsafe electrical fault, severe active leak, unstable ceiling or other immediate danger as a safety concern. Keep people away from the affected area and seek appropriate professional or emergency assistance when necessary. Contractor availability and response time depend on the circumstances."
          }
        ]
      },
      {
        heading: "Between tenancies",
        blocks: [
          {
            type: "paragraph",
            text: "Review reported faults alongside the original condition record. Separate routine cleaning and cosmetic work from issues needing diagnosis, such as repeated damp patches or a sagging door frame. Where several small jobs are suitable for one visit, list them individually so the contractor can confirm capability, parts, access and the expected scope before quoting."
          }
        ]
      },
      {
        heading: "What information helps a contractor quote?",
        blocks: [
          {
            type: "paragraph",
            text: "Share the general location, property type, access restrictions, a description of each task, approximate measurements where useful and permission-cleared photographs. Clarify who provides fittings, whether removal and disposal are included, and how any additional work will be approved. Final pricing depends on the job and site conditions."
          }
        ]
      }
    ],
    faqs: [
      {
        question: "Can every repair be handled in one visit?",
        answer: "Not necessarily. The answer depends on the work, required parts, safety and the availability of appropriately qualified trades."
      },
      {
        question: "Should a water stain simply be painted over?",
        answer: "First investigate whether the moisture source is still active; cosmetic work alone may not address it."
      },
      {
        question: "Who is responsible for a repair?",
        answer: "Responsibilities depend on the tenancy terms and applicable requirements. Seek suitable advice if the position is unclear."
      }
    ]
  },
  ms: {
    title: "Renovix Home Services | Senarai Semak Penyelenggaraan Rumah Sewa",
    metaDescription: "Senarai semak penyelenggaraan rumah sewa di KL dan Selangor: penyerahan, kerosakan, akses selamat dan sebut harga.",
    h1: "Penyelenggaraan Rumah Sewa: Senarai Semak Pemeriksaan dan Penyerahan",
    excerpt: "Rancang pemeriksaan selamat, catat masalah dan bincangkan penyelenggaraan sebelum, semasa dan antara penyewaan.",
    question: "Apa yang patut ada dalam senarai semak rumah sewa?",
    answer: "Catat keadaan yang kelihatan dan masalah dilaporkan, persetujui akses selamat dan dapatkan bantuan sesuai bagi bahaya. Semak perjanjian sewa dan peraturan bangunan serta sahkan skop dan caj secara bertulis.",
    keyPoints: [
      "Catat keadaan yang kelihatan tanpa mengganggu bahan tidak selamat.",
      "Persetujui akses dan lindungi maklumat peribadi apabila berkongsi gambar.",
      "Kerosakan elektrik memerlukan penilaian berkelayakan; jangan buka kelengkapan.",
      "Jauhkan orang daripada bahaya segera dan dapatkan bantuan sesuai.",
      "Tanggungjawab pembaikan dan skop sebut harga bergantung pada keadaan sebenar."
    ],
    closing: "Senaraikan masalah dan bincangkan akses, skop serta caj sebelum bersetuju dengan kerja.",
    sections: [
      {
        heading: "Apa yang patut diperiksa?",
        blocks: [
          {
            type: "paragraph",
            text: "Mulakan dengan pemeriksaan keadaan kelengkapan, permukaan yang kelihatan dan masalah yang dilaporkan. Senarai bertarikh dan gambar boleh membantu pemilik dan penghuni berbincang. Patuhi perjanjian sewa, peraturan bangunan, privasi dan undang-undang yang berkenaan apabila mengatur akses, merekod maklumat atau menentukan tanggungjawab."
          }
        ]
      },
      {
        heading: "Sebelum penyewa masuk",
        blocks: [
          {
            type: "table",
            columns: [
              "Kawasan",
              "Catat atau bincangkan"
            ],
            rows: [
              [
                "Pintu dan tingkap",
                "Kerosakan yang kelihatan, jajaran dan fungsi kunci serta pemegang."
              ],
              [
                "Bilik air dan dapur",
                "Paip menitis, kebocoran yang kelihatan, saliran, kelengkapan longgar dan grout rosak."
              ],
              [
                "Dinding dan siling",
                "Retak, kesan lembap, cat mengelupas atau tanda kulat; siasat punca sebelum menutup kesan."
              ],
              [
                "Lantai",
                "Jubin longgar, papan terangkat, kerosakan atau permukaan tidak rata yang boleh menyebabkan tersandung."
              ],
              [
                "Elektrik",
                "Kerosakan yang kelihatan atau kerosakan yang dilaporkan. Jangan buka kelengkapan elektrik; aturkan penilaian oleh pihak berkelayakan jika diperlukan."
              ],
              [
                "Kelengkapan",
                "Keadaan rak, bidai atau barang lain yang termasuk dalam sewaan."
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Jangan rakam dokumen atau barang peribadi tanpa keperluan. Dapatkan kebenaran yang sesuai sebelum berkongsi gambar dengan kontraktor."
          }
        ]
      },
      {
        heading: "Semasa penyewaan",
        blocks: [
          {
            type: "paragraph",
            text: "Sediakan cara yang jelas untuk penyewa melaporkan kerosakan. Minta penerangan bila masalah bermula, sama ada ia berubah dan bilik yang terjejas. Persetujui temu janji akses dan semak keperluan notis yang berkenaan; jangan anggap kemasukan serta-merta dibenarkan. Simpan rekod masalah, skop, sebut harga dan kerja siap."
          },
          {
            type: "paragraph",
            text: "Kerosakan elektrik yang tidak selamat, kebocoran aktif yang serius, siling tidak stabil atau bahaya segera lain memerlukan perhatian keselamatan. Jauhkan orang daripada kawasan terjejas dan dapatkan bantuan profesional atau kecemasan yang sesuai apabila perlu. Ketersediaan dan masa respons kontraktor bergantung pada keadaan."
          }
        ]
      },
      {
        heading: "Antara penyewaan",
        blocks: [
          {
            type: "paragraph",
            text: "Bandingkan masalah yang dilaporkan dengan rekod keadaan asal. Asingkan pembersihan dan kerja kosmetik daripada isu yang perlu disiasat, seperti kesan lembap berulang atau rangka pintu melendut. Jika beberapa kerja kecil sesuai digabungkan, senaraikan setiap satu supaya kontraktor boleh mengesahkan keupayaan, alat ganti, akses dan skop sebelum memberi sebut harga."
          }
        ]
      },
      {
        heading: "Maklumat untuk sebut harga",
        blocks: [
          {
            type: "paragraph",
            text: "Kongsi lokasi umum, jenis hartanah, sekatan akses, penerangan setiap kerja, ukuran anggaran jika berguna dan gambar yang mendapat kebenaran. Sahkan pembekal kelengkapan, sama ada pembuangan termasuk dan cara kerja tambahan diluluskan. Harga akhir bergantung pada kerja dan keadaan tapak."
          }
        ]
      }
    ],
    faqs: [
      {
        question: "Bolehkah semua pembaikan dibuat dalam satu lawatan?",
        answer: "Tidak semestinya. Ia bergantung pada kerja, alat ganti, keselamatan dan ketersediaan pekerja berkelayakan."
      },
      {
        question: "Bolehkah kesan air terus dicat?",
        answer: "Siasat dahulu sama ada punca lembapan masih aktif; kerja kosmetik sahaja mungkin tidak menyelesaikannya."
      },
      {
        question: "Siapa bertanggungjawab membayar pembaikan?",
        answer: "Ia bergantung pada perjanjian sewa dan keperluan yang berkenaan. Dapatkan nasihat sesuai jika tidak jelas."
      }
    ]
  },
  zh: {
    title: "Renovix Home Services | 出租物业维护清单",
    metaDescription: "吉隆坡与雪兰莪出租物业维护清单：交接、故障报告、安全出入及报价注意事项。",
    h1: "出租物业维护：检查与交接清单",
    excerpt: "规划安全检查、记录问题，并在租赁前、期间及租约交替时讨论维护。",
    question: "出租物业维护清单应包括什么？",
    answer: "记录可见状况及已报告故障，约定安全进入，并在遇到危险时寻求适当帮助。查看租约和楼宇规定，并书面确认维修范围与费用。",
    keyPoints: [
      "记录可见状况，不要触碰不安全材料。",
      "约定进入安排，并在分享照片时保护个人资料。",
      "电气故障须由合资格人员评估；不要打开设施。",
      "让人远离即时危险并寻求适当帮助。",
      "维修责任和报价范围取决于实际情况。"
    ],
    closing: "同意施工前，请列出问题并讨论出入、范围及费用。",
    sections: [
      {
        heading: "出租物业应检查什么？",
        blocks: [
          {
            type: "paragraph",
            text: "先记录设施、可见表面及已报告问题的状况。有日期的清单和照片有助于业主与住户讨论需要处理的事项。安排进入、记录资料或划分责任时，应遵守租约、楼宇规定、隐私要求及适用法律。"
          }
        ]
      },
      {
        heading: "租客入住前",
        blocks: [
          {
            type: "table",
            columns: [
              "区域",
              "记录或讨论的事项"
            ],
            rows: [
              [
                "门窗",
                "可见损坏、位置，以及门锁和把手是否正常使用。"
              ],
              [
                "浴室与厨房",
                "水龙头滴水、可见漏水、排水问题、松动设施及损坏填缝。"
              ],
              [
                "墙面与天花",
                "裂缝、潮湿痕迹、油漆脱落或霉菌迹象；遮盖污渍前先调查来源。"
              ],
              [
                "地板",
                "松动瓷砖、翘起地板、损坏或可能令人绊倒的不平整区域。"
              ],
              [
                "电气",
                "可见损坏或已报告的故障。不要打开电气设施；需要时安排合资格人员评估。"
              ],
              [
                "设施",
                "租约包含的层架、窗帘或其他物品的状况。"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "不要不必要地拍摄私人文件或物品。向承包商分享照片前，请取得适当许可。"
          }
        ]
      },
      {
        heading: "租赁期间",
        blocks: [
          {
            type: "paragraph",
            text: "为租客提供清楚的故障报告方式，请他们说明问题何时出现、是否变化及受影响房间。约定进入时间并确认适用的通知要求，不要假定可以立即进入。保留报告问题、约定范围、报价及已完成工作的记录。"
          },
          {
            type: "paragraph",
            text: "不安全的电气故障、严重持续漏水、不稳定天花或其他即时危险应作为安全问题处理。让人远离受影响区域，并在需要时寻求适当专业或紧急帮助。承包商的可安排情况及响应时间取决于具体情况。"
          }
        ]
      },
      {
        heading: "租约交替期间",
        blocks: [
          {
            type: "paragraph",
            text: "将已报告问题与原始状况记录比较。把一般清洁和外观工作，与反复潮湿或下垂门框等需要调查的问题分开。若多项小工作适合一起安排，请逐项列出，让承包商在报价前确认能力、配件、出入和范围。"
          }
        ]
      },
      {
        heading: "报价需要什么资料？",
        blocks: [
          {
            type: "paragraph",
            text: "提供大致位置、物业类型、出入限制、每项工作的说明、适用时的大致尺寸，以及已获许可的照片。确认设施由谁提供、是否包含拆除与废料处理，以及额外工作如何批准。最终价格取决于工作及现场情况。"
          }
        ]
      }
    ],
    faqs: [
      {
        question: "所有维修都能一次完成吗？",
        answer: "不一定，取决于工作、配件、安全及合资格工种的可安排情况。"
      },
      {
        question: "水渍可以直接上漆吗？",
        answer: "应先调查潮湿来源是否仍然存在；仅做表面处理可能无法解决原因。"
      },
      {
        question: "谁负责支付维修费用？",
        answer: "取决于租约条款及适用要求。如果不清楚，请寻求适当意见。"
      }
    ]
  }
};
