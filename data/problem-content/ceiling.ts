import type { ProblemDetail, ProblemPropertyType } from "./types";

const ceilingPropertyTypes: ProblemPropertyType[] = [
  {
    label: "Terrace House",
    note: "Ceiling repair, replacement and water-damage work for landed homes.",
  },
  {
    label: "Semi-D & Bungalow",
    note: "Larger ceiling scopes and replacement of plaster ceilings in bigger homes.",
  },
  {
    label: "Condominium",
    note: "Ceiling repairs within a unit, coordinated with management on shared authorities.",
  },
  {
    label: "Apartment",
    note: "Ceiling fixes and water-damage repairs for apartment units.",
  },
  {
    label: "Shop & Office",
    note: "Ceiling and partition work for offices and retail spaces.",
  },
  {
    label: "New Homes",
    note: "Fixing ceiling defects and cracking before a new home is moved into.",
  },
];

const ceilingAreasNote =
  "Ceiling repair and installation are available across Kuala Lumpur, Selangor and the wider Klang Valley, from new false ceilings to water-damage repairs.";

const ceilingBase = {
  category: "ceiling" as const,
  relatedService: "ceiling-partition",
  relatedServices: ["general-renovation", "waterproofing", "painting", "electrical"],
  propertyTypes: ceilingPropertyTypes,
  areasNote: ceilingAreasNote,
};

export const ceilingProblems: ProblemDetail[] = [
  {
    ...ceilingBase,
    slug: "cracked-ceiling",
    name: "Cracked Ceiling",
    title: "Renovix Home Services | Cracked Ceiling Repair in KL & Selangor",
    metaDescription:
      "Cracked ceilings in Kuala Lumpur & Selangor — hairline cracks, drops and plaster cracks repaired. Learn the causes, warning signs, repair solutions and when to call a professional.",
    h1: "Cracked Ceiling",
    subtitle:
      "Ceiling cracks can have several causes. If there is sagging, bulging or falling material, keep clear and seek urgent professional assessment; leave and contact emergency services if there is immediate danger.",
    whatItMeans: [
      "Cracks can appear in different ceiling materials and have several possible causes, including movement, damaged supports or moisture. Width or appearance alone does not establish the cause or safety of the ceiling.",
      "If a ceiling sags, bulges or sheds material, it may fall without warning. Keep people away; do not stand underneath, touch, support or inspect it yourself, or enter the area to retrieve belongings. Avoid water near electrical equipment and seek urgent help.",
    ],
    commonCauses: [
      "Settling and movement of the building over time.",
      "The ceiling framing shrinking or moving slightly.",
      "Jointing compound that was too thin or dried too quickly.",
      "Movement at a junction between the ceiling and a wall.",
      "Water damage or moisture that weakens the board and causes it to sag or crack.",
      "An old ceiling that has become brittle with age.",
    ],
    warningSigns: [
      "A crack that is growing wider or longer over time.",
      "A crack accompanied by a water stain or a bulging patch.",
      "A crack near a joint that opens at the corner or edge.",
      "A section of ceiling that looks like it is starting to sag.",
    ],
    solutions: [
      {
        title: "Assess the crack",
        description:
          "A suitably qualified professional can assess risks, accessible conditions and possible causes; hidden conditions may require further investigation.",
      },
      {
        title: "Repair the joint or board",
        description:
          "Repair or replacement depends on the professional assessment, materials and support. Do not attempt work yourself; confirm scope and costs in writing.",
      },
      {
        title: "Address a water issue",
        description:
          "If moisture is suspected, discuss the findings and whether roofing, plumbing, electrical or other specialists are needed. Do not approach water near electrical equipment.",
      },
      {
        title: "Refinish and repaint",
        description:
          "Discuss finish and colour-matching limitations and whether painting is included in the written quotation.",
      },
    ],
    whenToCall: [
      "A ceiling crack is widening or you see several in a pattern.",
      "The crack is accompanied by sagging, a stain or a bulge.",
      "A section of the ceiling is beginning to drop.",
      "The ceiling is old and you are concerned about its condition.",
    ],
    relatedServiceNote:
      "Depending on the findings, ceiling, structural, roofing, plumbing or electrical expertise may be needed. Confirm professionals, permissions, scope and costs in writing.",
    processTitle: "How Ceiling Cracks Can Be Assessed",
    processIntro:
      "Keep clear of hazards until a suitably qualified professional assesses the area and establishes a safe plan. Work depends on the findings.",
    processSteps: [
      {
        title: "Inspect the crack and board",
        description:
          "The professional should consider immediate risks, safe access and possible causes without requiring occupants to enter an affected area.",
      },
      {
        title: "Repair or replace",
        description:
          "Discuss the findings and options; structural concerns require appropriate professional assessment and approvals.",
      },
      {
        title: "Skim and finish",
        description:
          "If work is recommended, confirm the materials, preparation, scope and costs in writing.",
      },
      {
        title: "Paint and hand over",
        description:
          "Discuss whether painting and cleanup are included and any colour-matching limitations.",
      },
    ],
    propertyTypesIntro:
      "Ceiling cracks can affect different property types. Shared areas or access to another unit may require permission and coordination.",
    faqs: [
      {
        question: "Are ceiling cracks normal?",
        answer:
          "A crack can have several causes; size alone does not establish safety or whether it is cosmetic. Seek professional assessment, and keep clear if there is sagging, bulging or falling material.",
      },
      {
        question: "Can a cracked ceiling fall down?",
        answer:
          "Crack width alone cannot rule out a hazard. If a ceiling sags, bulges or sheds material, keep clear and seek urgent professional assessment; leave and contact emergency services if there is immediate danger.",
      },
      {
        question: "Why do cracks form along the ceiling joints?",
        answer:
          "A crack at a joint may have several causes, including movement or changes in the materials. Its location alone does not establish the cause.",
      },
      {
        question: "Should I repair ceiling cracks before repainting?",
        answer:
          "Paint may conceal a crack without addressing its cause. Assess the condition and discuss repair, finish and limitations before agreeing to work; no permanent result is guaranteed.",
      },
      {
        question: "Is a ceiling crack related to the crack on the wall?",
        answer:
          "They may be related or have different causes. An appropriately qualified professional should assess concerning movement or structural symptoms and identify any required approvals.",
      },
    ],
    relatedProblems: [
      "sagging-ceiling",
      "water-damaged-ceiling",
      "old-plaster-ceiling",
      "cracked-walls",
    ],
  },
  {
    ...ceilingBase,
    slug: "sagging-ceiling",
    name: "Sagging Ceiling",
    title: "Renovix Home Services | Sagging Ceiling Repair in KL & Selangor",
    metaDescription:
      "A sagging, drooping or bowing ceiling in Kuala Lumpur & Selangor? Learn the causes, warning signs, repair and replacement solutions, and when to call a professional urgently.",
    h1: "Sagging Ceiling",
    subtitle:
      "A sagging ceiling may fall without warning. Keep people away, do not stand underneath or touch it, and seek urgent professional assessment. If there is immediate danger, leave the area and contact emergency services.",
    whatItMeans: [
      "A ceiling that visibly bows or droops may have compromised material or support and could fall. Its cause and risk cannot be determined from appearance alone. Keep clear and do not attempt to support, pierce or inspect it yourself.",
      "Possible causes include moisture damage, weakened fixings or support, and additional loads. Do not enter the affected area to check for water or retrieve belongings. A suitably qualified professional should assess it urgently.",
    ],
    commonCauses: [
      "Water pooling on or behind the board, often from a leaking roof or pipe.",
      "A board that was not properly supported over a long span.",
      "Old or failing fixings that can no longer hold the ceiling.",
      "A heavy ceiling, such as an old plaster ceiling, losing strength with age.",
      "The board softening from moisture or prolonged humidity.",
      "Weight from insulation, lighting or other loads pulling the board down.",
    ],
    warningSigns: [
      "A visible bow, dip or sag in the ceiling.",
      "A bulge or stain that grows over time.",
      "A crack forming around the edge of the sagging area.",
      "Powder or pieces of plaster falling from the ceiling. Do not touch or stand beneath a sagging area.",
    ],
    solutions: [
      {
        title: "Assess the extent and cause",
        description:
          "A suitably qualified professional should assess the risk, possible causes and safe access; hidden conditions may require further investigation.",
      },
      {
        title: "Discuss possible moisture sources",
        description:
          "If water is involved, discuss the findings and whether plumbing, roofing or other specialists are needed. Do not approach water near electrical equipment.",
      },
      {
        title: "Repair or replace the ceiling",
        description:
          "Repair or replacement depends on the assessment, materials and support condition. Do not attempt either yourself; agree the scope and costs in writing.",
      },
      {
        title: "Reinstall and finish",
        description:
          "Discuss whether finishing and painting are included, along with colour-matching limits and any separate costs.",
      },
    ],
    whenToCall: [
      "A ceiling is visibly sagging or bowing.",
      "There is a bulge or a water stain behind the sag.",
      "A section of ceiling is drooping and powder is falling.",
      "You are concerned the ceiling could give way.",
    ],
    relatedServiceNote:
      "The cause may require ceiling, structural, roofing, plumbing or electrical expertise. Confirm the right professionals, access permissions, scope and costs before work.",
    processTitle: "How a Sagging Ceiling Can Be Assessed",
    processIntro:
      "Keep clear until a suitably qualified professional has assessed the area and established a safe plan. The appropriate work depends on the findings.",
    processSteps: [
      {
        title: "Assess the ceiling",
        description:
          "The professional should evaluate immediate risks, access and possible causes without requiring occupants to enter the affected area.",
      },
      {
        title: "Address the source",
        description:
          "Discuss the findings, necessary specialists and proposed sequence; structural concerns require appropriate professional assessment and approvals.",
      },
      {
        title: "Discuss repair or replacement",
        description:
          "If replacement is recommended, confirm the materials, support, scope and costs in writing before agreeing to work.",
      },
      {
        title: "Finish and paint",
        description:
          "Confirm whether finishing, painting and cleanup are included, and discuss any colour-matching limitations.",
      },
    ],
    propertyTypesIntro:
      "Sagging can occur in different property types. Shared areas or access to another unit may require permission and coordination.",
    faqs: [
      {
        question: "Is a sagging ceiling an emergency?",
        answer:
          "A sagging ceiling can fall without warning. Keep people away; do not go underneath, touch it or retrieve belongings. Leave the area and contact emergency services if there is immediate danger, and seek urgent professional assessment.",
      },
      {
        question: "What causes a ceiling to sag?",
        answer:
          "Possible causes include moisture damage, weakened support or added loads. Appearance alone does not establish the cause; keep clear and seek urgent professional assessment.",
      },
      {
        question: "Can a sagging ceiling be repaired, or does it need replacing?",
        answer:
          "The choice depends on a professional assessment of the materials and support. Keep clear and do not attempt to reinforce or replace it yourself.",
      },
      {
        question: "Will the sag get worse over time?",
        answer:
          "It may worsen or fall without warning, but timing cannot be predicted from appearance. Keep clear and seek urgent assessment; contact emergency services if there is immediate danger.",
      },
      {
        question: "Should I be concerned about ceiling sag in a bathroom?",
        answer:
          "Treat any sagging ceiling as a potential falling hazard. Keep clear, do not approach water near electrical equipment, and seek urgent professional assessment.",
      },
    ],
    relatedProblems: [
      "water-damaged-ceiling",
      "cracked-ceiling",
      "old-plaster-ceiling",
      "ceiling-stains",
    ],
  },
  {
    ...ceilingBase,
    slug: "water-damaged-ceiling",
    name: "Water-Damaged Ceiling",
    title: "Renovix Home Services | Water-Damaged Ceiling in KL & Selangor",
    metaDescription:
      "Water damage on a ceiling in Kuala Lumpur & Selangor — stains, bubbling, sagging and leaking roofs or pipes. Learn the causes, warning signs, repair solutions and when to call a professional.",
    h1: "Water-Damaged Ceiling",
    subtitle:
      "Ceiling stains or dampness can have several causes. Keep clear of sagging or bulging areas and water near electrical equipment; seek urgent professional assessment. If there is immediate danger, leave and contact emergency services.",
    whatItMeans: [
      "Staining, peeling paint or visible damage may be associated with current or past moisture, condensation or other conditions. Appearance alone does not establish the source or whether a leak is active.",
      "A sagging or bulging ceiling may fall without warning. Do not stand below, touch, pierce or support it, or enter the affected area to retrieve belongings. Water near electrical equipment is also hazardous; keep clear and arrange appropriate professional help.",
    ],
    commonCauses: [
      "A leaking or damaged roof allowing rainwater through.",
      "A leaking pipe, gutter or water tank above the ceiling.",
      "A plumbing fixture or aircond leak in the space above.",
      "Water pooling on a flat roof or slab and seeping through.",
      "A leaking shower or bathroom unit above a ceiling.",
      "Condensation or long-term dampness in the ceiling cavity.",
    ],
    warningSigns: [
      "A brown, yellow or dark stain appearing on the ceiling.",
      "Paint bubbling, peeling or cracking around the stain.",
      "A soft, spongy or bulging patch on the ceiling.",
      "A drips or a musty smell, or a section that starts to sag.",
    ],
    solutions: [
      {
        title: "Assess possible moisture sources",
        description:
          "A suitably qualified professional should assess the hazard, safe access and possible sources; hidden conditions may require further investigation.",
      },
      {
        title: "Repair the damaged ceiling",
        description:
          "Repair or replacement depends on the professional assessment, materials and support. Do not attempt work yourself; agree the scope and costs in writing.",
      },
      {
        title: "Address any mould",
        description:
          "Do not disturb suspected mould. Discuss exposure concerns and whether a qualified mould remediation specialist is needed.",
      },
      {
        title: "Refinish and repaint",
        description:
          "Discuss drying, finish limitations and whether painting is included in the written quotation.",
      },
    ],
    whenToCall: [
      "There is a visible water stain or a dripping ceiling.",
      "The ceiling is soft, bulging or starting to sag.",
      "A leak returns after you have fixed the stain.",
      "You need the source traced — especially if it may come from a neighbouring unit.",
    ],
    relatedServiceNote:
      "The cause may require ceiling, structural, roofing, plumbing or electrical expertise. Confirm appropriate professionals, permissions, scope and costs in writing.",
    processTitle: "How Ceiling Moisture Can Be Assessed",
    processIntro:
      "Keep clear of hazards until a suitably qualified professional assesses the area and establishes a safe plan. Work depends on the findings.",
    processSteps: [
      {
        title: "Trace the water source",
        description:
          "Assess the immediate risks, safe access and possible moisture sources; further investigation may be needed.",
      },
      {
        title: "Discuss the findings",
        description:
          "Discuss the findings, necessary specialists and proposed sequence; structural concerns require appropriate professional assessment and approvals.",
      },
      {
        title: "Repair the ceiling",
        description:
          "If repair or replacement is recommended, confirm the materials, support, scope and cost in writing.",
      },
      {
        title: "Repaint the area",
        description:
          "Discuss drying, suitable finishes, colour-matching limits and whether painting is included.",
      },
    ],
    propertyTypesIntro:
      "Ceiling moisture concerns can occur in different property types. Shared areas or access to another unit may require permission and coordination.",
    faqs: [
      {
        question: "Why has a brown stain appeared on my ceiling?",
        answer:
          "A stain may have several causes, including past or current moisture or condensation. Colour alone does not establish its source or whether a leak is active.",
      },
      {
        question: "Do I need to fix the leak or the ceiling first?",
        answer:
          "First keep clear of hazards and get a professional assessment. Discuss the moisture source, any necessary specialist work and the repair sequence before agreeing to work.",
      },
      {
        question: "Can a water-damaged ceiling be repaired without replacing it?",
        answer:
          "Repair or replacement depends on a professional assessment of materials, support and moisture. Do not touch or stand beneath a sagging or bulging ceiling.",
      },
      {
        question: "Is a ceiling leak the responsibility of the unit above?",
        answer:
          "Responsibility depends on the findings, relevant rules and circumstances. Contact building management or the property owner and obtain necessary permissions; seek appropriate advice where responsibility is disputed.",
      },
      {
        question: "How quickly should I act on a ceiling leak?",
        answer:
          "Seek prompt assessment. If the ceiling sags or bulges, keep clear and do not touch it; stay away from water near electrical equipment. For immediate danger, leave and contact emergency services.",
      },
    ],
    relatedProblems: [
      "sagging-ceiling",
      "ceiling-stains",
      "cracked-ceiling",
      "roof-leakage",
    ],
  },
  {
    ...ceilingBase,
    slug: "ceiling-stains",
    name: "Ceiling Stains",
    title: "Renovix Home Services | Ceiling Stain Repair in KL & Selangor",
    metaDescription:
      "Stained ceiling in Kuala Lumpur & Selangor — water marks, yellowing and discolouration repaired. Learn the causes, warning signs, the right treatment and when to call a professional.",
    h1: "Ceiling Stains",
    subtitle:
      "Ceiling stains are usually a moisture mark, not just a cosmetic blemish. Renovix treats the cause and restores a clean ceiling.",
    whatItMeans: [
      "A ceiling stain is a discolouration on the ceiling, most often a yellow-brown water mark, but it can also be a dark patch from mould, a damp spot, or a greyish area from old smoke or dirt. A water mark is the most common type and is a sign that moisture is coming through the ceiling from above. Left untreated, that moisture can spread, weaken the board and, in some cases, lead to a sag or a leak.",
      "Ceiling stains are easy to ignore because they are often high up and out of the way, but they should not be painted over without finding the cause. If the underlying moisture is still present, the stain will bleed back through, the paint will bubble, or the damp will spread. A lasting fix finds and stops the moisture, then cleans and repaints the affected area.",
    ],
    commonCauses: [
      "A slow leak from a roof, pipe or fixture above the ceiling.",
      "Condensation and humidity in a bathroom or kitchen ceiling.",
      "Old water damage that was never fully treated or repainted.",
      "Mould or mildew growing in the damp area.",
      "Smoke or soot staining from a cooking or heating source.",
      "Dirt and age discolouring the ceiling over time.",
    ],
    warningSigns: [
      "A yellow-brown or dark patch on the ceiling that grows slowly.",
      "The stain darkening or spreading after a heavy rain.",
      "A stain accompanied by bubbling paint or a damp smell.",
      "Multiple stains or a stain that is soft to the touch.",
    ],
    solutions: [
      {
        title: "Identify the stain type",
        description:
          "We determine whether the stain is from water, mould, smoke or age so it is treated correctly.",
      },
      {
        title: "Find and stop the moisture",
        description:
          "Where water is the cause, we trace the source and coordinate the repair before treating the stain.",
      },
      {
        title: "Treat and seal the stain",
        description:
          "The stain is cleaned or sealed with a stain blocker so it cannot bleed through the new paint.",
      },
      {
        title: "Repaint the ceiling",
        description:
          "The affected area is repainted and matched to give the ceiling a clean, even finish.",
      },
    ],
    whenToCall: [
      "A stain keeps coming back or grows after you paint over it.",
      "The stain is accompanied by a leak, a smell or a soft patch.",
      "The ceiling is stained in multiple places.",
      "You cannot tell what is causing the discolouration.",
    ],
    relatedServiceNote:
      "Ceiling stain treatment is handled by our ceiling and painting teams. Where a leak is the cause, we coordinate with waterproofing.",
    processTitle: "How We Treat Ceiling Stains",
    processIntro:
      "Treating a ceiling stain properly means stopping the cause and sealing it before painting. Here is the process.",
    processSteps: [
      {
        title: "Assess the stain",
        description:
          "We look at the type of stain and whether it is active or old.",
      },
      {
        title: "Find the moisture source",
        description:
          "If water is involved, we locate the leak and coordinate its repair.",
      },
      {
        title: "Treat and seal",
        description:
          "The stain is treated and sealed so it will not bleed through.",
      },
      {
        title: "Repaint the area",
        description:
          "The ceiling is repainted and finished to match the surrounding surface.",
      },
    ],
    propertyTypesIntro:
      "Ceiling stains affect every property type, and are common in top-floor homes and rooms below a bathroom or roof.",
    faqs: [
      {
        question: "Can I just paint over a ceiling stain?",
        answer:
          "Not reliably. If the stain is from water, the moisture can still be present and the stain will bleed through. A stain blocker and stopping the cause give a lasting result.",
      },
      {
        question: "Why does a brown stain keep coming back?",
        answer:
          "That usually means there is still a moisture source feeding the stain. Painting over it repeatedly will not help — the leak needs to be found and fixed.",
      },
      {
        question: "Are ceiling stains always water damage?",
        answer:
          "Most water-mark stains are, but stains can also come from mould, smoke or age. We identify the type so the right treatment is used.",
      },
      {
        question: "How do I know if a stain is active?",
        answer:
          "An active stain tends to grow, darken or spread after rain or heavy use. If it feels damp or smells musty, the moisture is probably still there.",
      },
      {
        question: "Will the stain show through again after repainting?",
        answer:
          "If the stain is properly treated and sealed and the moisture source is stopped, it should not show through. That is why we treat the cause, not just the surface.",
      },
    ],
    relatedProblems: [
      "water-damaged-ceiling",
      "water-stains",
      "sagging-ceiling",
      "mouldy-walls",
    ],
  },
  {
    ...ceilingBase,
    slug: "old-plaster-ceiling",
    name: "Old Plaster Ceiling",
    title: "Renovix Home Services | Old Plaster Ceiling Repair",
    metaDescription:
      "Old, cracked or crumbling plaster ceilings in Kuala Lumpur & Selangor? Learn the causes, warning signs, repair and replacement solutions, and when to call a ceiling professional.",
    h1: "Old Plaster Ceiling",
    subtitle:
      "Old plaster ceilings crack, sag and lose strength with age. Renovix repairs or replaces them with a safe, modern ceiling.",
    whatItMeans: [
      "An old plaster ceiling is a traditional ceiling finished with plaster, often in an older terraced house or a building from an earlier era. Over time, plaster ceilings can crack, become brittle, develop a powdery surface, or sag where the plaster has lost its grip on the lath or board beneath. They can also hold heat poorly and are more difficult to work with when adding modern lighting or a false ceiling.",
      "Old plaster ceilings are not simply a cosmetic issue. As the plaster weakens, small sections can drop or a whole ceiling can be at risk, especially if it has been exposed to moisture over the years. Many homeowners choose to replace an old plaster ceiling with a modern plasterboard ceiling, which is lighter, safer and easier to fit with insulation and downlights, while others prefer to repair and preserve the original look.",
    ],
    commonCauses: [
      "Age, with the plaster and lath degrading over many years.",
      "An old ceiling system built with lath and plaster that has lost its bond.",
      "Moisture and water penetration weakening the plaster.",
      "Movement in the building opening cracks in the plaster.",
      "The weight of the plaster ceiling being poorly supported over spans.",
      "Outdated construction methods that modern standards have moved away from.",
    ],
    warningSigns: [
      "A powdery, crumbling or flaking plaster surface.",
      "Cracks that run through the ceiling and are widening.",
      "The ceiling sagging or sections that feel loose or spongy.",
      "Loose or falling plaster dust or small pieces.",
    ],
    solutions: [
      {
        title: "Assess the ceiling condition",
        description:
          "We inspect whether the old plaster ceiling can be repaired and preserved or is better replaced.",
      },
      {
        title: "Overboard or replace",
        description:
          "Where a sound ceiling is retained, we can overboard with new plasterboard; where it is failing, we replace it.",
      },
      {
        title: "Install a modern false ceiling",
        description:
          "We can install a modern plasterboard ceiling with insulation and downlight cut-outs for a clean finish.",
      },
      {
        title: "Finish and paint",
        description:
          "The new or repaired ceiling is finished, skimmed and painted to match the room.",
      },
    ],
    whenToCall: [
      "The plaster ceiling is cracking, crumbling or powdery.",
      "A section is sagging or feels loose.",
      "You are replacing the ceiling to update a renovation.",
      "You want to add downlights or insulation to an old ceiling.",
    ],
    relatedServiceNote:
      "Old plaster ceiling work is a ceiling and partition job. We also coordinate with electrical and painting where wiring and finishing are involved.",
    processTitle: "How We Replace an Old Plaster Ceiling",
    processIntro:
      "Replacing an old plaster ceiling is safer and cleaner when it is done properly. Here is the process.",
    processSteps: [
      {
        title: "Assess and plan",
        description:
          "We inspect the ceiling and agree on whether to repair, overboard or replace it.",
      },
      {
        title: "Prepare the room",
        description:
          "We protect the room and plan the work, including any wiring for lights and fans.",
      },
      {
        title: "Install the new ceiling",
        description:
          "The old ceiling is removed or overboarded, and a new plasterboard ceiling is installed with proper support.",
      },
      {
        title: "Finish and paint",
        description:
          "The ceiling is finished, skimmed and painted so it is smooth and clean.",
      },
    ],
    propertyTypesIntro:
      "Old plaster ceilings are most common in older terraced houses, semi-Ds and older commercial buildings.",
    faqs: [
      {
        question: "Should I repair or replace an old plaster ceiling?",
        answer:
          "It depends on its condition. If the plaster is sound, it can be repaired or overboarded. If it is cracking, crumbling or sagging, replacement is often safer and cheaper in the long run.",
      },
      {
        question: "Why are old plaster ceilings replaced?",
        answer:
          "They can weaken with age, crack, sag and hold less heat. Replacing with a modern plasterboard ceiling is lighter, safer and easier to fit with insulation, downlights and a cleaner finish.",
      },
      {
        question: "Is it safe to have an old plaster ceiling checked?",
        answer:
          "Yes, and it is worth doing if you are seeing cracking, powdering or sagging. Checking it early can prevent a section from dropping.",
      },
      {
        question: "Can I add downlights to an old plaster ceiling?",
        answer:
          "It can be done, but cutting into an old ceiling is riskier and requires care. Replacing or overboarding often gives a cleaner result when you want to add lighting.",
      },
      {
        question: "Does replacing a ceiling affect my renovation timeline?",
        answer:
          "It is best planned at the renovation stage. Replacing a ceiling is quicker during a renovation before painting and other finishing work, and it lets wiring run cleanly.",
      },
    ],
    relatedProblems: [
      "cracked-ceiling",
      "sagging-ceiling",
      "water-damaged-ceiling",
      "ceiling-stains",
    ],
  },
];
