import { Committee, ConferenceConfig, DaySchedule, FAQItem, GalleryItem, ResourceItem, SecretariatMember, Sponsor } from '../types/mun';

export const initialConferenceConfig: ConferenceConfig = {
  eventTitle: "Orchids Central School of Excellence Model United Nations 2026",
  shortName: "OCSE MUN 2026",
  schoolName: "Orchids Central School of Excellence",
  tagline: "Where Voices Shape the World",
  city: "Jodhpur",
  state: "Rajasthan",
  country: "India",
  
  // Clearly marked placeholders as requested
  date: "[DATE]",
  venue: "[VENUE]",
  registrationFee: "[REGISTRATION FEE]",
  email: "[EMAIL]",
  phone: "[PHONE]",
  instagramHandle: "[INSTAGRAM]",
  secretaryGeneralName: "[SECRETARY GENERAL NAME]",
  
  // Single countdown configuration date
  targetCountdownDate: "2026-10-15T09:00:00.000Z",
  isComingSoonMode: false,
  
  stats: {
    delegates: "[XX]+",
    schools: "[XX]+",
    committees: "[05]",
    countries: "[XX]",
  },

  deadlines: {
    earlyBird: "[EARLY BIRD DATE]",
    regular: "[REGULAR DATE]",
    final: "[FINAL DEADLINE]",
  },

  paymentMethods: ["Online UPI / GPay", "Net Banking", "Demand Draft", "School Account Portal"]
};

export const initialCommittees: Committee[] = [
  {
    id: "unga",
    code: "UNGA",
    name: "United Nations General Assembly",
    shortName: "UNGA Disarmament & Security",
    icon: "Globe",
    agenda: "[AGENDA: Addressing International Security Challenges and Cyber Warfare Defenses in the 21st Century]",
    level: "All Levels",
    seats: 45,
    description: "The main policy-making organ of the UN, providing a unique forum for multilateral discussion of international issues.",
    background: "The General Assembly is the primary deliberative, policymaking and representative organ of the United Nations. Comprising all 193 Member States, it provides a unique forum for multilateral discussion of the full spectrum of international issues covered by the Charter of the United Nations.",
    mandate: "To consider and make recommendations on the general principles of cooperation for maintaining international peace and security, including disarmament.",
    countryMatrixCount: 45,
    executiveBoard: {
      chair: "[CHAIR NAME]",
      viceChair: "[VICE CHAIR NAME]",
      director: "[DIRECTOR NAME]"
    },
    sampleCountries: ["United States", "United Kingdom", "India", "France", "Japan", "Brazil", "South Africa", "Germany"]
  },
  {
    id: "unsc",
    code: "UNSC",
    name: "United Nations Security Council",
    shortName: "UN Security Council",
    icon: "Shield",
    agenda: "[AGENDA: Crisis Response & Stabilization in Conflict-Affected Global Regions]",
    level: "Advanced",
    seats: 15,
    description: "The primary organ responsible for maintaining international peace and security with power to issue binding resolutions.",
    background: "The Security Council has primary responsibility, under the UN Charter, for the maintenance of international peace and security. It has 15 Members, and each Member has one vote. Under the Charter, all Member States are obligated to comply with Council decisions.",
    mandate: "Investigating international disputes, recommending procedures for peaceful settlement, and authorizing diplomatic, economic, or military measures.",
    countryMatrixCount: 15,
    executiveBoard: {
      chair: "[CHAIR NAME]",
      viceChair: "[VICE CHAIR NAME]",
      director: "[DIRECTOR NAME]"
    },
    sampleCountries: ["USA (P5)", "China (P5)", "Russia (P5)", "UK (P5)", "France (P5)", "India", "Ghana", "UAE", "Japan", "Brazil"]
  },
  {
    id: "who",
    code: "WHO",
    name: "World Health Organization",
    shortName: "World Health Assembly",
    icon: "HeartPulse",
    agenda: "[AGENDA: Global Preparedness and Healthcare Infrastructure for Emerging Universal Health Crises]",
    level: "Beginner",
    seats: 40,
    description: "Directing and coordinating authority on international health work within the United Nations system.",
    background: "WHO works worldwide to promote health, keep the world safe, and serve the vulnerable. Our goal is to ensure that a billion more people have universal health coverage, to protect a billion more people from health emergencies, and provide a further billion people with better health and well-being.",
    mandate: "Setting global health standards, articulating evidence-based policy options, and monitoring global health trends.",
    countryMatrixCount: 40,
    executiveBoard: {
      chair: "[CHAIR NAME]",
      viceChair: "[VICE CHAIR NAME]",
      director: "[DIRECTOR NAME]"
    },
    sampleCountries: ["Canada", "Sweden", "Switzerland", "Nigeria", "India", "Australia", "Mexico", "Egypt"]
  },
  {
    id: "unhrc",
    code: "UNHRC",
    name: "United Nations Human Rights Council",
    shortName: "UN Human Rights Council",
    icon: "Users",
    agenda: "[AGENDA: Safeguarding Fundamental Freedom and Human Rights in Digital and Conflict Environments]",
    level: "Intermediate",
    seats: 35,
    description: "An inter-governmental body within the UN system responsible for strengthening the promotion and protection of human rights.",
    background: "The Human Rights Council is an inter-governmental body within the United Nations system made up of 47 States responsible for the promotion and protection of all human rights around the globe. It has the ability to discuss all thematic human rights issues and situations.",
    mandate: "Addressing human rights violations and making recommendations on them, promoting human rights education, and conducting universal periodic reviews.",
    countryMatrixCount: 35,
    executiveBoard: {
      chair: "[CHAIR NAME]",
      viceChair: "[VICE CHAIR NAME]",
      director: "[DIRECTOR NAME]"
    },
    sampleCountries: ["Argentina", "Norway", "South Korea", "Indonesia", "Kenya", "Italy", "Morocco", "Chile"]
  },
  {
    id: "ip",
    code: "IP",
    name: "International Press",
    shortName: "International Press Corps",
    icon: "Newspaper",
    agenda: "[ROLE / DESCRIPTION: Unbiased Reporting, Investigative Journalism, Photography, and Press Conferences]",
    level: "All Levels",
    seats: 20,
    description: "The media body responsible for documenting, interviewing, photographing, and publishing objective conference proceedings.",
    background: "The International Press Corps operates independently at MUN conferences to report on committee proceedings, hold press conferences, publish daily newsletters, and challenge delegates on their policy positions through rigorous investigative journalism.",
    mandate: "Publishing newsletters, conducting interviews, photographing committee caucuses, and holding delegates accountable for public statements.",
    countryMatrixCount: 20,
    executiveBoard: {
      chair: "[HEAD OF PRESS]",
      viceChair: "[EDITOR IN CHIEF]",
      director: "[PHOTOJOURNALISM HEAD]"
    },
    sampleCountries: ["BBC News", "Reuters", "The New York Times", "Al Jazeera", "The Hindu", "Associated Press", "Agence France-Presse"]
  }
];

export const initialSecretariat: SecretariatMember[] = [
  {
    id: "sec-gen",
    name: "[SECRETARY GENERAL NAME]",
    role: "Secretary-General",
    category: "secretariat",
    bio: "Leading the conference direction, vision, and diplomatic standards of OCSE MUN 2026.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "dir-gen",
    name: "[DIRECTOR GENERAL NAME]",
    role: "Director General",
    category: "secretariat",
    bio: "Overseeing conference logistics, delegate relations, hospitality, and administrative excellence.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "dep-sec",
    name: "[DEPUTY SECRETARY GENERAL NAME]",
    role: "Deputy Secretary-General",
    category: "secretariat",
    bio: "Managing committee agendas, academic rigor, and rule enforcement across all forums.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "chair-1",
    name: "[EXECUTIVE BOARD MEMBER 1]",
    role: "Chair, UNGA",
    category: "executive",
    bio: "Veteran MUNer passionate about global security and diplomatic consensus.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "chair-2",
    name: "[EXECUTIVE BOARD MEMBER 2]",
    role: "Chair, UNSC",
    category: "executive",
    bio: "Specialist in geopolitical crisis resolution and international law.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "org-head",
    name: "[ORGANISING HEAD]",
    role: "Head of Organising Committee",
    category: "organising",
    bio: "Ensuring flawless venue execution, technological integration, and delegate safety.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
  }
];

export const initialSchedule: DaySchedule[] = [
  {
    day: "DAY 01",
    date: "[DAY 1 DATE]",
    events: [
      { time: "[08:00 AM]", title: "Delegate Registration & Kit Collection", description: "Registration desks open at the main venue lobby. Delegates collect credentials and welcome packages.", location: "Main Lobby" },
      { time: "[09:00 AM]", title: "Grand Opening Ceremony", description: "Keynote addresses by the Secretary-General, School Leadership, and Chief Guest.", location: "Main Auditorium" },
      { time: "[10:00 AM]", title: "Committee Session I", description: "Establishment of quorum, adoption of agenda, and opening statements.", location: "Committee Rooms" },
      { time: "[01:00 PM]", title: "Diplomatic Lunch & Networking", description: "Gourmet lunch served for all delegates and faculty advisors.", location: "Dining Hall" },
      { time: "[02:00 PM]", title: "Committee Session II & Unmoderated Caucus", description: "Working paper drafting, block formations, and resolution brainstorming.", location: "Committee Rooms" },
      { time: "[05:00 PM]", title: "End of Day 1 & High Tea", description: "Session adjourns for Day 1. Evening refreshments and debriefing.", location: "Courtyard" }
    ]
  },
  {
    day: "DAY 02",
    date: "[DAY 2 DATE]",
    events: [
      { time: "[09:00 AM]", title: "Committee Session III & Crisis Introduction", description: "Presentation of draft resolutions and surprise crisis updates.", location: "Committee Rooms" },
      { time: "[12:00 PM]", title: "Final Discussions & Voting Procedure", description: "Amendments voting, final debate, and resolution voting.", location: "Committee Rooms" },
      { time: "[01:30 PM]", title: "Lunch Break", description: "Lunch and informal voting celebration.", location: "Dining Hall" },
      { time: "[02:30 PM]", title: "Closing Ceremony & Keynote Address", description: "Executive board feedback and address by the Secretary-General.", location: "Main Auditorium" },
      { time: "[03:30 PM]", title: "Awards Ceremony & Group Photography", description: "Presentation of Best Delegate, High Commendation, and Best Delegation awards.", location: "Main Auditorium" }
    ]
  }
];

export const initialResources: ResourceItem[] = [
  {
    id: "bg-guides",
    title: "BACKGROUND GUIDES",
    description: "Comprehensive committee-specific research dossiers prepared by the Executive Board.",
    category: "Guides",
    fileSize: "PDF • ~2.4 MB",
    type: "pdf"
  },
  {
    id: "rop",
    title: "RULES OF PROCEDURE",
    description: "Official OCSE MUN parliamentary procedures, motion guides, and voting rules.",
    category: "Procedure",
    fileSize: "PDF • ~1.1 MB",
    type: "pdf"
  },
  {
    id: "country-matrix",
    title: "COUNTRY MATRIX",
    description: "Live spreadsheet displaying available nation allocations across all 5 committees.",
    category: "Allocations",
    fileSize: "Live View",
    type: "link"
  },
  {
    id: "position-paper",
    title: "POSITION PAPER GUIDE",
    description: "Formatting guidelines, sample structures, and submission deadlines for position papers.",
    category: "Guides",
    fileSize: "PDF • ~850 KB",
    type: "pdf"
  },
  {
    id: "mun-101",
    title: "MUN 101 STARTER KIT",
    description: "New to Model United Nations? Learn how to research, caucus, draft resolutions, and speak.",
    category: "Training",
    fileSize: "PDF • ~3.2 MB",
    type: "pdf"
  },
  {
    id: "faq-sheet",
    title: "FREQUENTLY ASKED QUESTIONS",
    description: "Quick reference guide covering code of conduct, dress code, and logistics.",
    category: "General",
    fileSize: "PDF • ~500 KB",
    type: "pdf"
  }
];

export const initialGallery: GalleryItem[] = [
  { id: "g1", title: "Debate in Session", category: "COMMITTEES", imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80", caption: "Delegates defending national policy positions during moderated caucus." },
  { id: "g2", title: "Opening Ceremony", category: "CEREMONY", imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80", caption: "The Secretary-General declaring the conference officially open." },
  { id: "g3", title: "Unmoderated Caucus", category: "DELEGATES", imageUrl: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80", caption: "Diplomatic negotiations and draft resolution collaboration." },
  { id: "g4", title: "Keynote Address", category: "CONFERENCE", imageUrl: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80", caption: "Distinguished guest speaker addressing the assembly." },
  { id: "g5", title: "International Press in Action", category: "BEHIND THE SCENES", imageUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80", caption: "Press corps conducting rapid interviews and photojournalism." },
  { id: "g6", title: "Awards Ceremony", category: "CEREMONY", imageUrl: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=800&q=80", caption: "Celebrating diplomatic excellence and delegates' achievements." }
];

export const initialSponsors: Sponsor[] = [
  { id: "s1", name: "56 BHOJ SWEETS", tier: "gold", logoText: "56 BHOJ SWEETS", confirmed: true },
  { id: "s2", name: "[TITLE PARTNER PLACEHOLDER]", tier: "title", logoText: "TITLE PARTNER", confirmed: false },
  { id: "s3", name: "[GOLD PARTNER PLACEHOLDER]", tier: "gold", logoText: "GOLD SPONSOR", confirmed: false },
  { id: "s4", name: "[SILVER PARTNER PLACEHOLDER]", tier: "silver", logoText: "SILVER SPONSOR", confirmed: false },
  { id: "s5", name: "[ASSOCIATE PARTNER PLACEHOLDER]", tier: "associate", logoText: "ASSOCIATE PARTNER", confirmed: false }
];

export const initialFaqs: FAQItem[] = [
  {
    category: "General",
    question: "What is Model United Nations?",
    answer: "Model United Nations (MUN) is an educational simulation where students role-play delegates from various countries, debate real-world geopolitical challenges, negotiate solutions, and draft international resolutions in accordance with UN parliamentary procedures."
  },
  {
    category: "Eligibility",
    question: "Who can participate?",
    answer: "OCSE MUN 2026 is open to middle school, high school, and senior secondary school students across India. Both independent delegates and school delegations are warmly invited."
  },
  {
    category: "Experience",
    question: "Do I need previous MUN experience?",
    answer: "No! We welcome first-time delegates as well as seasoned MUN veterans. Our committees are categorized by difficulty levels, and we provide a comprehensive MUN 101 Starter Kit and pre-conference training workshops."
  },
  {
    category: "Registration",
    question: "How do I register?",
    answer: "You can register directly on this website by clicking the 'REGISTER NOW' button. Choose whether you are registering as an Individual Delegate, International Press member, or School Delegation."
  },
  {
    category: "Fees",
    question: "What is the registration fee?",
    answer: "The registration fee for OCSE MUN 2026 is [REGISTRATION FEE]. It covers delegate kit, official credentials, background guides, high tea, lunch on both conference days, and certificate of participation."
  },
  {
    category: "Allocations",
    question: "When will country allocations be released?",
    answer: "Country and committee allocations are processed on a first-come, first-served basis upon payment confirmation, typically within 3 to 5 business days."
  },
  {
    category: "Dress Code",
    question: "What should I wear?",
    answer: "Formal Western Business Attire (suits, blazers, formal trousers/skirts, ties) or Traditional Indian Formal Attire is strictly required during committee sessions and ceremonies."
  },
  {
    category: "Resources",
    question: "Are background guides provided?",
    answer: "Yes! Comprehensive background guides curated by our Executive Board will be available for download on the website under the 'Resources' section prior to the conference."
  },
  {
    category: "Submission",
    question: "What is the position paper?",
    answer: "A position paper is a concise document outlining your assigned country's stance on the committee agenda. Guidelines and templates are provided in our Resources section."
  },
  {
    category: "Delegations",
    question: "How can schools register as a delegation?",
    answer: "School faculty advisors or student delegation heads can choose 'School Delegation' in the registration portal to register multiple delegates together with priority committee allocations."
  },
  {
    category: "Delegates",
    question: "Can independent delegates participate?",
    answer: "Yes, independent delegates not attached to a school delegation are fully eligible to apply and compete for all individual awards."
  },
  {
    category: "Next Steps",
    question: "What happens after registration?",
    answer: "Upon submitting the form and completing payment, you will receive an instant confirmation email and registration ID. Our Delegate Relations team will then follow up with your country assignment and orientation schedule."
  }
];
