import type { ArticleDefinition } from "../types";
import { getEmergencyServiceCopy } from "@/data/emergency-service";

export const coordinatingEmergencyPlumbingVisit: ArticleDefinition = {
  slug: "coordinating-emergency-plumbing-visit",
  category: "planning",
  intents: [
    "preparation",
    "decision-guide"
  ],
  published: "2026-12-09",
  relatedServices: [
    "plumbing"
  ],
  relatedSubServices: [],
  relatedProblems: [],
  relatedLocations: [],
  relatedProjects: [],
  pricingIds: [],
  en: {
    title: "Coordinating an Emergency Plumbing Visit | Renovix",
    metaDescription: "Describe the problem, location and immediate hazards from a safe place. Confirm availability, inspection terms and any further work after assessment.",
    h1: "Coordinating an Emergency Plumbing Visit",
    excerpt: "Describe the problem, location and immediate hazards from a safe place. Confirm availability, inspection terms and any further work after assessment.",
    question: "What information should I share when requesting emergency plumbing help?",
    answer: "Describe the problem, location and immediate hazards from a safe place. Confirm availability, inspection terms and any further work after assessment.",
    keyPoints: [
      "Move away from electrical or other immediate danger.",
      "Describe the water problem and access constraints.",
      "Confirm the emergency inspection terms."
    ],
    sections: [
      {
        heading: "Put safety first",
        blocks: [
          {
            type: "paragraph",
            text: "If water is near electrical equipment, avoid contact and move away. Do not touch wet switches or electrical fittings, force a valve, dismantle pipework or enter an unsafe area. Seek appropriate emergency assistance when there is immediate danger."
          },
          {
            type: "paragraph",
            text: "From a safe location, describe whether water is spreading, which rooms are affected and whether anyone has urgent access needs. Photos can help if taking them does not put anyone at risk."
          }
        ]
      },
      {
        heading: "Explain access and timing",
        blocks: [
          {
            type: "paragraph",
            text: "Share the property type and location, contact details, building access arrangements and any management restrictions with the service team. Availability in KL and Selangor is assessed case by case, and response time depends on location and circumstances."
          },
          {
            type: "paragraph",
            text: `${getEmergencyServiceCopy("en").availability} ${getEmergencyServiceCopy("en").fees}`
          }
        ]
      },
      {
        heading: "Agree next steps after inspection",
        blocks: [
          {
            type: "paragraph",
            text: "Ask the attending personnel to explain the suspected issue, what needs further investigation and which work is proposed. The inspection alone does not establish the final repair price."
          },
          {
            type: "paragraph",
            text: "Confirm additional work, charges and timing before proceeding. Ask what was checked, any temporary limitations and how to report continuing problems; retain the written quotation or receipt."
          }
        ]
      }
    ],
    faqs: [
      {
        question: "Is the emergency inspection free if no work proceeds?",
        answer: "No. The inspection fee is payable if the customer does not proceed; confirm the current amount when booking."
      },
      {
        question: "Does emergency availability guarantee a fixed arrival time?",
        answer: "No. Availability is case by case and response depends on location and circumstances."
      }
    ],
    closing: "A clear description and agreed terms help the team assess the situation safely."
  },
  ms: {
    title: "Menyelaras Lawatan Paip Kecemasan | Renovix",
    metaDescription: "Terangkan masalah, lokasi dan bahaya segera dari tempat selamat. Sahkan ketersediaan, terma pemeriksaan dan kerja lanjut selepas penilaian.",
    h1: "Menyelaras Lawatan Paip Kecemasan",
    excerpt: "Terangkan masalah, lokasi dan bahaya segera dari tempat selamat. Sahkan ketersediaan, terma pemeriksaan dan kerja lanjut selepas penilaian.",
    question: "Maklumat apa perlu dikongsi apabila meminta bantuan paip kecemasan?",
    answer: "Terangkan masalah, lokasi dan bahaya segera dari tempat selamat. Sahkan ketersediaan, terma pemeriksaan dan kerja lanjut selepas penilaian.",
    keyPoints: [
      "Jauhi bahaya elektrik atau bahaya segera lain.",
      "Terangkan masalah air dan kekangan akses.",
      "Sahkan terma pemeriksaan kecemasan."
    ],
    sections: [
      {
        heading: "Utamakan keselamatan",
        blocks: [
          {
            type: "paragraph",
            text: "Jika air dekat peralatan elektrik, elakkan sentuhan dan jauhi kawasan. Jangan sentuh suis atau kelengkapan elektrik basah, paksa injap, buka paip atau masuk kawasan tidak selamat. Dapatkan bantuan kecemasan sesuai apabila ada bahaya segera."
          },
          {
            type: "paragraph",
            text: "Dari tempat selamat, terangkan sama ada air merebak, bilik terjejas dan sama ada sesiapa memerlukan akses segera. Foto membantu jika boleh diambil tanpa membahayakan diri."
          }
        ]
      },
      {
        heading: "Terangkan akses dan masa",
        blocks: [
          {
            type: "paragraph",
            text: "Kongsi jenis dan lokasi hartanah, butiran hubungan, aturan akses bangunan dan sekatan pengurusan dengan pasukan perkhidmatan. Ketersediaan di KL dan Selangor dinilai mengikut kes, dan masa respons bergantung pada lokasi serta keadaan."
          },
          {
            type: "paragraph",
            text: `${getEmergencyServiceCopy("ms").availability} ${getEmergencyServiceCopy("ms").fees}`
          }
        ]
      },
      {
        heading: "Persetujui langkah selepas pemeriksaan",
        blocks: [
          {
            type: "paragraph",
            text: "Minta petugas menerangkan masalah yang disyaki, perkara yang memerlukan siasatan lanjut dan kerja yang dicadangkan. Pemeriksaan sahaja tidak menentukan harga pembaikan akhir."
          },
          {
            type: "paragraph",
            text: "Sahkan kerja tambahan, caj dan masa sebelum meneruskan. Tanya apa yang diperiksa, sebarang had sementara dan cara melaporkan masalah berterusan; simpan sebut harga atau resit bertulis."
          }
        ]
      }
    ],
    faqs: [
      {
        question: "Adakah pemeriksaan kecemasan percuma jika kerja tidak diteruskan?",
        answer: "Tidak. Caj pemeriksaan perlu dibayar jika pelanggan tidak meneruskan; sahkan jumlah semasa tempahan."
      },
      {
        question: "Adakah ketersediaan kecemasan menjamin masa ketibaan tetap?",
        answer: "Tidak. Ketersediaan mengikut kes dan respons bergantung pada lokasi serta keadaan."
      }
    ],
    closing: "Penerangan jelas dan terma dipersetujui membantu pasukan menilai keadaan dengan selamat."
  },
  zh: {
    title: "协调紧急水管上门 | Renovix",
    metaDescription: "在安全位置说明问题、地点和即时危险，并在评估后确认可用性、检查条款及后续工作。",
    h1: "协调紧急水管上门",
    excerpt: "在安全位置说明问题、地点和即时危险，并在评估后确认可用性、检查条款及后续工作。",
    question: "请求紧急水管协助时应提供什么信息？",
    answer: "在安全位置说明问题、地点和即时危险，并在评估后确认可用性、检查条款及后续工作。",
    keyPoints: [
      "远离电气或其他即时危险。",
      "说明漏水情况及进出限制。",
      "确认紧急检查条款。"
    ],
    sections: [
      {
        heading: "安全第一",
        blocks: [
          {
            type: "paragraph",
            text: "如果水靠近电气设备，应避免接触并远离。不要触碰潮湿开关或电气配件、强行转动阀门、拆卸管道或进入不安全区域。存在即时危险时应寻求适当紧急帮助。"
          },
          {
            type: "paragraph",
            text: "在安全位置说明水是否扩散、哪些房间受影响，以及是否有人需要紧急通行。如果拍照不会带来危险，照片可帮助说明情况。"
          }
        ]
      },
      {
        heading: "说明进出和时间",
        blocks: [
          {
            type: "paragraph",
            text: "向服务团队提供物业类型和地点、联系方式、建筑进出安排及物业限制。吉隆坡和雪兰莪的服务可用性逐案评估，响应时间取决于地点和情况。"
          },
          {
            type: "paragraph",
            text: `${getEmergencyServiceCopy("zh").availability} ${getEmergencyServiceCopy("zh").fees}`
          }
        ]
      },
      {
        heading: "检查后商定后续",
        blocks: [
          {
            type: "paragraph",
            text: "请上门人员说明疑似问题、需要进一步调查的事项及拟议工作。仅凭检查不能确定最终维修价格。"
          },
          {
            type: "paragraph",
            text: "继续前确认额外工作、收费及时间。询问检查了什么、是否有临时限制以及问题持续时如何反馈，并保留书面报价或收据。"
          }
        ]
      }
    ],
    faqs: [
      {
        question: "不继续施工时紧急检查免费吗？",
        answer: "不免费。客户不继续施工时须支付检查费；预约时确认当时金额。"
      },
      {
        question: "全天候服务保证固定到达时间吗？",
        answer: "不保证。服务可用性逐案评估，响应取决于地点及情况。"
      }
    ],
    closing: "清晰描述情况并确认条款有助于团队安全评估。"
  }
};
