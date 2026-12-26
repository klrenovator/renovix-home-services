import { startingPrice } from "@/data/pricing/price-claim";
import type { ServiceDetail } from "./types";

export const electrical: ServiceDetail = {
  slug: "electrical",
  name: "Electrical",
  title: "Renovix Home Services | Electrical Services in KL & Selangor",
  metaDescription:
    "Need an electrician in Kuala Lumpur & Selangor? Electrical wiring, rewiring, lighting, power points, DB box upgrades and fault repairs for homes and offices. Free quote.",
  h1: "Electrical Services in Kuala Lumpur & Selangor",
  intro: [
    "Electrical problems are more than an inconvenience — a tripping circuit, a dead socket or an overloaded distribution board can point to issues that get worse over time. For homeowners in Kuala Lumpur and Selangor, electrical work needs to be done properly: correct wiring, the right breaker sizes, neat concealed or surface runs, and thorough testing. Renovix provides electrical services for landed homes, condos, offices and shops across the Klang Valley, from new wiring and rewiring to lighting installation and fault diagnosis. Homeowners in the Klang Valley typically call in an electrician for one of three things: a new or additional point, a rewire where the existing wiring has aged, or a fault traced back to its source.",
    "We cover the practical range of electrical jobs around a home or business: power points, switches, lighting, ceiling fans, water heaters, aircond supply points, DB box upgrades and troubleshooting. We also coordinate closely with [ceiling work](/services/ceiling-partition), [renovation](/services/general-renovation) and [painting](/services/painting), so lighting points and wiring runs are planned before finishes go on. Electrical installation work in Malaysia is subject to regulatory requirements — we can advise on what applies to your specific installation.",
  ],
  overviewTitle: "Wiring, Lighting & Electrical Repair Services",
  overviewIntro:
    "Safe electrical work is methodical work: correct planning, proper cable sizing, secure connections and testing at the end. That is how we approach every job.",
  overviewParagraphs: [
    "For installation work, we plan the circuit layout first — which points are needed, where they belong, and what load they will carry. Whether it is concealed wiring chased into walls during a renovation, or surface wiring where concealed runs are not practical, the work is done neatly with proper containment and labelled circuits. We install sockets, switches, light points and fittings, and upgrade DB boxes and breakers where the existing setup is outdated or overloaded.",
    "For faults, we work from the symptom back to the cause: tripping breakers, dead sockets, flickering lights and appliances that do not work. We test the circuit, identify the fault, and explain what we found before carrying out the repair. For appliance wiring such as water heaters, ceiling fans and aircond supply points, we check the existing circuit capacity and advise on what the installation needs.",
  ],
  highlights: [
    {
      title: "Wiring & rewiring",
      description:
        "Full house rewiring, partial rewiring and new wiring installation for homes and offices, concealed or surface.",
    },
    {
      title: "Lighting installation",
      description:
        "Downlights, ceiling lights, pendant lights, chandeliers and outdoor lighting fitted and tested.",
    },
    {
      title: "DB box & breaker upgrades",
      description:
        "Distribution board upgrades, MCB installation and RCCB/ELCB protection for safer circuits.",
    },
    {
      title: "Fault finding & repairs",
      description:
        "Methodical troubleshooting for tripping, short circuits and dead points — fixed at the source.",
    },
  ],
  subServicesIntro:
    "Renovix handles the full practical range of electrical work. Each service can be booked alone or combined into a complete electrical installation or upgrade.",
  subServices: [
    {
      name: "Electrical Wiring",
      description:
        "New wiring installed for extensions, renovations and new points, run neatly and safely.",
    },
    {
      name: "House Rewiring",
      description:
        "Complete rewiring of a home where the existing wiring is old, overloaded or unreliable.",
    },
    {
      name: "Partial Rewiring",
      description:
        "Rewiring of selected circuits or areas — for example a kitchen or an extension — without touching the rest.",
    },
    {
      name: "New Wiring Installation",
      description:
        "Wiring installed from scratch for new builds, extensions and major renovation works.",
    },
    {
      name: "Concealed Wiring",
      description:
        "Wiring chased into walls and ceilings during renovation for a clean, hidden finish.",
    },
    {
      name: "Surface Wiring",
      description:
        "Neat surface wiring in trunking where concealed runs are not practical.",
    },
    {
      name: "Electrical Troubleshooting",
      description:
        "Systematic fault-finding for dead points, tripping circuits and intermittent problems.",
    },
    {
      name: "Power Point Installation",
      description:
        "New power points added where you need them, with proper wiring and testing.",
    },
    {
      name: "Additional Power Point",
      description:
        "Extra sockets added to existing rooms without overloading the circuit.",
    },
    {
      name: "Socket Installation",
      description:
        "Installation and replacement of socket outlets, including single and double gangs.",
    },
    {
      name: "Switch Installation",
      description:
        "Light switches installed or replaced, including two-way switching where needed.",
    },
    {
      name: "Light Point Installation",
      description:
        "New light points wired and fitted in ceilings, walls and feature areas.",
    },
    {
      name: "LED Downlight Installation",
      description:
        "LED downlights installed with clean cut-outs and consistent spacing.",
    },
    {
      name: "Ceiling Light Installation",
      description:
        "Ceiling lights, fans with lights and flush fittings installed and tested.",
    },
    {
      name: "Pendant Light Installation",
      description:
        "Pendant lights hung and wired over dining areas, kitchens and counters.",
    },
    {
      name: "Chandelier Installation",
      description:
        "Chandeliers and heavier light fittings installed with appropriate support and wiring.",
    },
    {
      name: "Outdoor Lighting",
      description:
        "Lighting for gardens, porches, compounds and walkways, with weather-suitable fittings.",
    },
    {
      name: "Security Lighting",
      description:
        "Motion-sensor and timed lighting to improve visibility and security around the property.",
    },
    {
      name: "DB Box Installation",
      description:
        "Distribution board installation for new wiring and renovation projects.",
    },
    {
      name: "DB Box Upgrade",
      description:
        "Upgrading an old or full distribution board to handle modern loads safely.",
    },
    {
      name: "Circuit Breaker Replacement",
      description:
        "Replacement of worn, tripping or incorrectly sized circuit breakers.",
    },
    {
      name: "MCB Installation",
      description:
        "Miniature circuit breakers installed for individual circuit protection.",
    },
    {
      name: "RCCB/ELCB Installation",
      description:
        "Residual current protection installed to reduce the risk of electric shock.",
    },
    {
      name: "Electrical Fault Repair",
      description:
        "Repair of identified electrical faults, from damaged cables to loose connections.",
    },
    {
      name: "Short Circuit Repair",
      description:
        "Location and repair of short circuits causing breakers to trip or points to fail.",
    },
    {
      name: "Tripping Problem Repair",
      description:
        "Diagnosis of circuits that keep tripping, and repair of the underlying cause.",
    },
    {
      name: "Ceiling Fan Wiring",
      description:
        "Wiring and installation for ceiling fans, including fan points on new ceilings.",
    },
    {
      name: "Water Heater Wiring",
      description:
        "Supply wiring and protection for water heaters, checked against the unit's requirements.",
    },
    {
      name: "Aircond Electrical Wiring",
      description:
        "Supply points and wiring for air-conditioning units, including dedicated circuits where needed.",
    },
    {
      name: "Kitchen Appliance Wiring",
      description:
        "Wiring for ovens, hobs, hoods and other kitchen appliances with higher loads.",
    },
    {
      name: "Electrical Inspection",
      description:
        "A walkthrough inspection of wiring, sockets, switches and the DB box to spot issues early.",
    },
  ],
  problemsTitle: "Electrical Problems We Solve",
  problemsIntro:
    "Many electrical problems start small. These are the symptoms we are called about most often.",
  problems: [
    {
      title: "Breakers that keep tripping",
      description:
        "Circuits that trip repeatedly usually point to an overloaded circuit, a faulty appliance or a wiring issue.",
    },
    {
      title: "Dead sockets & switches",
      description:
        "Points that stopped working — caused by loose connections, damaged cables or failed outlets.",
    },
    {
      title: "Flickering lights",
      description:
        "Flickering or dimming lights that indicate loose connections or circuit problems.",
    },
    {
      title: "Old or inadequate wiring",
      description:
        "Homes with dated wiring that struggles with today's appliance loads.",
    },
    {
      title: "Overloaded distribution boards",
      description:
        "DB boxes that are full, outdated or missing proper protection for individual circuits.",
    },
    {
      title: "Appliances not working",
      description:
        "Ceiling fans, water heaters and other fittings that stopped working due to wiring faults.",
    },
  ],
  propertyTypesIntro:
    "Electrical services apply to every property type we serve, with slightly different considerations for each.",
  propertyTypes: [
    {
      label: "Terrace House",
      note: "Rewiring, extra power points, lighting and DB upgrades for landed homes.",
    },
    {
      label: "Semi-D & Bungalow",
      note: "Larger electrical scopes, outdoor and security lighting, and renovation-linked wiring.",
    },
    {
      label: "Condominium",
      note: "Lighting, points, ceiling fans and fault repairs within the unit.",
    },
    {
      label: "Apartment",
      note: "Practical electrical upgrades and repairs for apartment living spaces.",
    },
    {
      label: "Office & Shop",
      note: "Lighting layouts, power points, signage supply and fit-out wiring.",
    },
    {
      label: "Renovation Projects",
      note: "Concealed wiring planned before plastering, ceilings and painting.",
    },
  ],
  processTitle: "Our Electrical Process",
  processIntro:
    "Electrical work is planned before it is done. This is the sequence we follow for installations and repairs.",
  processSteps: [
    {
      title: "Describe the Problem or Scope",
      description:
        "Tell us what you need — a new point, extra lighting, a full rewiring or a fault that needs finding.",
    },
    {
      title: "Site Assessment",
      description:
        "We inspect the existing wiring, DB box and circuits to plan the safest, neatest approach.",
    },
    {
      title: "Scope & Quotation",
      description:
        "We confirm the work, materials and timeline, and flag any regulatory requirements that apply.",
    },
    {
      title: "Carry Out the Work",
      description:
        "The installation or repair is completed, tested and left clean, with circuits checked before handover.",
    },
  ],
  whyTitle: "Why Choose Renovix for Electrical Work",
  whyIntro:
    "Electrical work should be safe, tidy and clearly explained. Here is what to expect when you work with us.",
  whyChoose: [
    {
      title: "Methodical fault-finding",
      description:
        "We diagnose the cause of electrical problems rather than treating the symptom.",
    },
    {
      title: "Tidy, careful installation",
      description:
        "Neat concealed or surface wiring with clean cut-outs, proper fixings and labelled circuits.",
    },
    {
      title: "Safety-first approach",
      description:
        "Correct cable sizing, breaker selection and testing on every job we complete.",
    },
    {
      title: "Honest guidance",
      description:
        "We explain what your installation needs — and what it does not need.",
    },
    {
      title: "Renovation coordination",
      description:
        "Wiring planned with ceilings, painting and renovation schedules so nothing gets re-done.",
    },
    {
      title: "KL & Selangor coverage",
      description:
        "Ask us to confirm electrical service availability for your specific location and scope.",
    },
  ],
  areasNote:
    "Please confirm availability for your location and the specific electrical work needed.",
  faqs: [
    {
      question: "How much does electrical wiring cost in Malaysia?",
      answer: "Electrical additions are priced per point — sockets, switches, lights and fans each carry their own starting rate — so a single extra socket is a small, transparent number rather than an open-ended labour bill. Whole-house rewiring and DB box work price the other way: per property and per board, where run lengths and routing dominate, and concealed chasing costs 30–50% more than exposed trunking for that reason. Anything touching the supply itself, such as a board upgrade with a TNB application, is scoped and priced separately from the wiring inside the home.",
    },

    {
      question: "When should a house be rewired?",
      answer:
        "Signs include frequent tripping, warm sockets, outdated wiring materials, and a DB box that cannot handle modern loads. If you are planning a major renovation, it is often the most cost-effective time to rewire.",
    },
    {
      question: "How do I know if my DB box needs upgrading?",
      answer:
        "If the box is full, uses outdated protection, or breakers trip regularly when appliances run, an upgrade may be needed. We can inspect the box and advise on what is appropriate for your home.",
    },
    {
      question: "Can additional power points be added to an existing room?",
      answer:
        "In most cases yes. We assess the circuit load and the neatest way to run the wiring, then add the points without overloading the circuit.",
    },
    {
      question: "What should I do when a breaker keeps tripping?",
      answer:
        "Avoid using the affected circuit and do not repeatedly reset the breaker. Do not touch hot, damaged or wet equipment. Contact a registered electrical contractor for assessment; if there is immediate danger, move away and contact emergency services.",
    },
    {
      question: "Does my water heater or aircond need special wiring?",
      answer:
        "Higher-load appliances generally need a dedicated circuit with correctly sized cable and protection. We check the existing circuit capacity and advise on what the installation requires.",
    },
    {
      question: "Is concealed wiring better than surface wiring?",
      answer:
        "Concealed wiring looks cleaner and is the common choice during renovation, but it must be planned before walls and ceilings are finished. Surface wiring is a practical alternative where chasing is not possible.",
    },
  ],

  materialsIntro: "We use standard electrical materials compliant with Malaysian requirements, with brand options for sockets and DB components.",
  materials: [
    {
      title: "Cables (1.5mm, 2.5mm, 4mm)",
      description: "Cable size and specification depend on the electrical design; confirm materials and charges in the quotation.",
    },
    {
      title: "Sockets & Switches",
      description: "13A single/double sockets, 15A aircond, 20A heater, 2-way switches — Hager, Schneider, MK options.",
    },
    {
      title: "Light Fittings & Downlights",
      description: "Recessed downlights, track lights, pendants and LED strips may have different requirements; confirm fittings and installation in the quotation.",
    },
    {
      title: "Ceiling Fan & Hook",
      description: "Fan hooks, regulators and remote receivers may affect the work; confirm materials and installation in the quotation.",
    },
    {
      title: "DB Box, MCB, RCCB, ELCB",
      description: "Distribution boards and protective devices differ by installation; confirm equipment, labelling and testing in the quotation.",
    },
    {
      title: "Trunking & Conduit",
      description: "PVC casing, conduit for exposed vs concealed wiring — concealed costs more due to hacking.",
    },
  ],
  costFactorsIntro: "Electrical cost depends on wiring method, distance, wall type and number of points.",
  costFactors: [
    {
      title: "Concealed vs Exposed",
      description: "Exposed casing cheaper; concealed needs wall hacking and patching, 30–50% more.",
    },
    {
      title: "Number of Points",
      description: "Lighting and socket work depend on the number of points, routing and access; confirm the scope and charges in the quotation.",
    },
    {
      title: "Distance & Wall Type",
      description: "Long cable runs and concrete hacking increase labour; landed vs condo access differs.",
    },
    {
      title: "Load & Phase",
      description: "Single-phase vs 3-phase, heavy load 4mm/6mm cable for aircond, water heater, oven.",
    },
    {
      title: "DB & Upgrades",
      description: "Distribution board work and full-house rewiring have different requirements; confirm any utility application and charges in the quotation.",
    },
    {
      title: "Emergency & Height",
      description: "Fault assessment, working height and access affect the quotation. Do not assume emergency or after-hours availability.",
    },
  ],
  duration: {
    intro: "Electrical jobs range from quick point additions to multi-day full house wiring.",
    items: [
      { label: "Socket / Light Point", value: "30–60 minutes per point" },
      { label: "Ceiling Fan", value: "45–90 minutes per fan" },
      { label: "DB Box Replacement", value: "Half day including testing" },
      { label: "Troubleshooting / Power Trip", value: "1–3 hours diagnosis and minor repair" },
      { label: "Partial Rewiring (Kitchen/Living)", value: "1–3 days" },
      { label: "Full House Wiring (Terrace)", value: "Confirm the schedule after assessment; it depends on the property, scope and access." },
    ],
    note: "Condo management hours, TNB shutdown and plaster patching can extend timeline.",
  },
  includes: [
    "Cable run and connection for specified points",
    "Socket, switch or light fitting installation (fitting excluded if client supply)",
    "DB box with MCB/RCCB and labelling where listed",
    "Testing and commissioning",
    "Basic cleaning",
  ],
  excludes: [
    "Light fittings, fans, water heaters themselves if not specified",
    "Major hacking and plaster reinstatement beyond standard",
    "TNB application and meter upgrade, if required, subject to a separate quotation",
    "Concealed wiring plaster and paint touch-up",
  ],
  includesTitle: "What electrical service usually includes",
  excludesTitle: "What may be quoted separately",
  answerFirst: [
    {
      question: "What does electrical work typically cost in KL & Selangor?",
      answer: `Power socket additions start from ${startingPrice("electrical-socket-add")} per point, lighting points from ${startingPrice("electrical-light-point")} per point, fan installation from ${startingPrice("electrical-fan-install")} per unit, DB box replacement from ${startingPrice("electrical-db-box")} per unit and full-house wiring from ${startingPrice("electrical-full-wiring")} per job. Scope, materials, labour and charges are confirmed in the written quotation. Work must be assessed and performed by appropriately qualified personnel.`,
    },
    {
      question: "What does electrical installation include?",
      answer: "It includes cable laying, socket and switch points, light fitting installation, fan hook and balancing, DB box replacement with MCB/RCCB and testing. Light fittings, fans and appliances themselves are excluded if client-supplied. Major hacking, plaster and TNB application are quoted separately.",
    },
    {
      question: "How long does full house wiring take?",
      answer: "The schedule depends on the scope, property, concealed or exposed routing and building access. Ask for an assessment and written quotation before work begins.",
    },
    {
      question: "Do I need approval for electrical work in condo?",
      answer: "Yes, most condominiums require management approval for DB upgrades, additional points affecting common lines and any hacking. Electrical work should follow Suruhanjaya Tenaga requirements and be done by competent personnel. We advise what to check with your management before starting.",
    },
  ],
  searchIntents: [
    "electrician near me",
    "electrical wiring",
    "socket installation",
    "light installation",
    "ceiling fan installation",
    "DB box installation",
    "power tripping repair",
    "emergency electrician",
    "electrical repair near me",
    "house wiring cost",
  ],
  entityKeywords: [
    "electrical service",
    "electrician",
    "wiring",
    "power point",
    "lighting point",
    "ceiling fan",
    "DB box",
    "MCB",
    "RCCB",
    "power tripping",
  ],
  relatedServices: ["ceiling-partition", "general-renovation", "handyman", "painting"],
  relatedProblems: [
    "power-tripping",
    "faulty-socket",
    "faulty-switch",
    "flickering-lights",
    "short-circuit",
    "old-house-wiring",
    "insufficient-power-points",
    "ceiling-fan-wiring-problems",
  ],
};
