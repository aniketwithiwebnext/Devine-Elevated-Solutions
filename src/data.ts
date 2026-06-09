import { Service, Project, Testimonial } from "./types";

export const SERVICES_DATA: Service[] = [
  {
    id: "general-construction",
    title: "General Construction",
    icon: "Hammer",
    shortDesc: "Comprehensive new builds and structural work engineered for long-term endurance in Maryland.",
    longDesc: "Divine Elevated Solution handles structural projects from foundations upward. We guide clients through plans, zoning, permit filings, construction management, and premium finishes. Whether expanding a layout or raising a new frame, our craftsmanship adheres strictly to Maryland building codes.",
    benefits: [
      "Rigorous structural engineering and architectural integrity",
      "Total project management safeguarding timelines and budgets",
      "Fully licensed, bonded, and insured construction crews"
    ],
    process: [
      "Initial Consultation & Site Evaluation",
      "Architectural Rendering & Permit Logistics",
      "Groundwork, Framing, & Subsystem Build",
      "Inspections & Premium Finish Detailing"
    ],
    category: "construction"
  },
  {
    id: "residential-renovations",
    title: "Residential Renovations",
    icon: "Home",
    shortDesc: "Complete transformations of kitchens, stunning bathrooms, basements, and dynamic spatial extensions.",
    longDesc: "We bring modern lifestyle luxury to older homes. Divine Elevated Solution specializes in gourmet kitchen re-imaginations, spa-inspired primary bathrooms, dry/warm basement conversions, and customized layout extensions that increase your property's market valuation.",
    benefits: [
      "Bespoke custom cabinetry, countertops, and luxury tiling",
      "Maximized square footage utility and optimized storage utility",
      "Energy-efficient fixture retrofits reducing utility draw"
    ],
    process: [
      "Spatial Layout & Material Swatch Selection",
      "Careful Demolition & Infrastructure Pre-check",
      "Drywall, Utility Rough-in, & Utility Fit-out",
      "Premium Fixture Install & Craft Review"
    ],
    category: "construction"
  },
  {
    id: "commercial-renovations",
    title: "Commercial Renovations",
    icon: "Briefcase",
    shortDesc: "Elegant office fit-outs, medical space updates, and high-traffic retail renovations.",
    longDesc: "We design business environments that breed collaboration and impress visitors. Divine Elevated Solution specializes in tenant fit-outs, soundproof partition systems, compliance modernizations, and light commercial building extensions.",
    benefits: [
      "Constructed around your business hours. Zero downtime priority",
      "Strict ADA/AODA regulatory compliance alignment",
      "Industrial-grade premium flooring and high-traffic trim materials"
    ],
    process: [
      "Business Site Analysis & Budget Alignment",
      "Commercial Design & Zoning Authorization",
      "Fast-track Demolition & Acoustic Partitioning",
      "Systems Handover & Business Sign-off"
    ],
    category: "construction"
  },
  {
    id: "property-management",
    title: "Property Management",
    icon: "Key",
    shortDesc: "Hands-off full property management preserving asset value and vetting tenants.",
    longDesc: "Free yourself from late-night tenant emergency calls. Divine Elevated Solution manages leasing, tenant screening, legal contracts, property maintenance dispatch, Rent collection, and monthly financial performance reporting in Columbia, Maryland.",
    benefits: [
      "Rigorous application vetting that reduces eviction rates to <1%",
      "Predictable automated direct deposit rent collections",
      "Transparent web portals for landords and residents"
    ],
    process: [
      "Property Assessment & Market Rate Optimization",
      "Multichannel Listing Syndication & Tenant Vetting",
      "Lease Draw, Deposit Management, & Key Delivery",
      "Full Management & Performance Optimization Reporting"
    ],
    category: "management"
  },
  {
    id: "property-maintenance",
    title: "Property Maintenance",
    icon: "Wrench",
    shortDesc: "Responsive structural and systems maintenance for commercial and residential owners.",
    longDesc: "We operate a 24/7 dispatched team to execute building systems troubleshooting. We maintain plumbing, basic circuit diagnostics, light fixtures, architectural structures, lock system integrity, and drywall preservation to secure properties of any size.",
    benefits: [
      "Rapid dispatch preventing small leaks from becoming structural emergencies",
      "Fully certified trade vendors ready for prompt allocation",
      "Detailed maintenance logging keeping records transparent"
    ],
    process: [
      "Client System Integration & Ticket Access Setup",
      "Regular Site Scanning & Condition Recording",
      "Rapid-response Intervention & System Repairs",
      "Owner Verification & Work-order Closing"
    ],
    category: "maintenance"
  },
  {
    id: "repairs-handyman",
    title: "Repairs & Handyman Services",
    icon: "ShieldAlert",
    shortDesc: "Swift resolution of structural flaws, fixtures, and interior assemblies.",
    longDesc: "No repair size is too minor for our professional crews. We fix hanging drywall, align cabinet hardware, install light appliances, correct minor deck defects, mend fencing, and replace damaged molding to keep spaces clean and tight.",
    benefits: [
      "No hourly creep—transparent upfront flat-pricing",
      "Professional contractors you can trust in your private home",
      "Guaranteed repair results that maintain visual luxury"
    ],
    process: [
      "Job Detail Input via Online Frame or Call",
      "Estimate Dispatch & Booking Lock-in",
      "On-site Repair by Prompt Skilled Handyman",
      "Final Review & Work Integrity Guarantee"
    ],
    category: "maintenance"
  },
  {
    id: "exterior-improvements",
    title: "Exterior Improvements",
    icon: "Compass",
    shortDesc: "Durable composite decks, roofing, siding, masonry, and exterior painting.",
    longDesc: "Protect your property from Maryland's seasonal weather extremes. We construct robust wooden and composite decks, repair asphalt shingles and flat roofs, install premium insulation wrap with wind-resistant vinyl siding, and paint exterior siding.",
    benefits: [
      "Premium lifetime structural weatherboarding options",
      "Dramatic boost in residential street curb appeal",
      "High-grade composite materials that resist rotting and pests"
    ],
    process: [
      "On-site Inspection of Shingles, Decking, or Siding",
      "3D Rendering of Material Selections",
      "Installation by Certified Roofing or Carpentry Specialists",
      "Clean-up & Water-tight/Load-test Inspection"
    ],
    category: "construction"
  },
  {
    id: "preventative-programs",
    title: "Preventative Maintenance Programs",
    icon: "CalendarCheck",
    shortDesc: "Scheduled property inspections, seasonal tune-ups, and gutter washouts.",
    longDesc: "Save thousands of dollars in premature replacement costs. We schedule cyclical tasks such as building envelope checkups, gutter clearing, HVAC filter swaps, sump pump tests, moisture tracking, page inspections, and winterization.",
    benefits: [
      "Extends life of HVAC, roofing, and structural sealing by up to 40%",
      "Automated calendar booking letting you set-and-forget",
      "Priority triage during extreme weather occurrences"
    ],
    process: [
      "Property Blueprint & Systems Audit",
      "Custom Program Calendar Assignment",
      "Periodic Inspections & Maintenance Tasks execution",
      "Comprehensive Digital Health Reports delivery"
    ],
    category: "management"
  }
];

export const PROPERTY_MANAGEMENT_FEATURES = [
  {
    title: "Vetted Tenant Placement",
    desc: "We perform strict background research, employment audits, reference cross-checks, and credit reviews to secure reliable, respectful tenants.",
    icon: "UsersRound"
  },
  {
    title: "Regular Inspections",
    desc: "Rigorous biological, safety, and physical condition checks are scheduled bi-annually, with structured damage mitigation policies.",
    icon: "Eye"
  },
  {
    title: "Maintenance Coordination",
    desc: "Our online portal handles resident request logging, automated technician dispatching, and immediate owner quote authorizations.",
    icon: "Sliders"
  },
  {
    title: "Sure-Pay Rent Collection",
    desc: "Tenants enjoy simple online banking check-pays, reducing late payouts and maintaining steady operations cashflow.",
    icon: "DollarSign"
  },
  {
    title: "Vendor Partnerships",
    desc: "Get deep discounts on structural materials and specialty trade tasks, thanks to our pre-vetted volume service network.",
    icon: "Handshake"
  },
  {
    title: "Real-time Reporting",
    desc: "Owners access custom dashboards detailing asset profits, maintenance receipts, tenant communication logs, and tax data.",
    icon: "BarChart3"
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "columbia-residential-renovation",
    title: "Luxury Kitchen & Dining Expansion",
    category: "Renovation",
    desc: "A load-bearing wall was extracted to open a gorgeous open-concept kitchen styled with quartz overhangs, gold-accented handles, custom shaker cabinetry, and solid white oak plank boards.",
    beforeImg: "https://picsum.photos/seed/kitchen-old/800/600",
    afterImg: "https://picsum.photos/seed/kitchen-new/800/600",
    location: "Columbia, MD",
    completedYear: "2025"
  },
  {
    id: "merriweather-commercial-renovation",
    title: "Corporate Coworking Space Fit-Out",
    category: "Commercial",
    desc: "Renovated 4,500 square feet of outdated office quarters in Columbia's corporate corridor, implementing acoustically treated booths, glass-wall conference areas, and modern LED accent lights.",
    beforeImg: "https://picsum.photos/seed/office-old/800/600",
    afterImg: "https://picsum.photos/seed/office-new/800/600",
    location: "Columbia, MD",
    completedYear: "2026"
  },
  {
    id: "howard-county-exterior-improvement",
    title: "Composite Decking & Exterior Upgrade",
    category: "Residential",
    desc: "Constructed an elevated, multi-tiered premium composite deck containing integrated smart steps lighting, alongside high-durability siding installation.",
    beforeImg: "https://picsum.photos/seed/deck-old/800/600",
    afterImg: "https://picsum.photos/seed/deck-new/800/600",
    location: "Howard County, MD",
    completedYear: "2025"
  },
  {
    id: "towncenter-property-management",
    title: "Town Center Multi-Family Maintenance",
    category: "Property Maintenance",
    desc: "Resolved recurring thermal issues across a 12-unit residential complex, performing duct resealing, high-grade attic insulation upgrades, and scheduled handyman repairs.",
    beforeImg: "https://picsum.photos/seed/apartment-old/800/600",
    afterImg: "https://picsum.photos/seed/apartment-new/800/600",
    location: "Columbia, MD",
    completedYear: "2026"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    author: "Christopher M.",
    role: "Property Owner in Columbia",
    stars: 5,
    text: "Divine Elevated Solution turned my underperforming rental property around. Their property management is outstanding—vetted good tenants in 10 days, handled two maintenance requests seamlessly, and rent drops directly to my account every month.",
    projectType: "Property Management"
  },
  {
    id: "test-2",
    author: "Sophia L.",
    role: "Homeowner in River Hill",
    stars: 5,
    text: "We hired them to remodel our kitchen and bathroom. The craftsmanship is divine! The custom woodwork, the golden details, and the clean work habits of the contractors were stellar. They completed the work on budget in Columbia MD.",
    projectType: "Residential Renovation"
  },
  {
    id: "test-3",
    author: "David H.",
    role: "Commercial Office Manager",
    stars: 5,
    text: "Absolute professionals. Their team modernised our Columbia retail office layout. They worked through the night to ensure our clients were never disturbed. Highly recommend Divine Elevated for any commercial project.",
    projectType: "Commercial Renovation"
  },
  {
    id: "test-4",
    author: "Amanda K.",
    role: "Townhome Owner",
    stars: 5,
    text: "Their preventative maintenance contract is worth every penny. Finding a contractor is usually stressful, but Divine handles my gutters, seasonal checks, and handyman fixes with zero stress.",
    projectType: "Property Maintenance"
  }
];
