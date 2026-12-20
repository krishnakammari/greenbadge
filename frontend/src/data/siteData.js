export const COMPANY = {
  name: 'GreenBadge',
  legalName: 'GreenBadge Security Services Pvt. Ltd.',
  tagline: 'Disciplined Guarding. Digital Accountability.',
  phoneDisplay: '+91 40 2354 8890',
  phoneHref: 'tel:+914023548890',
  mobileDisplay: '+91 98490 55120',
  mobileHref: 'tel:+919849055120',
  email: 'info@greenbadge.in',
  careersEmail: 'careers@greenbadge.in',
  supportEmail: 'support@greenbadge.in',
  address: '4th Floor, Trendz Crest Tower, Road No. 36, Madhapur, Jubilee Hills Enclave, Hyderabad, Telangana 500081',
  shortAddress: 'Madhapur, Hyderabad, Telangana 500081',
  hours: '24/7 Control Room • Office: Mon–Sat, 9:00 AM – 6:30 PM IST',
  licenseNote: 'PSARA-Ready Framework (Demo Ref: TS/PSARA/2026/00418)',
  founded: '2019',
};

export const STATS = [
  { value: 1450, suffix: '+', label: 'Trained Personnel Deployed' },
  { value: 185, suffix: '+', label: 'Active Sites in Telangana & AP' },
  { value: 99.2, suffix: '%', label: 'Shift Attendance Compliance' },
  { value: 2, suffix: ' hrs', label: 'Average Relief Replacement SLA' },
];

export const SERVICES = [
  {
    id: 'residential',
    slug: 'apartments',
    title: 'Apartment & Gated Community Security',
    shortTitle: 'Apartments & RWAs',
    rateINR: 19500,
    rateUnit: '/ guard / month (8-hr shift, indicative)',
    image: '/images/guard-residential.jpg',
    summary:
      'Courteous, vigilant security guards trained in resident hospitality, visitor app verification, delivery tracking, and night perimeter patrolling for high-rise apartments and villa communities.',
    highlights: [
      'Boom-barrier & MyGate / NoBrokerHood visitor entry logging',
      'Dedicated tower lobby, clubhouse & parking deck monitoring',
      'Domestic help & vendor badge verification',
      'Night-shift QR patrol checks supervised by field officers',
    ],
    idealFor: 'Gated communities, luxury villas, cooperative housing societies, and student residences.',
  },
  {
    id: 'corporate',
    slug: 'corporate-offices',
    title: 'Corporate Office & IT Park Security',
    shortTitle: 'Corporate & IT Parks',
    rateINR: 22500,
    rateUnit: '/ guard / month (8-hr shift, indicative)',
    image: '/images/guard-corporate.jpg',
    summary:
      'Smartly groomed, English-speaking corporate security officers who blend executive front-desk etiquette with strict access control, asset movement checks, and emergency evacuation readiness.',
    highlights: [
      'Turnstile access control, RFID badge & visitor pass management',
      'Laptop / asset gate-pass verification & material logs',
      'Lady security officers for female employee night-drop support',
      'Fire warden & CPR / first-aid certified shift supervisors',
    ],
    idealFor: 'IT/ITES campuses, banks, co-working hubs, hospitals, and corporate headquarters.',
  },
  {
    id: 'industrial',
    slug: 'industrial',
    title: 'Industrial & Warehouse Security',
    shortTitle: 'Industrial & Warehouses',
    rateINR: 21000,
    rateUnit: '/ guard / month (8-hr shift, indicative)',
    image: '/images/guard-industrial.jpg',
    summary:
      'Loss-prevention focused guards and ex-servicemen supervisors equipped for high-traffic factory gates, pharma plants, weighbridges, and 24/7 logistics yards.',
    highlights: [
      'Inward/outward truck manifest, seal & weighbridge verification',
      'Labour headcount & PPE compliance at entry gates',
      'Anti-pilferage checks, dock guarding & boundary patrols',
      'Emergency fire hydrant & hazardous material response drills',
    ],
    idealFor: 'Manufacturing units, pharma plants, cold storage, logistics parks & construction sites.',
  },
  {
    id: 'commercial',
    slug: 'commercial',
    title: 'Commercial & Retail Security',
    shortTitle: 'Commercial & Retail',
    rateINR: 20500,
    rateUnit: '/ guard / month (8-hr shift, indicative)',
    image: '/images/hero-security.jpg',
    summary:
      'Customer-friendly uniformed guarding for malls, showrooms, jewellery outlets, educational institutions, and diagnostic centers — balancing warm welcome with shrinkage prevention.',
    highlights: [
      'Bag & metal-detector screening with polite crowd guidance',
      'Shoplifting deterrence & floor-wise CCTV coordination',
      'Valet / parking flow marshalling during peak weekend hours',
      'After-hours shutter lock checks & alarm response',
    ],
    idealFor: 'Shopping malls, automobile showrooms, supermarkets, schools & clinics.',
  },
  {
    id: 'events',
    slug: 'events',
    title: 'Event & VIP Security',
    shortTitle: 'Events & VIP',
    rateINR: 25000,
    rateUnit: '/ guard / month equiv. (or ₹1,800/shift)',
    image: '/images/guard-event.jpg',
    summary:
      'Sharp bouncers, crowd-control marshals, and suited close-protection escorts for corporate summits, weddings, concerts, exhibitions, and celebrity visits across Hyderabad.',
    highlights: [
      'Tailored charcoal-suit VIP escort & backstage access officers',
      'Entry frisking, ticket/QR validation & barricade flow control',
      'Traffic marshals for venue drop-off & parking zones',
      'On-ground event command coordinator with radio headsets',
    ],
    idealFor: 'Conferences, conventions, weddings, product launches & sporting events.',
  },
  {
    id: 'surveillance',
    slug: 'surveillance',
    title: 'CCTV & Electronic Surveillance',
    shortTitle: 'CCTV & Monitoring',
    rateINR: 24000,
    rateUnit: '/ operator / month (8-hr shift, indicative)',
    image: '/images/control-room.jpg',
    summary:
      'Integrated man-and-machine protection combining trained CCTV operators, remote control-room monitoring, digital incident registers, and scheduled site risk audits.',
    highlights: [
      '24/7 trained CCTV console operators & anomaly escalation',
      'Night-vision perimeter review & playback evidence archiving',
      'Integration with boom barriers, biometric doors & panic alarms',
      'Monthly digital incident summary report for management',
    ],
    idealFor: 'Multi-site enterprises, hospitals, data centers & large townships.',
  },
];

export const SERVICE_TYPE_OPTIONS = SERVICES.map((s) => s.title);

export const WHY_CHOOSE_FEATURES = [
  {
    title: 'Police-Verified & Background Checked',
    description: 'Every guard undergoes Aadhaar verification, permanent address checks, reference screening, and local police verification prior to deployment.',
  },
  {
    title: '160-Hour PSARA-Aligned Training',
    description: 'Structured 100 hours classroom + 60 hours field drill covering access control, soft skills, fire safety, first aid, and emergency response.',
  },
  {
    title: '100% Statutory Compliance',
    description: 'Transparent billing adhering to Telangana minimum wages, timely EPF/ESIC deposits, Bonus Act, and GST invoicing every single month.',
  },
  {
    title: '24/7 Control Room & Night Checks',
    description: 'Our Madhapur operations desk coordinates roving Field Officers who conduct surprise night visits and verify QR patrol check-ins.',
  },
  {
    title: 'Rapid 2-Hour Relief Replacement',
    description: 'Reserve pool stationed across Hyderabad zones ensures zero unmanned posts during sudden illness, leave, or emergencies.',
  },
  {
    title: 'Digital Attendance & Reporting',
    description: 'Geo-fenced selfie attendance, digital incident logs, and monthly SLA scorecards shared directly with facility heads and RWA committees.',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Rajeshwar Reddy K.',
    role: 'Founder & Managing Director',
    experience: '18+ Years • Ex-Indian Army (Major Retd.)',
    bio: 'Leads GreenBadge’s strategic growth, regulatory standards, and training academy with military-grade discipline adapted for modern Indian enterprises.',
  },
  {
    name: 'Padmavathi Nair',
    role: 'Head of Operations & Client Success',
    experience: '14+ Years • Corporate Facility & Security Ops',
    bio: 'Oversees SLA delivery across 185+ residential, IT park, and industrial sites in Hyderabad, ensuring fast onboarding and responsive account management.',
  },
  {
    name: 'Subramanyam Goud',
    role: 'Director of Training & Compliance',
    experience: '16+ Years • Safety Audits & PSARA Standards',
    bio: 'Designs the 160-hour induction curriculum, fire-safety certification drills, and conducts quarterly statutory audits for EPF/ESIC transparency.',
  },
  {
    name: 'Farhan Siddiqui',
    role: 'Head of Recruitment & Welfare',
    experience: '11+ Years • Workforce Staffing & HR',
    bio: 'Builds ethical recruitment pipelines across Telangana and Andhra Pradesh, championing fair wages, guard welfare, and career progression.',
  },
];

export const LOCATIONS = [
  {
    city: 'Hyderabad — Madhapur HQ',
    zone: 'West Hyderabad',
    type: 'Headquarters & 24/7 Control Room',
    areas: ['HITEC City', 'Madhapur', 'Jubilee Hills', 'Kondapur', 'Kavuri Hills'],
    guards: '520+ deployed',
    phone: '+91 40 2354 8890',
    address: '4th Floor, Trendz Crest Tower, Road No. 36, Madhapur, Hyderabad 500081',
  },
  {
    city: 'Gachibowli & Financial District',
    zone: 'IT Corridor',
    type: 'Zonal Operations Hub',
    areas: ['Gachibowli', 'Nanakramguda', 'Kokapet', 'Manikonda', 'Narsingi'],
    guards: '340+ deployed',
    phone: '+91 98490 55121',
    address: 'Suite 208, Cyber Gateway Annex, Gachibowli, Hyderabad 500032',
  },
  {
    city: 'Kukatpally & Industrial Belt',
    zone: 'North-West Hyderabad',
    type: 'Industrial & Residential Desk',
    areas: ['KPHB', 'Miyapur', 'Bachupally', 'Jeedimetla', 'Patancheru'],
    guards: '260+ deployed',
    phone: '+91 98490 55122',
    address: 'Plot 22, Phase 2 Commercial Complex, Kukatpally, Hyderabad 500072',
  },
  {
    city: 'Secunderabad & East Zone',
    zone: 'Central & East Hyderabad',
    type: 'Branch Dispatch Office',
    areas: ['Secunderabad', 'Begumpet', 'Uppal', 'Kompally', 'Tarnaka'],
    guards: '190+ deployed',
    phone: '+91 98490 55123',
    address: '3rd Floor, Paradise Square, SD Road, Secunderabad 500003',
  },
  {
    city: 'Shamshabad & South Corridor',
    zone: 'Airport & Logistics Zone',
    type: 'Warehouse & Cargo Unit',
    areas: ['Shamshabad', 'Rajendranagar', 'Kothur', 'Attapur', 'Banjara Hills'],
    guards: '140+ deployed',
    phone: '+91 98490 55124',
    address: 'NH-44 Logistics Park Arcade, Shamshabad, Hyderabad 501218',
  },
  {
    city: 'Expanding Hubs (TS & AP)',
    zone: 'Regional Presence',
    type: 'Upcoming Branch Desks',
    areas: ['Warangal', 'Karimnagar', 'Vijayawada', 'Visakhapatnam'],
    guards: 'Pilot deployments active',
    phone: '+91 98490 55120',
    address: 'Coordinated directly from Hyderabad HQ Control Room',
  },
];

export const HYDERABAD_SERVICE_AREAS = [
  'HITEC City', 'Gachibowli', 'Madhapur', 'Kondapur', 'Financial District',
  'Kokapet', 'Jubilee Hills', 'Banjara Hills', 'Kukatpally', 'Miyapur',
  'Secunderabad', 'Begumpet', 'Uppal', 'Patancheru', 'Jeedimetla',
  'Shamshabad', 'Manikonda', 'Kompally', 'Narsingi', 'Bachupally',
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'IT Park Lobby Deployment',
    category: 'Corporate',
    location: 'HITEC City, Hyderabad',
    image: '/images/hero-security.jpg',
    caption: 'Sharp uniformed corporate officers stationed at modern glass IT park entrances.',
  },
  {
    id: 2,
    title: 'Morning Briefing & Parade Drill',
    category: 'Training',
    location: 'GreenBadge Academy, Medchal',
    image: '/images/training-drill.jpg',
    caption: 'Daily turn-out inspection, posture drill, and shift duty briefing led by senior instructors.',
  },
  {
    id: 3,
    title: 'Gated Community Gatekeeping',
    category: 'Residential',
    location: 'Kondapur, Hyderabad',
    image: '/images/guard-residential.jpg',
    caption: 'Courteous main-gate security managing resident access, cabs, and vendor verification.',
  },
  {
    id: 4,
    title: 'Fire Extinguisher Safety Drill',
    category: 'Training',
    location: 'GreenBadge Academy, Medchal',
    image: '/images/fire-safety.jpg',
    caption: 'Hands-on PASS method fire suppression training for every batch prior to site allocation.',
  },
  {
    id: 5,
    title: '24/7 Command & CCTV Operations',
    category: 'Operations',
    location: 'Madhapur HQ Control Room',
    image: '/images/control-room.jpg',
    caption: 'Live surveillance escalation, shift attendance monitoring, and rapid relief dispatch.',
  },
  {
    id: 6,
    title: 'Access Turnstile Assistance',
    category: 'Corporate',
    location: 'Gachibowli, Hyderabad',
    image: '/images/guard-corporate.jpg',
    caption: 'Tablet-assisted visitor registration and turnstile security at corporate headquarters.',
  },
  {
    id: 7,
    title: 'Industrial Gate Inspection',
    category: 'Operations',
    location: 'Patancheru Industrial Estate',
    image: '/images/guard-industrial.jpg',
    caption: 'Material gate-pass, vehicle seal verification, and safety helmet compliance.',
  },
  {
    id: 8,
    title: 'VIP Conference Escort Team',
    category: 'Events',
    location: 'HICC, Madhapur',
    image: '/images/guard-event.jpg',
    caption: 'Suited close-protection & VIP hospitality officers managing summit entrances.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Venkat Rao Challa',
    role: 'President, Apartment RWA (380 Flats)',
    company: 'Deccan Crest Residency, Kondapur',
    rating: 5,
    quote:
      'Switching to GreenBadge transformed our gated community security. Their guards are polite with elders, strict with delivery passes, and the night-shift field officer surprise checks give every resident peace of mind.',
  },
  {
    name: 'Priya Menon',
    role: 'Head of Workplace & Facilities',
    company: 'Vortex Cloud Systems, HITEC City',
    rating: 5,
    quote:
      'Their corporate officers dress impeccably and handle our 900-employee lobby seamlessly. Zero billing surprises—EPF and ESI challans arrive every month right on schedule.',
  },
  {
    name: 'Harish Reddy',
    role: 'Plant Operations Director',
    company: 'Telangana Precision Logistics, Patancheru',
    rating: 5,
    quote:
      'We needed disciplined ex-servicemen supervisors to tighten inward/outward truck audits. Within 60 days of GreenBadge taking over, gate discrepancies dropped to nearly zero.',
  },
  {
    name: 'Dr. Swapna Deshmukh',
    role: 'Administrator',
    company: 'Sahyadri Multispeciality Clinic, Banjara Hills',
    rating: 5,
    quote:
      'Hospital security requires empathy along with firmness. GreenBadge trained their guards specifically for OPD crowd management and emergency ambulance lane clearance.',
  },
  {
    name: 'Kavitha Sharma',
    role: 'Senior Events Producer',
    company: 'Nizam Heritage Conventions, Gachibowli',
    rating: 5,
    quote:
      'For our 1,500-delegate pharma summit, their suited event team and traffic marshals handled VIP arrivals without a single bottleneck. Dependable, calm, and well-coordinated.',
  },
  {
    name: 'Suresh Agarwal',
    role: 'Managing Partner',
    company: 'Deccan Auto Galleria, Jubilee Hills',
    rating: 5,
    quote:
      'Whenever a guard needed urgent leave, their Madhapur control room sent a relief guard in under two hours. That level of accountability is rare in the industry.',
  },
];

export const FAQS = [
  {
    category: 'Hiring & Deployment',
    q: 'How quickly can GreenBadge deploy security guards in Hyderabad?',
    a: 'For standard requirements of 1 to 10 guards in Hyderabad, we can complete a site walkthrough and deploy verified personnel within 24 to 72 hours. Larger industrial or multi-tower deployments (15+ guards) typically take 5 to 7 days for post-orders training.',
  },
  {
    category: 'Compliance & Verification',
    q: 'Are your guards police-verified and compliant with PSARA norms?',
    a: 'Yes. Every guard goes through Aadhaar identity verification, permanent address check, prior employer reference calls, and police verification. Operations follow PSARA 2005 training and statutory EPF, ESIC, and Telangana minimum wage guidelines. (Note: Demo website uses placeholder license references.)',
  },
  {
    category: 'Pricing & Billing',
    q: 'How much do security guard services cost in Hyderabad?',
    a: 'Indicative monthly rates typically start around ₹19,500 per guard for residential apartments and ₹21,000–₹25,000 for corporate, industrial, or specialized officers (8-hour shift basis, subject to Telangana minimum wages, statutory EPF/ESI, and GST). Final quotations are tailored after a free site audit.',
  },
  {
    category: 'Operations & SLA',
    q: 'What happens if a deployed guard is absent or falls sick?',
    a: 'Our 24/7 Madhapur control room maintains a standby relief pool across every Hyderabad zone. If a guard reports unavailable, a trained relief guard is dispatched within an average of 2 hours so your post is never left unmanned.',
  },
  {
    category: 'Hiring & Deployment',
    q: 'Do you provide both male and female (lady) security guards?',
    a: 'Yes. We provide trained lady security officers for IT offices, hospitals, shopping malls, schools, residential towers, and event frisking desks.',
  },
  {
    category: 'Careers & Jobs',
    q: 'How can I apply for a security guard job at GreenBadge?',
    a: 'You can apply online in under 2 minutes through our Security Guard Registration page with your details and passport photo, or walk in to our Madhapur recruitment desk (Mon–Sat, 10 AM – 4 PM) with your Aadhaar card and education certificates.',
  },
  {
    category: 'Pricing & Billing',
    q: 'Do you charge any registration fee from job seekers?',
    a: 'No! GreenBadge never charges any registration fee, interview fee, or commission from security guard candidates. Beware of unauthorized brokers.',
  },
  {
    category: 'Operations & SLA',
    q: 'Can we request a trial demo or security audit before signing?',
    a: 'Absolutely. Use our Client Registration form and choose "Consultation" or "Demo" to schedule a complimentary physical risk audit of your premises and a walkthrough of our digital attendance reporting.',
  },
];

export const JOB_OPENINGS = [
  {
    id: 'job-1',
    title: 'Security Guard (Male & Female)',
    locations: 'HITEC City, Gachibowli, Kondapur',
    shift: '8-Hr / 12-Hr Rotational Shifts',
    salary: '₹16,500 – ₹21,000 / month + PF & ESI',
    type: 'Full-Time',
    requirements: 'Age 20–45, 10th/12th Pass, clean background, basic smartphone handling.',
  },
  {
    id: 'job-2',
    title: 'Corporate Front-Desk Security Officer',
    locations: 'Financial District, Madhapur, Jubilee Hills',
    shift: 'Day / Rotational (IT Park)',
    salary: '₹20,000 – ₹25,500 / month + PF & ESI',
    type: 'Full-Time',
    requirements: '12th Pass / Graduate, good English/Telugu/Hindi communication, smart grooming.',
  },
  {
    id: 'job-3',
    title: 'Industrial Security Supervisor (Ex-Servicemen Preferred)',
    locations: 'Patancheru, Jeedimetla, Shamshabad',
    shift: '12-Hr Day / Night Shift',
    salary: '₹26,000 – ₹34,000 / month + PF & ESI',
    type: 'Full-Time',
    requirements: '5+ years security/defence experience, team leadership, incident report writing.',
  },
  {
    id: 'job-4',
    title: 'CCTV Control Room Operator',
    locations: 'Madhapur HQ & Client IT Parks',
    shift: '8-Hr Rotational (24/7 Desk)',
    salary: '₹22,000 – ₹28,000 / month + PF & ESI',
    type: 'Full-Time',
    requirements: 'Diploma/Graduate, familiarity with IP cameras/NVR playback and MS Excel logging.',
  },
  {
    id: 'job-5',
    title: 'Event Bouncer & VIP Escort (Part-Time / Full-Time)',
    locations: 'HICC, Gachibowli, Banjara Hills',
    shift: 'Event-Based / Flexible',
    salary: '₹1,400 – ₹2,500 / event shift',
    type: 'Flexible',
    requirements: 'Min. height 5\'9", physically fit, calm temperament, suit etiquette preferred.',
  },
];

export const BLOG_POSTS = [
  {
    slug: 'psara-compliance-checklist-hyderabad',
    category: 'Compliance',
    date: '10 Dec 2026',
    readTime: '5 min read',
    author: 'Subramanyam Goud',
    image: '/images/training-drill.jpg',
    title: 'PSARA Compliance Checklist for Apartment Committees & IT Parks in Hyderabad',
    excerpt:
      'Before awarding a security tender in Telangana, facility heads and RWA presidents should verify these 7 mandatory compliance and statutory checks.',
    content: [
      'Choosing a security agency purely on the lowest monthly quote often leads to unverified staff, sudden absenteeism, and serious statutory liability for the client organization or housing society.',
      'Under India’s Private Security Agencies (Regulation) Act (PSARA), 2005, every operating agency must hold a valid state-level license, conduct formal background checks, and deliver structured classroom and field training before posting guards.',
      '1. Ask for Police Verification records and Aadhaar-backed KYC files for every guard deployed on your premises.',
      '2. Verify monthly EPF and ESIC challans with employee UAN numbers — under Indian labor law, the principal employer shares responsibility if a vendor defaults.',
      '3. Check whether the agency quotes below Telangana’s notified minimum wage; abnormally low quotes almost always hide unpaid overtime or skipped statutory contributions.',
      '4. Review supervision structure: ask how often roving field officers conduct surprise night checks and what the guaranteed relief replacement SLA is.',
      'At GreenBadge, our monthly billing packet includes attendance summaries, relief logs, and statutory filing proofs so committees can pass audits effortlessly.',
    ],
  },
  {
    slug: 'gated-community-visitor-security-best-practices',
    category: 'Residential',
    date: '02 Dec 2026',
    readTime: '4 min read',
    author: 'Padmavathi Nair',
    image: '/images/guard-residential.jpg',
    title: '5 Smart Visitor Management Habits Every Gated Community Should Enforce',
    excerpt:
      'With hundreds of daily food, grocery, and cab entries across Hyderabad high-rises, combining polite guarding with digital entry apps keeps families safer.',
    content: [
      'Modern gated communities in Kondapur, Kokapet, and Miyapur handle between 400 and 1,800 visitor and delivery entries every single day. Relying solely on paper registers creates blind spots and slow gate queues.',
      'First, enforce zero-exception app approval for first-time delivery agents and cabs, while using pre-approved OTP passes for trusted domestic helpers.',
      'Second, separate resident boom-barrier lanes from commercial/vendor entry gates to prevent tailgating during peak office rush hours.',
      'Third, install QR checkpoints across basement parking levels, terrace doors, and rear boundary walls so night-shift patrols are verifiably logged every 60 minutes.',
      'Finally, pair strict protocol with warm hospitality training—guards who greet residents respectfully build community trust and get far higher cooperation on safety rules.',
    ],
  },
  {
    slug: 'fire-safety-readiness-corporate-offices',
    category: 'Training',
    date: '21 Nov 2026',
    readTime: '6 min read',
    author: 'Rajeshwar Reddy K.',
    image: '/images/fire-safety.jpg',
    title: 'Why Quarterly Fire Safety Drills Save More Than Property',
    excerpt:
      'A practical breakdown of how GreenBadge trains floor guards in PASS extinguisher operation, calm evacuation control, and hydrant checks.',
    content: [
      'In the first 180 seconds of an electrical or pantry fire inside a commercial building, trained on-site guards are the true first responders before fire tenders arrive.',
      'During GreenBadge’s practical safety modules, every recruit learns the four types of extinguishers (A, B, C, and CO2), practices the PASS technique (Pull, Aim, Squeeze, Sweep) on controlled fire pans, and rehearses keeping emergency staircases clear of panic bottlenecks.',
      'We recommend corporate campuses and apartments run at least two mock evacuation drills every year, verify extinguisher pressure gauges monthly, and keep updated floor-warden contact lists right inside the security control cabin.',
    ],
  },
  {
    slug: 'man-plus-machine-cctv-operations',
    category: 'Technology',
    date: '11 Nov 2026',
    readTime: '4 min read',
    author: 'Farhan Siddiqui',
    image: '/images/control-room.jpg',
    title: 'Man + Machine: Combining Human Guards with 24/7 CCTV Monitoring',
    excerpt:
      'Cameras record incidents, but trained security personnel prevent them. Here is how modern Indian facilities balance tech investments with manpower.',
    content: [
      'Many businesses install dozens of high-definition CCTV cameras assuming the site is protected—only to discover during an incident that nobody was watching the screen or that the NVR hard drive stopped recording weeks earlier.',
      'By pairing dedicated console operators with alert ground guards on radio headsets, suspicious activity at a perimeter gate can be intercepted in real time rather than reviewed the next morning.',
      'GreenBadge’s daily handover checklist includes verifying camera health, timestamp accuracy, and lighting blind-spots every single evening at 6:00 PM.',
    ],
  },
  {
    slug: 'industrial-loss-prevention-patancheru',
    category: 'Industrial',
    date: '29 Oct 2026',
    readTime: '5 min read',
    author: 'Subramanyam Goud',
    image: '/images/guard-industrial.jpg',
    title: 'Reducing Gate Pilferage in Warehouses & Manufacturing Units',
    excerpt:
      'Simple weighbridge controls, seal verification habits, and shift-rotation rules that safeguard inventory across Hyderabad’s industrial corridors.',
    content: [
      'Small recurring inventory leaks at factory loading bays quietly drain lakhs of rupees every quarter. Disciplined gate documentation is the fastest ROI upgrade for any logistics manager.',
      'Best practices include dual-signature material gate passes, timestamped photos of truck container seals before dispatch, separate pedestrian vs. cargo lanes, and periodic rotation of gate guards every 90 days to prevent complacency.',
      'Our ex-servicemen supervisors specialize in conducting surprise vehicle inspections and reconciling security gate registers against ERP dispatch logs.',
    ],
  },
  {
    slug: 'greenbadge-welfare-program-2026',
    category: 'Company News',
    date: '15 Oct 2026',
    readTime: '3 min read',
    author: 'GreenBadge Communications',
    image: '/images/guard-event.jpg',
    title: 'GreenBadge Announces Annual Best Guard Awards & Family Health Camp in Hyderabad',
    excerpt:
      'Over 400 security personnel and family members joined our annual recognition event and free health check-up camp in Madhapur.',
    content: [
      'Security guards stand alert through rain, heat, and late nights so families and businesses can rest safely. At GreenBadge, our promise starts with treating our own team with dignity and fairness.',
      'This October, we hosted our annual health screening camp offering free blood pressure, vision, and diabetes check-ups, distributed new winter jackets for night-shift teams, and awarded cash bonuses and trophies to 25 top-performing guards nominated directly by clients.',
      'When guards feel respected, fairly paid, and supported, clients immediately see the difference in alertness, grooming, and retention.',
    ],
  },
];

export const CULTURE_PILLARS = [
  {
    title: 'Fair Pay & On-Time Salaries',
    desc: 'Direct bank salary credit by the 5th of every month with transparent payslips, PF, and ESI benefits.',
  },
  {
    title: 'Structured Skill Growth',
    desc: 'Clear promotion ladder from Guard → Head Guard → Site Supervisor → Field Officer → Operations Manager.',
  },
  {
    title: 'Health, Safety & Gear',
    desc: 'Quality tailored uniforms, safety boots, rain gear, reflective jackets, and annual health check-up camps.',
  },
  {
    title: 'Rewards & Recognition',
    desc: 'Monthly Star Guard bonuses and client-nominated bravery & alertness awards celebrated across Hyderabad.',
  },
];
