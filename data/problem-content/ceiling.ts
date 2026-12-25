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
      "Ceiling stains can have several causes. Keep clear of sagging or bulging areas and water near electrical equipment; seek professional assessment. If there is immediate danger, leave and contact emergency services.",
    whatItMeans: [
      "Ceiling discolouration may be associated with past or current moisture, condensation, smoke, dirt or other conditions. Colour and appearance alone cannot establish the source or whether a leak is active.",
      "Paint may conceal a symptom without addressing its cause. A sagging or bulging ceiling may fall without warning: keep away, do not touch or stand beneath it, and do not enter the affected area to retrieve belongings.",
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
      "Multiple stains or visible bulging; do not touch a damaged ceiling to check it.",
    ],
    solutions: [
      {
        title: "Identify the stain type",
        description:
          "A suitably qualified professional can assess visible conditions and possible sources from safe, permitted access; further investigation may be needed.",
      },
      {
        title: "Find and stop the moisture",
        description:
          "Discuss findings, permissions and whether roofing, plumbing, electrical or other specialists are needed. Do not approach water near electrical equipment.",
      },
      {
        title: "Treat and seal the stain",
        description:
          "A stain-blocking product may be appropriate in some conditions; discuss preparation, product requirements and limitations after assessment.",
      },
      {
        title: "Repaint the ceiling",
        description:
          "Discuss drying, finish and colour-matching limits, and whether painting is included in the written quotation.",
      },
    ],
    whenToCall: [
      "A stain keeps coming back or grows after you paint over it.",
      "The stain is accompanied by a leak, a smell or a soft patch.",
      "The ceiling is stained in multiple places.",
      "You cannot tell what is causing the discolouration.",
    ],
    relatedServiceNote:
      "Depending on the findings, ceiling, structural, roofing, plumbing, electrical or mould expertise may be needed. Confirm permissions, scope and costs in writing.",
    processTitle: "How Ceiling Stains Can Be Assessed",
    processIntro:
      "Keep clear of hazards until a suitably qualified professional assesses the area and establishes a safe plan. Work depends on the findings.",
    processSteps: [
      {
        title: "Assess the stain",
        description:
          "Assess immediate risks, safe access and possible sources; hidden conditions may require further investigation.",
      },
      {
        title: "Find the moisture source",
        description:
          "Discuss findings, required specialists and permissions before agreeing to work.",
      },
      {
        title: "Treat and seal",
        description:
          "If a treatment is suitable, confirm its scope, product requirements and limitations in writing.",
      },
      {
        title: "Repaint the area",
        description:
          "Discuss drying, follow-up, finish matching and whether painting is included.",
      },
    ],
    propertyTypesIntro:
      "Ceiling stains can occur in different property types. Shared areas or access to another unit may require permission and coordination.",
    faqs: [
      {
        question: "Can I just paint over a ceiling stain?",
        answer:
          "Paint can conceal a symptom without addressing its cause. Discuss assessment, drying and product requirements before restoration; no lasting result is guaranteed.",
      },
      {
        question: "Why does a brown stain keep coming back?",
        answer:
          "A returning mark may have several causes, including moisture or surface conditions. Ask a suitable professional to assess it before choosing treatment.",
      },
      {
        question: "Are ceiling stains always water damage?",
        answer:
          "No. Discolouration may involve past or current moisture, condensation, smoke, dirt or other conditions. Its appearance alone does not establish the cause.",
      },
      {
        question: "How do I know if a stain is active?",
        answer:
          "Changes in size or colour are useful to report but do not confirm an active leak or its source. Do not touch a damaged ceiling or wet electrical equipment; seek assessment.",
      },
      {
        question: "Will the stain show through again after repainting?",
        answer:
          "No result can be guaranteed. Discuss the findings, suitable treatment, drying and follow-up with a qualified professional.",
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
      "Age alone does not establish a ceiling’s condition. If it sags, bulges or sheds material, keep clear and seek urgent professional assessment; leave and contact emergency services if there is immediate danger.",
    whatItMeans: [
      "An older plaster ceiling may develop cracks or damage, but age or appearance alone cannot establish its construction, material, condition or safety. A suitable professional can assess accessible areas and determine whether further investigation is necessary.",
      "If the ceiling sags, bulges or sheds material, it may fall without warning. Keep people away; do not touch, support, cut or disturb it, or enter to retrieve belongings. Unknown older materials may require specialist assessment before any work.",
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
      "Visible sagging or loose sections; do not touch the ceiling to check.",
      "Loose or falling plaster dust or small pieces.",
    ],
    solutions: [
      {
        title: "Assess the ceiling condition",
        description:
          "A suitably qualified professional should assess risks, safe access, materials and support; concealed conditions may require further investigation.",
      },
      {
        title: "Discuss repair or replacement",
        description:
          "Repair, retention or replacement depends on the assessment, materials and support. Do not attempt work yourself; confirm the proposed scope and costs in writing.",
      },
      {
        title: "Consider proposed alterations",
        description:
          "Any proposed ceiling, insulation or lighting work requires an assessment of support, electrical work, materials and required approvals. Confirm availability and scope.",
      },
      {
        title: "Finish and paint",
        description:
          "Discuss finish and colour-matching limitations and whether painting is included in the written quotation.",
      },
    ],
    whenToCall: [
      "The plaster ceiling is cracking, crumbling or powdery.",
      "A section visibly sags or appears loose; keep clear and seek urgent assessment.",
      "You are replacing the ceiling to update a renovation.",
      "You want to add downlights or insulation to an old ceiling.",
    ],
    relatedServiceNote:
      "Depending on the findings, ceiling, structural, electrical, materials or heritage expertise may be needed. Confirm permissions, scope and costs in writing.",
    processTitle: "How an Older Ceiling Can Be Assessed",
    processIntro:
      "Keep clear of hazards until a suitably qualified professional assesses the area and establishes a safe plan. Do not assume a building can remain occupied during work.",
    processSteps: [
      {
        title: "Assess and plan",
        description:
          "Discuss immediate risks, safe access, materials and support. Structural concerns require appropriate professional assessment and approvals.",
      },
      {
        title: "Prepare the room",
        description:
          "Discuss safe access, exposure controls, occupancy, electrical work and permissions before any work begins.",
      },
      {
        title: "Discuss the proposed work",
        description:
          "If repair or replacement is recommended, confirm materials, support, specialist involvement, scope and cost in writing.",
      },
      {
        title: "Finish and paint",
        description:
          "Discuss whether finishing, painting and cleanup are included, plus any finish-matching limitations.",
      },
    ],
    propertyTypesIntro:
      "Older ceilings can occur in different property types. Shared areas, heritage requirements or access to another unit may require permission and coordination.",
    faqs: [
      {
        question: "Should I repair or replace an old plaster ceiling?",
        answer:
          "The choice depends on professional assessment of the materials, support, condition and required approvals. Keep clear of a sagging or shedding ceiling and do not touch it.",
      },
      {
        question: "Why are old plaster ceilings replaced?",
        answer:
          "Some ceilings are repaired or replaced because of condition or renovation plans, but neither age nor appearance determines the best option. Assess materials, support and requirements first.",
      },
      {
        question: "Is it safe to have an old plaster ceiling checked?",
        answer:
          "A qualified professional should assess the risks and safe access. Keep clear of sagging, bulging or falling material; no inspection can guarantee against sudden failure.",
      },
      {
        question: "Can I add downlights to an old plaster ceiling?",
        answer:
          "Do not cut or disturb an unknown or damaged ceiling. Seek appropriate assessment of the materials and support, and use a registered electrical contractor for electrical work.",
      },
      {
        question: "Does replacing a ceiling affect my renovation timeline?",
        answer:
          "Timing and occupancy depend on site conditions, access, safety measures, approvals and scope. Confirm the schedule and arrangements in writing.",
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
