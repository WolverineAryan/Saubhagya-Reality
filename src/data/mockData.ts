import { Project } from "@/components/ProjectModal";

export const MOCK_PROJECTS: Project[] = [
  {
    id: "swabhagya-royal",
    name: "Swabhagya Royal",
    location: "College Road, Near City Center, Nashik",
    category: "Ongoing",
    description: "Swabhagya Royal stands as the ultimate benchmark of architectural luxury and structural engineering on College Road. Offering ultra-premium 4 BHK residential suites, this high-rise monument integrates monolithic concrete structures built using advanced MIVAN aluminum formwork. Designed for the discerning corporate class, Swabhagya Royal features double-height entrance lobbies, private elevator access, panoramic glass facades, sky pools, and private fitness lounges. The project is fully compliant with modern earthquake resistance codes and incorporates solar grids for common utility areas. Every residential suite is optimized for natural daylighting, high-altitude ventilation, and Vastu compliance, providing an unmatched sanctuary in the heart of Nashik's premium residential corridor.",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
    ],
    price: "₹2.25 Cr - ₹3.80 Cr",
    area: "3,200 - 4,500 Sq. Ft.",
    status: "Ongoing - Structural Casting in Progress (RERA Deadline: Dec 2027)",
    rera: "P51600045892",
    amenities: [
      "Infinity Sky Pool & Sun Deck",
      "Triple-Layer Biometric Security Checks",
      "Corporate Lounge & Video Conference Suite",
      "Automated IoT Smart Home Controls",
      "State-of-the-Art Cardiovascular Gym",
      "Dedicated EV Charging Stations & Grid",
      "Japanese Zen Garden & Yoga Sanctuary",
      "24/7 Concierge & Valet Service"
    ]
  },
  {
    id: "swabhagya-signature",
    name: "Swabhagya Signature",
    location: "Pathardi Phata, Mumbai-Agra Highway, Nashik",
    category: "Ongoing",
    description: "A commercial masterpiece designed to serve as the new commercial center of Nashik. Located at the crucial intersection of Pathardi Phata with direct highway access, Swabhagya Signature offers Grade-A office spaces, premium retail galleries, and custom corporate showrooms. The building features a triple-glazed unitized glass facade for thermal control and sound isolation, reducing HVAC energy consumption by 30%. With high-capacity destination-control elevators, 100% DG power backup, multi-level underground parking spaces, and an advanced Building Management System, it is built to support multinational corporations, consulting firms, and modern retail brands looking for premium visibility and premium infrastructure.",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
    ],
    price: "₹85 Lakh - ₹4.50 Cr",
    area: "1,200 - 15,000 Sq. Ft.",
    status: "Ongoing - Facade Installation Phase (RERA Deadline: Jun 2028)",
    rera: "P51600049213",
    amenities: [
      "Double-Height Grand Corporate Lobby",
      "100% Dual-Grid Power Backup",
      "Central HVAC & Air Filtration Systems",
      "Four-Level Intelligent Basement Parking",
      "Rooftop Multi-Cuisine Food Deck",
      "24/7 Monitored Access Control Systems",
      "High-speed Fiber Optic Data Infrastructure",
      "Bespoke Business Center & Seminar Halls"
    ]
  },
  {
    id: "swabhagya-imperial",
    name: "Swabhagya Imperial",
    location: "Gangapur Road, Nashik",
    category: "Residential",
    description: "Completed to exceptional standards, Swabhagya Imperial is a landmark gated community on Gangapur Road. It features 3 BHK premium apartments, combining luxury finishings with practical family amenities. Completed using premium composite materials, the structure boasts high seismic resilience, top-tier water management, and extensive solar energy panels. Residents enjoy manicured central parks, children's safe play zones, a fully loaded community center, and immediate proximity to the finest educational academies, medical facilities, and retail centers in Nashik, making it one of the most sought-after residential developments in the region.",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
    ],
    price: "₹1.45 Cr onwards (Ready to Move)",
    area: "1,850 - 2,400 Sq. Ft.",
    status: "Completed - Occupancy Certificate Received",
    rera: "P51600012543",
    amenities: [
      "Gated Entry with RFID Vehicle Access",
      "Multi-purpose Clubhouse & Banquet Hall",
      "Landscaped Central Park & Walking Path",
      "Children's Play Zone with Sand Pit",
      "Rainwater Harvesting System",
      "Common Solar Grid Water Heating",
      "Dedicated Indoor Sports Room",
      "Professional On-Site Estate Office"
    ]
  },
  {
    id: "swabhagya-corporate-hub",
    name: "Swabhagya Corporate Hub",
    location: "Mumbai Naka, Central Nashik",
    category: "Commercial",
    description: "Located at the central transit node of Mumbai Naka, Swabhagya Corporate Hub is an operational commercial center housing nationalized banks, corporate IT hubs, and financial institutions. Designed with massive structural spans to support column-free office layouts, this high-density complex integrates advanced double-walled glass facades, central ducting systems, and a professional estate maintenance protocol, ensuring absolute ease of operation for growing enterprises.",
    images: [
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&q=80&w=800"
    ],
    price: "₹1.20 Cr - ₹5.00 Cr",
    area: "2,000 - 8,500 Sq. Ft.",
    status: "Completed & Operational - Lease Options Available",
    rera: "P51600022648",
    amenities: [
      "High-speed Escalators & Destination Elevators",
      "Central Variable Refrigerant Flow AC Ducting",
      "Dedicated High-Bandwidth Telecom Rooms",
      "Professional Board Rooms & Conference Halls",
      "Integrated Fire Suppression & Sprinkler Grids",
      "Bespoke Reception Desk & Visitor Waiting Area"
    ]
  },
  {
    id: "swabhagya-elite",
    name: "Swabhagya Elite",
    location: "Indira Nagar, Near Expressway Link, Nashik",
    category: "Residential",
    description: "Designed for premium family living, Swabhagya Elite in Indira Nagar offers spacious 2 & 3 BHK modern apartments. Built with Vastu compliance, cross-ventilation layout grids, and high-end sanitary fittings, the property combines affordability with modern premium quality. The community is strategically positioned close to the Nashik-Mumbai Expressway link, offering excellent transit convenience for corporate professionals while maintaining a quiet, clean, and secure neighborhood ecosystem.",
    images: [
      "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800"
    ],
    price: "₹78 Lakh - ₹1.25 Cr",
    area: "1,100 - 1,650 Sq. Ft.",
    status: "Completed - Possession Handed Over",
    rera: "P51600018745",
    amenities: [
      "Grand Decorative Main Entrance Archway",
      "Digital Video Intercom Facility in All Units",
      "Landscape Terrace Lounge & Party Zone",
      "Solar Lighting for Pathways & Play Areas",
      "Secure Children's Play Sanctuary",
      "Stretcher-Sized Automatic High-speed Elevators"
    ]
  },
  {
    id: "swabhagya-aurum",
    name: "Swabhagya Aurum",
    location: "Govind Nagar, Nashik",
    category: "Ongoing",
    description: "A highly anticipated residential masterpiece offering automated smart condos in the heart of Govind Nagar. This high-rise tower is designed to feature ultra-modern architecture, high-altitude infinity pools, private screening theaters, and bespoke luxury amenities. It implements sustainable building practices, advanced steel-concrete frameworks, and high-end smart-home integrations. Foundations are actively being cast, offering premier pre-launch pricing advantages to early investors.",
    images: [
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800"
    ],
    price: "₹1.95 Cr - ₹3.20 Cr",
    area: "2,200 - 3,600 Sq. Ft.",
    status: "Ongoing - Excavation & Foundation Phase (RERA Deadline: Dec 2029)",
    rera: "P51600054231",
    amenities: [
      "Bespoke Smart-Home Integrations",
      "Sky Cinema & Entertainment Deck",
      "High-Altitude Infinity Pool",
      "Bespoke Club Lounge & Library",
      "Oxygen-enriched Landscaped Parks"
    ]
  },
  {
    id: "swabhagya-prestige",
    name: "Swabhagya Prestige",
    location: "Dwarka Circle, Nashik",
    category: "Upcoming",
    description: "A futuristic commercial and retail hub planned at Dwarka Circle. Projected to feature high-density footfall layout structures, advanced solar facades, intelligent climate control systems, and luxury retail galleries. Strategically positioned to capitalize on transit expansions, Swabhagya Prestige will provide exceptional showroom options and flexible corporate office modules for retail giants and financial institutions.",
    images: [],
    price: "Launching Soon (Corporate Enquiries Open)",
    area: "800 - 5,000 Sq. Ft.",
    status: "Upcoming - RERA Dossier Prepared",
    rera: "Registration Under Process",
    amenities: [
      "Futuristic Solar Facade & Power Grid",
      "Intelligent Climatic Vent System",
      "Luxury Retail Galleria & Atrium",
      "Integrated Logistics Docking Station",
      "Automated Multi-Tier Valet Parking"
    ]
  },
  {
    id: "swabhagya-heights",
    name: "Swabhagya Heights",
    location: "Nashik Road, Nashik",
    category: "Residential",
    description: "Offering high-end family residences at Nashik Road, Swabhagya Heights blends modern layouts with robust structural engineering. Ready to move in with complete occupancy certificate, this premium tower includes double-height lobbies, dedicated childrens play park, and top-tier security systems.",
    images: [
      "https://images.unsplash.com/photo-1469022563428-aa04fef9f5a2?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800"
    ],
    price: "₹65 Lakh - ₹1.10 Cr",
    area: "950 - 1,550 Sq. Ft.",
    status: "Completed - Occupancy Certificate Received",
    rera: "P51600019283",
    amenities: [
      "Double-Height Entrance Lobby",
      "Modular Children's Safe Play Zone",
      "Fully Equipped Fitness Center",
      "24/7 RFID Gated Security Layout",
      "Solar Grid Common Area Lighting"
    ]
  },
  {
    id: "swabhagya-business-park",
    name: "Swabhagya Business Park",
    location: "Ambad MIDC link road, Nashik",
    category: "Upcoming",
    description: "Projected to serve as Ambad's premier corporate address, Swabhagya Business Park is designed for modern manufacturing offices and logistics hubs. Planned with column-free floor plates, massive loading docks, double-walled soundproofing, and central HVAC ducting, it is Nashik's upcoming industrial business landmark.",
    images: [
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1497366858526-0766cadbe8fa?auto=format&fit=crop&q=80&w=800"
    ],
    price: "₹55 Lakh - ₹2.50 Cr",
    area: "800 - 6,000 Sq. Ft.",
    status: "Upcoming - RERA Registration Under Process",
    rera: "Under Process",
    amenities: [
      "Industrial Logistics Docking Stations",
      "Column-Free Flexible Office Layouts",
      "100% Power Grid Backup System",
      "Fiber Optic Central Server Rooms",
      "High-capacity Cargo Elevators"
    ]
  },
  {
    id: "swabhagya-villas",
    name: "Swabhagya Villas",
    location: "Gangapur Road Extension, Nashik",
    category: "Ongoing",
    description: "An exclusive enclave of luxury 4 & 5 BHK row villas at Gangapur Road Extension. Designed for super-premium family living, each villa boasts a private garden lawn, independent rooftop deck, custom smart automation controls, private home theater slots, and premium fittings.",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
    ],
    price: "₹3.20 Cr - ₹5.50 Cr",
    area: "3,500 - 5,800 Sq. Ft.",
    status: "Ongoing - Villa Structural Shells Nearing Completion",
    rera: "P51600055212",
    amenities: [
      "Private Landscape Lawn & Patio",
      "Individual Home Theater Provisions",
      "Smart Home Automation Grid",
      "Exclusive Clubhouse & Wellness Spa",
      "Premium German Engineered Sanitaryware"
    ]
  },
  {
    id: "swabhagya-pinnacle",
    name: "Swabhagya Pinnacle",
    location: "College Road, Nashik",
    category: "Upcoming",
    description: "A towering landmark of sky-villas planned in the upscale College Road sector. Projected to feature automated penthouse layouts, high-altitude glass facades, private elevator access lounges, solar-powered thermal systems, and absolute Vastu-compliant designs.",
    images: [],
    price: "₹2.80 Cr onwards",
    area: "2,800 - 4,200 Sq. Ft.",
    status: "Upcoming - Pre-Launch Registration Booking Active",
    rera: "Registration Under Process",
    amenities: [
      "Sky Villa Double-Height Ceilings",
      "Private Elevator Access Vestibules",
      "Rooftop Panoramic Observatory Deck",
      "100% Solar-Powered Hot Water Grid",
      "Triple-Tier Biometric Security Framework"
    ]
  }
];

export const TEAM_MEMBERS = {
  director: {
    name: "Rajesh Thormise",
    role: "Founder & Managing Director",
    image: "/images/director_rajesh.png",
    bio: "With over 25 years of hands-on experience in the construction and real estate industry, Mr. Rajesh Thormise founded Swabhagya Reality with a clear vision: to introduce premium, corporate-grade structural engineering and aesthetic luxury to Nashik. Under his leadership, the company has successfully delivered over 50 projects, securing a reputation for absolute honesty, timely delivery, and structural innovation. He oversees the strategic growth, corporate governance, and land-acquisition pipelines of the firm.",
    relation: "Leading the company's vision and building relationships with clients and stakeholders."
  },
  employees: [
    {
      name: "Priya Thormise",
      role: "Chief Architectural Officer",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400",
      bio: "An alumnus of a top design institute, Priya spearheads all layout designs, facade aesthetics, and landscape integrations, blending modern global themes with local sustainability."
    },
    {
      name: "Amit Deshmukh",
      role: "Director of Civil Engineering",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
      bio: "With 18 years in heavy infrastructure, Amit monitors construction quality, MIVAN structures, concrete testing, and on-site occupational safety compliance."
    },
    {
      name: "Vikram Rane",
      role: "VP - Corporate Sales & Relations",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
      bio: "Vikram coordinates customer relationship pipelines, corporate workspace rentals, land legalities, and custom bank loan tie-ups for home buyers."
    }
  ]
};

export const MILESTONES = [
  {
    year: "2005",
    title: "Inception & Core Values",
    desc: "Founded with a single residential building project in Nashik Road, setting the benchmark for local construction quality. Established our core values of transparency and quality.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800"
  },
  {
    year: "2010",
    title: "Commercial Expansion",
    desc: "Developed our first modern commercial block, introducing composite concrete-steel frameworks, high-capacity utility services, and flexible office layouts.",
    image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&q=80&w=800"
  },
  {
    year: "2015",
    title: "1 Million Sq. Ft. Milestone",
    desc: "Crossed the milestone of 1 million sq. ft. of built area delivered across premium suburbs of Nashik, establishing ourselves as a leading name in real estate.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
  },
  {
    year: "2020",
    title: "Smart Home Era Integration",
    desc: "Began integrating automated smart IoT controls and green solar grids in all residential developments. Focused on sustainable construction and energy efficiency.",
    image: "https://images.unsplash.com/photo-1558089687-f282ffcbd1d5?auto=format&fit=crop&q=80&w=800"
  },
  {
    year: "2024",
    title: "Elite Real Estate Leader",
    desc: "Achieved the pinnacle of regional construction with architectural awards and quality compliance certifications.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800"
  }
];

export const AWARDS = [
  // 1. CORPORATE TRUST (3 items)
  {
    title: "Developer of the Decade - Nashik Region",
    year: "2025",
    body: "Golden Brick Real Estate Awards",
    desc: "Recognized for consistent excellence, completing 50+ residential and commercial landmark projects ahead of RERA delivery schedules.",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800",
    criteria: "Audit of 50+ project legal clearances, on-time client handovers, structural durability, and community satisfaction indexes.",
    projects: ["Swabhagya Royal", "Swabhagya Imperial", "Swabhagya Signature"],
    category: "corporate"
  },
  {
    title: "Elite Builder of Maharashtra",
    year: "2024",
    body: "Maharashtra Developers Forum Council",
    desc: "Recognized for 100% litigation-free title report compliance and absolute transparency in client handovers.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800",
    criteria: "Inspection of clear 30-year search titles, escrow account management, and zero customer grievance files.",
    projects: ["Swabhagya Imperial", "Swabhagya Corporate Hub"],
    category: "corporate"
  },
  {
    title: "MahaRERA Compliance Leader",
    year: "2023",
    body: "West India Real Estate Regulatory Congress",
    desc: "Awarded for perfect compliance with RERA timelines, ahead-of-schedule possessions, and clean public disclosures.",
    image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=800",
    criteria: "Continuous active updates to public portals, escrow financial health audits, and fast delivery of occupancy certificates.",
    projects: ["Swabhagya Signature", "Swabhagya Royal"],
    category: "corporate"
  },

  // 2. ARCHITECTURAL DESIGN (3 items)
  {
    title: "Best Premium Luxury Developer",
    year: "2024",
    body: "Nashik Real Estate Excellence Guild",
    desc: "Awarded for exceptional architectural layouts and premium build quality at Swabhagya Royal.",
    image: "https://images.unsplash.com/photo-1542362567-b07eac790acd?auto=format&fit=crop&q=80&w=800",
    criteria: "Design aesthetics, Monolithic MIVAN cast technology execution, high-end fitments, and premium safety ratings.",
    projects: ["Swabhagya Royal", "Swabhagya Elite"],
    category: "design"
  },
  {
    title: "Vastu & Airflow Design Excellence",
    year: "2023",
    body: "Association of Interior Architects & Planners",
    desc: "Awarded for cross-ventilation layout grids and optimal daylight integrations across high-rise residential properties.",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800",
    criteria: "East-West sun path orientation, minimum 80% natural light coverage, and Vastu entry compliance grids.",
    projects: ["Swabhagya Elite", "Swabhagya Royal"],
    category: "design"
  },
  {
    title: "Premium Skydeck Layout Concept",
    year: "2022",
    body: "Maharashtra Architectural Council",
    desc: "Recognized for implementing wide panoramic skydecks and private elevator lounges at Swabhagya Imperial.",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800",
    criteria: "Double-height balcony safety ratings, privacy engineering, and glass facade structural load calculations.",
    projects: ["Swabhagya Imperial", "Swabhagya Royal"],
    category: "design"
  },

  // 3. COMMERCIAL (3 items)
  {
    title: "Corporate Infrastructure Icon",
    year: "2023",
    body: "Maharashtra Commercial Developers Forum",
    desc: "Recognized for Swabhagya Corporate Hub's sustainable architectural design and fiber grid layout.",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800",
    criteria: "Integration of central VRF cooling, double-glazed facades for heat reduction, column-free office structures, and fiber optic loops.",
    projects: ["Swabhagya Corporate Hub", "Swabhagya Signature"],
    category: "commercial"
  },
  {
    title: "Grade-A Commercial Space Landmark",
    year: "2024",
    body: "Commercial Realtors & Brokers Association",
    desc: "Awarded for setting corporate lease standards, parking efficiency, and main-road visibility at Swabhagya Signature.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800",
    criteria: "Pillarless floorplates, multi-level underground parking logistics, high-speed lift systems, and retail footfall layouts.",
    projects: ["Swabhagya Signature", "Swabhagya Corporate Hub"],
    category: "commercial"
  },
  {
    title: "Premier Retail Hub Showcase",
    year: "2022",
    body: "West India Retail Forum",
    desc: "Recognized for attracting national retail brands and providing premium double-glazed high-visibility showrooms.",
    image: "https://images.unsplash.com/photo-1567449303078-57ad995bd301?auto=format&fit=crop&q=80&w=800",
    criteria: "Frontage display safety, thermal load reduction, escalators safety configurations, and energy backup loops.",
    projects: ["Swabhagya Corporate Hub", "Swabhagya Signature"],
    category: "commercial"
  },

  // 4. ENGINEERING QUALITY (3 items)
  {
    title: "Safety & Engineering Excellence",
    year: "2022",
    body: "Indian Infrastructure Association",
    desc: "Awarded for achieving 2 million safe, accident-free construction man-hours with advanced concrete practices.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
    criteria: "Zero-accident on-site safety records, third-party laboratory concrete strength testing, and compliance with seismic Zone III standards.",
    projects: ["Swabhagya Imperial", "Swabhagya Corporate Hub"],
    category: "engineering"
  },
  {
    title: "Monolithic Concrete Cast Excellence",
    year: "2023",
    body: "Structural Engineers Forum of India",
    desc: "Awarded for successful, zero-leak monolithic shear wall casting using MIVAN aluminum formwork.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800",
    criteria: "Monolithic concrete slab and wall integration, pressure testing audits, and joint-free construction quality.",
    projects: ["Swabhagya Royal", "Swabhagya Signature"],
    category: "engineering"
  },
  {
    title: "Seismic Force Protection Award",
    year: "2021",
    body: "National Civil Construction Guild",
    desc: "Recognized for integrating Zone III earthquake resistant engineering reinforcements across all high-rise towers.",
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=800",
    criteria: "TATA Fe 550D TMT steel load analysis, shear wall structural engineering blueprints, and pressure limit approvals.",
    projects: ["Swabhagya Imperial", "Swabhagya Elite"],
    category: "engineering"
  },

  // 5. SUSTAINABILITY (3 items)
  {
    title: "Sustainable Green Project of the Year",
    year: "2021",
    body: "West India Green Energy Congress",
    desc: "Awarded for implementing massive solar power setups and greywater recycling systems.",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800",
    criteria: "Reduction in common utility power consumption by 30%, greywater recycling for gardens, and eco-friendly landscaping.",
    projects: ["Swabhagya Imperial", "Swabhagya Elite"],
    category: "sustainability"
  },
  {
    title: "Zero-Waste Water Recycling Award",
    year: "2022",
    body: "Green Buildings Council of India",
    desc: "Awarded for implementing organic waste converters and 100% greywater processing loops for landscape irrigation.",
    image: "https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&q=80&w=800",
    criteria: "Water conservation of 40,000 liters/day, STP layout efficiency, and organic compost yield metrics.",
    projects: ["Swabhagya Royal", "Swabhagya Elite"],
    category: "sustainability"
  },
  {
    title: "Solar Smart Grid Innovator",
    year: "2020",
    body: "West India Sustainable Energy Forum",
    desc: "Recognized for integrating 30 kW common solar grids that power all community lights and elevators.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800",
    criteria: "Active grid metering, carbon emission offset logs, and reduction in common electricity costs.",
    projects: ["Swabhagya Imperial", "Swabhagya Corporate Hub"],
    category: "sustainability"
  }
];

export const STATS = [
  { count: "50+", label: "Completed Projects" },
  { count: "10M+", label: "Sq. Ft. Constructed" },
  { count: "5,000+", label: "Happy Homeowners" },
  { count: "25+", label: "Years of Trust" }
];

export const TESTIMONIALS = [
  {
    name: "Dr. Aniruddha Kulkarni",
    role: "Senior Cardiologist",
    text: "Buying my home at Swabhagya Imperial was the smoothest process. The construction quality is phenomenal, and they kept every promise regarding the garden amenities and timelines.",
    image: "A"
  },
  {
    name: "Meenakshi Shinde",
    role: "MD, Shinde Logistics",
    text: "Swabhagya Corporate Hub has been the perfect choice for our central office. Excellent structural layout, massive power backup, and top-tier corporate maintenance services.",
    image: "M"
  },
  {
    name: "Rajesh Panchal",
    role: "VP, TechNashik Solutions",
    text: "As an NRI, I was extremely concerned about legal clearances and title deeds. Swabhagya's team provided full transparency, sending weekly RERA updates. Truly professional.",
    image: "R"
  },
  {
    name: "Suhas Gadkari",
    role: "Retd. Commissioner",
    text: "We chose Swabhagya Elite because of its open air ventilation, Vastu compliance, and peaceful landscape. The management behaves like family. Highly recommended.",
    image: "S"
  },
  {
    name: "Devendra & Pooja Patil",
    role: "Entrepreneurs",
    text: "We are eagerly waiting for Swabhagya Royal. The scale of the model, the layout of the luxury clubhouse, and the prime location make it Nashik's ultimate address.",
    image: "D"
  },
  {
    name: "Professor Vinayak Deshpande",
    role: "Academic Dean",
    text: "I appreciate the structural resilience they build. MIVAN engineering ensures no leaks and robust thermal comfort, making it a stellar long-term investment.",
    image: "V"
  },
  {
    name: "Karan Johar",
    role: "Retail Partner",
    text: "Managing a showroom inside a Swabhagya commercial complex is excellent. The double-glazed glass facade draws massive footfall and lowers cooling expenses.",
    image: "K"
  },
  {
    name: "Anjali Mehta",
    role: "Interior Architect",
    text: "I have worked inside many buildings, but Swabhagya's core layout allows for beautiful customized interior design. Spacing and column positions are engineered intelligently.",
    image: "A"
  },
  {
    name: "Harish Rawat",
    role: "Director, Rawat Agro Industries",
    text: "For our agricultural trading headquarters, Swabhagya Signature offers unmatched highway access and highly organized multi-level underground parking grids.",
    image: "H"
  },
  {
    name: "Sunita Wagh",
    role: "Homeowner",
    text: "The security systems at Swabhagya Elite give my family absolute peace of mind. Biometric entries, high-definition intercom, and vigilant guards.",
    image: "S"
  }
];

export const FAQS = [
  {
    question: "Are all Swabhagya Reality projects registered under MahaRERA?",
    answer: "Absolutely. Swabhagya Reality strictly complies with the Real Estate (Regulation and Development) Act. Every ongoing and upcoming project is registered with MahaRERA. The registration numbers are prominently displayed on our website and marketing brochures."
  },
  {
    question: "What building materials and construction technology do you use?",
    answer: "We employ industry-leading structural practices. For our high-rise projects, we use MIVAN aluminum formwork, which offers superior concrete finishing, earthquake resistance, and leak protection. We source only certified steel (TATA/JSW) and premium grade cement."
  },
  {
    question: "Do you offer customized layout options during construction?",
    answer: "Yes, for our ongoing projects, we offer customization support (such as merging rooms, floor tiling choices, and electrical revisions) provided the requests are submitted before the concrete casting phase and conform to structural safety regulations."
  },
  {
    question: "Do you have tie-ups with banks for home and commercial loans?",
    answer: "Yes, our projects are pre-approved by all leading nationalized and private banks (including SBI, HDFC, ICICI, LIC Housing, and Bank of Baroda). Our customer relations team will assist you in preparing documentation and securing the best interest rates."
  },
  {
    question: "What is the booking and payment schedule for ongoing properties?",
    answer: "Our booking amounts are nominal. The rest of the payments are completely construction-linked (milestone-based), spreading the load across the development duration. Details can be customized during your meeting with our sales consultant."
  },
  {
    question: "What does the maintenance structure look like after possession?",
    answer: "Upon completing a project, Swabhagya Reality maintains the premises for a pre-negotiated period (usually 1-2 years) through a professional facilities management agency, before smoothly transferring operations to the registered Co-operative Housing Society."
  },
  {
    question: "Why should I invest in real estate in Nashik?",
    answer: "Nashik is experiencing massive industrial and logistical growth due to the Samruddhi Expressway and Nashik-Pune Semi-High-Speed Rail projects. With clean air, pleasant climate, and expanding IT parks, property valuations are rising steadily, ensuring great rental yields and capital gains."
  },
  {
    question: "How can I book a site visit to one of the projects?",
    answer: "You can book a site visit easily by visiting our Contact page and selecting a date/time on our Appointment Scheduler, or by calling our corporate desk directly. We provide private transit vehicles for your site inspection."
  }
];
