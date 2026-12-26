/** Historical scope lists are discussion prompts, not approved package terms. */
export function getScopeDiscussionCopy(lang: string) {
  if (lang === "ms") return {
    eyebrow: "Skop kerja",
    first: "Kerja yang boleh dibincangkan",
    second: "Kerja lain untuk dibincangkan",
    note: "Senarai ini ialah perkara untuk dibincangkan, bukan jaminan ia termasuk atau dikecualikan. Sahkan skop, bahan, tenaga kerja dan caj dalam sebut harga bertulis.",
  };
  if (lang === "zh") return {
    eyebrow: "施工范围",
    first: "可讨论的工作",
    second: "其他需讨论的工作",
    note: "以下内容仅供讨论，并不保证包含或排除。请在书面报价中确认工作范围、材料、人工及费用。",
  };
  return {
    eyebrow: "Scope of work",
    first: "Work to discuss",
    second: "Other work to discuss",
    note: "These lists are discussion points, not a guarantee that items are included or excluded. Confirm the scope, materials, labour and charges in the written quotation.",
  };
}
