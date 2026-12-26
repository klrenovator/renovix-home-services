import { startingPrice } from "@/data/pricing/price-claim";
import type { ServiceDetail } from "./types";

export const handyman: ServiceDetail = {
  slug: "handyman",
  name: "Handyman",
  title: "Renovix Home Services | Handyman Services in KL & Selangor",
  metaDescription:
    "Reliable handyman services in Kuala Lumpur & Selangor — door and lock repairs, TV wall mounting, furniture assembly, shelf installation, drilling and small home fixes. Free quote.",
  h1: "Handyman Services in Kuala Lumpur & Selangor",
  intro: [
    "Every home has a list of small jobs that never seem to get done — a door that sticks, a curtain rod that needs hanging, furniture that arrived in boxes, a shelf that needs to go up. Each one is too small for a contractor and too awkward to leave. Renovix provides handyman services across Kuala Lumpur, Selangor and the Klang Valley for exactly these jobs: practical home repairs, mounting, assembly and general maintenance. The number of visits depends on the scope and site conditions.",
    "Discuss individual tasks or a list of small repairs, mounting and assembly work. The number of visits depends on scope, access, parts and specialist availability. Electrical requests require assessment and appropriately qualified personnel. Confirm availability for [plumbing](/services/plumbing), [electrical](/services/electrical) or [painting](/services/painting) work before agreeing to a quotation.",
  ],
  overviewTitle: "Everyday Home Repairs, Mounting & Maintenance",
  overviewIntro:
    "A good handyman visit is one where the job is done properly the first time — the right fixings, the right tools and a clean finish.",
  overviewParagraphs: [
    "We handle the everyday jobs that keep a home working: doors adjusted and repaired, locks replaced, curtain rods and blinds mounted, TVs fixed securely to walls, furniture assembled from flat-pack, and shelves installed on the right wall with the right fixings. Drilling and mounting work is done with care for the wall type — concrete, brick or plasterboard — using appropriate anchors so things stay up.",
    "We also take on minor wall repairs, small plumbing works such as tap washers and minor leaks, and electrical requests, which require assessment and appropriately qualified personnel. For larger or more complex work, we will tell you honestly and point you to the dedicated service that fits, keeping the whole thing simple.",
  ],
  highlights: [
    {
      title: "Mounting & installation",
      description:
        "TV wall mounting, curtain rods, shelves and blinds installed securely on the right wall type.",
    },
    {
      title: "Doors & locks",
      description:
        "Doors adjusted, repaired and replaced; locks installed and changed.",
    },
    {
      title: "Assembly & small fixes",
      description:
        "Furniture assembly, minor wall repairs and the everyday fixes around the home.",
    },
    {
      title: "Bundled small jobs",
      description:
        "Several small tasks can be discussed together; the number of visits depends on the scope.",
    },
  ],
  subServicesIntro:
    "Discuss the jobs below individually or together; confirm the scope, availability and number of visits before booking.",
  subServices: [
    {
      name: "Door Installation & Repair",
      description:
        "Doors installed, adjusted and repaired — from sticking doors to damaged hinges.",
    },
    {
      name: "Lock Installation",
      description:
        "Locks installed, replaced and adjusted for doors, gates and cabinets.",
    },
    {
      name: "Curtain Rod Installation",
      description:
        "Curtain rods and blinds mounted securely with the right fixings for the wall.",
    },
    {
      name: "TV Wall Mounting",
      description:
        "TVs mounted on concrete, brick and plasterboard walls with appropriate brackets.",
    },
    {
      name: "Furniture Assembly",
      description:
        "Flat-pack and ready-to-assemble furniture put together correctly and left usable.",
    },
    {
      name: "Shelf Installation",
      description:
        "Shelves installed level and secure, including floating shelves and wall units.",
    },
    {
      name: "Minor Wall Repair",
      description:
        "Holes, dents and small wall damage patched and made good.",
    },
    {
      name: "Drilling & Mounting",
      description:
        "Drilling and mounting for pictures, mirrors, racks, hooks and household fittings.",
    },
    {
      name: "Minor Plumbing Works",
      description:
        "Small plumbing jobs such as tap washers, minor leaks and simple fittings.",
    },
    {
      name: "Minor Electrical Works",
      description:
        "Electrical requests require assessment and appropriately qualified personnel; confirm the proposed scope before work.",
    },
    {
      name: "General Home Repairs",
      description:
        "The broad range of small repairs that keep a home in good condition.",
    },
    {
      name: "General Maintenance",
      description:
        "Routine checks and maintenance tasks to keep the home running smoothly.",
    },
  ],
  problemsTitle: "Everyday Problems We Solve",
  problemsIntro:
    "Small problems become big ones when they are left. Here are the everyday issues our handyman service handles.",
  problems: [
    {
      title: "Sticking or misaligned doors",
      description:
        "Doors that catch, drag or no longer close properly — adjusted and repaired.",
    },
    {
      title: "Broken or stiff locks",
      description:
        "Locks that are hard to turn, sticking, or need replacing after a move.",
    },
    {
      title: "Unmounted TVs & screens",
      description:
        "TVs and monitors waiting to be wall-mounted safely and neatly.",
    },
    {
      title: "Unassembled furniture",
      description:
        "Flat-pack furniture sitting in boxes — assembled, checked and left usable.",
    },
    {
      title: "Nothing mounted on walls",
      description:
        "Curtains, shelves, mirrors and racks that need drilling and mounting.",
    },
    {
      title: "A backlog of small fixes",
      description:
        "A list of small repairs to discuss together, with visits depending on scope and availability.",
    },
  ],
  propertyTypesIntro:
    "Handyman services apply to every property type — the jobs are the same, the walls and fixings differ.",
  propertyTypes: [
    {
      label: "Condominium",
      note: "Mounting, assembly and small repairs for high-rise units.",
    },
    {
      label: "Apartment",
      note: "Practical small jobs for apartment living.",
    },
    {
      label: "Terrace House",
      note: "Doors, locks, mounts and repairs across the whole home.",
    },
    {
      label: "Semi-D & Bungalow",
      note: "Larger homes with more rooms, more doors and more jobs.",
    },
    {
      label: "Office & Shop",
      note: "Mounting, assembly and small fixes for working spaces.",
    },
    {
      label: "Rental Properties",
      note: "Move-in and move-out fixes — locks, mounts, patching and checks.",
    },
  ],
  processTitle: "Our Handyman Process",
  processIntro:
    "Handyman work is straightforward when it is done properly. Here is how we keep it that way.",
  processSteps: [
    {
      title: "Tell Us the Jobs",
      description:
        "Describe the tasks — one job or several — and any details such as wall type or item weight.",
    },
    {
      title: "Confirm the Approach",
      description:
        "We confirm what will be done, the fixings needed and the time the visit will take.",
    },
    {
      title: "Do the Work",
      description:
        "The jobs are completed carefully, with the right fixings for each surface.",
    },
    {
      title: "Check & Clean Up",
      description:
        "Everything is checked, tested and left clean before we finish.",
    },
  ],
  whyTitle: "Why Choose Renovix for Handyman Work",
  whyIntro:
    "Small jobs deserve the same care as big ones. Here is what our handyman service is built on.",
  whyChoose: [
    {
      title: "Done right the first time",
      description:
        "The right fixings, tools and methods for each wall, door and surface.",
    },
    {
      title: "Bundle several jobs",
      description:
        "Discuss several tasks together; the schedule depends on scope, access, parts and specialist availability.",
    },
    {
      title: "Clean & careful",
      description:
        "Work areas protected, drilling kept tidy and mess cleaned up.",
    },
    {
      title: "Honest referrals",
      description:
        "If a job needs a specialist trade, we tell you and connect it to the right service.",
    },
    {
      title: "Flexible scheduling",
      description:
        "Practical visits arranged around your availability.",
    },
    {
      title: "KL & Selangor coverage",
      description:
        "Handyman services across Kuala Lumpur, Selangor and the Klang Valley.",
    },
  ],
  areasNote:
    "Handyman services are available across Kuala Lumpur, Selangor and the wider Klang Valley, for homes, apartments, offices and rental properties.",
  faqs: [
    {
      question: "How much does handyman service cost in Malaysia?",
      answer: "Pricing depends on the task, site conditions, materials and scope. Share the details and request a written quotation, including any call-out charges, exclusions and terms, before agreeing to work. Electrical work must be handled by appropriately qualified personnel.",
    },

    {
      question: "What kind of jobs does a handyman cover?",
      answer:
        "Doors, locks, curtain rods, TV mounting, furniture assembly, shelves, drilling and mounting, minor wall repairs, and small plumbing and electrical jobs. If a job needs a specialist trade, we will tell you honestly and point you to the right service.",
    },
    {
      question: "Can I book several small jobs in one visit?",
      answer:
        "Share the full list when enquiring. Whether tasks can be combined depends on the scope, parts, access and any specialist work; confirm the proposed visits and quotation before work begins.",
    },
    {
      question: "Can you mount a TV on a plasterboard wall?",
      answer:
        "Yes, with the right fixings and bracket. Plasterboard needs appropriate anchors or reinforcement for heavier TVs, and we check the wall construction before drilling.",
    },
    {
      question: "Do I need to supply parts and fittings?",
      answer:
        "We can advise on what is needed and arrange the right fixings. For items such as locks or specific brackets, you may prefer to choose the product yourself — either way, we confirm before the visit.",
    },
    {
      question: "Are minor electrical and plumbing jobs included?",
      answer:
        "Describe the work when requesting a quotation so the scope and availability can be confirmed. Electrical work, including changes to switches or fittings, requires appropriately qualified personnel. Plumbing needs depend on the task and site conditions.",
    },
    {
      question: "Do you assemble furniture from any brand?",
      answer:
        "We assemble standard flat-pack and ready-to-assemble furniture from common brands. For unusual or complex items, let us know what it is when you enquire and we will confirm.",
    },
    {
      question: "What should I prepare for maintenance in a rental property?",
      answer: "Describe the reported issues and agree access with the occupant and the responsible party. Check the tenancy terms and building rules, and share photographs only with appropriate permission. Request a written scope and quotation before work begins.",
    },
    {
      question: "How should maintenance be planned in an occupied office?",
      answer: "Discuss access, work areas, management requirements and timing with the responsible contact. Keep exits clear and do not alter fire-safety systems as part of an informal repair. Immediate danger needs appropriate emergency help, not a routine quote.",
    },
  ],

  materialsIntro: "Handyman uses basic hardware and fittings for small repairs and installations.",
  materials: [
    {
      title: "Door Hardware",
      description: "Door hardware may include hinges, locks, handles and strike plates. Confirm parts, labour and scope in the quotation.",
    },
    {
      title: "Mounting Hardware",
      description: "TV mounts, shelves and curtain rails may need suitable wall fixings. Confirm the fixings, bracket and installation in the quotation.",
    },
    {
      title: "Grout & Silicone",
      description: "Grout and sealant work depends on the condition and area. Confirm materials, removal and replacement in the quotation.",
    },
    {
      title: "Flat-Pack & Assembly Parts",
      description: "Furniture assembly requirements depend on the item. Confirm the items and scope in the quotation.",
    },
    {
      title: "Sealant & Touch-up",
      description: "Small repairs may involve sealant, filler or touch-up paint. Confirm materials and work in the quotation.",
    },
    {
      title: "Basic Tools",
      description: "Drill, level, ladder, silicone gun — labour includes tools, materials extra.",
    },
  ],
  costFactorsIntro: "Handyman cost depends on task type, skill required and time needed.",
  costFactors: [
    {
      title: "Task Complexity",
      description: "The work and fixings needed vary by item and wall type. Confirm scope and pricing in the quotation.",
    },
    {
      title: "Skill Type",
      description: "Confirm whether work is quoted hourly or per job; specialist electrical work must be carried out by qualified personnel.",
    },
    {
      title: "Duration",
      description: "Confirm minimum charges, call-out fees and any other charges in the quotation before work.",
    },
    {
      title: "Materials & Parts",
      description: "Labour excludes materials; lock brand, bracket type, grout area affect total.",
    },
    {
      title: "Access & Height",
      description: "High ceiling, ladder needed, wall type concrete vs drywall, condo lift booking.",
    },
    {
      title: "Number of Tasks",
      description: "For multiple tasks, provide a list and confirm the combined scope and pricing in the quotation.",
    },
  ],
  duration: {
    intro: "Scheduling depends on location, scope, access, parts and availability; confirm the proposed date when enquiring.",
    items: [
      { label: "Door Hinge / Lock", value: "30 minutes – 2 hours per door" },
      { label: "TV Mounting / Shelf", value: "30 minutes – 2 hours per item" },
      { label: "Picture Hanging", value: "Timing depends on the item and wall; confirm the quotation." },
      { label: "Wardrobe Assembly", value: "Timing depends on the furniture and assembly scope; confirm the quotation." },
      { label: "Regrout / Silicone", value: "2–5 hours per bathroom" },
      { label: "Minor Repairs (Multiple)", value: "Timing depends on the tasks; confirm the quotation." },
    ],
    note: "Small jobs scheduled according to current workload; we give realistic date when you enquire and confirm before arriving.",
  },
  includes: [
    "Labour and basic tools for specified tasks",
    "Installation, repair, alignment and testing",
    "Basic cleaning after work",
    "Fixed quote from photos on WhatsApp for most jobs",
  ],
  excludes: [
    "Materials, brackets, locks, grout unless specified",
    "Specialist electrical or plumbing beyond handyman scope",
    "Full room painting beyond touch-up (refer to painting specialist)",
    "Furniture moving beyond work area",
  ],
  includesTitle: "What handyman service usually includes",
  excludesTitle: "What may be quoted separately",
  answerFirst: [
    {
      question: "What does handyman service typically cost in KL & Selangor?",
      answer: `Hourly handyman service starts from ${startingPrice("handyman-hourly")} per hour, door repair and lock replacement from ${startingPrice("handyman-door")} per job, TV mounting and shelf installation from ${startingPrice("handyman-mounting")} per unit, and regrouting and silicone recaulking from ${startingPrice("handyman-grout-silicone")} per job. Confirm the specific work, materials, minimum charges and call-out fees in the written quotation.`,
    },
    {
      question: "What does handyman service include?",
      answer: "Handyman includes small carpentry, grouting, silicone, picture hanging, door and cabinet repair, TV mounting, flat-pack assembly, lock/door work, minor repairs and installations. Labour includes basic tools, materials extra. Whole-room painting is referred to painting specialist. Most jobs quoted fixed from photos on WhatsApp.",
    },
    {
      question: "Can handyman do TV mounting and shelf installation?",
      answer: "TV mounting or shelf installation depends on the wall, load and fixings. Confirm suitability, bracket, installation and scope in the written quotation.",
    },
    {
      question: "How quickly can handyman come?",
      answer: "Ask about availability for your location and scope, including any necessary parts or specialist work. If the issue is urgent, explain this when enquiring; immediate danger requires appropriate emergency help rather than a routine quotation. Photos can help describe the work, but inspection may still be needed.",
    },
  ],
  searchIntents: [
    "handyman near me",
    "handyman service",
    "handyman service near me",
    "door repair",
    "TV mounting",
    "shelf installation",
    "lock replacement",
    "affordable handyman",
    "reliable handyman KL",
    "minor home repairs",
  ],
  entityKeywords: [
    "handyman service",
    "handyman",
    "door repair",
    "TV mounting",
    "shelf installation",
    "lock replacement",
    "flat-pack assembly",
    "grout",
    "silicone",
    "minor repairs",
  ],
  relatedServices: ["plumbing", "electrical", "painting", "general-renovation"],
  relatedProblems: [
    "door-problems",
    "lock-problems",
    "curtain-installation",
    "tv-mounting",
    "shelf-installation",
    "minor-home-repairs",
  ],
};
