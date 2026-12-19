import type { AreaDetail } from "@/data/area-content/types";
import { locationsRegistry } from "./registry";

/**
 * `region` is a historical navigation group as well as a URL segment. It may
 * span administrative boundaries: a route under /selangor/ is not proof that
 * its place is in Selangor. Unknown entities return false rather than guessing.
 */
export function isNavigationRegionAdministrative(area: Pick<AreaDetail, "region" | "slug">): boolean {
  const entity = locationsRegistry.find((location) => location.id === `${area.region}/${area.slug}`);
  const navigationRegion = area.region === "kuala-lumpur" ? "Kuala Lumpur" : "Selangor";
  return Boolean(entity && entity.state === navigationRegion);
}
