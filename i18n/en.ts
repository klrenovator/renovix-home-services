import type { Dictionary } from "./types";

/**
 * English (en-MY) — professional Malaysian/international business English.
 * Source of truth for the UI dictionary shape.
 */
export const en: Dictionary = {
  meta: {
    siteName: "Renovix Home Services",
    brandTagline:
      "Professional Home Renovation & Improvement Services in Kuala Lumpur & Selangor",
    defaultDescription:
      "Renovix Home Services provides professional home renovation and improvement services across Kuala Lumpur, Selangor and the Klang Valley. Tiling, welding, electrical, painting, ceiling, partition, plumbing, waterproofing, flooring, renovation and handyman services.",
    homeTitle:
      "Renovix Home Services | Home Renovation in KL & Selangor",
    homeDescription:
      "Home renovation and improvement services in Kuala Lumpur, Selangor and the Klang Valley — tiling, welding, electrical, painting, plumbing and more.",
    ogBadge: "Serving KL & Selangor · Klang Valley",
  },
  a11y: {
    skipToContent: "Skip to main content",
    primaryNavigation: "Primary",
    mobileNavigation: "Mobile navigation",
    breadcrumb: "Breadcrumb",
    languageNavigation: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    brandHome: "Renovix Home Services – Home",
    filterProjects: "Filter project photos by service category",
    languageMenu: "Choose language",
  },
  nav: {
    home: "Home",
    services: "Services",
    problems: "Problems",
    areas: "Areas We Serve",
    projects: "Projects",
    blog: "Guides",
    faq: "FAQ",
    about: "About",
    contact: "Contact",
  },
  legal: {
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
  },
  cta: {
    getFreeQuote: "Get a Free Quote",
    quoteShort: "Quote",
    whatsappShort: "WhatsApp",
    requestQuote: "Request a Quote",
    getQuote: "Get a Quote",
    startQuoteRequest: "Start a Quote Request",
    whatsappUs: "WhatsApp Us",
    viewService: "View Service",
    viewProblem: "View problem",
    viewGuide: "View guide",
    viewAreas: "View areas",
    explore: "Explore",
    exploreServices: "Explore Services",
    exploreServiceAreas: "Explore service areas",
    browseAllServices: "Browse all services",
    allServiceAreas: "All Service Areas",
    browseAllServiceAreas: "Browse All Service Areas",
    viewAllFaqs: "View all frequently asked questions",
    backToHome: "Back to Home",
    exploreCategory: "Explore service",
    viewContactDetails: "View contact details",
    viewServiceAreas: "View Service Areas",
    tellUsAboutWork: "Tell us about the work you have in mind",
    callNow: "Call Now",
    emailUs: "Email Us",
    viewNamed: "View {name}",
  },
  footer: {
    blurbPrimary:
      "Professional home renovation and improvement services in Kuala Lumpur & Selangor.",
    blurbSecondary:
      "Reliable solutions for renovation, repairs, maintenance and home improvement across the Klang Valley.",
    language: "Language",
    services: "Services",
    navigation: "Navigation",
    areasWeServe: "Areas We Serve",
    contact: "Contact",
    phone: "Phone",
    whatsapp: "WhatsApp",
    email: "Email",
    address: "Address",
    hours: "Hours",
    rights: "All rights reserved.",
    machineReadable: "Machine-readable data",
    facebook: "Renovix Home Services on Facebook",
    instagram: "Renovix Home Services on Instagram",
    google: "Renovix Home Services on Google",
  },
  home: {
    hero: {
      badge: "Kuala Lumpur & Selangor · Klang Valley",
      title:
        "Professional Home Renovation & Improvement Services in Kuala Lumpur & Selangor",
      lead: "Tiling, welding, electrical, painting, ceiling, partition, plumbing, waterproofing, flooring, renovation and handyman services across the Klang Valley.",
      highlights: [
        "One-stop home services",
        "KL & Selangor coverage",
        "Easy quotation process",
        "From small handyman repairs to full renovations",
      ],
      imageAlt:
        "Completed plaster ceiling with cove lighting, downlights and a ceiling fan in a Malaysian home",
      imageTitle: "Professional workmanship",
      imageCaption:
        "Practical solutions for home renovation, repairs and improvements.",
    },
    services: {
      eyebrow: "Our Home Services",
      title: "Complete home improvement under one roof",
      description:
        "From small repairs to larger renovation jobs, Renovix provides a practical range of home services across Kuala Lumpur and Selangor.",
      guidesPrefix: "For cost estimates, material comparisons and maintenance advice, browse our",
      guidesLink: "guides",
      guidesMiddle: ". See recent work in our",
      projectsLink: "projects",
      guidesSuffix: " portfolio.",
    },
    problems: {
      eyebrow: "Common Home Issues",
      title: "Having a Problem at Home? We Can Help.",
      description:
        "These are some of the home problems we can assess and support you with across the Klang Valley.",
      libraryPrefix: "Browse every home problem we cover in our",
      libraryLink: "problems library",
      librarySuffix: ".",
    },
    why: {
      eyebrow: "Why Renovix",
      title: "Why Choose Renovix Home Services?",
      description:
        "A practical, customer-focused approach to home renovation and improvement in Kuala Lumpur and Selangor.",
      benefits: [
        {
          title: "One-stop home services",
          description:
            "Access several home improvement and repair needs through a single point of contact.",
        },
        {
          title: "Professional workmanship",
          description:
            "We focus on clean, careful and skilled work for everyday home projects.",
        },
        {
          title: "Clear communication",
          description:
            "We explain the work, ask the right questions and keep you informed.",
        },
        {
          title: "Practical solutions",
          description:
            "Straightforward recommendations that match the needs of your home.",
        },
        {
          title: "Multiple home improvement services",
          description:
            "From tiling and painting to waterproofing and handyman work, many needs are covered.",
        },
        {
          title: "KL & Selangor coverage",
          description:
            "Home services for customers in Kuala Lumpur and across the Klang Valley.",
        },
        {
          title: "Easy quotation process",
          description:
            "Send the details and photos of the work, and we can guide the next step.",
        },
      ],
    },
    process: {
      eyebrow: "How It Works",
      title: "A simple, transparent process",
      description:
        "We keep the quotation process straightforward so you know what to expect at each step.",
      steps: [
        {
          title: "Tell Us What You Need",
          description:
            "Describe the repair, improvement or renovation work you have in mind for your home.",
        },
        {
          title: "Share Your Details / Photos",
          description:
            "Send the relevant details and any photos of the affected area to help us understand the scope.",
        },
        {
          title: "Receive Assessment & Quotation",
          description:
            "Our team can assess the information and provide guidance on the next step and a quotation.",
        },
        {
          title: "Schedule the Work",
          description:
            "Once the scope and timing are agreed, the work can be arranged at a suitable time.",
        },
      ],
    },
    areas: {
      eyebrow: "Where We Work",
      title: "Serving Kuala Lumpur & Selangor",
      description:
        "Renovix provides home renovation and improvement services throughout the Klang Valley — with dedicated local guides for the main city neighbourhoods and key Selangor towns.",
    },
    ctaSection: {
      eyebrow: "Get Started",
      title: "Planning a Home Repair or Renovation?",
      description:
        "Tell us what you need and our team can assess the work and guide you on the next step.",
      note: "Call or WhatsApp: +601159259521",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Common questions before you start",
      description:
        "A short selection of the questions homeowners ask most often. Visit the full FAQ for service-specific answers, areas and quote guidance.",
    },
    reviews: {
      eyebrow: "Google Reviews",
      title: "What homeowners say about Renovix",
      description:
        "Recent five-star feedback from Kuala Lumpur and Selangor customers across tiling, plumbing, electrical, painting and renovation work.",
      postedOn: "Posted on Google",
      viewOnGoogle: "Read the reviews on Google",
      items: [
        {
          name: "Ahmad Razak",
          area: "Mont Kiara",
          service: "Bathroom tiling",
          quote:
            "Renovix retiled our ensuite with neat grout lines and a clean waterproofing layer. The team was on time, tidy and explained every step before starting.",
        },
        {
          name: "Lim Wei Jie",
          area: "Petaling Jaya",
          service: "Electrical & lighting",
          quote:
            "They replaced our tripping circuit and added downlights in the living hall. Wiring was labelled, the ceiling was patched properly and the lights look excellent.",
        },
        {
          name: "Siti Nurhaliza B.",
          area: "Shah Alam",
          service: "Plumbing repair",
          quote:
            "A leaking pipe under the kitchen sink was traced and repaired the same week. No more damp cabinet, and they even replaced the worn tap without fuss.",
        },
        {
          name: "Daniel Tan",
          area: "Subang Jaya",
          service: "Interior painting",
          quote:
            "Whole-house repaint for our terrace. Walls were sanded, cracks filled and the finish is even. Furniture was covered and the site was swept before they left.",
        },
        {
          name: "Priya Nair",
          area: "Bangsar",
          service: "Waterproofing",
          quote:
            "Balcony seepage into the bedroom below stopped after their waterproofing work. They tested the floor, used a proper membrane and cleaned up thoroughly.",
        },
        {
          name: "Chong Kah Wai",
          area: "Cheras",
          service: "Plaster ceiling",
          quote:
            "New plaster ceiling with cove lighting and a fan point. Measurements were accurate, joints are invisible and the lighting plan they suggested works well.",
        },
        {
          name: "Farah Ismail",
          area: "Klang",
          service: "Gate welding",
          quote:
            "Our front gate was sagging. Renovix realigned the hinges, welded the frame and painted it to match. It now closes smoothly and looks solid.",
        },
        {
          name: "Jason Wong",
          area: "Ampang",
          service: "Vinyl flooring",
          quote:
            "They laid vinyl plank over our old tiles. Cuts around the door frames are precise and the floor feels level. Very professional from quote to handover.",
        },
        {
          name: "Nurul Aina",
          area: "Puchong",
          service: "Kitchen renovation",
          quote:
            "Kitchen refresh with new tiles, plumbing points and painting. Communication on WhatsApp was clear and the work stayed within the agreed scope.",
        },
      ],
    },
  },
  servicesIndex: {
    metaTitle:
      "Renovix Home Services | Services in Kuala Lumpur & Selangor",
    metaDescription:
      "Explore Renovix home services in KL & Selangor: tiling, welding, electrical, painting, ceiling & partition, renovation, plumbing and waterproofing.",
    ogDescription:
      "Complete home renovation and improvement services across Kuala Lumpur, Selangor and the Klang Valley.",
    breadcrumb: "Services",
    title: "Our Home Services in Kuala Lumpur & Selangor",
    lead: "Ten practical service categories covering renovation, repairs, maintenance and home improvement across the Klang Valley. Each service page explains what we do, the problems we solve and how the work is carried out.",
    gridEyebrow: "Explore Services",
    gridTitle: "Choose a service to learn more",
    gridDescription:
      "Every service page covers the full scope of work, sub-services, common problems, property types we serve, our process, service areas and FAQs.",
    oneStopEyebrow: "One-Stop Home Services",
    oneStopTitle: "Multiple services, one point of contact",
    oneStopDescription:
      "Most renovation and repair projects combine several services. Renovix coordinates tiling, electrical, plumbing, painting and the rest through a single team — so the work is sequenced properly and you deal with one point of contact.",
    oneStopNote:
      "Not sure which service you need? Describe the job to us and we will point you to the right one.",
  },
  servicePage: {
    breadcrumbServices: "Services",
    overviewEyebrow: "Service Overview",
    highlightsTitle: "What this service covers",
    subServicesEyebrow: "Sub-Services",
    subServicesTitle: "{name} Services",
    problemsEyebrow: "Problems We Solve",
    propertyTypesEyebrow: "Property Types",
    propertyTypesTitle: "Property Types We Serve",
    processEyebrow: "Our Process",
    whyEyebrow: "Why Renovix",
    areasEyebrow: "Service Areas",
    areasTitle: "Serving Kuala Lumpur & Selangor",
    faqsEyebrow: "FAQs",
    faqsTitle: "{name} — Frequently Asked Questions",
    faqsDescription:
      "Straight answers to the questions customers ask us most about this service.",
    relatedEyebrow: "Related Services",
    relatedTitle: "Services that work well together",
    relatedDescription:
      "{name} often pairs with other Renovix services. Explore the services customers usually combine with it.",
    relatedProblemsTitle: "Explore these problem pages",
    relatedProblemsNote:
      "These guides explain the causes, warning signs and practical solutions for the issues this service handles.",
    ctaHeading: "Need {name} in Kuala Lumpur & Selangor?",
    ctaTitle: "Need this service for your home?",
    ctaDescription:
      "Share the details of the work, your property type and location, and we will guide the next step.",
    pricingEyebrow: "Pricing Guidance",
    pricingTitle: "{name} Cost in Malaysia",
    pricingDescription:
      "Indicative starting prices based on current 2026 market research for Kuala Lumpur, Selangor and the Klang Valley. Final quotation depends on actual site condition, scope, materials and installation requirements.",
    pricingDisclaimer:
      "Prices start from the stated amount. Final quotation depends on actual site condition, scope, materials, accessibility and installation requirements.",
    pricingNote:
      "Send photos, measurements and location for a more accurate assessment. Prices are reviewed regularly.",
    startingFrom: "Starting from",
    priceTableService: "Service",
    priceTableScope: "Scope",
    priceTablePrice: "Starting Price",
    priceTableUnit: "Unit",
    costFactorsEyebrow: "Cost Factors",
    costFactorsTitle: "What affects the cost of {name}?",
    costFactorsDescription:
      "Understanding what drives price helps you compare quotes fairly and prepare useful details for assessment.",
    materialsEyebrow: "Materials",
    materialsTitle: "Common materials for {name}",
    materialsDescription:
      "Materials are chosen based on property type, usage and budget. We use standard trade materials suited to Malaysian homes.",
    durationEyebrow: "Duration",
    durationTitle: "How long does {name} take?",
    durationDescription:
      "Duration depends on scope, site condition and drying or curing time where relevant.",
    durationNote:
      "Timelines are indicative. Actual schedule is confirmed in the quotation after assessment.",
    includesEyebrow: "Scope",
    includesTitle: "What is typically included",
    excludesTitle: "What is typically not included",
    answerFirstEyebrow: "Quick Answers",
    answerFirstTitle: "Common questions about {name}",
    answerFirstDescription:
      "Direct answers to the questions customers and search engines ask most often about this service.",
    quotePromptTitle: "Need a more accurate price?",
    quotePromptBody:
      "Share photos of the affected area, measurements, property type and location. We review the details first and guide the next step before a quotation.",
    lastReviewedLabel: "Last reviewed",
    viewPricing: "View pricing guidance",
    pricingFactorsTitle: "What affects pricing",
    workShowcaseEyebrow: "Our Work",
    workShowcaseTitle: "Recent {name} projects in KL & Selangor",
    workShowcaseDescription:
      "Real photographs of {name} work Renovix has completed — not stock images.",
    workShowcaseViewAll: "View all projects",
    startingPricesEyebrow: "Starting Prices",
    startingPricesTitle: "{name} prices at a glance",
    startingPricesDescription:
      "Indicative starting prices from our 2026 market research. Final quotation depends on site condition, scope and materials.",
    startingPricesThisService: "{name} starts from",
    startingPricesRelatedTitle: "Related services — starting prices",
    startingPricesOnQuotation: "On quotation",
    startingPricesViewDetails: "View pricing details",
  },
  subServicePage: {
    suitableEyebrow: "Is this the right service?",
    suitableTitle: "When {name} is the right choice",
    projectEyebrow: "Our Work",
    projectTitle: "See our {service} project work",
    projectDescription:
      "Real {service} projects Renovix has completed in Kuala Lumpur & Selangor.",
    relatedSubTitle: "Other {service} services",
    relatedSubPricesTitle: "Other {service} services — starting prices",
    backToService: "Back to {service}",
    includedEyebrow: "What's included",
    includedTitle: "Typically included in {name}",
    excludedTitle: "What is typically not included",
    ctaHeading: "Need {name} in Kuala Lumpur & Selangor?",
    processTitle: "How we carry out {name}",
  },
  problemsIndex: {
    metaTitle:
      "Renovix Home Services | Home Problems in Kuala Lumpur & Selangor",
    metaDescription:
      "Common home problems we help with across KL & Selangor — tiling, electrical, painting, ceiling, plumbing and waterproofing issues, causes and fixes.",
    ogDescription:
      "Clear answers to common home problems across the Klang Valley, each linked to the right Renovix service.",
    breadcrumb: "Problems",
    title: "Home Problems We Solve in Kuala Lumpur & Selangor",
    lead: "Most people search for a home service by describing their problem rather than the service name. These pages explain each common problem, what causes it, the warning signs and how Renovix fixes it — each linked to the service that handles it.",
  },
  problemPage: {
    breadcrumbProblems: "Problems",
    heroCategoryFallback: "Home Problem",
    whatItMeansEyebrow: "What This Problem Means",
    whatItMeansTitle: "Understanding {name}",
    whatItMeansDescription:
      "A clear, honest explanation of what is happening so you know what you are dealing with.",
    shortAnswerEyebrow: "The short answer",
    shortAnswerNote: "We explain the cause and the fix, not just the symptom.",
    causesEyebrow: "Common Causes",
    causesTitle: "What usually causes {name}",
    causesDescription:
      "Understanding the cause helps you know why it happened and what the right fix is.",
    warningSignsEyebrow: "Warning Signs",
    warningSignsTitle: "Warning signs to look out for",
    warningSignsDescription:
      "Spotting these signs early can often prevent a small problem from becoming a larger repair.",
    solutionsEyebrow: "Possible Solutions",
    solutionsTitle: "How we can fix it",
    solutionsDescription:
      "The practical approaches we take to resolve this problem — from a targeted repair to a fuller solution.",
    whenToCallEyebrow: "When to Call a Professional",
    whenToCallTitle: "When professional help is needed",
    whenToCallDescription:
      "Some problems are worth handling early, and some should always be left to a professional. Here is when to get in touch.",
    relatedServiceEyebrow: "Related Renovix Service",
    relatedServiceTitle: "The service that handles this",
    relatedServiceDescription:
      "{problem} is handled by our {service} team. The related services below are often part of the same job.",
    mainServiceLabel: "Main service",
    processEyebrow: "Our Process",
    propertyTypesEyebrow: "Property Types",
    propertyTypesTitle: "Property Types We Help With",
    faqsEyebrow: "FAQs",
    faqsTitle: "{name} — Frequently Asked Questions",
    faqsDescription:
      "Straight answers to the questions customers ask us most about this problem.",
    relatedProblemsEyebrow: "Related Problems",
    relatedProblemsTitle: "Problems that are often linked",
    relatedProblemsDescription:
      "These issues frequently appear together in Kuala Lumpur and Selangor homes.",
    projectsEyebrow: "Our Work",
    projectsTitle: "Projects linked through services related to {name}",
    projectsDescription:
      "These portfolio projects are linked through related services. The link does not establish that a project involved this specific problem.",
    ctaHeading: "Need help with {name} in Kuala Lumpur & Selangor?",
    ctaTitle: "Dealing with this problem at home?",
    ctaDescription:
      "Describe what you are seeing and where the property is located, and we will advise on the next step.",
  },
  areasIndex: {
    metaTitle:
      "Renovix Home Services | Service Areas in KL & Selangor",
    metaDescription:
      "Renovix serves Kuala Lumpur, Selangor and the Klang Valley. Browse local guides for KL neighbourhoods and Selangor towns, with services, property types and common problems per area.",
    ogDescription:
      "Local service-area guides for Kuala Lumpur, Selangor and the wider Klang Valley.",
    breadcrumb: "Service Areas",
    title: "Areas We Serve in Kuala Lumpur, Selangor & the Klang Valley",
    lead: "Renovix provides home renovation, repair and improvement services across Kuala Lumpur and Selangor. Each area guide explains the local housing context, the services most relevant there and the problems we commonly see.",
    faqEyebrow: "Coverage Questions",
    faqTitle: "About our service areas",
    faqDescription: "Practical answers for property owners in the areas we cover.",
    guidesEyebrow: "Where We Work",
    guidesTitle: "Choose a region to explore",
    guidesDescription:
      "Kuala Lumpur holds the city's neighbourhoods; Selangor wraps around it with the Klang Valley's biggest townships. Together they form our service area.",
    guidesCountSuffix: "area guides",
    viewRegion: "View area guides",
    klangValleyTitle: "What the Klang Valley means",
    klangValleyParagraphs: [
      "The Klang Valley is the conurbation centred on Kuala Lumpur and the Klang River basin, taking in the federal capital and the surrounding Selangor districts — Petaling, Klang, Shah Alam, Subang Jaya, Hulu Langat, Gombak, Sepang and the edges of Kuala Langat. Practically, it means one connected housing market: our work moves across it daily, from Kuala Lumpur condominiums to Selangor townships.",
      "We publish honest area information only — no invented local offices or service radii. Coverage is confirmed when you enquire, and every guide reflects the housing stock and renovation patterns commonly found in that location.",
    ],
    ctaEyebrow: "Get Started",
    ctaTitle: "Planning home work in the Klang Valley?",
    ctaDescription:
      "Tell us about the property and the work you have in mind — photos help. We will review the details, answer your questions and guide the next step before a quotation is prepared.",
    // Phase 15 hierarchy & coverage explorer
    hierarchyEyebrow: "Coverage Architecture",
    hierarchyTitle: "Malaysia & Klang Valley Coverage Hierarchy",
    hierarchyDescription:
      "Explore our comprehensive service coverage across Kuala Lumpur and Selangor districts, townships, and neighbourhoods.",
    activeCoverageTitle: "Active Service Locations (Klang Valley)",
    expansionRoadmapTitle: "Future Expansion Roadmap",
    expansionRoadmapBody:
      "Renovix actively operates across Kuala Lumpur, Selangor, and the Greater Klang Valley. Expansion into Penang, Johor, and Negeri Sembilan is planned for future phases without compromising local workmanship.",
    districtExplorerTitle: "Explore by Administrative District",
    districtExplorerDescription:
      "Find your township or neighbourhood grouped by local municipal districts.",
  },
  areaRegion: {
    breadcrumbAreas: "Service Areas",
    areasEyebrow: "Area Guides",
    areasTitle: "Areas We Serve in {name}",
    areasDescription:
      "Each guide covers the local housing stock, the problems we see there, the services most requested and practical notes about working in the area.",
    landscapeEyebrow: "Housing Landscape",
    landscapeTitle: "Understanding housing in {name}",
    servicesEyebrow: "Popular Services",
    servicesTitle: "Services Most Requested in {name}",
    faqsEyebrow: "FAQs",
    faqsTitle: "{name} — Frequently Asked Questions",
    faqsDescription: "Practical answers for property owners in this region.",
    otherRegion: "View the other region",
    otherTitle: "We also serve {name}",
    otherBody:
      "Browse our {name} area guides for local housing details, common problems and services.",
    exploreOther: "Explore {name}",
    ctaTitle: "Planning work in this region?",
    ctaDescription:
      "Share your area, property type and the work you need, and we will guide the next step.",
    districtsTitle: "Districts & Township Clusters in {name}",
    districtsDescription:
      "Organised by local administrative and municipal districts across {name}.",
    problemsEyebrow: "Common Problems",
    problemsTitle: "Renovation & Repair Problems Across {name}",
    problemsDescription:
      "The problems our {name} area guides note most often in local housing stock, from leaks and damp to worn wiring and tired finishes.",
    problemsLinkTitle: "Problem guides for this region",
    problemsNote:
      "Each guide explains the warning signs, the likely causes and the work that fixes it. The area guides linked above say which of these are most common where you are.",
    projectsEyebrow: "Completed Work",
    projectsTitle: "Recent Projects Across {name}",
    projectsDescription:
      "Photographs and project details from renovation and repair work completed across {name}.",
    viewProject: "View project",
    allProjectsCta: "View all completed projects",
  },
  areaPage: {
    breadcrumbAreas: "Service Areas",
    servicesEyebrow: "Services Available",
    servicesTitle: "Home Services Available in {name}",
    serviceInArea: "{service} in {name}",
    allAreasIn: "All areas in {name}",
    guidesCount: "{count} location guides across {name}.",
    browseRegion: "Browse {name}",
    schemaServiceName: "Home renovation & repair services in {name}",
    schemaServiceType: "Home renovation and repair services",
    schemaCatalogName: "Renovix services available in {name}",
    propertyTypesEyebrow: "Property Types",
    propertyTypesTitle: "Property Types in {name}",
    problemsEyebrow: "Common Problems",
    problemsTitle: "Common Renovation & Repair Problems in {name}",
    projectsEyebrow: "Completed Work",
    projectsTitle: "Recent Projects in {name}",
    projectsDescription:
      "Real photographs and documented scope from home renovation and repair projects completed in {name}.",
    viewProject: "View project",
    allProjectsCta: "View all completed projects",
    processEyebrow: "Our Process",
    contextEyebrow: "Local Service Context",
    contextTitle: "Working in {name} — What to Expect",
    relatedEyebrow: "Related Services",
    relatedTitle: "Services Often Combined in {name}",
    relatedDescription:
      "Most projects in {name} combine several trades. Planning them together keeps the sequence right and the site efficient.",
    nearbyEyebrow: "Nearby Areas",
    nearbyTitle: "Areas We Also Serve Near {name}",
    nearbyDescription: "Other areas we serve close to this location.",
    faqsEyebrow: "FAQs",
    faqsTitle: "{name} — Frequently Asked Questions",
    faqsDescription: "Practical answers for property owners in the area.",
    problemsLink: "Learn more about these problems",
    coverageNoteTitle: "Coverage, honestly stated",
    coverageNote:
      "This guide describes the area we work in and the local context we plan around. It does not claim a physical office, a fixed service radius or a local team in this location.",
    ctaHeading: "Planning work in {name}? Start with a free quotation.",
    ctaEyebrow: "Get a Free Quote in {name}",
    ctaTitle: "Planning work in this area?",
    ctaDescription:
      "Share your property type, the work you need and your location, and we will guide the next step.",
    // Phase 15 local SEO & search-intent
    answerFirstEyebrow: "Direct Answers",
    answerFirstTitle: "Direct Answers for Home Services in {name}",
    answerFirstDescription:
      "Direct facts about our coverage, starting prices, urgent support, and quotation process in {name}.",
    coverageLabel: "Service Coverage & Near Me",
    pricingLabel: "Starting Pricing & Estimates",
    emergencyLabel: "Urgent Repairs & Emergency Policy",
    quotationLabel: "How to Get a Written Quote",
    pricingEyebrow: "Transparent Pricing",
    pricingTitle: "Indicative Starting Prices in {name}",
    pricingDescription:
      "Standard Klang Valley starting rates for our most requested services. Final quotes are confirmed after assessing your property condition.",
    pricingDisclaimer:
      "Prices start from the stated amount. Final quotation depends on actual site condition, scope, materials, accessibility and installation requirements.",
    pricingFactorsTitle: "Local Cost Factors in {name}",
    pricingFactorsBody:
      "High-rise strata buildings require management permits and lift booking; mature landed houses may require assessment of older concealed piping and wiring.",
    matrixEyebrow: "Search Intent & Scopes",
    matrixTitle: "Popular Renovation & Repair Scopes in {name}",
    matrixDescription:
      "Common residential and commercial service requests we handle across this neighbourhood.",
    matrixRepair: "Repairs & Troubleshooting",
    matrixInstall: "Installations & Upgrades",
    matrixFullReno: "Full House & Commercial",
    matrixUrgentTag: "Urgent Safety Triage",
    hierarchyEyebrow: "Location Hierarchy",
    districtLabel: "District",
    stateLabel: "State / Territory",
  },
  about: {
    metaTitle: "About Renovix Home Services | KL & Selangor",
    metaDescription:
      "Learn about Renovix Home Services' practical approach to home renovation, repairs and improvement work across Kuala Lumpur, Selangor and the Klang Valley.",
    breadcrumb: "About",
    eyebrow: "About Renovix",
    title: "Practical home services, clearly planned",
    description:
      "Renovix Home Services brings renovation, repair and improvement needs into one practical starting point for homes across Kuala Lumpur, Selangor and the Klang Valley.",
    approachEyebrow: "How we approach home work",
    approachTitle: "A clear route from the first question to the right next step",
    approachParagraphs: [
      "Home improvement work is easier to manage when the scope is clear and the right trades are considered together. Renovix is focused on helping homeowners describe the work, understand the available service options and move forward with a practical plan.",
      "Whether the need is a smaller repair, a room upgrade or a wider renovation scope, the starting point is the same: listen to the details, consider the property context and communicate the next step plainly. Where several services are involved, planning their order early helps keep the work focused.",
    ],
    approachLink: "Tell us about the work you have in mind",
    standardsEyebrow: "What guides the service",
    standardsTitle: "Straightforward standards for every enquiry",
    standardsLead:
      "The aim is simple: make it easier to get the right work considered for your home, without unnecessary assumptions or confusing hand-offs.",
    principles: [
      {
        title: "Professional workmanship",
        description:
          "Careful preparation, attention to detail and a clean finish are central to how home work should be planned and carried out.",
      },
      {
        title: "Reliable service",
        description:
          "A dependable experience starts with a clear scope, sensible expectations and a practical plan for the work ahead.",
      },
      {
        title: "Clear communication",
        description:
          "The job, next steps and useful site details should be easy to understand before work is arranged.",
      },
      {
        title: "Practical solutions",
        description:
          "Recommendations should suit the condition of the home, the intended use of the space and the work that is actually needed.",
      },
      {
        title: "Customer-focused service",
        description:
          "Every enquiry begins with the homeowner's priorities, questions, location and property context rather than a one-size-fits-all answer.",
      },
    ],
    servicesEyebrow: "One practical starting point",
    servicesTitle: "Multiple home services, connected where it makes sense",
    servicesLead:
      "Renovix covers a range of home improvement needs. You can explore a service on its own or describe a broader scope when several trades may be relevant.",
    coverageEyebrow: "Where we work",
    coverageTitle: "Kuala Lumpur, Selangor & the Klang Valley",
    coverageBody:
      "Renovix's stated service coverage includes Kuala Lumpur, Selangor and the wider Klang Valley. Share your location with the job details so the right next step can be considered.",
    kualaLumpurLink: "Kuala Lumpur service areas",
    selangorLink: "Selangor service areas",
    allAreasLink: "All service areas",
    ctaEyebrow: "Start the conversation",
    ctaTitle: "Tell us what your home needs",
    ctaDescription:
      "Share the repair, upgrade or renovation you have in mind along with your property type and location, and we will guide the next step.",
    ctaSecondary: "Contact Renovix",
  },
  contact: {
    metaTitle: "Contact Renovix Home Services | KL & Selangor",
    metaDescription:
      "Contact Renovix Home Services about renovation, repairs and home improvement work in Kuala Lumpur, Selangor and the Klang Valley, or start a quote request.",
    breadcrumb: "Contact",
    eyebrow: "Contact Renovix",
    title: "Let's start with your home service question",
    description:
      "Call or WhatsApp us on +601159259521, email renovixhomeservices@gmail.com, or share the scope through a quote request for work in Kuala Lumpur, Selangor and the Klang Valley.",
    heroPrimary: "Start a Quote Request",
    detailsEyebrow: "Contact details",
    detailsTitle: "Ways to get in touch",
    detailsLead:
      "Reach Renovix Home Services directly by phone, WhatsApp or email. We answer enquiries during business hours and will tell you honestly whether a site visit is needed before a quotation.",
    channels: {
      business: "Business",
      businessHelper:
        "The official name of the company, used throughout the website, on invoices and in correspondence.",
      phone: "Phone Number",
      phoneHelper: "Call us during business hours to describe the work you need.",
      whatsapp: "WhatsApp Number",
      whatsappHelper:
        "The fastest way to reach us — send photos of the problem with your message.",
      email: "Email",
      emailHelper: "Best for longer scopes, drawings, quotations and documents.",
      address: "Address",
      addressHelper:
        "Our base in Mont Kiara. Work is carried out at your property across KL, Selangor and the Klang Valley.",
      hours: "Business Hours",
      hoursHelper: "Calls, WhatsApp messages and emails are answered during these hours.",
    },
    ctaEyebrow: "Contact CTA",
    ctaTitle: "Share the work you need",
    ctaBody:
      "A quote request is the clearest place to share the service, property, location and a short description. Photos can help with the assessment.",
    whatsappEyebrow: "WhatsApp CTA",
    whatsappTitle: "Prefer to use WhatsApp?",
    whatsappBody:
      "Send us a message with a few photos and your location. WhatsApp is usually the quickest way to describe a repair and agree on the next step.",
    whatsappNote: "Call or WhatsApp:",
    areasEyebrow: "Service area information",
    areasTitle: "Kuala Lumpur, Selangor & the Klang Valley",
    areasLead:
      "Renovix's stated coverage includes Kuala Lumpur, Selangor and the wider Klang Valley. Please include your area or neighbourhood in the enquiry so the work can be considered in context.",
    kualaLumpurDescription: "City and neighbourhood guidance",
    selangorDescription: "State and town guidance",
    klangValleyDescription: "Explore all service areas",
    directoryProfiles: {
      eyebrow: "Local business listings",
      title: "Find Renovix in local directories",
      description: "Open a public Renovix profile on a directory below.",
      openProfile: "Open Renovix’s profile on {directory} (opens in a new tab)",
      directories: {
        yellowPagesMalaysia: "Yellow Pages Malaysia",
        hotfrog: "Hotfrog Malaysia",
        businessList: "BusinessList.my",
        facebookLocal: "Facebook Page",
      },
    },
  },
  quote: {
    metaTitle: "Renovix Home Services | Get a Quote in KL & Selangor",
    metaDescription:
      "Request a home renovation, repair or improvement quote from Renovix for Kuala Lumpur, Selangor and the Klang Valley. Share service, property, location and photos to help with assessment.",
    breadcrumb: "Get a Quote",
    eyebrow: "Quote Request",
    title: "Get a quote for your home service needs",
    description:
      "Share the service, property type, location and work you need. Useful details and photos can help with the assessment; a quotation is not generated instantly.",
    heroPrimary: "Start Quote Request",
    formTitle: "Tell us about the work",
    formLead:
      "The more useful detail you share, the easier it is to understand what may be needed for an assessment.",
    sections: {
      contact: "How can we contact you?",
      job: "About the work",
    },
    labels: {
      name: "Name",
      whatsapp: "WhatsApp Number",
      email: "Email",
      propertyType: "Property Type",
      service: "Service Required",
      subService: "Sub-service",
      location: "Location",
      description: "Description",
      preferredDate: "Preferred Date",
      preferredContact: "Preferred contact method",
      requiredText: "(required)",
    },
    placeholders: {
      name: "Your name",
      whatsapp: "Your WhatsApp number",
      email: "you@example.com",
      propertyType: "Select property type",
      service: "Select a service",
      subService: "Select the specific work (optional)",
      subServiceDisabled: "Choose a service first",
      location: "Area, city or neighbourhood",
      description:
        "Describe the issue or work you have in mind, including any useful measurements, access details or timing considerations.",
    },
    help: {
      phone: "The number we reach you on — WhatsApp or a call, based on your preference below.",
      email: "Optional, unless you prefer to be contacted by email.",
      subService: "Choose the closest option, or leave this blank.",
      location:
        "Include the area in Kuala Lumpur, Selangor or the Klang Valley where the work is needed.",
      preferredDate: "Optional. A date is a preference, not a booking.",
      requiredNote: "Fields marked * are required.",
      preferredContact: "We will use this method first when we reply.",
    },
    contactMethods: {
      whatsapp: "WhatsApp",
      phone: "Phone call",
      email: "Email",
    },
    validation: {
      required: "This field is required.",
      name: "Please enter your name.",
      phone: "Please enter a valid phone number.",
      email: "Please enter a valid email address.",
      emailRequired: "Please enter an email address so we can reply by email.",
      propertyType: "Please select a property type.",
      service: "Please select a service.",
      subService: "Please choose a sub-service from the list.",
      location: "Please enter the area where the work is needed.",
      description: "Please describe the work you need.",
      descriptionTooLong: "This message is too long. Please shorten it.",
      preferredContact: "Please choose how you would like us to contact you.",
    },
    /**
     * Lead-generation Task 1.2 — instant WhatsApp quote route. The banner
     * sits right above the form; its wa.me link is rebuilt on every change
     * from the service, sub-service, property type and location entered so
     * far (the `instantLine*` templates), so continuing on WhatsApp never
     * loses what the customer already told us.
     */
    instantTitle: "Prefer an instant WhatsApp quote?",
    instantBody:
      "Skip the wait — chat with us and send photos of the work straight from your phone. Anything you enter in the form below is added to your message automatically.",
    instantCta: "Chat with photos on WhatsApp",
    instantHint:
      "As you fill in the form, your service, property type and location are copied into the message — nothing you have told us is lost if you continue on WhatsApp instead.",
    instantMessage:
      "Hello Renovix Home Services, I would like an instant quote for home service work.",
    instantLineService: "Service: {value}",
    instantLineSubService: "Work needed: {value}",
    instantLinePropertyType: "Property type: {value}",
    instantLineLocation: "Location: {value}",
    deliveryTitle: "How this form is delivered",
    deliveryBody:
      "Your request is sent to our team. A quotation is not generated instantly — we review the details first and may ask for more information or photos. You can also WhatsApp or call +601159259521.",
    submit: "Submit Quote Request",
    submitting: "Submitting your request...",
    successTitle: "Request received",
    successBody:
      "Thank you! Your quote request has been received. Our team will contact you using your preferred method.",
    successPhotosTitle: "Have photos of the work?",
    successPhotosBody:
      "Photos help with the initial assessment. Send them to us on WhatsApp after this request.",
    successPhotosCta: "Send photos on WhatsApp",
    successPhotosMessage:
      "Hello Renovix Home Services, I have just submitted a quote request for {service}. Here are photos of the work.",
    errorTitle: "We could not send your request",
    errorBody:
      "We couldn't submit your request right now. Please try again or contact us on WhatsApp.",
    whatsappFallback: "If you need to reach us now, message Renovix Home Services on WhatsApp.",
    whatsappFallbackCta: "Message us on WhatsApp",
    whatsappFallbackMessage:
      "Hello Renovix Home Services, I tried to send a quote request on the website but it did not go through. I would like to request a quote.",
    privacyNote:
      "Submitted information is used to respond to your enquiry.",
    asideEyebrow: "What happens next",
    asideTitle: "A considered assessment, not an instant promise",
    asideBody:
      "A useful quote depends on the scope and condition of the work. The information you share helps identify whether more details or an assessment may be needed.",
    guidanceEyebrow: "How to make the request useful",
    steps: [
      {
        title: "Share the essentials",
        description:
          "Choose the service, tell us where the work is needed and add a clear description of the issue or project.",
      },
      {
        title: "Add helpful context",
        description:
          "Photos, measurements, property details and building access notes can help with the initial assessment.",
      },
      {
        title: "Review before quotation",
        description:
          "The details are considered first. Depending on the work, more information or an assessment may be needed before a quotation is prepared.",
      },
    ],
    statusTitle: "Form delivery status",
    statusBody:
      "This form sends your enquiry to Renovix Home Services. We will contact you using your preferred method. You can also reach us directly on WhatsApp or phone: +601159259521, or email renovixhomeservices@gmail.com.",
    faqEyebrow: "Quote questions",
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        question: "How do I request a quote?",
        answer:
          "Fill in the form on this page with the service, property type, location and a short description — or message us on WhatsApp. Each request is reviewed, and we contact you using your preferred contact method.",
      },
      {
        question: "Will I receive a quotation instantly?",
        answer:
          "No. A quotation is not generated instantly. The details are reviewed first, and depending on the work, more information, photos or an assessment may be needed before a quotation is prepared.",
      },
      {
        question: "Can I send photos of the work?",
        answer:
          "Yes. After submitting the form, send your photos on WhatsApp. Clear photos together with a short description help with the initial assessment, but they do not replace an assessment where one is needed.",
      },
      {
        question: "Which areas do you cover?",
        answer:
          "Kuala Lumpur, Selangor and the wider Klang Valley. Include your area in the quote request so the location can be considered properly.",
      },
    ],
    browseEyebrow: "Not sure where to start?",
    browseTitle: "Browse the service scope before you request a quote",
    browseBody:
      "The service pages explain the available work, common problems and related services. This can make it easier to choose the right option in the form.",
    coverageEyebrow: "Coverage",
    coverageTitle: "Work across Kuala Lumpur, Selangor & the Klang Valley",
    coverageBody:
      "Include your neighbourhood or city in the quote request. You can also use the service area guides to understand the local coverage context.",
    propertyTypes: {
      "condominium-apartment": "Condominium / apartment",
      "terrace-landed-house": "Terrace / landed house",
      "semi-detached-bungalow": "Semi-detached / bungalow",
      "shop-office-commercial": "Shop / office / commercial space",
      "other-not-sure": "Other / not sure yet",
    },
    notSureOption: "Not sure / multiple services",
  },
  /**
   * Lead-generation Task 1.1 — floating WhatsApp CTA pre-fill.
   * `{name}` is a localized registry name; `{service}` the parent service.
   */
  whatsapp: {
    prefillGeneral:
      "Hello Renovix Home Services, I would like a quote for home renovation or repair work.",
    prefillService: "Hello Renovix Home Services, I would like a quote for {name}.",
    prefillSubService:
      "Hello Renovix Home Services, I would like a quote for {name} ({service}).",
    prefillProblem:
      "Hello Renovix Home Services, I need help with {name}. I would like a quote.",
    prefillArea:
      "Hello Renovix Home Services, I would like a quote for work in {name}.",
    prefillGuide:
      "Hello Renovix Home Services, I read your guide \"{name}\" and would like a quote.",
    prefillProject:
      "Hello Renovix Home Services, I saw the project \"{name}\" and would like a quote.",
  },
  /**
   * Lead-generation Task 1.3 — "Fast Photo Quote" banner under the pricing
   * tables. `{name}` is the localized service/sub-service name.
   */
  photoQuote: {
    eyebrow: "Request a Quote",
    title: "Tell us about the work",
    body: "Describe the {name} work on WhatsApp. If safe and permitted, photos can help explain it; an inspection may still be needed.",
    cta: "Contact us on WhatsApp",
    hint: "Do not approach hazards for a photo. If there is immediate danger, move away and contact emergency services.",
    prefillService:
      "Hello Renovix Home Services, I would like a quote for {name}.",
    prefillSubService:
      "Hello Renovix Home Services, I would like a quote for {name} ({service}).",
  },
  blogIndex: {
    metaTitle: "Renovix Home Services | Home Renovation Guides for KL & Selangor",
    metaDescription:
      "Practical guides on renovation costs, materials, repairs and maintenance for homes in Kuala Lumpur and Selangor — written around our own price list, with no invented figures.",
    ogDescription:
      "Cost guides, material comparisons and repair diagnostics for Klang Valley homes.",
    breadcrumb: "Guides",
    title: "Home Renovation & Repair Guides for Kuala Lumpur & Selangor",
    lead: "Straight answers to the questions people ask before hiring anyone: what work costs, which material suits which room, how to tell a repair from a rebuild, and when a problem needs a professional. Every price quoted comes from our own published rates.",
    eyebrow: "Knowledge Hub",
    gridTitle: "Browse our guides",
    gridDescription:
      "Each guide answers one question properly and links to the service, problem and area pages it relates to.",
    categoryEyebrow: "Category",
    readGuide: "Read guide",
    ctaEyebrow: "Get Started",
    ctaTitle: "Still not sure which scope you need?",
    ctaDescription:
      "Describe the work and send a few photographs. We will tell you what the evidence points to before quoting.",
  },
  blogPage: {
    breadcrumbBlog: "Guides",
    answerEyebrow: "The short answer",
    keyPointsTitle: "Key points",
    publishedLabel: "Published",
    updatedLabel: "Updated",
    writtenByLabel: "Written by",
    pricingNote:
      "Rates below come from our published price list and are starting prices — the final quotation depends on the actual site condition and scope.",
    faqsEyebrow: "FAQs",
    faqsTitle: "Questions people ask about this",
    relatedServicesTitle: "Services this guide relates to",
    relatedSubServicesTitle: "Specific work covered here",
    relatedProblemsTitle: "Related problem guides",
    relatedProjectsTitle: "Related project work",
    relatedAreasTitle: "Areas where we do this work",
    relatedArticlesTitle: "Related guides",
    relatedAreasDescription:
      "Local guides for the areas where this work comes up most often.",
    ctaHeading: "Need this done in Kuala Lumpur or Selangor?",
    ctaDescription:
      "Tell us about the property and what you are seeing. We will advise on the next step before a quotation is prepared.",
  },
  guideLinks: {
    eyebrow: "Knowledge Hub",
    serviceTitle: "Guides about {name}",
    subServiceTitle: "Guides about {name}",
    problemTitle: "Guides that explain this further",
    areaTitle: "Guides for homes in {name}",
    projectTitle: "Guides related to this project",
    description:
      "Background reading on cost, materials and what the work involves.",
  },
  subServiceLinks: {
    serviceEyebrow: "Sub-Services",
    serviceTitle: "{name} sub-services in detail",
    serviceDescription:
      "Each of these scopes has its own page covering what the work includes, what is not included, cost factors and FAQs.",
    problemEyebrow: "Sub-Services",
    problemTitle: "The work that fixes {name}",
    problemDescription:
      "These are the scopes we carry out for this problem. Each one has its own page explaining the work, what is included and what changes the cost.",
    areaEyebrow: "Sub-Services",
    areaTitle: "Sub-services we carry out in {name}",
    areaDescription:
      "The specific scopes behind the services we work in across {name}. Each one has its own page covering what the work includes, what is not included, cost factors and FAQs.",
    regionEyebrow: "Sub-Services",
    regionTitle: "Sub-services our {name} area guides cover",
    regionDescription:
      "The specific scopes behind the services our {name} area guides carry. Each one has its own page covering what the work includes, what is not included, cost factors and FAQs.",
    underService: "Under {service}",
    viewDetails: "View details",
  },
  projects: {
    metaTitle: "Project Photos in Kuala Lumpur & Selangor | Renovix Home Services",
    metaDescription:
      "Real project photos from Renovix Home Services: tiling, plaster ceiling, electrical wiring, welding and renovation work across Kuala Lumpur and Selangor.",
    breadcrumb: "Projects",
    eyebrow: "Projects",
    title: "Real photos from Renovix work in Kuala Lumpur & Selangor",
    description:
      "A selection of photographs from actual Renovix jobs, covering tiling, plaster ceiling and lighting, electrical installation, welding and metal works, plumbing fixtures and renovation in progress.",
    statusEyebrow: "About these photos",
    statusTitle: "Photographs of work we have carried out",
    statusBody:
      "Every image on this page is a photograph of work carried out by our team. Client names, addresses, dates, costs and results are not published because that information is not shared here. Each caption describes only what is visible in the frame.",
    browseEyebrow: "Browse by service category",
    browseTitle: "Project photos by type of work",
    browseLead:
      "Filter the portfolio by the kind of work you are interested in. Each card opens the project page and links through to the matching service page.",
    allCategories: "All categories",
    showingPrefix: "Showing",
    showingSuffixOne: "project.",
    showingSuffixMany: "projects.",
    showingNote: "All images are from work carried out by our team.",
    emptyState: "No photos have been published in this category yet.",
    fallbackCategory: "Service",
    exploreServicePrefix: "Explore service",
    viewProject: "View project",
    listRegion: "Project portfolio",
    emptyEyebrow: "Projects",
    emptyTitle: "Our project showcases are being updated",
    emptyBody:
      "Real project showcases are being updated. Contact Renovix Home Services to discuss your renovation or home improvement requirements, and we can walk you through work similar to what you have in mind.",
    emptyNote:
      "We only publish photographs of work our own team has carried out, with the details confirmed by the customer. Nothing on this page is a stock image or a mock-up.",
    emptyCtaPrimary: "Get a Free Quote",
    emptyCtaSecondary: "WhatsApp Us",
    futureEyebrow: "How this gallery grows",
    futureTitle: "What we add to each project entry",
    futureLead:
      "New photographs are added as jobs are completed and the images are cleared for publication. Each one is described factually, without invented outcomes.",
    futureItems: [
      {
        title: "Photos from real jobs",
        description: "Images taken on site during or after the work.",
      },
      {
        title: "Clear scope",
        description:
          "A factual description of the work rather than invented outcomes.",
      },
      {
        title: "Confirmed details",
        description:
          "Property and area information only when it can be shared accurately.",
      },
    ],
    ctaEyebrow: "Plan your own work",
    ctaTitle: "Want work like this at your place?",
    ctaDescription:
      "Explore the service categories or share your own repair, upgrade or renovation details to begin a quote request.",
    ctaSecondary: "Explore Services",
  },
  projectPage: {
    metaTitleTemplate: "{title} — {category} | Renovix Home Services",
    metaTitleShortTemplate: "{title} | Renovix Home Services",
    eyebrow: "Project",
    overviewEyebrow: "Project Overview",
    overviewTitle: "About this work",
    scopeEyebrow: "Scope",
    scopeTitle: "Scope of work",
    detailsEyebrow: "Project Details",
    detailsTitle: "Confirmed details",
    detailLabels: {
      propertyType: "Property type",
      workType: "Type of work",
      completed: "Completed",
      duration: "Duration",
      materials: "Materials",
    },
    galleryEyebrow: "Gallery",
    galleryTitle: "Photographs from this job",
    beforeLabel: "Before",
    afterLabel: "After",
    servicesEyebrow: "Services Used",
    servicesTitle: "Renovix services involved in this work",
    servicesBody:
      "Every project links to the service pages that describe the work in detail, including the sub-services we carry out and the process we follow.",
    subServicesEyebrow: "Sub-Services",
    subServicesTitle: "The specific services behind this work",
    subServicesBody:
      "Each sub-service page describes the exact scope of the work shown in these photographs. Only the sub-services this job genuinely covers are linked — nothing is inferred.",
    subServicesUnder: "Part of {service}",
    relatedGuidesEyebrow: "Related Guides",
    relatedGuidesTitle: "Guides for this kind of work",
    relatedGuidesBody:
      "Practical problem guides connected to the services shown in this project — what can go wrong, what causes it and when to call us.",
    locationEyebrow: "Location",
    locationTitle: "Where we carry out this work",
    locationUnverifiedBody:
      "The specific area for this job is not published. Renovix Home Services carries out tiling, ceiling, electrical, welding, plumbing and renovation work across Kuala Lumpur, Selangor and the Klang Valley.",
    honestyNote:
      "Only information the customer has agreed to share is published here. Client names, site addresses, dates, prices and outcome claims are not included.",
    relatedEyebrow: "More Work",
    relatedTitle: "More {category} work",
    relatedEmpty:
      "More photographs of this type of work will be added as jobs are completed and the images are cleared for publication.",
    backToProjects: "Back to all projects",
    ctaEyebrow: "Plan your own work",
    ctaTitle: "Need this kind of work at your property?",
    ctaDescription:
      "Send us the details and photos of the work you have in mind, or message us on WhatsApp, and we can advise on the next step and prepare a quotation.",
  },
  faq: {
    metaTitle:
      "Renovix Home Services | Home Services FAQ in KL & Selangor",
    metaDescription:
      "Answers to common Renovix Home Services questions about home repairs, renovation, KL and Selangor coverage, condos, quotation photos and specific service categories.",
    breadcrumb: "FAQ",
    eyebrow: "Frequently Asked Questions",
    title: "Straight answers before you request a quote",
    description:
      "Find answers about Renovix services, Kuala Lumpur and Selangor coverage, property types, photos for quotation and the individual home-service categories.",
    asideEyebrow: "Find the right answer",
    asideTitle: "Service information without the guesswork",
    asideLead:
      "These answers describe the current service structure and next steps. For service-specific scope, follow the links in each relevant answer.",
    browseServices: "Browse all services",
    exploreAreas: "Explore service areas",
    browseProblems: "Browse all problems",
    exploreGuides: "Explore the guides",
    viewProjects: "See recent projects",
    ctaEyebrow: "Still have a question?",
    ctaTitle: "Share the job details and the question you need answered",
    ctaDescription:
      "A quote request gives you a structured way to describe the property, location and work. Photos can help with the assessment, but a quote is not promised instantly.",
    explorePrefix: "Explore",
    groups: [
      {
        id: "getting-started",
        label: "Getting started",
        description: "Useful information before you share the details of your job.",
      },
      {
        id: "areas-properties",
        label: "Areas & property types",
        description: "Where Renovix works and what to consider for different homes.",
      },
      {
        id: "services",
        label: "Service-specific questions",
        description: "Direct links to the service pages that explain each scope of work.",
      },
    ],
    answers: {
      "services-provided": {
        question: "What services do you provide?",
        answer:
          "Renovix provides home renovation, repair and improvement support across tiling, welding and metal works, electrical, painting, ceiling and partition, general renovation, plumbing, waterproofing, flooring and handyman work.",
      },
      "request-quote": {
        question: "How can I request a quote?",
        answer:
          "Use the Get a Quote form to share the work you need, your property details and location. You can also call or WhatsApp us on +601159259521, or email renovixhomeservices@gmail.com. After the information is reviewed, further details or an assessment may be needed before a quotation is prepared.",
      },
      "send-photos": {
        question: "Can I send photos for quotation?",
        answer:
          "Yes. Clear photos of the affected area, together with a short description, can help with the initial assessment. Photos do not replace an assessment where one is needed, and they do not guarantee an instant quote.",
      },
      "multiple-services": {
        question: "Do you provide multiple services for one renovation project?",
        answer:
          "Where a project needs more than one trade, such as tiling, plumbing, electrical work and painting, Renovix can discuss a coordinated scope through one point of contact. Share the full list of work so the sequence can be considered properly.",
      },
      "areas-covered": {
        question: "Which areas do you cover?",
        answer:
          "Renovix covers Kuala Lumpur, Selangor and the wider Klang Valley. Visit the Service Areas page for region and local area guides, then share your location when requesting a quote so the job can be considered properly.",
      },
      "kuala-lumpur": {
        question: "Do you work in Kuala Lumpur?",
        answer:
          "Yes. Kuala Lumpur is within Renovix's stated service coverage. The Service Areas section includes Kuala Lumpur guidance and neighbourhood pages; availability for a particular job is confirmed after the work and location are reviewed.",
      },
      selangor: {
        question: "Do you work in Selangor?",
        answer:
          "Yes. Selangor is within Renovix's stated service coverage. The Service Areas section includes Selangor guidance and town pages; availability for a particular job is confirmed after the work and location are reviewed.",
      },
      condos: {
        question: "Do you work in condos?",
        answer:
          "Condominium and apartment jobs can be discussed. Building management rules, work-hour restrictions, renovation approvals and access arrangements may apply, so it helps to share these details early in the quote request.",
      },
      tiling: {
        question: "Do you provide tiling?",
        answer:
          "Yes. The tiling service covers tile installation, replacement and repair for floors, walls, bathrooms and related areas. The service page lists the available tiling scopes and common issues.",
      },
      welding: {
        question: "Do you provide welding and metal works?",
        answer:
          "Yes. Welding and metal works can include gates, grilles, railings, awning structures, repairs and custom metal fabrication. Review the service page to see the listed scopes before requesting a quote.",
      },
      electrical: {
        question: "Do you provide electrical work?",
        answer:
          "Yes. The electrical service page covers listed installation, wiring, lighting, socket, switch and fault-check scopes. Electrical work should be assessed and carried out in line with applicable Malaysian requirements.",
      },
      painting: {
        question: "Do you provide painting?",
        answer:
          "Yes. The painting service includes listed interior and exterior painting, repainting, touch-ups and wall-finishing work. The service page explains the preparation and related surface work that may be relevant.",
      },
      "ceiling-partition": {
        question: "Do you provide ceiling and partition work?",
        answer:
          "Yes. The ceiling and partition service covers listed ceiling installation, repair and replacement work, together with gypsum, drywall, glass and other partition scopes. The service page separates the available ceiling and partition options.",
      },
      renovation: {
        question: "Do you provide general renovation work?",
        answer:
          "Yes. General renovation covers the listed core renovation scopes and can be discussed alongside related finishing trades. The service page explains the types of renovation work and how a multi-service scope can be planned.",
      },
      plumbing: {
        question: "Do you provide plumbing?",
        answer:
          "Yes. The plumbing service covers listed repair and installation work for pipes, taps, toilets, sinks, showers, drainage and related issues. The service page explains the available plumbing scopes.",
      },
      waterproofing: {
        question: "Do you provide waterproofing?",
        answer:
          "Yes. Waterproofing is available for listed bathrooms, toilets, balconies, roofs, walls and moisture-prone areas. The service page explains the scopes and common seepage problems that may need assessment.",
      },
      flooring: {
        question: "Do you provide flooring?",
        answer:
          "Yes. The flooring service covers listed floor repair, replacement and finishing work for suitable floor types and areas. Visit the service page to review the available options.",
      },
      handyman: {
        question: "Do you provide handyman services?",
        answer:
          "Yes. Handyman support is available for listed smaller home fixes, installations, adjustments and everyday maintenance tasks. The handyman service page outlines the specific jobs that can be discussed.",
      },
    },
  },
  legalPage: {
    eyebrow: "Legal",
    privacyTitle: "Privacy Policy",
    privacyDescription:
      "How Renovix Home Services handles information you choose to send through this website and its quote channels.",
    privacyMetaDescription:
      "Privacy Policy for the Renovix Home Services website, quote form and contact channels.",
    termsTitle: "Terms & Conditions",
    termsDescription:
      "The basic terms for using the Renovix Home Services website, requesting a quote and contacting the business.",
    termsMetaDescription:
      "Terms and conditions for using the Renovix Home Services website and requesting services.",
    privacySections: [
      {
        title: "What this policy covers",
        paragraphs: [
          "This policy explains how Renovix Home Services handles information that you choose to send through this website, the quote form, email or WhatsApp.",
        ],
      },
      {
        title: "Information you may provide",
        paragraphs: [
          "The quote form may ask for information needed to understand and respond to an enquiry. Please provide only information relevant to the work.",
        ],
        items: [
          "Your name and phone number, with an email address when you choose to provide one.",
          "Property type, requested service, optional sub-service, location, project description, preferred contact method and preferred date.",
          "The number of image files selected in the form. The current form does not upload those files to this website; it asks you to send photos separately through WhatsApp when needed.",
        ],
      },
      {
        title: "How information is used",
        paragraphs: [
          "Renovix uses enquiry information to reply, understand the requested work, arrange a discussion or site assessment, prepare a quotation and keep an appropriate record of the enquiry. It is also used to protect the public form from spam and abuse.",
        ],
      },
      {
        title: "Service providers and sharing",
        paragraphs: [
          "When email delivery is configured, quote submissions are sent through Resend to the business inbox. Email and WhatsApp are separate communication services with their own policies. Renovix does not sell enquiry information. Information may be shared with people or providers who need it to handle the enquiry or deliver an agreed service, or where disclosure is required by law.",
        ],
      },
      {
        title: "Website measurement",
        paragraphs: [
          "When measurement is enabled, this website uses Google Analytics to understand, in aggregate, which pages are visited and which contact options are used. Measurement is configured not to receive names, phone numbers, email addresses, quote form content or other personal information, and advertising features are switched off.",
          "If the session-recording tool Microsoft Clarity is switched on, it runs with its default on-screen text masking left enabled, so text is not readable in recordings. You can block measurement scripts through common browser privacy settings or extensions; the website continues to work normally without them.",
        ],
      },
      {
        title: "Retention and security",
        paragraphs: [
          "Enquiry information is kept only for as long as reasonably needed to respond, administer a service, meet legal or accounting duties, or resolve a dispute. A fixed retention period is not stated because it depends on the enquiry. Renovix applies practical safeguards to the website and its communication channels, but no internet transmission can be made completely secure.",
        ],
      },
      {
        title: "Questions and requests",
        paragraphs: [
          "For a privacy question or a request to access, correct or delete information you sent, contact Renovix Home Services at +601159259521 or renovixhomeservices@gmail.com. Renovix may need to verify a request before acting and will handle it subject to applicable requirements.",
        ],
      },
      {
        title: "Updates",
        paragraphs: [
          "This policy may be updated when the website, quote process or applicable requirements change. The current version is the one published on this page.",
        ],
      },
    ],
    termsSections: [
      {
        title: "Using this website",
        paragraphs: [
          "You may use this website to learn about Renovix Home Services, review its published service information, request an assessment and contact the business. Do not misuse the website, attempt to disrupt it or submit information that is unlawful, harmful or unrelated to an enquiry.",
        ],
      },
      {
        title: "Quotes and service information",
        paragraphs: [
          "Published prices are indicative starting prices, not final quotations. Availability, scope, materials, access, site condition and any required approvals are confirmed separately. A written quotation or other written agreement issued for a particular project controls that project's scope, price, timing and exclusions.",
        ],
      },
      {
        title: "Information you submit",
        paragraphs: [
          "You are responsible for providing contact and project information that is accurate enough for Renovix to respond. Do not send passwords, payment-card details, identity documents or other sensitive information through the quote form unless it is specifically requested through an appropriate channel.",
        ],
      },
      {
        title: "Third-party communication channels",
        paragraphs: [
          "The website may link to WhatsApp, email and other services operated by third parties. Their availability and handling of information are governed by their own terms and policies. Renovix is not responsible for a third-party service that is outside its control.",
        ],
      },
      {
        title: "Safety and availability",
        paragraphs: [
          "Service coverage is focused on Kuala Lumpur, Selangor and the wider Klang Valley, but a particular job remains subject to assessment and scheduling. The website is not a substitute for emergency assistance or professional safety advice where there is immediate danger.",
        ],
      },
      {
        title: "Website content",
        paragraphs: [
          "The website's text, branding, layout and published project images are provided for this site's informational and business purposes. Do not copy, republish or commercially reuse them without permission. Renovix may correct, update or remove website content without promising that every page is continuously available.",
        ],
      },
      {
        title: "Contact",
        paragraphs: [
          "Questions about these terms can be sent to Renovix Home Services at +601159259521 or renovixhomeservices@gmail.com. These website terms do not replace a project-specific written quotation or agreement.",
        ],
      },
    ],
  },
  notFound: {
    eyebrow: "404",
    title: "Page not found",
    description:
      "The page you are looking for is not available on this site yet.",
    services: "Browse our services",
    areas: "View service areas",
  },
  common: {
    home: "Home",
    serviceAreas: "Service Areas",
    malaysia: "Malaysia",
    kualaLumpur: "Kuala Lumpur",
    selangor: "Selangor",
    klangValley: "Klang Valley",
    freeQuoteEyebrow: "Get a Free Quote",
    freeQuotation: "Free Quotation",
    klSelangor: "Kuala Lumpur & Selangor",
    step: "Step",
    businessHours: "9:00 AM – 6:00 PM, open daily",
    callOrWhatsApp: "Call or WhatsApp",
  },
  areasBlock: {
    eyebrow: "Service Areas",
    title: "Serving Kuala Lumpur & Selangor",
    guideTitle: "Every area has its own guide",
    guideDescription:
      "Local housing stock, common problems and practical service notes for neighbourhoods and towns across the Klang Valley.",
    note: "Not sure about your location? Ask us — availability in Kuala Lumpur and Selangor is assessed case by case.",
  },
  search: {
    inputLabel: "Search Renovix Home Services",
    footerLink: "Search Renovix",
    placeholder: "Describe your requirement — e.g. leaking pipe, broken tile…",
    helperText:
      "Search services, problems, areas and guides in plain language. Try \"leaking pipe\", \"broken tile\", or a town like Mont Kiara.",
    submit: "Search",
    submitShort: "Search",
    overlayTitle: "Search Renovix Home Services",
    closeOverlay: "Close search",
    loading: "Searching the site…",
    noResultsTitle: "We could not find a match for your search",
    noResultsBody:
      "Try a different word, describe the room or problem in more detail, or pick one of the popular services below.",
    popularServicesTitle: "Popular services",
    browseAllServices: "Browse all services",
    browseAllProblems: "Browse all problems",
    describeMore: "Describe it in your own words",
    describeMoreBody:
      "Send us a few sentences on WhatsApp — what is happening, which room, and roughly when you noticed it. We will point you to the right person.",
    describeMoreCta: "Send a WhatsApp message",
    requestQuote: "Or request a free quote",
    resultsHeading: "Results for \"{query}\"",
    resultsHeadingNone: "Browse the site",
    resultsMeta: "Showing {shown} of {total} matches",
    whyMatched: "Why this matches",
    includesLabel: "What's included",
    processLabel: "How the work is done",
    relatedHeading: "Related services",
    faqCount: "{count} FAQs on this page",
    faqCountNone: "No FAQs on this page",
    typeaheadRegion: "Search suggestions",
    typeaheadHint: "Type to search services, problems, areas and guides…",
    exampleQueries: [
      "leaking pipe",
      "broken tile",
      "power tripping",
      "ceiling leak",
      "painting cost",
      "bathroom waterproofing",
      "Mont Kiara",
      "door repair",
    ],
    auditDisclosure:
      "Results are drawn from information already on the Renovix Home Services website. Prices, materials and FAQs come from the same pages this search links to — nothing is invented.",
    notFoundPrompt: "I didn't find what I need",
  },
};
