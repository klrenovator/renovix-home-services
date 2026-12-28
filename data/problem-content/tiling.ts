import type { ProblemDetail, ProblemPropertyType } from "./types";

const tilingPropertyTypes: ProblemPropertyType[] = [
  {
    label: "Condominium",
    note: "Check building-management permissions, access and any rules for wet areas.",
  },
  {
    label: "Apartment",
    note: "Confirm access, management requirements and any limits on work or noise.",
  },
  {
    label: "Terrace House",
    note: "Discuss affected rooms, access and the proposed scope before work.",
  },
  {
    label: "Semi-D & Bungalow",
    note: "Outdoor exposure, access and the affected area may need assessment.",
  },
  {
    label: "Shop & Office",
    note: "Agree access, operating hours, safety arrangements and any business restrictions.",
  },
  {
    label: "New Homes",
    note: "Check handover, builder or warranty requirements before arranging independent work.",
  },
];

const tilingAreasNote =
  "Tile service enquiries in Kuala Lumpur and Selangor are assessed case by case; confirm location and availability.";

const tilingBase = {
  category: "tiling" as const,
  relatedService: "tiling",
  relatedServices: ["waterproofing", "plumbing", "flooring", "general-renovation"],
  propertyTypes: tilingPropertyTypes,
  areasNote: tilingAreasNote,
};

export const tilingProblems: ProblemDetail[] = [
  {
    ...tilingBase,
    areasNote: "Tile service enquiries in Kuala Lumpur and Selangor are assessed case by case; confirm location and availability.",
    slug: "broken-tile-repair",
    name: "Broken Tile Repair",
    title: "Renovix Home Services | Broken Tile Repair in KL & Selangor",
    metaDescription:
      "Broken and chipped tile repair in Kuala Lumpur and Selangor: discuss safe removal, replacement, matching and a written quotation.",
    h1: "Broken Tile Repair",
    subtitle:
      "Chipped, broken or loose tiles can have different causes. Assess the tile and surrounding area before choosing a repair.",
    whatItMeans: ["A tile may be chipped, cracked or broken. The extent and location determine what can be assessed and which options may be suitable.","Damage may result from impact, movement, installation conditions or other factors. A hollow sound alone does not prove failure or identify its cause."],
    commonCauses: ["Impact, wear or loading may affect a tile.","Movement of the substrate or floor may be relevant.","Installation conditions or product compatibility may need assessment.","Temperature and exposure may contribute depending on the site.","Moisture can have several sources and may require investigation.","Suspected structural movement or damage requires appropriate professional assessment and applicable approvals."],
    warningSigns: ["Visible cracks, chips or missing material.","A loose or changing tile or joint.","Sharp edges or movement underfoot; keep people away from unsafe areas.","Dampness, staining or other changes nearby."],
    solutions: [
      {
        title: "Assess the tile",
        description:
          "Assess damage, substrate, possible causes and safe access; further investigation may be needed.",
      },
      {
        title: "Discuss repair or replacement",
        description:
          "A local repair may be possible after assessment; confirm removal, protection and risk of damage.",
      },
      {
        title: "Consider matching",
        description:
          "Replacement availability, shade, size and finish vary; an exact match is not guaranteed.",
      },
      {
        title: "Confirm related work",
        description:
          "Discuss preparation, joints, disposal, curing and any moisture or structural assessment in the quotation.",
      },
    ],
    whenToCall: ["The tile is cracked, chipped, loose or changing.","Sharp edges or movement make the area unsafe.","Nearby tiles, joints or the substrate show changes.","Moisture or suspected structural damage needs assessment."],
    relatedServiceNote:
      "Discuss tile repair, replacement and any specialist work as separate possible scopes; confirm availability, materials and charges in a written quotation.",
    processTitle: "Assessing tile damage",
    processIntro:
      "The work depends on the assessment and selected materials; agree the proposed scope in the written quotation.",
    processSteps: [
      {
        title: "Assess safely",
        description:
          "Observe the affected tile, surrounding area and possible causes. Sound alone does not prove failure.",
      },
      {
        title: "Agree the work",
        description:
          "Confirm scope, safe access, removal, protection and potential damage to adjacent finishes.",
      },
      {
        title: "Confirm materials",
        description:
          "Discuss replacement supply, compatibility, matching limitations and any substrate preparation.",
      },
      {
        title: "Finish and follow up",
        description:
          "Confirm joint treatment, curing, cleaning, disposal and charges; no permanent result is guaranteed.",
      },
    ],
    propertyTypesIntro:
      "Discuss safe access and any building-management requirements; availability in Kuala Lumpur and Selangor is case by case.",
    faqs: [
      {
        question: "Can a broken tile be repaired without replacing it?",
        answer:
          "A small chip may be suitable for cosmetic treatment, but the tile and substrate require assessment. Discuss limitations and costs.",
      },
      {
        question: "Do you need to replace the whole floor if one tile is broken?",
        answer:
          "A local replacement may be possible, depending on the tile, substrate and safe access. Confirm the proposed scope and any removal in writing.",
      },
      {
        question: "Can you match an old or discontinued tile?",
        answer:
          "An exact match may not be available. Discuss replacement supply, colour or size differences, alternatives and charges in the quotation.",
      },
      {
        question: "How long does a broken tile replacement take?",
        answer:
          "Timing depends on access, preparation, materials and product curing. Request a project-specific schedule before work.",
      },
      {
        question: "Why did my tile break even though nothing hit it?",
        answer:
          "Damage can have several causes, including impact, movement and installation conditions. Arrange an assessment; a hollow sound alone does not establish the cause.",
      },
    ],
    relatedProblems: [
      "cracked-tile-repair",
      "loose-tile-repair",
      "hollow-tile-problems",
      "bathroom-tile-problems",
    ],
  },
  {
    ...tilingBase,
    areasNote: "Tile service enquiries in Kuala Lumpur and Selangor are assessed case by case; confirm location and availability.",
    slug: "cracked-tile-repair",
    name: "Cracked Tile Repair",
    title: "Renovix Home Services | Cracked Tile Repair in KL & Selangor",
    metaDescription:
      "Cracked tile assessment in Kuala Lumpur and Selangor: discuss possible movement, substrate condition and repair options.",
    h1: "Cracked Tile Repair",
    subtitle:
      "Cracked tiles can have different causes. Assess the tile, substrate and possible movement before choosing work.",
    whatItMeans: ["A crack may be superficial or involve more of the tile. Appearance alone does not determine the cause or the condition beneath it.","Damage may involve impact, movement, installation conditions or moisture. Suspected structural damage requires appropriate professional assessment and any applicable approvals."],
    commonCauses: ["Point loads, impact or other stress may be relevant.","A crack across tiles may relate to movement, but requires assessment.","Substrate condition and installation details may need investigation.","Temperature and exposure can contribute depending on the site.","Moisture can have several sources and may require investigation.","Suspected structural movement or damage requires appropriate professional assessment and applicable approvals."],
    warningSigns: ["A visible hairline or wider crack across a tile.","Cracks across adjacent tiles or changing joints.","A loose tile or sharp edge; avoid unsafe areas.","Nearby dampness, staining or changes to the substrate."],
    solutions: [
      {
        title: "Investigate the crack",
        description:
          "Discuss the pattern, site conditions and possible causes; further investigation may be needed.",
      },
      {
        title: "Consider surface treatment",
        description:
          "A cosmetic treatment may be suitable in some cases after assessment; discuss appearance and limitations.",
      },
      {
        title: "Consider replacement",
        description:
          "If proposed, confirm removal, matching, substrate preparation and damage risk.",
      },
      {
        title: "Escalate structural concerns",
        description:
          "Suspected structural movement or damage needs appropriate professional assessment and approvals.",
      },
    ],
    whenToCall: ["The tile is cracked, chipped, loose or changing.","Sharp edges or movement make the area unsafe.","Nearby tiles, joints or the substrate show changes.","Moisture or suspected structural damage needs assessment."],
    relatedServiceNote:
      "Discuss tile repair, replacement and any specialist work as separate possible scopes; confirm availability, materials and charges in a written quotation.",
    processTitle: "Assessing tile damage",
    processIntro:
      "The work depends on the assessment and selected materials; agree the proposed scope in the written quotation.",
    processSteps: [
      {
        title: "Observe the pattern",
        description:
          "Assess the tile, adjacent joints and changes without assuming the cause from sound or appearance.",
      },
      {
        title: "Assess the substrate",
        description:
          "Discuss whether further investigation, safe access or specialist assessment is needed.",
      },
      {
        title: "Agree the proposed repair",
        description:
          "Confirm treatment or replacement, materials, possible damage and charges in writing.",
      },
      {
        title: "Confirm follow-up",
        description:
          "Discuss curing, finish, limitations and any further monitoring; no permanent result is guaranteed.",
      },
    ],
    propertyTypesIntro:
      "Discuss safe access and any building-management requirements; availability in Kuala Lumpur and Selangor is case by case.",
    faqs: [
      {
        question: "Can a hairline crack be filled instead of replacing the tile?",
        answer:
          "A surface treatment may be possible after assessment, but suitability depends on the crack, tile and substrate. Confirm the work and limitations in writing.",
      },
      {
        question: "Will a cracked tile eventually break?",
        answer:
          "A crack may change or remain stable; it is not possible to predict failure from appearance alone. Arrange an assessment if the condition changes or the area is unsafe.",
      },
      {
        question: "Why do several tiles crack in a line?",
        answer:
          "A line of cracks may have several causes, including movement. Suspected structural damage requires assessment by an appropriate professional.",
      },
      {
        question: "Do cracked balcony tiles need urgent attention?",
        answer:
          "Outdoor exposure may be relevant, but a crack alone does not establish a leak or its urgency. Avoid unsafe areas and arrange appropriate assessment.",
      },
      {
        question: "How much of the tile is removed for a repaired crack?",
        answer:
          "Removal depends on the assessed tile, substrate and chosen method. Confirm the extent, potential damage, reinstatement and charges in the written quotation.",
      },
    ],
    relatedProblems: [
      "broken-tile-repair",
      "hollow-tile-problems",
      "uneven-tiles",
      "water-seepage-through-tiles",
    ],
  },
  {
    ...tilingBase,
    areasNote: "Tile service enquiries in Kuala Lumpur and Selangor are assessed case by case; confirm location and availability.",
    slug: "loose-tile-repair",
    name: "Loose Tile Repair",
    title: "Renovix Home Services | Loose Tile Repair in KL & Selangor",
    metaDescription:
      "Loose or lifting tile assessment in Kuala Lumpur and Selangor: discuss movement, possible causes and repair options.",
    h1: "Loose Tile Repair",
    subtitle:
      "A loose or raised tile may be a trip or sharp-edge hazard. Keep clear and arrange an assessment before choosing a repair.",
    whatItMeans: ["A loose tile may move or lift, but the cause cannot be confirmed from appearance or sound alone.","Movement, installation conditions or moisture may be relevant. Further investigation may be needed, especially where several tiles are affected."],
    commonCauses: ["Impact, wear or loading may affect a tile.","Movement of the substrate or floor may be relevant.","Installation conditions or product compatibility may need assessment.","Temperature and exposure may contribute depending on the site.","Moisture can have several sources and may require investigation.","Suspected structural movement or damage requires appropriate professional assessment and applicable approvals."],
    warningSigns: ["A tile that moves or lifts underfoot; keep clear of unsafe areas.","Raised edges or broken pieces that may cause trips or cuts.","Changing joints or cracks around the tile.","Dampness or staining near the affected area."],
    solutions: [
      {
        title: "Assess the tile",
        description:
          "Assess damage, substrate, possible causes and safe access; further investigation may be needed.",
      },
      {
        title: "Discuss repair or replacement",
        description:
          "A local repair may be possible after assessment; confirm removal, protection and risk of damage.",
      },
      {
        title: "Consider matching",
        description:
          "Replacement availability, shade, size and finish vary; an exact match is not guaranteed.",
      },
      {
        title: "Confirm related work",
        description:
          "Discuss preparation, joints, disposal, curing and any moisture or structural assessment in the quotation.",
      },
    ],
    whenToCall: ["A tile moves, lifts or creates a trip hazard.","Several tiles or joints are changing.","Cracking or sharp edges are present.","Moisture or seepage needs investigation."],
    relatedServiceNote:
      "Discuss tile repair, replacement and any specialist work as separate possible scopes; confirm availability, materials and charges in a written quotation.",
    processTitle: "Assessing tile damage",
    processIntro:
      "The work depends on the assessment and selected materials; agree the proposed scope in the written quotation.",
    processSteps: [
      {
        title: "Assess safely",
        description:
          "Observe the affected tile, surrounding area and possible causes. Sound alone does not prove failure.",
      },
      {
        title: "Agree the work",
        description:
          "Confirm scope, safe access, removal, protection and potential damage to adjacent finishes.",
      },
      {
        title: "Confirm materials",
        description:
          "Discuss replacement supply, compatibility, matching limitations and any substrate preparation.",
      },
      {
        title: "Finish and follow up",
        description:
          "Confirm joint treatment, curing, cleaning, disposal and charges; no permanent result is guaranteed.",
      },
    ],
    propertyTypesIntro:
      "Discuss safe access and any building-management requirements; availability in Kuala Lumpur and Selangor is case by case.",
    faqs: [
      {
        question: "Can a loose tile be re-glued without removing it?",
        answer:
          "Repair methods depend on assessment of the tile, substrate and installation. Discuss removal, injection where appropriate, limitations and costs with a qualified tiling professional.",
      },
      {
        question: "Why do tiles loosen years after they were installed?",
        answer:
          "Movement, installation conditions, moisture or other factors may be relevant. An assessment is needed; age alone does not identify the cause.",
      },
      {
        question: "Is a loose tile a sign of a bigger problem?",
        answer:
          "Possibly, but the number of loose tiles alone does not diagnose the underlying issue. Assess nearby conditions and investigate further where needed.",
      },
      {
        question: "Can a loose tile cause water damage?",
        answer:
          "Moisture can have several sources; a loose tile alone does not prove water damage or a waterproofing failure. Arrange investigation if dampness or seepage is present.",
      },
      {
        question: "Will the repair be visible?",
        answer:
          "Appearance depends on the tile, joint and materials. Exact matching or an invisible finish may not be possible; confirm alternatives and costs in the quotation.",
      },
    ],
    relatedProblems: [
      "hollow-tile-problems",
      "broken-tile-repair",
      "uneven-tiles",
      "water-seepage-through-tiles",
    ],
  },
  {
    ...tilingBase,
    areasNote: "Tile service enquiries in Kuala Lumpur and Selangor are assessed case by case; confirm location and availability.",
    slug: "hollow-tile-problems",
    name: "Hollow Tile Problems",
    title: "Renovix Home Services | Hollow Tile Problems in KL & Selangor",
    metaDescription:
      "Hollow-sounding tiles in Kuala Lumpur & Selangor: understand possible causes, warning signs and why assessment matters before choosing a repair.",
    h1: "Hollow Tile Problems",
    subtitle:
      "A hollow sound alone does not confirm a failed bond. Assess any movement, cracking, lifting or moisture before deciding whether work is needed.",
    whatItMeans: [
      "A tile may sound hollow or drum-like when tapped, but sound alone cannot identify its cause or confirm bond quality. Tile construction, substrate and installation can affect the sound; an assessment may be needed.",
      "A change in sound is not proof that a tile will lift or crack. Loose, raised or cracked tiles can create sharp edges or a trip hazard; keep clear and arrange assessment. In wet areas, report moisture or seepage so the complete assembly can be investigated rather than assuming the sound identifies the source.",
    ],
    commonCauses: ["Impact, wear or loading may affect a tile.","Movement of the substrate or floor may be relevant.","Installation conditions or product compatibility may need assessment.","Temperature and exposure may contribute depending on the site.","Moisture can have several sources and may require investigation.","Suspected structural movement or damage requires appropriate professional assessment and applicable approvals."],
    warningSigns: [
      "A hollow or drumming sound when you tap the tile with a light object.",
      "The tile sounds hollow across its centre rather than at the edge.",
      "A subtle springiness when you press down on the tile.",
      "Grout that cracks or pops around an otherwise normal-looking tile.",
    ],
    solutions: [
      {
        title: "Survey the full area",
        description:
          "An inspection can consider sound alongside movement, cracks, moisture and other visible conditions. Sound alone does not establish the underlying cause.",
      },
      {
        title: "Consider repair after assessment",
        description:
          "Removal and re-bedding may be options where assessment supports them. Discuss the affected area, substrate preparation and any associated risks before work begins.",
      },
      {
        title: "Replace tiles that are cracked or compromised",
        description:
          "If replacement is appropriate, confirm the availability and appearance of replacement tiles; an exact match may not be possible.",
      },
      {
        title: "Coordinate with waterproofing for moisture",
        description:
          "If moisture or seepage is present, arrange investigation of the source and discuss whether specialist work is needed before reinstating finishes.",
      },
    ],
    whenToCall: [
      "You knock on tiles and hear a hollow sound across a wide area.",
      "A hollow tile is also loose, cracked or lifting.",
      "The hollow area is in a bathroom, shower or balcony.",
      "You notice dampness or seepage near hollow tiles.",
    ],
    relatedServiceNote:
      "Describe the damage and any moisture when requesting an assessment. Confirm the proposed scope, specialist availability, materials and charges in a written quotation.",
    processTitle: "Assessing hollow-sounding tiles",
    processIntro:
      "The appropriate response depends on the assessment. Discuss the findings and proposed scope before any tiles are removed.",
    processSteps: [
      {
        title: "Assess the affected area",
        description:
          "Inspect visible damage, movement and moisture; sound differences may be noted but do not establish bonding condition.",
      },
      {
        title: "Agree whether removal is needed",
        description:
          "If removal is proposed, discuss the affected area, the risk to adjacent finishes and whether replacement tiles are available.",
      },
      {
        title: "Re-prepare the bed",
        description:
          "If tiles are removed, assess and prepare the exposed substrate for the selected installation system.",
      },
      {
        title: "Reset and grout",
        description:
          "If reinstatement is agreed, discuss suitable materials, joints and finish. Grout alone is not a waterproofing system.",
      },
    ],
    propertyTypesIntro:
      "Discuss safe access and any building-management requirements; availability in Kuala Lumpur and Selangor is case by case.",
    faqs: [
      {
        question: "How do I check for hollow tiles at home?",
        answer:
          "A difference in sound alone cannot establish whether a tile is bonded. Note any visible movement, cracks, raised edges or moisture and arrange an assessment; avoid walking on loose or sharp tiles.",
      },
      {
        question: "Do all hollow tiles need to be replaced?",
        answer:
          "Not necessarily. Sound alone does not determine whether monitoring, repair or replacement is suitable; the decision depends on inspection, safety and the condition of the installation.",
      },
      {
        question: "Is a hollow tile dangerous?",
        answer:
          "Sound alone does not establish the risk. Loose, raised or broken tiles can cause injury or trips; keep clear and arrange assessment, especially where moisture or changes are visible.",
      },
      {
        question: "Can hollow tiles be fixed by injecting adhesive underneath?",
        answer:
          "Repair methods depend on the tile, substrate and cause. Ask a qualified tiling professional to assess the area and explain the options and limitations before agreeing to work.",
      },
      {
        question: "If a whole floor sound hollow, what should I do?",
        answer:
          "A wide area of different-sounding tiles does not by itself identify a failure. Seek an assessment of the floor, visible damage and any moisture before deciding on repair or replacement.",
      },
    ],
    relatedProblems: [
      "loose-tile-repair",
      "cracked-tile-repair",
      "uneven-tiles",
      "water-seepage-through-tiles",
    ],
  },
  {
    ...tilingBase,
    areasNote: "Tile service enquiries in Kuala Lumpur and Selangor are assessed case by case; confirm location and availability.",
    slug: "uneven-tiles",
    name: "Uneven Tiles",
    title: "Renovix Home Services | Uneven Tile Floors in KL & Selangor",
    metaDescription:
      "Uneven tiles in Kuala Lumpur and Selangor: discuss raised edges, floor falls, possible causes and assessed repair options.",
    h1: "Uneven Tiles",
    subtitle:
      "Raised tile edges can cause trips. Assess the surface and any intended drainage fall before choosing work.",
    whatItMeans: ["Lippage is a height difference between adjacent tile edges. Its significance depends on the tile, layout, measured conditions and applicable requirements.","A floor may also have an intended slope toward a drain. Lippage and drainage fall are different; do not assume that a wet-area floor should be completely level."],
    commonCauses: ["Tile dimensions, shape or layout may contribute.","The substrate and preparation may need assessment.","Adhesive and installation conditions may be relevant.","Movement or changes after installation may be involved.","Existing floor falls and drain positions require consideration.","Suspected structural movement requires appropriate professional assessment and applicable approvals."],
    warningSigns: ["A raised edge or height difference between adjacent tiles.","A change in the surface or nearby joints.","A possible trip hazard; keep clear of unsafe areas.","Water collecting where drainage performance is a concern."],
    solutions: [
      {
        title: "Assess the surface",
        description:
          "Measure the affected area and consider tile characteristics, existing falls, drainage and access.",
      },
      {
        title: "Discuss local options",
        description:
          "Depending on the assessment, a local repair or replacement may be considered; confirm removal risks and matching.",
      },
      {
        title: "Discuss broader work",
        description:
          "Where appropriate, discuss preparation or retiling, intended drainage fall, materials and specialist requirements.",
      },
      {
        title: "Confirm limitations",
        description:
          "Agree the scope, tolerances or acceptance criteria, finish and charges in a written quotation.",
      },
    ],
    whenToCall: ["A raised edge creates a trip risk.","The surface or joints are changing.","Water collects where drainage is expected.","Proposed works affect a drain or suspected structural issue."],
    relatedServiceNote:
      "Discuss tile repair, replacement and any specialist work as separate possible scopes; confirm availability, materials and charges in a written quotation.",
    processTitle: "Assessing uneven tiles",
    processIntro:
      "The response depends on the measurements, intended fall, site conditions and agreed quotation.",
    processSteps: [
      {
        title: "Assess safely",
        description:
          "Observe the affected surface and keep clear of unsafe edges.",
      },
      {
        title: "Measure and investigate",
        description:
          "Discuss measurements, tile characteristics, falls, drainage and any further investigation.",
      },
      {
        title: "Agree options",
        description:
          "Confirm whether local or broader work is proposed, including access, risk to nearby finishes and matching.",
      },
      {
        title: "Confirm finish",
        description:
          "Agree materials, drainage requirements, curing, acceptance criteria and charges before work.",
      },
    ],
    propertyTypesIntro:
      "Discuss safe access and any building-management requirements; availability in Kuala Lumpur and Selangor is case by case.",
    faqs: [
      {
        question: "What is tile lippage?",
        answer:
          "Lippage is a height difference between adjacent tile edges. Significance depends on the tile and applicable requirements; it does not by itself identify the cause.",
      },
      {
        question: "Can uneven tiles be fixed without removing them?",
        answer:
          "Options depend on the tile, substrate, edge and finish. Grinding can damage finishes and may not be suitable; ask a qualified professional to assess options before any work.",
      },
      {
        question: "Is an uneven floor dangerous?",
        answer:
          "A raised edge can create a trip hazard. Keep clear of unsafe areas; assess drainage separately where water collects.",
      },
      {
        question: "How much does it cost to level a floor before tiling?",
        answer:
          "Cost depends on access, measured conditions, preparation, materials and scope. Request a written quotation; no fixed price is implied.",
      },
      {
        question: "Will leveling clips stop uneven tiles?",
        answer:
          "Levelling clips can assist installation but do not ensure a particular result. Tile shape, substrate, layout, workmanship and product requirements also matter.",
      },
    ],
    relatedProblems: [
      "hollow-tile-problems",
      "loose-tile-repair",
      "tile-grout-problems",
      "bathroom-tile-problems",
    ],
  },
  {
    ...tilingBase,
    areasNote: "Tile service enquiries in Kuala Lumpur and Selangor are assessed case by case; confirm location and availability.",
    slug: "tile-grout-problems",
    name: "Tile Grout Problems",
    title: "Renovix Home Services | Tile Grout Problems in KL & Selangor",
    metaDescription:
      "Tile grout concerns in Kuala Lumpur and Selangor: discuss visible damage, possible moisture sources and a quotation for assessed work.",
    h1: "Tile Grout Problems",
    subtitle:
      "Cracked, loose or stained grout can have several causes. Assess the joints, tiles and possible moisture sources before selecting work.",
    whatItMeans: ["Grout fills joints between tiles; product properties and joint design vary. Grout and tiles alone do not form a waterproofing system.","Changes to joints or nearby tiles warrant assessment. Staining or a hollow sound alone does not establish the cause, tile failure or the condition of waterproofing."],
    commonCauses: ["Wear and cleaning exposure may affect joint material.","Product selection, mixing or installation conditions may be relevant.","Movement of tiles or the substrate may affect joints.","Moisture may have more than one source.","Joint design and product compatibility may need review.","Further investigation can be needed before a cause is identified."],
    warningSigns: ["Missing, cracked or crumbling joint material.","Visible staining or suspected mould.","Changes in joints or nearby tiles.","Dampness or stains near the affected area."],
    solutions: [
      {
        title: "Regrouting the affected area",
        description:
          "Discuss whether regrouting is suitable after assessing the joints, tiles and source.",
      },
      {
        title: "Sealing the grout",
        description:
          "Ask whether a sealer is appropriate for the selected product; it is not a waterproofing system.",
      },
      {
        title: "Repairing individual joints",
        description:
          "Discuss local repair or replacement, matching, scope and any limitations.",
      },
      {
        title: "Addressing the cause",
        description:
          "Investigate possible moisture or movement before selecting treatment; further specialist assessment may be needed.",
      },
    ],
    whenToCall: ["Joint material is missing, cracked or changing.","There is persistent damp, staining or suspected mould.","Tiles are loose, damaged or changing.","There is concern about water below or near electrical equipment; avoid unsafe areas and seek appropriate help."],
    relatedServiceNote:
      "Discuss regrouting, tile repair or waterproofing as separate possible scopes; confirm availability, assessment and charges in a written quotation.",
    processTitle: "How We Regrout Tiles",
    processIntro:
      "The work depends on the condition and selected products; confirm the proposed scope in a written quotation.",
    processSteps: [
      {
        title: "Assess the joints",
        description:
          "Assess visible joints, tiles and possible moisture sources; further investigation may be needed.",
      },
      {
        title: "Remove the old grout",
        description:
          "Confirm proposed removal, protection, disposal and risk of damage.",
      },
      {
        title: "Apply fresh grout",
        description:
          "If agreed, use materials compatible with the assessed joint and follow product instructions.",
      },
      {
        title: "Seal and clean",
        description:
          "Confirm finishing, any sealer, curing, cleaning and charges in the written quotation.",
      },
    ],
    propertyTypesIntro:
      "Grout problems occur in every property type, most visibly in bathrooms, kitchens and high-traffic hallways.",
    faqs: [
      {
        question: "Why does grout crumble and fall out?",
        answer:
          "Wear, product selection, installation, moisture or movement may contribute. Arrange an assessment before determining the cause.",
      },
      {
        question: "Can old grout be cleaned instead of replaced?",
        answer:
          "Cleaning or replacement may be considered depending on the material, condition and cause. Discuss safe treatment and a written scope.",
      },
      {
        question: "How long does a regrout last?",
        answer:
          "Performance varies with product, use, substrate and exposure. No particular lifespan or permanent result is guaranteed.",
      },
      {
        question: "Should grout be replaced before waterproofing a bathroom?",
        answer:
          "The sequence depends on the assessed system and proposed waterproofing work. Tiles and grout alone are not a waterproofing system; confirm preparation, reinstatement and charges in writing.",
      },
      {
        question: "Is it worth sealing grout after regrouting?",
        answer:
          "A sealer may be suitable for some products and conditions. Check manufacturer instructions and confirm whether it is needed and included; sealer alone does not resolve an underlying leak.",
      },
    ],
    relatedProblems: [
      "bathroom-tile-problems",
      "kitchen-tile-problems",
      "water-seepage-through-tiles",
      "uneven-tiles",
    ],
  },
  {
    ...tilingBase,
    areasNote: "Tile service enquiries in Kuala Lumpur and Selangor are assessed case by case; confirm location and availability.",
    slug: "bathroom-tile-problems",
    name: "Bathroom Tile Problems",
    title: "Renovix Home Services | Bathroom Tile Problems in KL & Selangor",
    metaDescription:
      "Bathroom tile concerns in Kuala Lumpur and Selangor: discuss visible damage, possible moisture sources and a quotation for assessed work.",
    h1: "Bathroom Tile Problems",
    subtitle:
      "Cracked, loose or changing bathroom tiles can have different causes. Assess the tiles, substrate, drainage and possible moisture sources before selecting work.",
    whatItMeans: ["Bathroom tile damage may involve impact, movement, installation conditions, moisture or other factors. A hollow sound alone does not prove tile failure.","Tiles and grout alone are not a waterproofing system. Visible signs cannot determine the condition of a concealed membrane; further investigation may be needed."],
    commonCauses: ["Impact, wear or movement may affect tiles.","Substrate condition and installation details may be relevant.","Moisture may have several sources, including plumbing or drainage.","Waterproofing condition may require investigation.","Joint and product compatibility can affect the proposed work.","Suspected structural movement requires appropriate professional assessment and applicable approvals."],
    warningSigns: ["Cracked, loose or changing tiles.","Stained or deteriorating joints.","Persistent moisture or a damp smell.","A stain or damp area on an adjacent wall or ceiling."],
    solutions: [
      {
        title: "Assess tile repair",
        description:
          "Discuss local repair, matching, removal risk and reinstatement after assessment.",
      },
      {
        title: "Assess the wet-area system",
        description:
          "Discuss drainage, waterproofing condition and product compatibility; further investigation may be required.",
      },
      {
        title: "Discuss joint treatment",
        description:
          "Confirm the selected grout or sealant; neither alone is a waterproofing system.",
      },
      {
        title: "Investigate plumbing",
        description:
          "Discuss investigation and qualified plumbing work if indicated; confirm scope and availability.",
      },
    ],
    whenToCall: ["Tiles are cracked, loose or changing.","Dampness or staining appears on a nearby wall or ceiling.","Water pools or drainage changes.","Suspected mould or joint damage persists."],
    relatedServiceNote:
      "Discuss tiling, waterproofing and plumbing as potentially separate scopes. Confirm availability, responsibility, testing, reinstatement and charges in a written quotation.",
    processTitle: "Assessing bathroom tile concerns",
    processIntro:
      "The approach depends on the findings and selected system; confirm the proposed work in a written quotation.",
    processSteps: [
      {
        title: "Assess safely",
        description:
          "Assess visible tiles, joints, drainage and possible moisture sources; further investigation may be needed.",
      },
      {
        title: "Discuss related systems",
        description:
          "Consider relevant waterproofing, plumbing and management requirements before selecting work.",
      },
      {
        title: "Agree the scope",
        description:
          "Confirm product supply, removal, protection, risk of damage and any related work or charges.",
      },
      {
        title: "Work and follow up",
        description:
          "Carry out agreed work; discuss curing, testing where appropriate and reinstatement.",
      },
    ],
    propertyTypesIntro:
      "Discuss safe access and any building-management requirements; availability in Kuala Lumpur and Selangor is case by case.",
    faqs: [
      {
        question: "Why do bathroom tiles fail so often?",
        answer:
          "Tile damage can have several causes, including impact, movement, installation and moisture. A professional assessment can inform the proposed work.",
      },
      {
        question: "Do bathroom tile repairs always need waterproofing?",
        answer:
          "Not always. The selected repair depends on the tile, substrate and wet-area system; confirm any waterproofing, testing and reinstatement in the quotation.",
      },
      {
        question: "Can a bathroom tile problem affect the floor below?",
        answer:
          "Moisture affecting a room below can have several sources. A stain alone does not identify the path; arrange an assessment and keep away from unsafe ceilings or electrical hazards.",
      },
      {
        question: "Will you remove the whole bathroom floor to repair one tile?",
        answer:
          "A local repair may be possible, but access, matching and the underlying system need assessment. Confirm removal, risk of damage, replacement and charges in writing.",
      },
      {
        question: "How do I know if my bathroom needs re-waterproofing?",
        answer:
          "Stains, dampness or changing tiles may warrant investigation but do not prove membrane failure. A professional may need further investigation to assess the condition and repair options.",
      },
    ],
    relatedProblems: [
      "water-seepage-through-tiles",
      "tile-grout-problems",
      "hollow-tile-problems",
      "cracked-tile-repair",
    ],
  },
  {
    ...tilingBase,
    areasNote: "Tile service enquiries in Kuala Lumpur and Selangor are assessed case by case; confirm location and availability.",
    slug: "kitchen-tile-problems",
    name: "Kitchen Tile Problems",
    title: "Renovix Home Services | Kitchen Tile Problems in KL & Selangor",
    metaDescription:
      "Kitchen tile concerns in Kuala Lumpur and Selangor: discuss damage, moisture, safe access and a written quotation.",
    h1: "Kitchen Tile Problems",
    subtitle:
      "Cracked tiles, changing joints or dampness in a kitchen may have different causes. Assess the area and access before selecting work.",
    whatItMeans: ["Kitchen floors and splashbacks can show chips, cracks, stained joints or loose tiles. Appearance alone does not establish the cause or the work needed.","Moisture near a sink or appliance can have several sources. Sound alone does not prove tile failure, and investigation may require access or specialist input."],
    commonCauses: ["Impact or loads may affect tiles.","Staining may arise from use or cleaning exposure.","Substrate or installation conditions may be relevant.","Movement or changes around joints may contribute.","Moisture may come from plumbing, appliances or other sources.","Suspected structural damage requires appropriate professional assessment and applicable approvals."],
    warningSigns: ["Chipped, cracked, raised or loose tiles.","Stained, missing or changing joint material.","Dampness or stains near fixtures or appliances.","Sharp edges or trip risks; keep clear of unsafe areas."],
    solutions: [
      {
        title: "Assess tiles and joints",
        description:
          "Consider visible damage, movement, possible moisture sources and safe access.",
      },
      {
        title: "Discuss tile options",
        description:
          "Local repair or replacement may be possible; confirm removal risk, supply and matching limitations.",
      },
      {
        title: "Discuss joint work",
        description:
          "Joint treatment depends on the product, substrate and assessment; grout alone is not waterproofing.",
      },
      {
        title: "Investigate moisture",
        description:
          "Where indicated, discuss plumbing or other specialist investigation, permissions and separate charges.",
      },
    ],
    whenToCall: ["Tiles move, lift or create a sharp-edge hazard.","Joints or nearby finishes are changing.","Dampness or suspected leakage appears near fixtures.","Appliances or cabinets may limit safe access."],
    relatedServiceNote:
      "Discuss tile repair, replacement and any specialist work as separate possible scopes; confirm availability, materials and charges in a written quotation.",
    processTitle: "Assessing kitchen tile concerns",
    processIntro:
      "Access, investigation and the chosen work depend on site conditions and the written quotation.",
    processSteps: [
      {
        title: "Assess safely",
        description:
          "Observe affected tiles, joints and moisture without assuming the source.",
      },
      {
        title: "Plan access",
        description:
          "Agree who moves or isolates appliances and fixtures; use appropriately qualified personnel where required.",
      },
      {
        title: "Agree proposed work",
        description:
          "Confirm removal, preparation, replacement supply, matching and any plumbing or specialist scope.",
      },
      {
        title: "Confirm reinstatement",
        description:
          "Discuss curing, cleaning, disposal, safe return to use and charges in the written quotation.",
      },
    ],
    propertyTypesIntro:
      "Discuss safe access and any building-management requirements; availability in Kuala Lumpur and Selangor is case by case.",
    faqs: [
      {
        question: "Can a kitchen tile under an oven or cabinet be replaced?",
        answer:
          "Access beneath an appliance or cabinet depends on its installation and safe removal. Agree responsibility, qualified personnel where required, access and reinstatement before work.",
      },
      {
        question: "Why has my kitchen grout gone dark and won't clean?",
        answer:
          "Staining can have several causes and does not by itself establish the condition of the joint. Discuss suitable cleaning or joint work after assessment.",
      },
      {
        question: "Are kitchen splashback tiles more likely to crack?",
        answer:
          "Impact, movement or other conditions may be relevant; appearance alone cannot determine the cause. Discuss repair options and avoid sharp edges.",
      },
      {
        question: "Do kitchen tile repairs take a long time?",
        answer:
          "Timing depends on access, investigation, materials and curing requirements. Request a project-specific schedule before work.",
      },
      {
        question: "Should I regrout or replace the whole kitchen floor?",
        answer:
          "Either local work or wider work may be suitable depending on assessment. Discuss options, limitations, scope and costs in a written quotation.",
      },
    ],
    relatedProblems: [
      "tile-grout-problems",
      "broken-tile-repair",
      "hollow-tile-problems",
      "uneven-tiles",
    ],
  },
  {
    ...tilingBase,
    areasNote: "Tile service enquiries in Kuala Lumpur and Selangor are assessed case by case; confirm location and availability.",
    slug: "water-seepage-through-tiles",
    name: "Water Seepage Through Tiles",
    title: "Renovix Home Services | Tile Water Seepage in KL & Selangor",
    metaDescription:
      "Moisture near tiled areas in Kuala Lumpur and Selangor: discuss possible sources, safe assessment and the scope of a written quotation.",
    h1: "Water Seepage Through Tiles",
    subtitle:
      "Dampness near tiles can have multiple sources. Assess the affected area, drainage and possible moisture paths before choosing a repair.",
    whatItMeans: ["Water stains near a tiled area or in a room below do not identify where water entered. Plumbing, drainage, walls and waterproofing are among the possibilities.","Tiles and grout alone are not a waterproofing system. A hollow sound or visible stain does not establish the condition of concealed work; further investigation may be needed."],
    commonCauses: ["Rainwater, plumbing or drainage may contribute depending on the site.","Junctions, penetrations and adjoining surfaces may require assessment.","The existing waterproofing system and substrate may need investigation.","Movement or damage may be relevant and requires assessment.","Condensation or other sources may also need consideration.","Suspected structural damage requires appropriate professional assessment and applicable approvals."],
    warningSigns: ["Dampness or a stain below or beside the tiled area.","Persistent moisture or a damp smell.","Changes in tiles or joint material.","Staining or damage on an adjacent wall or ceiling."],
    solutions: [
      {
        title: "Investigate the source",
        description:
          "Assess visible signs and possible sources; further investigation or access may be required.",
      },
      {
        title: "Discuss waterproofing",
        description:
          "If appropriate after assessment, discuss the system, preparation, testing and reinstatement.",
      },
      {
        title: "Discuss tile and joint work",
        description:
          "Confirm removal, matching and joint treatment; tiles and grout alone are not waterproofing.",
      },
      {
        title: "Discuss plumbing",
        description:
          "If indicated, confirm qualified plumbing investigation, work and charges.",
      },
    ],
    whenToCall: ["Dampness or stains appear below or beside the area.","Moisture continues after previous work.","Tiles, joints or nearby finishes are changing.","A strata property or neighbour may be affected; contact management and discuss access and responsibility."],
    relatedServiceNote:
      "Investigation, waterproofing, tiling and plumbing may be separate scopes. Confirm availability, permissions, responsibilities and charges in the written quotation.",
    processTitle: "Assessing moisture near tiles",
    processIntro:
      "The source and treatment cannot be determined from appearance alone. Discuss the proposed work and limitations before agreeing to a quotation.",
    processSteps: [
      {
        title: "Assess safely",
        description:
          "Observe accessible signs and possible paths; further investigation may be needed.",
      },
      {
        title: "Agree investigation",
        description:
          "Confirm access, permissions, any opening and associated charges in writing.",
      },
      {
        title: "Select suitable work",
        description:
          "Discuss compatible treatment, qualified personnel and testing where appropriate.",
      },
      {
        title: "Confirm reinstatement",
        description:
          "Confirm curing, finishes, disposal and follow-up; no permanent result is guaranteed.",
      },
    ],
    propertyTypesIntro:
      "In strata properties, notify management and check access, shared-area requirements and responsibility; these depend on the circumstances.",
    faqs: [
      {
        question: "Why do my bathroom tiles look fine but the ceiling below is stained?",
        answer:
          "A ceiling stain can have several sources even when tiles look intact. Arrange an assessment; appearance alone does not determine the leak path.",
      },
      {
        question: "Is resealing the grout enough to stop seepage?",
        answer:
          "Not necessarily. Grout and sealer alone are not a waterproofing system and may not address the source; discuss assessment and repair options.",
      },
      {
        question: "Can seepage damage the building structure?",
        answer:
          "Prolonged moisture may affect materials and may warrant structural assessment. Ask an appropriate professional to evaluate suspected structural damage and necessary approvals.",
      },
      {
        question: "Do I need to remove all the tiles to fix seepage?",
        answer:
          "The extent of removal depends on the source, substrate and chosen system. Confirm investigation, removal, risk of damage, reinstatement and charges in writing.",
      },
      {
        question: "I live in a condo — who is responsible for a leaked waterproofing?",
        answer:
          "Responsibility depends on the circumstances and property arrangements. Notify management, discuss access and seek appropriate advice; assessment alone does not determine liability.",
      },
    ],
    relatedProblems: [
      "bathroom-tile-problems",
      "hollow-tile-problems",
      "tile-grout-problems",
      "bathroom-leakage",
    ],
  },
];
