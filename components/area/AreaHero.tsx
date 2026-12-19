import { Breadcrumbs } from "@/components/service/Breadcrumbs";
import { InlineLinks } from "@/components/service/InlineLinks";
import { Button, WhatsAppButton } from "@/components/ui/Button";
import { HeroBackdrop } from "@/components/ui/HeroBackdrop";
import { IconArrowRight, IconMapPin, IconPhone } from "@/components/icons";
import { getPhoneHref, getWhatsAppHref } from "@/data/site";
import { getDictionary } from "@/i18n";
import { localizedHref } from "@/i18n/hrefs";
import { getAreaRegion } from "@/data/area-content";
import { getDistrictName } from "@/data/i18n";
import { getDistrictForLocation } from "@/data/locations";
import { isNavigationRegionAdministrative } from "@/data/locations/administration";
import type { AreaDetail } from "@/data/area-content/types";

type AreaHeroProps = {
  area: AreaDetail;
  lang: string;
};

export function AreaHero({ area, lang }: AreaHeroProps) {
  const t = getDictionary(lang);
  const region = getAreaRegion(area.region, lang);
  const district = getDistrictForLocation(area.slug);

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <HeroBackdrop />

      <div className="container-app relative z-10 py-12 sm:py-16 lg:py-20">
        <Breadcrumbs
          inverse
          lang={lang}
          items={[
            { label: t.common.home, href: "/" },
            { label: t.areaPage.breadcrumbAreas, href: "/areas" },
            ...(region ? [{ label: region.name, href: `/areas/${region.id}` }] : []),
            { label: area.name },
          ]}
        />

        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
          {area.h1}
        </h1>

        <div className="mt-6 max-w-3xl space-y-4 text-base leading-7 text-white/80">
          {area.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>
              <InlineLinks text={paragraph} lang={lang} />
            </p>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button
            href={localizedHref("/quote", lang)}
            variant="primary"
            icon={<IconArrowRight className="h-4 w-4" />}
          >
            {t.cta.getFreeQuote}
          </Button>
          <WhatsAppButton href={getWhatsAppHref()} variant="secondary" label={t.cta.whatsappUs} />
          <Button
            href={getPhoneHref()}
            variant="outline"
            external
            className="border-white/40 text-white hover:bg-white/10"
            icon={<IconPhone className="h-4 w-4" />}
          >
            {t.cta.callNow}
          </Button>
        </div>

        <ul className="mt-8 flex flex-wrap gap-2">
          <li className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90">
            <IconMapPin className="h-3.5 w-3.5 text-accent" />
            {isNavigationRegionAdministrative(area) ? (region?.name ?? t.common.klangValley) : area.name}
          </li>
          {district ? (
            <li className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90">
              {/* Phase 46 — localized; the registry's name is English only. */}
              {getDistrictName(district, lang)}
            </li>
          ) : null}
          <li className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90">
            {t.common.klangValley}
          </li>
          <li className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90">
            {t.common.freeQuotation}
          </li>
        </ul>
      </div>
    </section>
  );
}
