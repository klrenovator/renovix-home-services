import { pricingEntries } from "./pricing";
import { getPricingTranslation } from "./translations";
import type { PricingEntry, ServicePricingSummary } from "./types";
import { getServiceName } from "@/data/i18n";
import { siteConfig } from "@/data/site";

export const LAST_REVIEWED = "2026-09-03";
export const PRICING_CURRENCY = "MYR";
export const PRICING_DISCLAIMER_EN =
  "Prices start from the stated amount. Final quotation depends on actual site condition, scope, materials, accessibility and installation requirements.";
export const PRICING_DISCLAIMER_MS =
  "Harga bermula dari jumlah yang dinyatakan. Sebut harga akhir bergantung pada keadaan tapak sebenar, skop kerja, bahan, akses dan keperluan pemasangan.";
export const PRICING_DISCLAIMER_ZH =
  "价格为起始价。最终报价取决于实际现场情况、工程范围、材料、可达性及安装要求。";

/** The disclaimer approved for each published language. */
export function getPricingDisclaimer(lang: string = "en"): string {
  if (lang === "ms") return PRICING_DISCLAIMER_MS;
  if (lang === "zh") return PRICING_DISCLAIMER_ZH;
  return PRICING_DISCLAIMER_EN;
}

/**
 * Merges the localized copy over an entry. Every numeric field (price, range,
 * unit, currency) is taken from the English source of truth, so a translation
 * can only ever change wording — never a price.
 */
function localizePricing(entry: PricingEntry, lang: string): PricingEntry {
  const translation = lang === "en" ? undefined : getPricingTranslation(entry.id, lang);
  // The owner confirmed starting prices, but not existing scope or inclusions.
  // Preserve the historical source while preventing unconfirmed commitments.
  const scope = lang === "ms"
    ? "Skop, bahan, tenaga kerja dan caj disahkan dalam sebut harga."
    : lang === "zh"
      ? "工作范围、材料、人工和费用以报价确认为准。"
      : "Scope, materials, labour and charges are confirmed in the quotation.";
  return {
    ...entry,
    subService: translation?.subService ?? entry.subService,
    scope,
    includes: undefined,
    excludes: undefined,
    duration: undefined,
    factors: [],
    disclaimer: getPricingDisclaimer(lang),
  };
}

export function getAllPricing(lang: string = "en"): PricingEntry[] {
  return pricingEntries.map((entry) => localizePricing(entry, lang));
}

export function getPricingForService(
  serviceSlug: string,
  lang: string = "en",
): PricingEntry[] {
  return pricingEntries
    .filter((entry) => entry.serviceSlug === serviceSlug)
    .map((entry) => localizePricing(entry, lang));
}

export function getPricingById(id: string): PricingEntry | undefined {
  const entry = pricingEntries.find((entry) => entry.id === id);
  return entry ? localizePricing(entry, "en") : undefined;
}

/**
 * Phase 46 — the same row with its wording localized for `lang`.
 *
 * Numbers, units and ranges are always the English source of truth (see
 * `localizePricing`); only `subService`, `scope`, `factors`, `duration` and
 * the disclaimer change. Use this wherever a page *renders* a row's wording
 * for a reader — `getPricingById` is for numbers-only consumers (feeds,
 * audits, price formatting). The sub-service pages used to read the raw row
 * and so printed the English scope and duration on every `/ms/` and `/zh/`
 * page even though the Malay and Chinese copy already existed.
 */
export function getLocalizedPricingById(
  id: string,
  lang: string = "en",
): PricingEntry | undefined {
  const entry = getPricingById(id);
  return entry ? localizePricing(entry, lang) : undefined;
}

export function getPricingBySubService(subServiceSlug: string): PricingEntry | undefined {
  const entry = pricingEntries.find((entry) => entry.subServiceSlug === subServiceSlug);
  return entry ? localizePricing(entry, "en") : undefined;
}

/** Keep decimal catalogue values readable without turning RM1.20 into RM1.2. */
export function formatPricingAmount(amount: number): string {
  return Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
}

const STARTING_FROM_LABELS: Record<string, string> = {
  en: "Starting from",
  ms: "Bermula dari",
  zh: "起始价",
};

function getHeadlineEntries(entries: PricingEntry[]): PricingEntry[] {
  const marked = entries.filter((entry) => entry.isHeadline);

  if (marked.length > 0) {
    return marked;
  }

  // Defensive fallback for a newly added service: never mix units when a
  // service has no explicitly marked headline row yet.
  const unitCounts = new Map<string, number>();
  for (const entry of entries) {
    unitCounts.set(entry.unit, (unitCounts.get(entry.unit) ?? 0) + 1);
  }
  const commonUnit = [...unitCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
  return commonUnit ? entries.filter((entry) => entry.unit === commonUnit) : entries;
}

export function getHeadlinePricingEntry(
  serviceSlug: string,
  lang: string = "en",
): PricingEntry | undefined {
  const entries = getPricingForService(serviceSlug, lang);
  return getHeadlineEntries(entries).sort((a, b) => a.startingPrice - b.startingPrice)[0];
}

/** A localized, row-backed headline used by pages and AI-readable summaries. */
export function getServicePricingHeadline(
  serviceSlug: string,
  lang: string = "en",
): string | undefined {
  const entry = getHeadlinePricingEntry(serviceSlug, lang);
  if (!entry) return undefined;

  const amount = `RM${formatPricingAmount(entry.startingPrice)}`;
  const unit = getPricingUnitsLabel(entry.unit, lang);

  if (lang === "zh") {
    return `${amount} ${unit} 起`;
  }

  return `${STARTING_FROM_LABELS[lang] ?? STARTING_FROM_LABELS.en} ${amount} ${unit}`;
}

export function getStartingPriceForService(serviceSlug: string): number | undefined {
  return getHeadlinePricingEntry(serviceSlug)?.startingPrice;
}

export function getServicePricingSummaries(lang: string = "en"): ServicePricingSummary[] {
  const serviceSlugs = Array.from(new Set(pricingEntries.map((e) => e.serviceSlug)));

  return serviceSlugs.map((slug) => {
    const entries = getPricingForService(slug, lang);
    const headlineEntry = getHeadlinePricingEntry(slug, lang);
    const min = headlineEntry?.startingPrice ?? entries[0]?.startingPrice ?? 0;
    const serviceName = getServiceName(slug, lang, entries[0]?.serviceName ?? slug);

    const summaries: Record<string, { headline: string; intro: string; factorsIntro: string }> = {
      plumbing: {
        headline: "Plumbing repair and installation pricing",
        intro: "Plumbing costs depend on leak type, accessibility, pipe material and whether hacking is needed. Visible repairs start lower; concealed leaks cost more due to detection and reinstatement.",
        factorsIntro: "What affects plumbing cost",
      },
      waterproofing: {
        headline: "Waterproofing pricing in KL & Selangor",
        intro: "Waterproofing price depends on area, system (cementitious, PU, torch-on), existing tile condition and access. Confirm whether tile removal, membrane, testing and reinstatement are included in the written quotation.",
        factorsIntro: "What affects waterproofing cost",
      },
      tiling: {
        headline: "Tiling installation and repair pricing",
        intro: "Tiling cost is driven by tile size, material (ceramic vs porcelain vs large-format), pattern complexity, area size and surface preparation.",
        factorsIntro: "What affects tiling cost",
      },
      painting: {
        headline: "Painting service pricing",
        intro: "Painting cost depends on wall condition, paint brand, number of colours, height/scaffolding and whether interior, exterior or full house.",
        factorsIntro: "What affects painting cost",
      },
      electrical: {
        headline: "Electrical wiring and installation pricing",
        intro: "Electrical pricing is per point for sockets and lights, per unit for fans and DB boxes, and per project for full house wiring. The work and any materials should be confirmed in the written quotation.",
        factorsIntro: "What affects electrical cost",
      },
      flooring: {
        headline: "Flooring installation pricing",
        intro: "Flooring cost depends on material (SPC, vinyl, laminate), thickness, area size, subfloor condition and pattern (herringbone costs more).",
        factorsIntro: "What affects flooring cost",
      },
      "ceiling-partition": {
        headline: "Ceiling and partition pricing",
        intro: "Ceiling cost depends on design (flat vs L-box vs island), area, height and lighting integration. Partition cost depends on type (standard, moisture-resistant, soundproof).",
        factorsIntro: "What affects ceiling & partition cost",
      },
      "welding-metal-works": {
        headline: "Welding and metal works pricing",
        intro: "Metal works pricing depends on material (mild steel, wrought iron, stainless steel), design complexity, size and finishing.",
        factorsIntro: "What affects welding cost",
      },
      "general-renovation": {
        headline: "General renovation pricing",
        intro: "Renovation cost is estimated per square foot for overall scope, or per job for kitchen, bathroom and extension. Material grade and hacking needs drive the final figure.",
        factorsIntro: "What affects renovation cost",
      },
      handyman: {
        headline: "Handyman service pricing",
        intro: "Handyman starting prices may be hourly or per job. Confirm the work and any call-out charges in the written quotation.",
        factorsIntro: "What affects handyman cost",
      },
    };

    const fallback = {
      headline: `${serviceName} pricing`,
      intro: `Indicative starting prices for ${serviceName.toLowerCase()} services in Kuala Lumpur & Selangor.`,
      factorsIntro: "What affects cost",
    };

    const info = summaries[slug] ?? fallback;

    // Generic factors aggregated from entries
    const allFactors = Array.from(new Set(entries.flatMap((e) => e.factors))).slice(0, 8);

    return {
      serviceSlug: slug,
      serviceName,
      headline: info.headline,
      intro: info.intro,
      startingFrom: min,
      startingFromLabel:
        getServicePricingHeadline(slug, lang) ??
        `${STARTING_FROM_LABELS[lang] ?? STARTING_FROM_LABELS.en} RM${formatPricingAmount(min)} per job`,
      unit: headlineEntry?.unit ?? entries[0]?.unit ?? "per_job",
      disclaimer: getPricingDisclaimer(lang),
      factorsIntro: info.factorsIntro,
      factors: allFactors.map((f) => ({ title: f, description: "" })),
      lastReviewed: LAST_REVIEWED,
    };
  });
}

// AI-readable export
export function getAiReadablePricing() {
  return {
    company: siteConfig.name,
    currency: PRICING_CURRENCY,
    lastReviewed: LAST_REVIEWED,
    disclaimer: PRICING_DISCLAIMER_EN,
    market: "Kuala Lumpur, Selangor, Klang Valley, Malaysia",
    services: getAllPricing("en").map((entry) => ({
      id: entry.id,
      service: entry.serviceSlug,
      serviceName: entry.serviceName,
      subService: entry.subService,
      subServiceSlug: entry.subServiceSlug,
      problemSlug: entry.problemSlug,
      unit: entry.unit,
      startingPrice: entry.startingPrice,
      priceRange: entry.priceRange,
      currency: entry.currency,
      pricingType: entry.pricingType,
      isHeadline: entry.isHeadline,
      scope: entry.scope,
      includes: entry.includes,
      excludes: entry.excludes,
      factors: entry.factors,
      materials: entry.materials,
      disclaimer: entry.disclaimer,
      duration: entry.duration,
      lastReviewed: entry.lastReviewed,
      intentModifiers: entry.intentModifiers,
    })),
    summary: getServicePricingSummaries("en").map((s) => ({
      service: s.serviceSlug,
      serviceName: s.serviceName,
      startingFrom: s.startingFrom,
      unit: s.unit,
      headline: s.headline,
      disclaimer: s.disclaimer,
      lastReviewed: s.lastReviewed,
    })),
  };
}

// For sitemap / SEO
export function getPricingUnitsLabel(unit: string, lang: string = "en"): string {
  const labels: Record<string, Record<string, string>> = {
    en: {
      per_sqft: "per sqft",
      per_pfr: "per foot run",
      per_job: "per job",
      per_point: "per point",
      per_injection: "per injection point",
      per_unit: "per unit",
      per_hour: "per hour",
      per_bathroom: "per bathroom",
      per_area: "per area",
      per_meter: "per meter",
      per_day: "per day",
    },
    ms: {
      per_sqft: "per kaki persegi",
      per_pfr: "per kaki panjang",
      per_job: "per kerja",
      per_point: "per titik",
      per_injection: "per titik suntikan",
      per_unit: "per unit",
      per_hour: "per jam",
      per_bathroom: "per bilik air",
      per_area: "per kawasan",
      per_meter: "per meter",
      per_day: "per hari",
    },
    zh: {
      per_sqft: "每平方英尺",
      per_pfr: "每英尺",
      per_job: "每项工程",
      per_point: "每点位",
      per_injection: "每个注浆点",
      per_unit: "每单位",
      per_hour: "每小时",
      per_bathroom: "每间浴室",
      per_area: "每区域",
      per_meter: "每米",
      per_day: "每天",
    },
  };

  const l = lang === "ms" || lang === "zh" ? lang : "en";
  return labels[l][unit] ?? labels.en[unit] ?? unit;
}
