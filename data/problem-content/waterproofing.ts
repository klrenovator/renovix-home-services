import type { ProblemDetail, ProblemPropertyType } from "./types";

const waterproofingPropertyTypes: ProblemPropertyType[] = [
  {
    label: "Terrace House",
    note: "Roof, bathroom, kitchen and balcony waterproofing for landed homes.",
  },
  {
    label: "Semi-D & Bungalow",
    note: "Larger waterproofing scopes for roofs, balconies and expansive wet areas.",
  },
  {
    label: "Condominium",
    note: "Bathroom and balcony waterproofing within a unit, coordinated with management.",
  },
  {
    label: "Apartment",
    note: "Wet-area waterproofing for apartment bathrooms and balconies.",
  },
  {
    label: "Shop & Office",
    note: "Waterproofing for washrooms, kitchens and wet service areas.",
  },
  {
    label: "New Homes",
    note: "Waterproofing before tiling and fixing defects in a new home's wet areas.",
  },
];

const waterproofingAreasNote =
  "Waterproofing services are available across Kuala Lumpur, Selangor and the wider Klang Valley, for bathrooms, balconies, roofs and walls.";

const waterproofingBase = {
  category: "waterproofing" as const,
  relatedService: "waterproofing",
  relatedServices: ["tiling", "plumbing", "general-renovation", "painting"],
  propertyTypes: waterproofingPropertyTypes,
  areasNote: waterproofingAreasNote,
};

export const waterproofingProblems: ProblemDetail[] = [
  {
    ...waterproofingBase,
    slug: "roof-leakage",
    name: "Roof Leakage",
    title: "Renovix Home Services | Roof Leakage Repair in KL & Selangor",
    metaDescription:
      "Roof leakage repair in Kuala Lumpur & Selangor. We trace the entry point and repair damaged tiles, flashing or membranes to stop water reaching your ceiling.",
    h1: "Roof Leakage Repair in Kuala Lumpur & Selangor",
    subtitle:
      "A roof leak spreads as fast as it rains. Renovix finds the entry point, waterproofs the roof and stops the leak at its source.",
    whatItMeans: [
      "Roof leakage is water entering a building through the roof, showing up as a stain or damp patch on the ceiling, a drip, or in the worst case a section of ceiling that sags or gives way. In Malaysia's heavy rain, a roof leak can start small and quickly grow as the water follows beams, rafters and wiring before it becomes visible. It is one of the most common and most damaging water problems a home can face.",
      "Roof leakage usually stems from a failed or absent waterproofing membrane, damaged or slipped roof tiles, a blocked or overflowing gutter, a worn flashing, or a puncture in a flat or metal roof. Because the source and the visible damage are often in different places, finding the true entry point requires care. Left untreated, the moisture can rot timber, corrode wiring and cause mould and staining inside the home.",
    ],
    commonCauses: [
      "Cracked, slipped or broken roof tiles allowing water through.",
      "A failed or ageing waterproofing membrane on a flat or metal roof.",
      "Blocked or overflowing gutters and downpipes that back water up.",
      "Worn or lifted flashing around a chimney, wall, or roof junction.",
      "A puncture or a failed joint in a metal or flat roof surface.",
      "Age and weathering breaking down the roof's protective layer over time.",
    ],
    warningSigns: [
      "A water stain or damp patch on the ceiling or wall below the roof.",
      "A drip during or after heavy rain.",
      "Mould or a musty smell in the attic or a top-floor room.",
      "Ceiling paint bubbling, peeling or a section starting to sag.",
    ],
    solutions: [
      {
        title: "Trace the leak at its source",
        description:
          "We identify the actual entry point on the roof, which is often different from where the stain appears inside.",
      },
      {
        title: "Repair the roof covering",
        description:
          "Slips, cracks or damaged tiles are repaired, and worn flashing or joints are resealed.",
      },
      {
        title: "Apply roof waterproofing",
        description:
          "A durable waterproofing membrane is applied to the roof surface or the affected area to seal it against rain.",
      },
      {
        title: "Repair the interior damage",
        description:
          "We coordinate the repair of the affected ceiling or wall once the leak is stopped.",
      },
    ],
    whenToCall: [
      "There is a stain or drip after heavy rain.",
      "Water is coming through a section of the ceiling.",
      "You know of a roof leak that keeps returning.",
      "You want to waterproof the roof preventatively before the next monsoon.",
    ],
    relatedServiceNote:
      "Roof leakage is a waterproofing job, and we work with the ceiling and painting teams to repair the interior once the leak is fixed.",
    processTitle: "How We Fix Roof Leakage",
    processIntro:
      "Fixing a roof leak is about finding the real entry point and sealing it. Here is the approach.",
    processSteps: [
      {
        title: "Inspect the roof",
        description:
          "We examine the roof surface, tiles, flashing, gutters and waterproofing to find the entry point.",
      },
      {
        title: "Repair the source",
        description:
          "We repair the roof covering, re-seal flashing and apply waterproofing where the leak enters.",
      },
      {
        title: "Test for further leaks",
        description:
          "We check the repair and look for any other weak points that could leak in future.",
      },
      {
        title: "Repair the interior",
        description:
          "The affected ceiling or wall is made good and repainted once the leak is stopped.",
      },
    ],
    propertyTypesIntro:
      "Roof leakage is most common in landed homes and top-floor units, and is a leading cause of ceiling damage across the Klang Valley.",
    faqs: [
      {
        question: "Why does my ceiling leak but the roof looks fine?",
        answer:
          "Water can enter at one point on the roof and travel along beams before it drips inside. The visible stain is rarely directly below the actual entry point, which is why tracing is important.",
      },
      {
        question: "How do I know if the waterproofing on my roof has failed?",
        answer:
          "Signs include staining, ponding water, embrittled or peeling membrane, and leaks after heavy rain. A professional inspection can confirm the condition.",
      },
      {
        question: "Can a roof leak be fixed without replacing the roof?",
        answer:
          "Often yes. Many leaks are from a slipped tile, a blocked gutter or a failed section of flashing, which can be repaired directly. A full re-roof is usually only needed where the roof is severely aged.",
      },
      {
        question: "When is the best time to fix a roof leak?",
        answer:
          "Ideally during dry weather and before the monsoon season, so the repair can be done properly and the roof is ready for heavy rain.",
      },
      {
        question: "Does roof waterproofing last?",
        answer:
          "A quality waterproofing membrane, properly applied, can last many years. Its life depends on the material, the surface condition and weather exposure.",
      },
    ],
    relatedProblems: [
      "water-damaged-ceiling",
      "wall-seepage",
      "ceiling-stains",
      "water-stains",
    ],
  },
  {
    ...waterproofingBase,
    slug: "bathroom-leakage",
    name: "Bathroom Leakage",
    title: "Renovix Home Services | Bathroom Leakage in KL & Selangor",
    metaDescription:
      "Bathroom leakage in KL & Selangor — water seeping to the ceiling below, damp walls and failed membranes. Learn the causes, signs and waterproofing fixes.",
    h1: "Bathroom Leakage",
    subtitle:
      "Dampness near a bathroom may have several causes. Arrange an assessment before choosing a repair; keep clear of damaged ceilings and water near electrical equipment.",
    whatItMeans: [
      "Bathroom leakage is water escaping from a bathroom's wet area — the floor, walls, shower or toilet — and travelling through the structure to a room below or an adjacent wall. It often appears as a stain or damp patch on the ceiling below, a soft wall, or a musty smell. Because the tiles look fine on the surface, bathroom leakage can go unnoticed until more serious damage has occurred.",
      "Possible sources include plumbing, drainage, failed waterproofing or water entering through damaged finishes. Visible signs alone do not establish the source. In a condo, inform management if a neighbouring unit or common property may be affected. Agree the repair scope after assessment.",
    ],
    commonCauses: [
      "A failed or absent waterproofing membrane beneath the bathroom tiles.",
      "Water seeping through cracked, missing or unsealed grout.",
      "A hollow or cracked tile with a gap for water to travel.",
      "A leak from a concealed pipe, trap or toilet fitting.",
      "Waterproofing that only covers the floor, not the wet walls.",
      "A shower area that was never properly waterproofed.",
    ],
    warningSigns: [
      "A stain or damp patch on the ceiling below the bathroom.",
      "A musty smell, mould or peeling paint on a nearby wall.",
      "Water pooling on the floor or slow drainage in the bathroom.",
      "Tiles that sound hollow or lift around the wet area.",
    ],
    solutions: [
      {
        title: "Trace the leak",
        description:
          "We find where the water is coming from — through the tiles, a failed membrane or a pipe.",
      },
      {
        title: "Re-waterproof the wet area",
        description:
          "We strip back the affected surface, renew the waterproofing membrane and retile where needed.",
      },
      {
        title: "Repair the tiles and grout",
        description:
          "Depending on the assessment and agreed scope, damaged tiles and grout may be repaired or renewed. Grout and tile are not a substitute for an appropriate waterproofing system.",
      },
      {
        title: "Fix a plumbing source",
        description:
          "Where a concealed pipe or fitting is the cause, we coordinate with plumbing to repair it.",
      },
    ],
    whenToCall: [
      "There is a stain on the ceiling below the bathroom.",
      "You notice a damp smell, mould or soft patches on a wall.",
      "The bathroom floor is not draining or tiles are hollowing.",
      "You live in a condo and a leak may affect the unit below.",
    ],
    relatedServiceNote:
      "Assessment may involve waterproofing, tiling or plumbing. Confirm the necessary work, personnel and scope in the quotation.",
    processTitle: "How Bathroom Leakage Can Be Assessed and Repaired",
    processIntro:
      "The method depends on the source and site conditions. The following steps may be discussed after assessment.",
    processSteps: [
      {
        title: "Locate the leak",
        description:
          "We inspect the bathroom and trace the water to its source.",
      },
      {
        title: "Repair the source",
        description:
          "Discuss the identified source and suitable repair, including plumbing work where required.",
      },
      {
        title: "Re-waterproof the area",
        description:
          "Where the assessment calls for a new waterproofing system, agree the materials, preparation, inspection and any testing before work begins.",
      },
      {
        title: "Retile and seal",
        description:
          "Where finishes are removed, discuss reinstatement and any inspection or testing before they conceal the work.",
      },
    ],
    propertyTypesIntro:
      "Bathroom leakage is most common in condos and apartments, where a leak can affect neighbours below, and in homes with older wet areas.",
    faqs: [
      {
        question: "Why does the ceiling below my bathroom stain when the bathroom looks fine?",
        answer:
          "Water can pass through grout joints, a hollow tile or a failed membrane behind intact tiles. The surface can look fine while moisture is travelling through it.",
      },
      {
        question: "Does bathroom leakage always require re-tiling?",
        answer:
          "Not always. Sometimes the leak is from a specific point and can be repaired locally. Where the membrane has failed, the affected area needs to be re-waterproofed, which may involve removing some tiles.",
      },
      {
        question: "How long does bathroom waterproofing take?",
        answer:
          "It depends on the size of the area and how much needs to be reopened. A bathroom re-waterproofing is usually a multi-day job including drying and curing time.",
      },
      {
        question: "Can I just reseal the grout to stop a bathroom leak?",
        answer:
          "Grout is not a complete waterproofing system. A leak can have several sources; have it assessed before deciding whether grout, plumbing or waterproofing work is needed.",
      },
      {
        question: "I live in a condo — what if the leak is from the bathroom of the unit above?",
        answer:
          "If the leak is from the unit above, it is usually a coordination matter with that unit and the management. We can assess the source and advise on the next steps.",
      },
    ],
    relatedProblems: [
      "water-seepage-through-tiles",
      "bathroom-tile-problems",
      "toilet-problems",
      "water-stains",
    ],
  },
  {
    ...waterproofingBase,
    slug: "balcony-leakage",
    name: "Balcony Leakage",
    title: "Renovix Home Services | Balcony Leakage in KL & Selangor",
    metaDescription:
      "Balcony leakage in KL & Selangor — water seeping to the room below, stained ceilings and failed membranes. Learn the causes, warning signs and solutions.",
    h1: "Balcony Leakage",
    subtitle:
      "A stain or damp patch near a balcony can have several causes. An assessment can help identify the source before a repair is selected.",
    whatItMeans: [
      "Moisture below or near a balcony can have several sources. Exposure to rain, drainage issues, joints, adjoining walls or concealed services may all warrant investigation; a visible stain alone does not establish the entry point.",
      "Balcony leakage is common in apartments and condos, where a balcony sits above another unit, and in landed homes where a balcony can be above a living area. Because a balcony is a wet area exposed to the elements, the fix is about a durable waterproofing system, sound tiles and a properly sealed edge and drain. Simply resealing the surface often is not enough if the membrane has failed.",
    ],
    commonCauses: [
      "A failed or ageing waterproofing membrane on the balcony floor.",
      "Cracked or hollow tiles letting water get through to the slab.",
      "A gap or crack at the balcony edge, skirting or parapet.",
      "A blocked or poorly sealed floor drain allowing water to pool.",
      "Sun exposure and thermal movement breaking down the sealant and membrane.",
      "Poor original tiling or waterproofing when the balcony was finished.",
    ],
    warningSigns: [
      "A stain or damp patch on the ceiling or wall below the balcony.",
      "Water pooling on the balcony floor or slow drainage.",
      "Tiles that are hollow, loose or cracking on the balcony.",
      "A damp smell or mould appearing in the room below.",
    ],
    solutions: [
      {
        title: "Trace the leak",
        description:
          "We identify where water is entering the balcony surface and how it reaches the floor below.",
      },
      {
        title: "Re-waterproof the balcony",
        description:
          "If the assessment identifies a need for waterproofing renewal, the system and extent depend on the substrate, exposure and agreed scope.",
      },
      {
        title: "Repair tiles and sealant",
        description:
          "Hollow or cracked tiles are repaired and the joints, edges and skirting sealed.",
      },
      {
        title: "Fix the drain",
        description:
          "The balcony drain is checked and cleared so water flows away rather than pooling and seeping through.",
      },
    ],
    whenToCall: [
      "There is a stain or damp patch below the balcony.",
      "Water is pooling on the balcony or draining slowly.",
      "Balcony tiles are hollow, loose or cracking.",
      "A balcony above a living area keeps leaking.",
    ],
    relatedServiceNote:
      "Balcony leakage is a waterproofing job. We coordinate with tiling to repair the surface and with renovation for any interior repair.",
    processTitle: "How We Fix Balcony Leakage",
    processIntro:
      "A balcony needs a watertight surface and a working drain. Here is the approach.",
    processSteps: [
      {
        title: "Inspect the balcony",
        description:
          "The assessment may consider accessible tiles, edges, skirting and drainage. A concealed membrane may need further investigation before its condition can be established.",
      },
      {
        title: "Repair the surface",
        description:
          "Where required by the assessed scope, damaged finishes are removed or repaired and the substrate prepared.",
      },
      {
        title: "Apply waterproofing",
        description:
          "If a new waterproofing system is needed, its extent and details should follow the assessed scope and the selected product instructions.",
      },
      {
        title: "Seal and finish",
        description:
          "Finishes, joints and drainage are addressed as required by the agreed scope.",
      },
    ],
    propertyTypesIntro:
      "Balcony leakage is common in condos and apartments where a balcony sits above another unit, and in landed homes with an upper balcony.",
    faqs: [
      {
        question: "Why is there a stain on the ceiling below my balcony?",
        answer:
          "A stain below a balcony may be associated with the balcony, an adjoining wall, plumbing or another source. Have the source assessed before deciding whether waterproofing or another repair is needed.",
      },
      {
        question: "Can I reseal the balcony tiles instead of re-waterproofing?",
        answer:
          "The appropriate repair depends on the source and the condition of the balcony assembly. Resealing joints alone may not address an underlying leak; discuss options after a professional assessment.",
      },
      {
        question: "Why do balcony tiles crack and hollow?",
        answer:
          "Balconies are exposed to sun, rain and temperature swings, which makes tiling harsher than indoors. Hollow tiles let water reach the membrane and slab beneath.",
      },
      {
        question: "How long does balcony waterproofing last?",
        answer:
          "A quality membrane, properly applied and maintained, can last many years. Balconies are exposed to harsh weather, so the membrane and sealant will need periodic attention.",
      },
      {
        question: "Does a balcony leak affect the unit below?",
        answer:
          "Yes, that is the most common way a balcony leak is noticed. It is worth fixing promptly to avoid damaging the neighbour's ceiling and the property.",
      },
    ],
    relatedProblems: [
      "bathroom-leakage",
      "roof-leakage",
      "water-seepage-through-tiles",
      "hollow-tile-problems",
    ],
  },
  {
    ...waterproofingBase,
    slug: "wall-seepage",
    name: "Wall Seepage",
    title: "Renovix Home Services | Wall Seepage in KL & Selangor",
    metaDescription:
      "Wall seepage in KL & Selangor — water soaking through walls, damp patches and mould. Learn the causes, warning signs and wall waterproofing solutions.",
    h1: "Wall Seepage",
    subtitle:
      "Damp patches can have several causes. Assess the possible moisture source and access before choosing a repair; no treatment guarantees a permanently dry wall.",
    whatItMeans: [
      "A damp patch, bubbling paint or mould may be associated with water entering a wall, plumbing leaks, condensation or other causes. Visible symptoms and their location alone do not identify the source.",
      "A coating or fresh paint may conceal symptoms without addressing the moisture source. Depending on the findings, further investigation or specialist input may be needed before treatment and surface restoration are specified.",
    ],
    commonCauses: [
      "Rain driving against an external wall and soaking through the masonry.",
      "A crack or failed joint in the wall letting water in.",
      "Water from a leak or damp area on the other side of a shared wall.",
      "A rising damp situation from the ground or a failed damp course.",
      "Poor drainage next to the wall keeping the base wet.",
      "Hydrostatic pressure pushing water through the wall from outside.",
    ],
    warningSigns: [
      "A damp patch, bubbling paint or peeling on an interior wall.",
      "Mould or a musty smell growing on the wall surface.",
      "A stain that spreads or darkens after rain.",
      "Water appearing on the wall near a shared or external boundary.",
    ],
    solutions: [
      {
        title: "Assess possible moisture sources",
        description:
          "Assess visible symptoms and possible sources within safe, permitted access; further investigation may be needed.",
      },
      {
        title: "Repair the source",
        description:
          "Discuss findings, access, necessary specialists and the proposed repair scope before work is agreed.",
      },
      {
        title: "Consider a suitable treatment",
        description:
          "A membrane, sealant or other treatment is not suitable for every cause. Specify a system only after assessment and confirm its limitations.",
      },
      {
        title: "Repair and repaint the interior",
        description:
          "Discuss drying conditions, suitable finishes and whether plastering and painting are included in the written quotation.",
      },
    ],
    whenToCall: [
      "A damp patch or stain on a wall keeps returning.",
      "A shared wall is showing moisture or mould.",
      "The wall appears wet after rain or near a shared boundary; observations alone do not confirm the source.",
      "You are planning painting or renovation and want the moisture assessed first.",
    ],
    relatedServiceNote:
      "Dampness may require waterproofing, plumbing, ventilation or other specialist assessment. Confirm responsibilities, permissions and any separate trades or costs in writing.",
    processTitle: "How Wall Dampness Can Be Assessed",
    processIntro:
      "The approach depends on the moisture source, access and condition of the wall. Confirm the proposed scope and limitations before work begins.",
    processSteps: [
      {
        title: "Assess the wall",
        description:
          "Inspect accessible visible areas and discuss possible sources; concealed conditions may require further investigation.",
      },
      {
        title: "Repair the source",
        description:
          "Discuss the findings and whether a plumber, drainage contractor or other professional is needed.",
      },
      {
        title: "Consider treatment options",
        description:
          "If a waterproofing system is suitable, confirm its scope, product requirements and limitations in writing.",
      },
      {
        title: "Discuss surface restoration",
        description:
          "Discuss drying, follow-up and any interior repair or painting as separate or included work in the quotation.",
      },
    ],
    propertyTypesIntro:
      "Wall dampness can affect different property types; shared walls or external access may require permission and coordination.",
    faqs: [
      {
        question: "Why does my wall feel damp even when there is no leak?",
        answer:
          "Moisture can come from rain entry, plumbing, condensation, ground moisture or other sources, including concealed leaks. A qualified professional can assess the possible causes.",
      },
      {
        question: "Can I paint over a damp wall?",
        answer:
          "Painting can conceal symptoms without addressing moisture. Assess the source and discuss drying conditions and the finish manufacturer’s requirements before restoration.",
      },
      {
        question: "Why does a shared wall get wet?",
        answer:
          "Moisture may come from several sources, including an adjacent area. Arrange safe access and obtain relevant owner or management permission before any inspection or work.",
      },
      {
        question: "What is the best way to stop wall seepage?",
        answer:
          "There is no universal treatment. Investigate the likely source and discuss suitable options, access, limitations, follow-up and costs with a qualified professional.",
      },
      {
        question: "Is wall seepage a structural problem?",
        answer:
          "Moisture does not by itself establish structural damage. If there are concerning cracks, movement or deterioration, seek assessment from an appropriately qualified structural professional and obtain required approvals.",
      },
    ],
    relatedProblems: [
      "damp-walls",
      "mouldy-walls",
      "water-stains",
      "roof-leakage",
    ],
  },
  {
    ...waterproofingBase,
    slug: "damp-walls",
    name: "Damp Walls",
    title: "Renovix Home Services | Damp Wall Treatment in KL & Selangor",
    metaDescription:
      "Damp walls in KL & Selangor — condensation and rising damp causing mould, peeling paint and stains. Learn the causes, warning signs and treatments.",
    h1: "Damp Walls",
    subtitle:
      "A damp wall can have several causes. Assess the possible moisture source before choosing a treatment; no method guarantees a permanently dry wall.",
    whatItMeans: [
      "Dark patches, mould or peeling paint may be associated with moisture. Possible causes include condensation, rain entry, plumbing leaks or ground moisture; appearance or location alone does not establish the source.",
      "A professional can investigate accessible areas and advise if further assessment or another specialist is needed. Coatings and paint can conceal symptoms without resolving the source, and are not suitable for every condition.",
    ],
    commonCauses: [
      "Condensation from humidity and poor ventilation, especially in bathrooms.",
      "Water moving in through an external or shared wall.",
      "Rising damp at the base of a wall without a damp course.",
      "A leak from a pipe, roof or fixture feeding moisture into the wall.",
      "Poor drainage or water pooling against the base of a wall.",
      "A wall that was never properly waterproofed or sealed.",
    ],
    warningSigns: [
      "A dark or discoloured patch on a wall; do not touch wet or damaged electrical equipment.",
      "Mould, mildew or a musty smell on the wall.",
      "Peeling, bubbling or stained paint on a persistent patch.",
      "A damp patch near the base of a wall or near a wet area.",
    ],
    solutions: [
      {
        title: "Identify the type of damp",
        description:
          "Assess visible symptoms and possible sources within safe, permitted access; concealed conditions may need further investigation.",
      },
      {
        title: "Remove the moisture source",
        description:
          "Discuss the findings and whether plumbing, ventilation, drainage or other specialist work is needed.",
      },
      {
        title: "Consider treatment options",
        description:
          "The suitable treatment depends on the findings and conditions. Discuss the proposed system and its limitations; waterproofing is not a universal remedy.",
      },
      {
        title: "Discuss surface restoration",
        description:
          "Discuss drying conditions, suitable finishes and whether plastering and painting are included in the written quotation.",
      },
    ],
    whenToCall: [
      "A wall stays damp despite your efforts to dry it.",
      "Mould keeps growing on a wall after cleaning.",
      "A damp patch is spreading or accompanied by a leak.",
      "The damp is at the base of a wall and you suspect rising damp.",
    ],
    relatedServiceNote:
      "Dampness may require waterproofing, plumbing, ventilation or other specialist assessment. Confirm responsibilities, permissions and any separate trades or costs in writing.",
    processTitle: "How Damp Walls Can Be Assessed",
    processIntro:
      "The approach depends on the moisture source, access and condition of the wall. Confirm the proposed scope, limitations and follow-up before work begins.",
    processSteps: [
      {
        title: "Assess the damp",
        description:
          "Inspect visible, safely accessible areas and discuss possible sources; further investigation may be necessary.",
      },
      {
        title: "Repair the source",
        description:
          "Discuss findings, necessary specialists, permissions and the proposed repair scope before agreeing to work.",
      },
      {
        title: "Consider treatment options",
        description:
          "If a treatment is suitable, confirm its scope, product requirements and limitations in writing.",
      },
      {
        title: "Discuss surface restoration",
        description:
          "Discuss drying, follow-up and any surface repair or painting as separate or included work in the quotation.",
      },
    ],
    propertyTypesIntro:
      "Dampness can affect different property types. Shared walls and external access may require permission and coordination.",
    faqs: [
      {
        question: "Is a damp wall the same as a leak?",
        answer:
          "Not necessarily. Dampness can be associated with a leak, condensation or other sources. Symptoms alone cannot confirm the cause; further assessment may be needed.",
      },
      {
        question: "How do I stop condensation on a wall?",
        answer:
          "Ventilation and humidity management may help where condensation is confirmed, but dampness has other possible causes. Ask a qualified professional to assess the source and suitable options.",
      },
      {
        question: "What is rising damp?",
        answer:
          "Rising damp describes ground moisture moving upward through a wall. A patch near the base does not establish this diagnosis; have other possible sources investigated before selecting a treatment.",
      },
      {
        question: "Can a damp wall be fixed permanently?",
        answer:
          "No permanent result can be guaranteed. Investigate the source and discuss suitable treatment, limitations and follow-up with a qualified professional.",
      },
      {
        question: "Why does paint peel on a damp wall?",
        answer:
          "Peeling paint may have several causes, including moisture or surface preparation. Assess the condition and discuss drying and product requirements before repainting.",
      },
    ],
    relatedProblems: [
      "wall-seepage",
      "mouldy-walls",
      "water-stains",
      "peeling-paint",
    ],
  },
  {
    ...waterproofingBase,
    slug: "water-stains",
    name: "Water Stains",
    title: "Renovix Home Services | Water Stain Removal in KL & Selangor",
    metaDescription:
      "Water stains on walls or ceilings in KL & Selangor — yellow-brown marks and recurring discolouration. Learn the causes, warning signs and treatments.",
    h1: "Water Stains",
    subtitle:
      "A stain may have several causes and can need investigation before refinishing. Keep clear of sagging ceilings and water near electrical equipment; seek professional help, or contact emergency services if there is immediate danger.",
    whatItMeans: [
      "Discolouration on a wall or ceiling may be associated with present or past moisture, but appearance alone cannot establish its source or whether moisture is ongoing.",
      "Possible moisture sources include roof or plumbing leaks, rain entry and condensation. Paint may conceal a symptom without resolving its cause. Safe access, further investigation and specialist input may be needed before choosing a repair.",
    ],
    commonCauses: [
      "A slow leak from a roof, pipe or fitting above the stained surface.",
      "Seepage through an external or shared wall after rain.",
      "Condensation and humidity causing damp patches.",
      "A failed waterproofing membrane allowing water through.",
      "Old stains that were never correctly treated and painted over.",
      "Leaks from a bathroom, toilet or wet area on the other side.",
    ],
    warningSigns: [
      "A yellow-brown or dark mark that keeps growing.",
      "The stain darkens after rain or heavy use of a room above.",
      "A stain with bubbling, peeling or a soft patch of paint.",
      "Multiple stains appearing across a wall or ceiling.",
    ],
    solutions: [
      {
        title: "Assess possible moisture sources",
        description:
          "Assess visible symptoms and possible sources within safe, permitted access; further investigation may be needed.",
      },
      {
        title: "Discuss the findings",
        description:
          "Discuss the findings, safe access, required permissions, specialist involvement and proposed scope before work is agreed.",
      },
      {
        title: "Consider treatment options",
        description:
          "A stain-blocking product may be appropriate in some conditions; discuss substrate preparation, product requirements and limitations after assessment.",
      },
      {
        title: "Repaint the area",
        description:
          "Discuss drying, colour matching, finish limitations and whether repainting is included in the written quotation.",
      },
    ],
    whenToCall: [
      "A stain keeps growing or returning after you paint over it.",
      "The stain is accompanied by a leak, a smell or a soft patch.",
      "Stains appear in several places across the home.",
      "You want to treat a stain properly before repainting.",
    ],
    relatedServiceNote:
      "Stains may require roofing, plumbing, waterproofing, ventilation or other specialist assessment. Confirm responsibilities, permissions and any separate trades or costs in writing.",
    processTitle: "How Water Stains Can Be Assessed",
    processIntro:
      "The approach depends on the cause, access and condition of the surface. Confirm the proposed scope, limitations and follow-up before work begins.",
    processSteps: [
      {
        title: "Assess the stain",
        description:
          "Inspect visible, safely accessible areas and discuss possible sources; concealed conditions may require further investigation.",
      },
      {
        title: "Stop the source",
        description:
          "Discuss the findings and whether roofing, plumbing or other specialist work is needed.",
      },
      {
        title: "Treat and seal",
        description:
          "If a treatment is suitable, confirm its scope, product requirements and limitations in writing.",
      },
      {
        title: "Repaint the surface",
        description:
          "Discuss drying, follow-up, colour matching and whether repainting is included in the quotation.",
      },
    ],
    propertyTypesIntro:
      "Stains can affect different property types. Shared areas or external access may require permission and coordination.",
    faqs: [
      {
        question: "Can I just paint over a water stain?",
        answer:
          "Paint can conceal symptoms without addressing moisture. Discuss the source, drying conditions and product requirements before restoration; no lasting result is guaranteed.",
      },
      {
        question: "Why does my water stain keep coming back?",
        answer:
          "A returning mark may have several causes, including moisture or surface conditions. Ask a suitable professional to assess it before selecting treatment.",
      },
      {
        question: "Are water stains always an active leak?",
        answer:
          "No. A mark may be associated with past or current moisture, condensation or another condition. Its appearance alone does not establish an active leak.",
      },
      {
        question: "How can I tell if a stain is active?",
        answer:
          "Changes in size or colour are useful to report but do not confirm a current leak or its source. Do not touch wet electrical equipment; seek professional assessment.",
      },
      {
        question: "Should I fix the stain before or after waterproofing?",
        answer:
          "Assess the source and surface before choosing repair and refinishing. Waterproofing may not be appropriate for every cause; discuss drying and follow-up with a qualified professional.",
      },
    ],
    relatedProblems: [
      "damp-walls",
      "wall-seepage",
      "ceiling-stains",
      "mouldy-walls",
    ],
  },
];
