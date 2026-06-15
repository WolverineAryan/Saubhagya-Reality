"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, 
  Info, 
  ArrowUpRight, 
  HelpCircle, 
  Eye, 
  ShieldAlert, 
  Sparkles, 
  PhoneCall, 
  Download, 
  CalendarCheck, 
  Lock, 
  ChevronLeft, 
  ChevronRight,
  Building2,
  ShieldCheck,
  LayoutGrid,
  ArrowLeftRight,
  Camera
} from "lucide-react";
import Link from "next/link";
import { MOCK_PROJECTS } from "@/data/mockData";
import ProjectModal, { Project } from "@/components/ProjectModal";

// Cutout Showcase data helper
const cutoutProjects = [
  { name: "Saubhagya Royal", image: "https://images.unsplash.com/photo-1582037928769-181f2644ecb7?auto=format&fit=crop&q=80&w=1200" },
  { name: "Saubhagya Signature", image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1200" },
  { name: "Saubhagya Imperial", image: "https://images.unsplash.com/photo-1512915423552-ed8645b67e4c?auto=format&fit=crop&q=80&w=1200" },
  { name: "Saubhagya Elite", image: "https://images.unsplash.com/photo-1580587767556-788f1d94b116?auto=format&fit=crop&q=80&w=800" }
];

// Motion variants for staggered entry from left to right
const cutoutContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const cutoutItemVariants = {
  hidden: { opacity: 0, x: -50, scale: 0.85 },
  visible: { 
    opacity: 1, 
    x: 0, 
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }
  }
};

// Comparison specs data helper
const projectCompareData: Record<string, {
  name: string;
  type: string;
  price: string;
  area: string;
  rera: string;
  structure: string;
  vastu: string;
  amenities: number;
  timeline: string;
}> = {
  "Saubhagya-royal": {
    name: "Saubhagya Royal",
    type: "Ultra-Luxury Residential",
    price: "₹2.25 Cr - ₹3.80 Cr",
    area: "3,200 - 4,500 Sq. Ft.",
    rera: "P51600045892 (Registered)",
    structure: "M40 Monolithic concrete casting (MIVAN)",
    vastu: "Fully East-West entry compliant",
    amenities: 8,
    timeline: "Ongoing (Possession: Dec 2027)"
  },
  "Saubhagya-signature": {
    name: "Saubhagya Signature",
    type: "Grade-A Commercial Complex",
    price: "₹85 Lakh - ₹4.50 Cr",
    area: "1,200 - 15,000 Sq. Ft.",
    rera: "P51600049213 (Registered)",
    structure: "M45 High Performance column-free frames",
    vastu: "Main road high-visibility layout",
    amenities: 8,
    timeline: "Ongoing (Possession: Jun 2028)"
  },
  "Saubhagya-imperial": {
    name: "Saubhagya Imperial",
    type: "Premium Gated Community",
    price: "₹1.45 Cr onwards",
    area: "1,850 - 2,400 Sq. Ft.",
    rera: "P51600012543 (Registered)",
    structure: "M35 High Durability structural columns",
    vastu: "North-East entry compliant layout",
    amenities: 8,
    timeline: "Completed (OC Received)"
  },
  "Saubhagya-corporate-hub": {
    name: "Saubhagya Corporate Hub",
    type: "Grade-A Commercial Hub",
    price: "₹1.20 Cr - ₹5.00 Cr",
    area: "2,000 - 8,500 Sq. Ft.",
    rera: "P51600022648 (Registered)",
    structure: "M45 Post-tensioned columnless slabs",
    vastu: "Main road entry compliant",
    amenities: 6,
    timeline: "Completed & Operational"
  },
  "Saubhagya-elite": {
    name: "Saubhagya Elite",
    type: "Premium Family Residential",
    price: "₹78 Lakh - ₹1.25 Cr",
    area: "1,100 - 1,650 Sq. Ft.",
    rera: "P51600018745 (Registered)",
    structure: "M30 Conventional RCC framed layouts",
    vastu: "Cross-ventilation compliant Vastu",
    amenities: 6,
    timeline: "Completed & Handed Over"
  },
  "Saubhagya-aurum": {
    name: "Saubhagya Aurum",
    type: "Smart Residential Tower",
    price: "₹1.95 Cr - ₹3.20 Cr",
    area: "2,200 - 3,600 Sq. Ft.",
    rera: "P51600054231 (Registered)",
    structure: "M40 Monolithic concrete frame structure",
    vastu: "North-facing entry Vastu compliant",
    amenities: 5,
    timeline: "Ongoing (Excavation & Foundations)"
  },
  "Saubhagya-prestige": {
    name: "Saubhagya Prestige",
    type: "Upcoming Commercial/Retail",
    price: "Launching Soon",
    area: "800 - 5,000 Sq. Ft.",
    rera: "Registration Under Process",
    structure: "Advanced steel-composite frame design",
    vastu: "Multi-direction commercial entry",
    amenities: 5,
    timeline: "Upcoming (Pre-Launch)"
  }
};

// Gallery data
const galleryCategories = [
  { id: "exterior", label: "Exterior Facade" },
  { id: "lobby", label: "Luxury Lobby" },
  { id: "amenities", label: "Rooftop Amenity Deck" },
  { id: "interiors", label: "Premium Interiors" }
];

const galleryImages: Record<string, Array<{ url: string; title: string; desc: string }>> = {
  exterior: [
    { url: "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&q=80&w=800", title: "Corporate Heights Facade", desc: "Monolithic concrete structure showcasing double-glazed energy saving glass facades." },
    { url: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800", title: "Commercial Plaza Exterior", desc: "Direct road high-visibility front elevation with column-free modular storefronts." },
    { url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=800", title: "Premium Residential Villa", desc: "Modern architectural lines blending wood-texture details with sleek concrete boundaries." }
  ],
  lobby: [
    { url: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800", title: "Double-Height Grand Lobby", desc: "Plush reception desk under custom ambient lighting layouts, offering direct visitor access." },
    { url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800", title: "Sleek Concierge Arch", desc: "Premium marble cladding on structural pillars, creating a professional first impression." },
    { url: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&q=80&w=800", title: "Plush Executive Lounge", desc: "Comfortable seating sections designed for short client discussions and visitor relaxation." }
  ],
  amenities: [
    { url: "https://images.unsplash.com/photo-1572248525483-dbf26795f5cc?auto=format&fit=crop&q=80&w=800", title: "Infinity Sky Pool", desc: "Rooftop panoramic swimming grids overlooking Nashik's central green corridors." },
    { url: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&q=80&w=800", title: "Multi-Cuisine Skydeck", desc: "Premium open-air dining section optimized for corporate events and evening relaxation." },
    { url: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=800", title: "Zen Garden & Yoga Deck", desc: "Oxygen-enriched landscaping with dedicated paths and biometric-secured pathways." }
  ],
  interiors: [
    { url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800", title: "Panoramic Living Room", desc: "Floor-to-ceiling glass layout panels integrating natural daylighting into standard family units." },
    { url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800", title: "Master Bedroom Suite", desc: "Spacious master layout with walk-in closet configurations and private attached deck." },
    { url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800", title: "Bespoke Modular Kitchen", desc: "Equipped with built-in exhaust systems, granite counters, and ample utility storage." }
  ]
};

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeOngoingIdx, setActiveOngoingIdx] = useState(0);

  // Comparison State
  const [compareProjA, setCompareProjA] = useState("Saubhagya-royal");
  const [compareProjB, setCompareProjB] = useState("Saubhagya-signature");

  // Gallery State
  const [galleryTab, setGalleryTab] = useState("exterior");

  // Floor Plan Visualizer State
  const [activePlanTab, setActivePlanTab] = useState<"2bhk" | "3bhk" | "4bhk" | "office">("3bhk");
  const floorPlans = {
    "2bhk": { title: "2 BHK Executive Suite", size: "820 Sq.Ft. Carpet", loading: "18% structural loading", vastu: "East-West entry compliant", highlights: ["Spacious living room balcony", "Dedicated utility washing space", "Modular kitchen layout slots"] },
    "3bhk": { title: "3 BHK Premium Suite", size: "1,150 Sq.Ft. Carpet", loading: "15% structural loading (monolithic)", vastu: "North-East entry compliant", highlights: ["Master bedroom skydeck views", "Separate dining family lounge", "Walk-in closet configurations"] },
    "4bhk": { title: "4 BHK Ultra-Luxury Suite", size: "1,750 Sq.Ft. Carpet", loading: "15% structural loading (monolithic)", vastu: "East-facing entry compliant", highlights: ["Double-height living ceilings", "Private elevator access lounge", "Staff room with independent bath"] },
    "office": { title: "Grade-A Commercial Space", size: "2,400 Sq.Ft. Carpet", loading: "Flexible pillarless floorplate", vastu: "Main road high-visibility entry", highlights: ["Server server room ventilation slots", "Executive restroom provisions", "Direct highway-facing views"] }
  };

  // Tabs structure
  const tabs = ["All", "Residential", "Commercial", "Ongoing", "Upcoming"];

  // Filter projects based on activeTab
  const filteredProjects = MOCK_PROJECTS.filter((project) => {
    if (activeTab === "All") return true;
    if (activeTab === "Residential") return project.category === "Residential" || (project.category === "Ongoing" && project.name.includes("Royal"));
    if (activeTab === "Commercial") return project.category === "Commercial" || (project.category === "Ongoing" && project.name.includes("Signature"));
    return project.category === activeTab;
  });

  // Highlighted ongoing projects (for the bottom section)
  const ongoingProjects = MOCK_PROJECTS.filter((project) => project.category === "Ongoing");

  // Auto-swipe ongoing projects slideshow
  useEffect(() => {
    if (ongoingProjects.length === 0) return;
    const timer = setInterval(() => {
      setActiveOngoingIdx((prev) => (prev + 1) % ongoingProjects.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeOngoingIdx, ongoingProjects.length]);

  const openProjectDetails = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <div className="w-full flex flex-col min-h-screen bg-white text-slate-900">
      {/* 1. HERO SECTION (Clean image, left-aligned, simple text with drop shadows) */}
      <section className="relative w-full h-[calc(100vh+4px)] bg-slate-900 flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-95 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&q=80&w=1200"
            alt="Corporate Project Hero"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Vignette bottom filter just to blend, no color gradients */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/20 to-transparent z-1 pointer-events-none" />

        {/* Simple left-aligned text with drop shadows */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full flex items-center justify-start pt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl text-left space-y-4 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-950/80 border border-brand-accent/30 shadow-lg">
              <span className="text-brand-accent text-xs font-bold uppercase tracking-widest">
                Real Estate Portfolio
              </span>
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight leading-none drop-shadow-[0_2px_5px_rgba(0,0,0,0.95)]">
              Our Landmark Projects
            </h1>
            <p className="text-slate-100 text-base sm:text-lg max-w-xl font-medium leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
              Bespoke residential suites & Grade-A commercial spaces.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 1b. ARCHITECTURAL REAL ESTATE CUTOUTS SECTION */}
      <motion.section 
        variants={cutoutContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="py-16 bg-white border-b border-slate-100 relative overflow-hidden"
      >
        {/* Subtle grid patterns */}
        <div className="absolute inset-0 opacity-[0.01] bg-[radial-gradient(#c5a880_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Physical Portfolio</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">Architectural Landmark Cutouts</h2>
            <p className="text-slate-500 text-sm max-w-xl mx-auto font-light">
              A physical showcase of Nashik&apos;s premier developments. Hover over any building cutout to see its architectural height expand.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-end justify-center pt-8">
            {cutoutProjects.map((proj, idx) => (
              <motion.div
                key={idx}
                variants={cutoutItemVariants}
                className="flex flex-col items-center justify-end w-full group"
              >
                {/* Arched Cutout Image Wrapper with vertical stretch hover animation */}
                <motion.div 
                  whileHover={{ scaleY: 1.35, scaleX: 1.05, zIndex: 20 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full h-72 rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-slate-100 origin-bottom cursor-pointer z-1"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-full h-full object-cover group-hover:brightness-105 transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
                </motion.div>
                {/* Centered Name underneath */}
                <h4 className="font-display font-extrabold text-sm sm:text-base text-brand-primary mt-4 tracking-tight text-center group-hover:text-brand-accent transition-colors">
                  {proj.name}
                </h4>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 1c. INFINITE MOVING PROJECT DISPLAY (DARK CANVAS) */}
      <section className="py-16 bg-slate-950 text-white relative overflow-hidden border-t border-b border-slate-900">
        <div className="absolute inset-0 opacity-[0.01] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-900 text-brand-accent border border-brand-accent/20">
              <Building2 className="h-4 w-4 text-brand-accent animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest">Continuous Showcase</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-accent">Our Projects</h2>
            <p className="text-slate-400 text-sm font-light">
              Explore our complete real estate portfolio scrolling infinitely.
            </p>
          </div>
        </div>

        {/* Marquee Row Container */}
        <div className="relative w-full overflow-hidden py-4 flex select-none">
          <style>{`
            @keyframes marqueeLoop {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee-loop {
              animation: marqueeLoop 55s linear infinite;
            }
          `}</style>
          
          <div className="flex gap-6 w-max shrink-0 pr-6 animate-marquee-loop">
            {[...MOCK_PROJECTS, ...MOCK_PROJECTS].map((project, index) => {
              const imageSrc = project.images.length > 0 ? project.images[0] : "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=800";
              return (
                <div
                  key={index}
                  onClick={() => openProjectDetails(project)}
                  className="w-[320px] sm:w-[420px] bg-white border border-slate-200 hover:border-brand-accent/50 rounded-2xl p-5 flex flex-col justify-between shrink-0 shadow-lg cursor-pointer group hover:-translate-y-1.5 transition-all duration-500 ease-[0.16,1,0.3,1] animate-none"
                >
                  <div className="relative h-48 sm:h-56 w-full rounded-xl overflow-hidden bg-slate-100 shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imageSrc}
                      alt={project.name}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-[0.16,1,0.3,1]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent" />
                    <span className="absolute top-2.5 left-2.5 bg-slate-950/85 text-brand-accent border border-brand-accent/30 text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded shadow-md">
                      {project.category}
                    </span>
                  </div>

                  <div className="mt-4 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-900 group-hover:text-brand-accent transition-colors truncate">
                        {project.name}
                      </h4>
                      <div className="flex items-center gap-1 text-[10px] text-slate-500 mt-1 font-light">
                        <MapPin className="h-3 w-3 text-brand-accent shrink-0" />
                        <span className="truncate">{project.location.split(",").slice(-2).join(",").trim()}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2.5 border-t border-slate-100 text-[10px] sm:text-xs">
                      <span className="text-slate-500 font-medium truncate max-w-[155px]">{project.area}</span>
                      <span className="text-brand-accent font-bold truncate max-w-[155px]">{project.price}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. FILTER & GRID SECTION */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="py-16 bg-[#faf8f5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Filters & General Brochure Download */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16 border-b border-slate-100 pb-6">
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 rounded-full font-display font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 ${
                    activeTab === tab
                      ? "bg-brand-primary text-white shadow-md"
                      : "bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-brand-primary"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <a
              href="https://images.unsplash.com/photo-1531834685988-2518e0f748f3?auto=format&fit=crop&q=80&w=1200"
              download="Saubhagya_Portfolio_Brochure.png"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-355 text-slate-700 hover:bg-slate-50 text-xs font-bold uppercase tracking-wider shadow-sm font-semibold"
            >
              <Download className="h-4 w-4 text-brand-accent" />
              Download Portfolio Brochure
            </a>
          </div>

          {/* Project Cards Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const isUpcoming = project.category === "Upcoming";

                return (
                  <motion.div
                    layout
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => openProjectDetails(project)}
                    className={`group relative rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-between transition-all duration-500 h-[380px] sm:h-[420px] ${
                      isUpcoming
                        ? "bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-brand-accent/30 hover:border-brand-accent/70 shadow-lg"
                        : "bg-slate-900 shadow-md hover:shadow-xl border border-slate-200"
                    }`}
                  >
                    {isUpcoming ? (
                      /* Upcoming "Suspense/Teaser" Interface (Enhanced UI Component) */
                      <div className="p-8 flex flex-col justify-between h-full relative overflow-hidden bg-slate-950 text-white">
                        {/* Shimmer Ambient Glow */}
                        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-brand-accent/5 rounded-full blur-[100px] animate-pulse" />
                        
                        <div className="space-y-6 relative z-10">
                          <div className="flex justify-between items-start">
                            <span className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-brand-primary bg-brand-accent rounded">
                              {project.category}
                            </span>
                            <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-brand-accent">
                              <Lock className="h-4 w-4" />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <h3 className="font-display font-bold text-2xl text-white group-hover:text-brand-accent transition-colors">
                              {project.name}
                            </h3>
                            <div className="flex items-center gap-1 text-slate-400 text-xs">
                              <MapPin className="h-3.5 w-3.5 text-brand-accent" />
                              <span>{project.location}</span>
                            </div>
                          </div>

                          <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed">
                            {project.description.slice(0, 140)}...
                          </p>
                        </div>

                        <div className="pt-6 border-t border-slate-800 relative z-10 flex items-center justify-between">
                          <div>
                            <span className="block text-[10px] uppercase text-slate-500 font-bold tracking-wider">
                              Status
                            </span>
                            <span className="text-brand-accent text-xs font-semibold uppercase tracking-widest mt-1 block">
                              Pre-Launching Soon
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs text-slate-350 font-semibold group-hover:text-brand-accent">
                            Preview Teaser
                            <ArrowUpRight className="h-4 w-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>
                    ) : (
                      /* Standard/Completed/Ongoing Projects with Images */
                      <>
                        {/* Image background */}
                        <div className="absolute inset-0 z-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={project.images[0]}
                            alt={project.name}
                            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                          />
                          {/* Vignette black gradient overlay, no blue */}
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/20 to-transparent" />
                        </div>

                        {/* Card Info Overlay */}
                        <div className="p-6 sm:p-8 relative z-10 flex flex-col justify-between h-full w-full">
                          <div className="flex justify-between items-start">
                            <span className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-brand-primary bg-brand-accent rounded">
                              {project.category}
                            </span>
                            <div className="w-9 h-9 rounded-full bg-slate-950 border border-slate-800 group-hover:bg-brand-accent group-hover:text-brand-primary flex items-center justify-center text-white transition-colors">
                              <Eye className="h-4 w-4" />
                            </div>
                          </div>

                          <div className="space-y-3 pt-24">
                            <div>
                              <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-brand-accent transition-colors">
                                {project.name}
                              </h3>
                              <div className="flex items-center gap-1 text-slate-300 text-xs mt-1 font-light">
                                <MapPin className="h-3.5 w-3.5 text-brand-accent" />
                                <span>{project.location}</span>
                              </div>
                            </div>
                            <p className="text-slate-350 text-xs sm:text-sm font-light leading-relaxed line-clamp-2">
                              {project.description}
                            </p>
                            
                            <div className="pt-3 border-t border-white/10 flex justify-between items-center text-xs">
                              <span className="text-slate-300">{project.area}</span>
                              <span className="text-brand-accent font-semibold">{project.price}</span>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.section>

      {/* 2b. INTERACTIVE PROJECT SPECIFICATION COMPARISON TOOL */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="py-16 bg-white border-b border-slate-200/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-900 text-brand-accent border border-brand-accent/20">
              <ArrowLeftRight className="h-4 w-4 text-brand-accent animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest">Decision Helper</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
              Side-by-Side Project Spec Comparison
            </h2>
            <p className="text-slate-500 text-sm font-light">
              Select any two Saubhagya developments from the dropdown lists to inspect and contrast their structural codes, RERA approvals, and spatial specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Project Selector Panel */}
            <div className="lg:col-span-4 bg-[#faf8f5] border border-slate-200 p-8 rounded-2xl flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest block">Configure Selection</span>
                <h3 className="font-display font-extrabold text-xl text-brand-primary">Compare Details</h3>
                <p className="text-slate-550 text-xs leading-relaxed font-light">
                  Contrast completed gated communities against ongoing monolithic developments to find the ideal match for your residential or corporate workspace portfolio.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-200/60">
                <div className="space-y-1.5">
                  <label htmlFor="compareA" className="text-[10px] uppercase text-slate-400 font-bold tracking-wider block">Compare Project A</label>
                  <select
                    id="compareA"
                    value={compareProjA}
                    onChange={(e) => setCompareProjA(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-xl focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors"
                  >
                    {Object.keys(projectCompareData).map((key) => (
                      <option key={key} value={key}>
                        {projectCompareData[key].name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="compareB" className="text-[10px] uppercase text-slate-400 font-bold tracking-wider block">Compare Project B</label>
                  <select
                    id="compareB"
                    value={compareProjB}
                    onChange={(e) => setCompareProjB(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-xl focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors"
                  >
                    {Object.keys(projectCompareData).map((key) => (
                      <option key={key} value={key}>
                        {projectCompareData[key].name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Comparison Details Grid */}
            <div className="lg:col-span-8 bg-white border border-slate-250/85 rounded-2xl shadow-xl overflow-hidden flex flex-col justify-between">
              {/* Header column labels */}
              <div className="grid grid-cols-3 bg-slate-900 border-b border-slate-800 text-white text-xs font-bold uppercase tracking-wider p-5 text-center">
                <div className="text-left text-slate-400">Specifications</div>
                <div className="text-brand-accent">{projectCompareData[compareProjA].name}</div>
                <div className="text-brand-accent">{projectCompareData[compareProjB].name}</div>
              </div>

              {/* Specification rows */}
              <div className="divide-y divide-slate-100 flex-1 flex flex-col justify-between">
                {[
                  { label: "Category / Type", key: "type" },
                  { label: "Pricing Structure", key: "price" },
                  { label: "Built/Carpet Area", key: "area" },
                  { label: "MahaRERA Status", key: "rera" },
                  { label: "Structural Design", key: "structure" },
                  { label: "Vastu Compliance", key: "vastu" },
                  { label: "Verified Amenities", key: "amenities" },
                  { label: "Delivery Timeline", key: "timeline" }
                ].map((row, idx) => {
                  const valA = projectCompareData[compareProjA][row.key as keyof typeof projectCompareData[string]];
                  const valB = projectCompareData[compareProjB][row.key as keyof typeof projectCompareData[string]];
                  return (
                    <div key={idx} className="grid grid-cols-3 p-4 text-xs hover:bg-slate-50 transition-colors items-center text-center">
                      <div className="text-left font-bold text-slate-500 uppercase tracking-wider text-[10px]">{row.label}</div>
                      <div className="text-slate-800 font-medium px-2">{valA}</div>
                      <div className="text-slate-800 font-medium px-2">{valB}</div>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons Footer */}
              <div className="grid grid-cols-3 bg-slate-50 border-t border-slate-200/60 p-4 text-center items-center">
                <div />
                <div className="px-2">
                  <Link
                    href={`/contact?enquiry=${encodeURIComponent(projectCompareData[compareProjA].name)}`}
                    className="inline-block w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg shadow-sm"
                  >
                    Enquire A
                  </Link>
                </div>
                <div className="px-2">
                  <Link
                    href={`/contact?enquiry=${encodeURIComponent(projectCompareData[compareProjB].name)}`}
                    className="inline-block w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg shadow-sm"
                  >
                    Enquire B
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 3. HIGHLIGHTED ONGOING PROJECT SECTION */}
      {ongoingProjects.length > 0 && (
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="py-16 bg-slate-50 border-t border-b border-slate-100 relative overflow-hidden"
        >
          {/* Subtle grid patterns */}
          <div className="absolute inset-0 opacity-[0.01] bg-[radial-gradient(#c5a880_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center space-y-3 mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-brand-accent/10 border border-brand-accent/20 text-brand-accent">
                <Sparkles className="h-4 w-4 animate-spin-slow" />
                <span className="text-xs font-bold uppercase tracking-widest">Ongoing Flagship Landmarks</span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
                Explore Our Ongoing Highlights
              </h2>
              <p className="text-slate-500 text-sm max-w-md mx-auto font-light">
                Monitor construction layouts and check booking details for our active developments.
              </p>
            </div>

            {/* Slider frame */}
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeOngoingIdx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => openProjectDetails(ongoingProjects[activeOngoingIdx])}
                  className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 flex flex-col lg:flex-row hover:shadow-2xl cursor-pointer group transition-shadow w-full lg:h-[480px]"
                >
                  {/* Highlight image slider */}
                  <div className="lg:w-1/2 h-[300px] sm:h-[400px] lg:h-full relative overflow-hidden bg-slate-100 shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ongoingProjects[activeOngoingIdx].images[0] || "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&q=80&w=1200"}
                      alt={ongoingProjects[activeOngoingIdx].name}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10 hidden lg:block" />
                  </div>

                  {/* Highlight brief details */}
                  <div className="lg:w-1/2 p-8 sm:p-10 flex flex-col justify-between lg:h-full">
                    <div className="space-y-6">
                      <div>
                        <span className="text-brand-accent text-xs font-bold uppercase tracking-widest">
                          {ongoingProjects[activeOngoingIdx].status}
                        </span>
                        <h3 className="font-display font-bold text-2xl sm:text-4xl text-brand-primary mt-1">
                          {ongoingProjects[activeOngoingIdx].name}
                        </h3>
                        <div className="flex items-center gap-1.5 text-slate-505 mt-2 text-sm">
                          <MapPin className="h-4.5 w-4.5 text-brand-accent" />
                          <span>{ongoingProjects[activeOngoingIdx].location}</span>
                        </div>
                      </div>

                      <p className="text-slate-605 text-sm leading-relaxed font-light line-clamp-4">
                        {ongoingProjects[activeOngoingIdx].description}
                      </p>

                      <div className="grid grid-cols-2 gap-4 border-t border-b border-slate-100 py-4 text-xs sm:text-sm">
                        <div>
                          <span className="block text-[10px] uppercase text-slate-400 font-bold tracking-wider">
                            RERA Number
                          </span>
                          <span className="font-mono text-slate-700 font-semibold">
                            {ongoingProjects[activeOngoingIdx].rera}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase text-slate-400 font-bold tracking-wider">
                            Amenities
                          </span>
                          <span className="text-slate-700 font-semibold">
                            {ongoingProjects[activeOngoingIdx].amenities.length} Premium Features
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 pt-4 flex flex-wrap gap-4 items-center justify-between">
                      <div className="flex flex-wrap gap-4">
                        <Link
                          href={`/contact?enquiry=${encodeURIComponent(ongoingProjects[activeOngoingIdx].name)}&appointment=true`}
                          onClick={(e) => e.stopPropagation()}
                          className="px-6 py-3.5 bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm flex items-center gap-2"
                        >
                          <CalendarCheck className="h-4.5 w-4.5 text-brand-accent" />
                          Book Site Visit (Book Now)
                        </Link>
                        
                        <a
                          href={ongoingProjects[activeOngoingIdx].images[0] || "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&q=80&w=1200"}
                          download={`${ongoingProjects[activeOngoingIdx].name.replace(/\s+/g, "_")}_Brochure.png`}
                          onClick={(e) => e.stopPropagation()}
                          className="px-6 py-3.5 border border-slate-355 text-slate-700 hover:bg-slate-100 font-bold text-xs uppercase tracking-wider rounded-lg flex items-center gap-2 bg-white shadow-sm"
                        >
                          <Download className="h-4.5 w-4.5 text-brand-accent" />
                          Download Brochure
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider arrow controls */}
              <div className="flex items-center justify-center gap-6 mt-8">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveOngoingIdx((prev) => (prev - 1 + ongoingProjects.length) % ongoingProjects.length);
                  }}
                  className="w-11 h-11 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center transition-colors shadow-lg border border-brand-accent/20"
                  aria-label="Previous Ongoing Project"
                >
                  <ChevronLeft className="h-5 w-5 text-brand-accent" />
                </button>
                <div className="flex gap-2">
                  {ongoingProjects.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveOngoingIdx(idx);
                      }}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        activeOngoingIdx === idx ? "bg-brand-accent w-6" : "bg-slate-300"
                      }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveOngoingIdx((prev) => (prev + 1) % ongoingProjects.length);
                  }}
                  className="w-11 h-11 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center transition-colors shadow-lg border border-brand-accent/20"
                  aria-label="Next Ongoing Project"
                >
                  <ChevronRight className="h-5 w-5 text-brand-accent" />
                </button>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* 4. INTERACTIVE FLOOR PLAN CONFIGURATION VISUALIZER */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="py-16 bg-[#faf8f5] border-t border-slate-200/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Architectural Specifications
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
              Interactive Floor Plan Configuration Visualizer
            </h2>
            <p className="text-slate-500 text-sm font-light">
              Select a configuration below to examine precise structural specifications, loading parameters, and cross-ventilation orientation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Tabs Selection */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 flex flex-col gap-3"
            >
              {(["2bhk", "3bhk", "4bhk", "office"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActivePlanTab(tab)}
                  className={`w-full px-6 py-4 rounded-xl text-left border font-display font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-between transition-all duration-300 ${
                    activePlanTab === tab
                      ? "border-brand-accent bg-slate-900 text-white shadow-lg"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <span>{floorPlans[tab].title}</span>
                  <ArrowUpRight className={`h-4 w-4 ${activePlanTab === tab ? "text-brand-accent" : "text-slate-400"}`} />
                </button>
              ))}
            </motion.div>

            {/* Right Specifications Board */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 bg-white border border-slate-200 p-8 rounded-2xl shadow-xl space-y-6 min-h-[350px] flex flex-col justify-between"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlanTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-6">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                      <h3 className="font-display font-extrabold text-xl text-brand-primary">
                        {floorPlans[activePlanTab].title}
                      </h3>
                      <span className="text-xs font-bold bg-amber-50 text-brand-accent px-3 py-1 rounded border border-brand-accent/20">
                        {floorPlans[activePlanTab].size}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                      <div>
                        <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Structural Loading</span>
                        <p className="font-display font-bold text-slate-800 mt-1">{floorPlans[activePlanTab].loading}</p>
                      </div>
                      <div>
                        <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Vastu Orientation</span>
                        <p className="font-display font-bold text-slate-800 mt-1">{floorPlans[activePlanTab].vastu}</p>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Key Layout Highlights</span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600 text-xs sm:text-sm">
                        {floorPlans[activePlanTab].highlights.map((highlight, index) => (
                          <li key={index} className="flex gap-2 items-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent shrink-0" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex flex-wrap gap-4">
                    <Link
                      href="/contact?appointment=true"
                      className="px-6 py-3 bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm"
                    >
                      Book Site Visit
                    </Link>
                    <a
                      href="https://images.unsplash.com/photo-1503387837-b154d5074bd2?auto=format&fit=crop&q=80&w=1200"
                      download="Saubhagya_Layout_Specifications.png"
                      className="px-6 py-3 border border-slate-350 text-slate-700 hover:bg-slate-50 font-bold text-xs uppercase tracking-wider rounded-lg bg-white"
                    >
                      Download Floor Plan PDF
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 4b. IMMERSIVE VIRTUAL WALKTHROUGH & SHOWCASE GALLERY */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="py-16 bg-white border-t border-slate-200/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-900 text-brand-accent border border-brand-accent/20">
              <Camera className="h-4 w-4 text-brand-accent" />
              <span className="text-xs font-bold uppercase tracking-widest">Visual Portfolio</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
              Bespoke Layout Walkthroughs
            </h2>
            <p className="text-slate-500 text-sm font-light">
              Explore structural and architectural layouts of Saubhagya residences and office spaces through our curated categories.
            </p>

            {/* Interactive gallery filter tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
              {galleryCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setGalleryTab(cat.id)}
                  className={`relative px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300 ${
                    galleryTab === cat.id
                      ? "bg-slate-900 text-white shadow-lg border border-brand-accent/20"
                      : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {cat.label}
                  {galleryTab === cat.id && (
                    <motion.div
                      layoutId="activeGalleryBorder"
                      className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-brand-accent rounded"
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Gallery display grid */}
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={galleryTab}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {galleryImages[galleryTab].map((image, index) => (
                  <div
                    key={index}
                    className="group relative bg-[#faf8f5] border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Image visual wrapper with zoom on hover */}
                    <div className="relative h-64 overflow-hidden bg-slate-200">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image.url}
                        alt={image.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                      
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="text-[9px] font-extrabold uppercase tracking-widest text-brand-accent block">
                          Layout Detail
                        </span>
                        <h4 className="text-white font-bold text-base block">
                          {image.title}
                        </h4>
                      </div>
                    </div>

                    {/* Text description */}
                    <div className="p-6">
                      <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed">
                        {image.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.section>

      {/* Project details modal overlay */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
