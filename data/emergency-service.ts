/** Owner-supplied emergency terms, 2026-12-09. Ordinary business hours and
 * ordinary starting prices remain separate. Confirm location and each job. */
const emergencyInspectionFee = 150;

export const emergencyService = {
  services: ["plumbing", "electrical"] as const,
  availability: "24/7",
  inspectionFee: emergencyInspectionFee,
  currency: "MYR",
  travelIncluded: true,
  electricalPersonnel: "An appropriately qualified electrician is arranged for emergency electrical work; confirm availability for the job.",
  feeTreatment: `Included in the total if the customer proceeds with the work; otherwise RM${emergencyInspectionFee} is payable for the inspection.`,
  coverage: "Kuala Lumpur and Selangor availability is confirmed case by case.",
  responseTime: "Confirmed according to the location and situation; no fixed response time is promised.",
  charges: "Other charges depend on the job and are confirmed in the quotation.",
} as const;

export function getEmergencyServiceCopy(lang: string) {
  const fee = `RM${emergencyService.inspectionFee}`;
  if (lang === "ms") return {
    title: "Pembaikan kecemasan paip dan elektrik",
    availability: `Pembaikan kecemasan paip dan elektrik tersedia ${emergencyService.availability}. Ketersediaan di Kuala Lumpur dan Selangor disahkan mengikut kes; masa respons bergantung pada lokasi dan keadaan.`,
    fees: `Pemeriksaan kecemasan ${fee} termasuk perjalanan. Jika anda meneruskan kerja, ${fee} itu termasuk dalam jumlah keseluruhan; jika tidak, ${fee} perlu dibayar. Caj lain bergantung pada kerja dan disahkan dalam sebut harga.`,
    electrical: "Untuk kerja elektrik kecemasan, juruelektrik yang berkelayakan akan diatur; sahkan ketersediaan untuk kerja anda.",
    safety: "Jika ada bahaya segera, jauhi kawasan itu dan hubungi perkhidmatan kecemasan yang sesuai.",
  };
  if (lang === "zh") return {
    title: "紧急水管及电气维修",
    availability: `紧急水管及电气维修 ${emergencyService.availability} 提供。吉隆坡及雪兰莪的服务按个案确认；响应时间取决于地点及情况。`,
    fees: `紧急检查费 ${fee} 包含交通费。如继续进行维修，该 ${fee} 包含在总费用内；如不继续，须支付 ${fee} 检查费。其他费用取决于工作，并在报价中确认。`,
    electrical: "紧急电气工作将安排具备适当资格的电工；请确认具体工作的可安排情况。",
    safety: "如有即时危险，请远离现场并联系适当的公共紧急服务。",
  };
  return {
    title: "Emergency plumbing and electrical repairs",
    availability: `${emergencyService.availability} emergency plumbing and electrical repairs are available. Kuala Lumpur and Selangor availability is confirmed case by case; response time depends on location and circumstances.`,
    fees: `The ${fee} emergency inspection fee includes travel. If you proceed with the work, the ${fee} is included in the total; otherwise, ${fee} is payable for the inspection. Other charges depend on the job and are confirmed in the quotation.`,
    electrical: emergencyService.electricalPersonnel,
    safety: "If there is immediate danger, move away and contact the appropriate emergency services.",
  };
}
