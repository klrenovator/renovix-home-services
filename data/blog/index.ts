import type { LanguageCode } from "@/data/languages";
import { getLanguageCode } from "@/data/languages";
// Type-only: a region hub is passed in by the caller, so this module never
// imports the area registry at runtime (no cycle with `data/area-content`).
import type { AreaRegion } from "@/data/area-content/types";
import type {
  ArticleCategoryId,
  ArticleDefinition,
  ArticleIntent,
  ArticleText,
} from "./types";
import { bathroomRebuildCostGuide } from "./content/bathroom-rebuild-cost-guide";
import { housePaintingCostByPropertyType } from "./content/house-painting-cost-by-property-type";
import { ceilingStainVsActiveLeak } from "./content/ceiling-stain-vs-active-leak";
import { spcVinylLaminateTileComparison } from "./content/spc-vinyl-laminate-tile-comparison";
import { condoRenovationApprovalChecklist } from "./content/condo-renovation-approval-checklist";
import { waterproofingSystemsCompared } from "./content/waterproofing-systems-compared";
import { regroutSiliconeMaintenance } from "./content/regrout-silicone-maintenance";
import { oldHouseWiringWarningSigns } from "./content/old-house-wiring-warning-signs";
import { metalGrilleGateBuyingGuide } from "./content/metal-grille-gate-buying-guide";
import { flooringSubfloorPreparation } from "./content/flooring-subfloor-preparation";
import { plumbingWaterPressureDiagnosis } from "./content/plumbing-water-pressure-diagnosis";
import { ceilingPartitionMaterialChoice } from "./content/ceiling-partition-material-choice";
import { rentalPropertyMaintenanceChecklist } from "./content/rental-property-maintenance-checklist";
import { ceramicPorcelainTileComparison } from "./content/ceramic-vs-porcelain-tiles";
import { epoxyCementGroutComparison } from "./content/epoxy-vs-cement-grout";
import { houseRenovationCostPlanning } from "./content/house-renovation-cost-planning";
import { balconyLeakAssessmentBeforeRefinishing } from "./content/balcony-leak-assessment-before-refinishing";
import { condoBathroomRenovationPlanning } from "./content/condo-bathroom-renovation-planning";
import { occupiedOfficeMaintenancePlanning } from "./content/occupied-office-maintenance-planning";
import { renovationHandoverChecklist } from "./content/renovation-handover-checklist";
import { prepareOccupiedHomeForPainting } from "./content/prepare-occupied-home-for-painting";
import { prepareForPlumbingVisit } from "./content/prepare-for-plumbing-visit";
import { tileLayoutPlanning } from "./content/tile-layout-planning";
import { renovationScopeChangeChecklist } from "./content/renovation-scope-change-checklist";
import { planningSocketAndLightingChanges } from "./content/planning-socket-and-lighting-changes";
import { rainySeasonHomeChecklist } from "./content/rainy-season-home-checklist";
import { livingThroughHomeRenovation } from "./content/living-through-home-renovation";
import { coordinateApartmentWaterLeak } from "./content/coordinate-apartment-water-leak";
import { waterHeaterInstallationPlanning } from "./content/water-heater-installation-planning";
import { flooringInstallationDayPlanning } from "./content/flooring-installation-day-planning";
import { gateRepairOrReplacement } from "./content/gate-repair-or-replacement";
import { officePartitionPlanning } from "./content/office-partition-planning";
import { selectingBathroomFloorTiles } from "./content/selecting-bathroom-floor-tiles";
import { ownerSuppliedRenovationMaterials } from "./content/owner-supplied-renovation-materials";
import { waterproofingAssessmentQuotation } from "./content/waterproofing-assessment-quotation";
import { doorRepairOrReplacement } from "./content/door-repair-or-replacement";
import { interiorPaintFinishChoice } from "./content/interior-paint-finish-choice";
import { planningAccessibleBathroomRenovation } from "./content/planning-accessible-bathroom-renovation";
import { kitchenBacksplashPlanning } from "./content/kitchen-backsplash-planning";
import { prioritisingHomeRepairs } from "./content/prioritising-home-repairs";
import { choosingInteriorPaintColours } from "./content/choosing-interior-paint-colours";
import { planningFloorSkirting } from "./content/planning-floor-skirting";
import { planningCeilingAccessPanels } from "./content/planning-ceiling-access-panels";
import { planningReplacementWaterTaps } from "./content/planning-replacement-water-taps";
import { comparingRenovationQuotes } from "./content/comparing-renovation-quotes";
import { flooringTransitionPlanning } from "./content/flooring-transition-planning";
import { planningMetalGateRepainting } from "./content/planning-metal-gate-repainting";
import { planningBathroomSinkReplacement } from "./content/planning-bathroom-sink-replacement";
import { renovationDustContainmentPlanning } from "./content/renovation-dust-containment-planning";
import { bathroomFloorDrainageAssessment } from "./content/bathroom-floor-drainage-assessment";
import { exteriorPaintPeelingAssessment } from "./content/exterior-paint-peeling-assessment";
import { planningKitchenSinkPlumbing } from "./content/planning-kitchen-sink-plumbing";
import { planningCeilingFanReplacement } from "./content/planning-ceiling-fan-replacement";
import { toiletCisternLeakAssessment } from "./content/toilet-cistern-leak-assessment";
import { planningBathroomExhaustFan } from "./content/planning-bathroom-exhaust-fan";
import { metalGrilleMaintenanceInspection } from "./content/metal-grille-maintenance-inspection";
import { planningSoundPrivacyPartitions } from "./content/planning-sound-privacy-partitions";
import { planningPaintTouchUp } from "./content/planning-paint-touch-up";
import { planningRenovationPaymentMilestones } from "./content/planning-renovation-payment-milestones";
import { planningWallMountedStorage } from "./content/planning-wall-mounted-storage";
import { windowCondensationOrWaterLeak } from "./content/window-condensation-or-water-leak";
import { waterproofingHandoverAndCare } from "./content/waterproofing-handover-and-care";
import { choosingFlooringForHomesWithPets } from "./content/choosing-flooring-for-homes-with-pets";
import { coordinatingEmergencyPlumbingVisit } from "./content/coordinating-emergency-plumbing-visit";
import { planningRenovationWasteRemoval } from "./content/planning-renovation-waste-removal";
import { planningBuildingWaterShutoff } from "./content/planning-building-water-shutoff";
import { planningTiledStairFinishes } from "./content/planning-tiled-stair-finishes";
import { planningPowerInterruptionForElectricalWork } from "./content/planning-power-interruption-for-electrical-work";
import { matchingReplacementFloorTiles } from "./content/matching-replacement-floor-tiles";
import { planningOutdoorPowerPoint } from "./content/planning-outdoor-power-point";
import { planningPartitionRemoval } from "./content/planning-partition-removal";
import { renovationPlanningForPetOwners } from "./content/renovation-planning-for-pet-owners";
import { planningLightFixtureReplacement } from "./content/planning-light-fixture-replacement";
import { choosingOutdoorFloorTiles } from "./content/choosing-outdoor-floor-tiles";
import { coordinatingRepairsWithTenants } from "./content/coordinating-repairs-with-tenants";
import { planningMaintenanceForVacantHome } from "./content/planning-maintenance-for-vacant-home";
import { planningRenovationNoise } from "./content/planning-renovation-noise";
import { planningShowerFittingReplacement } from "./content/planning-shower-fitting-replacement";
import { balconyRailingConditionAssessment } from "./content/balcony-railing-condition-assessment";
import { organisingRenovationRecords } from "./content/organising-renovation-records";
import { planningOldTileRemoval } from "./content/planning-old-tile-removal";
import { planningBathroomShowerScreen } from "./content/planning-bathroom-shower-screen";
import { choosingPaintForHumidRooms } from "./content/choosing-paint-for-humid-rooms";
import { restoringRoomsAfterWaterLeak } from "./content/restoring-rooms-after-water-leak";
import { planningPreRenovationConditionSurvey } from "./content/planning-pre-renovation-condition-survey";
import { planningCurtainAndBlindTracks } from "./content/planning-curtain-and-blind-tracks";
import { planningKitchenWorktopReplacement } from "./content/planning-kitchen-worktop-replacement";
import { planningFloorLevelDifferences } from "./content/planning-floor-level-differences";
import { planningWindowLatchAndHandleRepair } from "./content/planning-window-latch-and-handle-repair";

/**
 * Phase 20 Knowledge Hub registry.
 *
 * Order is editorial (the approved CONTENT_MAP backlog first, then the two
 * coverage articles that close the electrical and welding gaps). Every entry
 * ships EN + MS + ZH, so `/en/blog/`, `/ms/blog/` and `/zh/blog/` publish the
 * same set of URLs and each article's hreflang set is complete.
 */
export const articles: ArticleDefinition[] = [
  bathroomRebuildCostGuide,
  housePaintingCostByPropertyType,
  ceilingStainVsActiveLeak,
  spcVinylLaminateTileComparison,
  condoRenovationApprovalChecklist,
  waterproofingSystemsCompared,
  regroutSiliconeMaintenance,
  oldHouseWiringWarningSigns,
  metalGrilleGateBuyingGuide,
  flooringSubfloorPreparation,
  plumbingWaterPressureDiagnosis,
  ceilingPartitionMaterialChoice,
  rentalPropertyMaintenanceChecklist,
  ceramicPorcelainTileComparison,
  epoxyCementGroutComparison,
  houseRenovationCostPlanning,
  balconyLeakAssessmentBeforeRefinishing,
  condoBathroomRenovationPlanning,
  occupiedOfficeMaintenancePlanning,
  renovationHandoverChecklist,
  prepareOccupiedHomeForPainting,
  prepareForPlumbingVisit,
  tileLayoutPlanning,
  renovationScopeChangeChecklist,
  planningSocketAndLightingChanges,
  rainySeasonHomeChecklist,
  livingThroughHomeRenovation,
  coordinateApartmentWaterLeak,
  waterHeaterInstallationPlanning,
  flooringInstallationDayPlanning,
  gateRepairOrReplacement,
  officePartitionPlanning,
  selectingBathroomFloorTiles,
  ownerSuppliedRenovationMaterials,
  waterproofingAssessmentQuotation,
  doorRepairOrReplacement,
  interiorPaintFinishChoice,
  planningAccessibleBathroomRenovation,
  kitchenBacksplashPlanning,
  prioritisingHomeRepairs,
  choosingInteriorPaintColours,
  planningFloorSkirting,
  planningCeilingAccessPanels,
  planningReplacementWaterTaps,
  comparingRenovationQuotes,
  flooringTransitionPlanning,
  planningMetalGateRepainting,
  planningBathroomSinkReplacement,
  renovationDustContainmentPlanning,
  bathroomFloorDrainageAssessment,
  exteriorPaintPeelingAssessment,
  planningKitchenSinkPlumbing,
  planningCeilingFanReplacement,
  toiletCisternLeakAssessment,
  planningBathroomExhaustFan,
  metalGrilleMaintenanceInspection,
  planningSoundPrivacyPartitions,
  planningPaintTouchUp,
  planningRenovationPaymentMilestones,
  planningWallMountedStorage,
  windowCondensationOrWaterLeak,
  waterproofingHandoverAndCare,
  choosingFlooringForHomesWithPets,
  coordinatingEmergencyPlumbingVisit,
  planningRenovationWasteRemoval,
  planningBuildingWaterShutoff,
  planningTiledStairFinishes,
  planningPowerInterruptionForElectricalWork,
  matchingReplacementFloorTiles,
  planningOutdoorPowerPoint,
  planningPartitionRemoval,
  renovationPlanningForPetOwners,
  planningLightFixtureReplacement,
  choosingOutdoorFloorTiles,
  coordinatingRepairsWithTenants,
  planningMaintenanceForVacantHome,
  planningRenovationNoise,
  planningShowerFittingReplacement,
  balconyRailingConditionAssessment,
  organisingRenovationRecords,
  planningOldTileRemoval,
  planningBathroomShowerScreen,
  choosingPaintForHumidRooms,
  restoringRoomsAfterWaterLeak,
  planningPreRenovationConditionSurvey,
  planningCurtainAndBlindTracks,
  planningKitchenWorktopReplacement,
  planningFloorLevelDifferences,
  planningWindowLatchAndHandleRepair,
];

/** Category labels per language — used by the hub filter chips and the cards. */
export const articleCategoryLabels: Record<
  ArticleCategoryId,
  Record<LanguageCode, string>
> = {
  "cost-guides": { en: "Cost guides", ms: "Panduan kos", zh: "费用指南" },
  materials: { en: "Materials & comparisons", ms: "Bahan & perbandingan", zh: "材料与对比" },
  troubleshooting: { en: "Troubleshooting", ms: "Mengesan masalah", zh: "问题排查" },
  planning: { en: "Planning", ms: "Perancangan", zh: "规划" },
  maintenance: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养维护" },
};

export function getArticles(): ArticleDefinition[] {
  return articles;
}

export function getAllArticleSlugs(): string[] {
  return articles.map((article) => article.slug);
}

export function getArticle(slug: string | undefined | null): ArticleDefinition | undefined {
  if (!slug) {
    return undefined;
  }
  return articles.find((article) => article.slug === slug);
}

/** The localized copy block for an article. */
export function getArticleText(article: ArticleDefinition, lang: string): ArticleText {
  return article[getLanguageCode(lang)];
}

export function getArticleCategoryLabel(
  category: ArticleCategoryId,
  lang: string,
): string {
  return articleCategoryLabels[category][getLanguageCode(lang)];
}

/**
 * Languages that publish an article. Every article requires all three copy
 * blocks at the type level, so this is always the full set — the function
 * exists so routes, sitemap and hreflang read the same source rather than
 * hardcoding the list, and so a future draft-state article degrades safely.
 */
export function articleLanguages(slug: string | undefined | null): LanguageCode[] {
  const article = getArticle(slug);
  if (!article) {
    return [];
  }
  return (["en", "ms", "zh"] as LanguageCode[]).filter((code) => Boolean(article[code]));
}

export function hasArticleTranslation(slug: string, lang: string): boolean {
  return articleLanguages(slug).includes(getLanguageCode(lang));
}

/* -------------------------------------------------------------------------- */
/* Relationship lookups — the content graph                                    */
/* -------------------------------------------------------------------------- */

/** Articles that genuinely support a service pillar. */
export function getArticlesForService(serviceSlug: string): ArticleDefinition[] {
  return articles.filter((article) => article.relatedServices.includes(serviceSlug));
}

/** Articles that genuinely support a standalone sub-service. */
export function getArticlesForSubService(subServiceSlug: string): ArticleDefinition[] {
  return articles.filter((article) => article.relatedSubServices.includes(subServiceSlug));
}

/** Articles that genuinely support a problem guide. */
export function getArticlesForProblem(problemSlug: string): ArticleDefinition[] {
  return articles.filter((article) => article.relatedProblems.includes(problemSlug));
}

/** Articles with real local context for an area guide (`region/slug`). */
export function getArticlesForLocation(areaKey: string): ArticleDefinition[] {
  return articles.filter((article) => article.relatedLocations.includes(areaKey));
}

/**
 * Phase 41 — articles a **region hub** may link: the pure union of the guides
 * its own child area guides already publish, widest coverage first.
 *
 * Every article declares its local context as `region/slug` area keys, so no
 * article names a region directly. Rather than invent a region-level key, the
 * hub derives its list from the guides underneath it — the same derivation
 * Phase 35 used for the hub's sub-service and problem layers
 * (`getSubServicesForRegion` / `getRegionProblemSlugs`). A hub can therefore
 * never surface a guide that none of its own area guides carry, and adding a
 * location to an article automatically widens the hub that contains it.
 *
 * `limit` caps the block the way Phase 35 caps the other two hub layers; the
 * child guides keep the full detail.
 */
export function getArticlesForRegion(
  region: AreaRegion,
  limit?: number,
): ArticleDefinition[] {
  const found = new Map<string, ArticleDefinition>();
  const counts = new Map<string, number>();
  const order: string[] = [];

  for (const area of region.areas) {
    for (const article of getArticlesForLocation(`${region.id}/${area.slug}`)) {
      if (!found.has(article.slug)) {
        found.set(article.slug, article);
        order.push(article.slug);
      }
      counts.set(article.slug, (counts.get(article.slug) ?? 0) + 1);
    }
  }

  // Widest coverage first; ties keep the order the child guides declared them.
  const firstSeen = new Map(order.map((slug, index) => [slug, index]));
  const ranked = [...order].sort((a, b) => {
    const byCount = (counts.get(b) ?? 0) - (counts.get(a) ?? 0);
    return byCount !== 0 ? byCount : (firstSeen.get(a) ?? 0) - (firstSeen.get(b) ?? 0);
  });

  const slugs = limit && limit > 0 ? ranked.slice(0, limit) : ranked;
  return slugs
    .map((slug) => found.get(slug))
    .filter((article): article is ArticleDefinition => Boolean(article));
}

/** Articles that genuinely relate to a published project. */
export function getArticlesForProject(projectSlug: string): ArticleDefinition[] {
  return articles.filter((article) => article.relatedProjects.includes(projectSlug));
}

/** Other articles sharing a service, problem or category with this one. */
export function getRelatedArticles(
  article: ArticleDefinition,
  limit = 3,
): ArticleDefinition[] {
  const scored = articles
    .filter((other) => other.slug !== article.slug)
    .map((other) => {
      const services = other.relatedServices.filter((slug) =>
        article.relatedServices.includes(slug),
      ).length;
      const problems = other.relatedProblems.filter((slug) =>
        article.relatedProblems.includes(slug),
      ).length;
      const category = other.category === article.category ? 1 : 0;
      return { other, score: services * 2 + problems * 2 + category };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((entry) => entry.other);
}

/** Every intent covered by the published library — used by the content audit. */
export function getCoveredIntents(): ArticleIntent[] {
  const set = new Set<ArticleIntent>();
  for (const article of articles) {
    for (const intent of article.intents) {
      set.add(intent);
    }
  }
  return [...set];
}

export type { ArticleDefinition, ArticleText, ArticleCategoryId, ArticleIntent };
