"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, Sparkles, Building, Phone, Calendar, ArrowUpRight, Download, ShieldCheck, CheckCircle2, Images, Calculator, Landmark, Coins, Key, FileText } from "lucide-react";
import Link from "next/link";
import { MOCK_PROJECTS, STATS } from "@/data/mockData";
import ProjectModal, { Project } from "@/components/ProjectModal";
import Counter from "@/components/Counter";

export default function HomePage() {
  const [currentHeroIdx, setCurrentHeroIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  } as const;

  // RERA Checker State
  const [reraProjectIdx, setReraProjectIdx] = useState(0);
  const reraProjects = [
    {
      name: "Saubhagya Royal",
      reraNo: "MahaRERA: P51600024819",
      status: "Approved & Under Construction",
      possession: "December 2026",
      usage: "Premium Residential (4 BHK Suites)",
      auditStatus: "MIVAN Concrete Cast Quality Audited",
      titleClearance: "100% Clear Title Search Report Verified",
      bankApprovals: "Approved by SBI, HDFC, ICICI, Axis, BoB"
    },
    {
      name: "Saubhagya Signature",
      reraNo: "MahaRERA: P51600020914",
      status: "Approved & Under Construction",
      possession: "March 2027",
      usage: "Grade-A Commercial (Offices & Retail)",
      auditStatus: "Seismic Load Zone III Resistance Approved",
      titleClearance: "100% Clear Title Search Report Verified",
      bankApprovals: "Approved by HDFC, ICICI, Axis"
    },
    {
      name: "Saubhagya Imperial",
      reraNo: "MahaRERA: P51600019482",
      status: "Ready for Possession (OC Received)",
      possession: "Immediate",
      usage: "Premium Residential (3 BHK Apartments)",
      auditStatus: "Full Occupancy Certificate Audits Complete",
      titleClearance: "100% Clear Title Search Report Verified",
      bankApprovals: "Approved by SBI, HDFC, ICICI, Axis, BoB"
    },
    {
      name: "Saubhagya Corporate Hub",
      reraNo: "MahaRERA: P51600017012",
      status: "Ready for Possession (OC Received)",
      possession: "Immediate",
      usage: "Commercial Gated Complex",
      auditStatus: "Fire-safety & Stability Certifications Complete",
      titleClearance: "100% Clear Title & Conveyance Deed Verified",
      bankApprovals: "Approved by SBI, ICICI, Bank of Baroda"
    }
  ];

  // Neighborhood Hotspot State
  const [activeHotspotTab, setActiveHotspotTab] = useState<"connectivity" | "education" | "medical" | "lifestyle">("connectivity");
  const hotspotData = {
    connectivity: [
      { landmark: "Mumbai-Agra Highway (NH3)", distance: "1.2 km", time: "3 mins", note: "Immediate exit to Nashik's main logistics and commute lifeline.", image: "/images/image7.jpg" },
      { landmark: "Nashik Road Railway Station", distance: "8.5 km", time: "15 mins", note: "Connects directly to Mumbai CSMT and central railway hubs.", image: "/images/image8.jpg" },
      { landmark: "Ozar Airport (Nashik)", distance: "21.0 km", time: "30 mins", note: "Domestic flights linking to major industrial cities.", image: "/images/image1.png" },
      { landmark: "Dwarka Circle", distance: "4.8 km", time: "10 mins", note: "Nashik's central arterial junction linking Pune and Agra highways.", image: "/images/image2.png" }
    ],
    education: [
      { landmark: "BYK College of Commerce", distance: "0.5 km", time: "2 mins", note: "Nashik's premium business and academic institute on College Road.", image: "/images/image5.jpg" },
      { landmark: "KBT College of Engineering", distance: "1.8 km", time: "5 mins", note: "Leading science & technology education center.", image: "/images/image6.jpg" },
      { landmark: "Symbiosis School", distance: "3.5 km", time: "8 mins", note: "Highly recognized international schooling campus.", image: "/images/image7.jpg" },
      { landmark: "Ashoka Universal School", distance: "4.0 km", time: "10 mins", note: "Premium K-12 education center with elite global standards.", image: "/images/image8.jpg" }
    ],
    medical: [
      { landmark: "Ashoka Medicover Hospital", distance: "2.2 km", time: "6 mins", note: "Nashik's largest multi-specialty tertiary care hospital.", image: "/images/project_royal_1.png" },
      { landmark: "Six Sigma Hospital", distance: "1.5 km", time: "4 mins", note: "Advanced trauma, cardiac, and pediatric emergency center.", image: "/images/project_signature_1.png" },
      { landmark: "Sahyadri Super Speciality Hospital", distance: "3.0 km", time: "8 mins", note: "State-of-the-art neurological and critical care center.", image: "/images/project_imperial_1.png" },
      { landmark: "Apollo Clinic", distance: "0.8 km", time: "2 mins", note: "Local primary diagnostics and specialist consultation clinic.", image: "/images/project_corporate_hub_1.png" }
    ],
    lifestyle: [
      { landmark: "Pinnacle Mall", distance: "2.5 km", time: "7 mins", note: "Prime shopping destination with global retail brands.", image: "/images/project_elite_1.png" },
      { landmark: "City Centre Mall", distance: "3.8 km", time: "10 mins", note: "Nashik's largest entertainment, multiplex, and dining hub.", image: "/images/project_aurum_1.png" },
      { landmark: "College Road Cafe Strip", distance: "0.2 km", time: "1 min", note: "Vibrant high-street dining, fashion outlets, and social spots.", image: "/images/project_heights_1.png" },
      { landmark: "Golf Club Ground", distance: "1.9 km", time: "5 mins", note: "Nashik's premier sports club and sprawling green lung space.", image: "/images/project_villas_1.png" }
    ]
  };

  // Active showcase projects (only projects with images)
  const featuredProjects = MOCK_PROJECTS.filter((p) => p.images.length > 0).slice(0, 4);

  // Hero slideshow data with concise taglines
  const heroSlides = [
    {
      name: "Saubhagya Royal",
      location: "College Road, Nashik",
      image: "/images/hero_estate_heights.png",
      tagline: "Ultra-luxury 4 BHK residential suites on College Road.",
      project: MOCK_PROJECTS[0],
    },
    {
      name: "Saubhagya Signature",
      location: "Pathardi Phata, Nashik",
      image: "/images/hero_estate_commercial.png",
      tagline: "Grade-A office spaces & retail galleries on Mumbai-Agra Highway.",
      project: MOCK_PROJECTS[1],
    },
    {
      name: "Saubhagya Imperial",
      location: "Gangapur Road, Nashik",
      image: "/images/hero_estate_layout.png",
      tagline: "Premium ready-to-move 3 BHK gated community.",
      project: MOCK_PROJECTS[2],
    },
    {
      name: "Saubhagya Corporate Hub",
      location: "Mumbai Naka, Nashik",
      image: "/images/corporate_office.png",
      tagline: "Central commercial complex hosting national institutions.",
      project: MOCK_PROJECTS[3],
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroIdx((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const openProjectDetails = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  // Formatting helpers
  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="w-full flex flex-col min-h-screen bg-white text-slate-900 font-body">
      {/* 1. HERO SECTION (Clean Image, Aligned simple text with drop shadows) */}
      <section className="relative w-full h-[calc(100vh+4px)] bg-slate-950 flex items-center overflow-hidden">
        {/* Slideshow background images - Bright & clean (opacity-95) */}
        <AnimatePresence>
          <motion.div
            key={currentHeroIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.95 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full z-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroSlides[currentHeroIdx].image}
              alt={heroSlides[currentHeroIdx].name}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Small vignette bottom filter, no color gradients */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/20 to-transparent z-1 pointer-events-none" />

        {/* Hero Content - Simple, highly-visible left-aligned text with drop shadows */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 flex items-center justify-start h-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl space-y-6 text-white text-left drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-brand-accent/30 shadow-lg">
              <Sparkles className="h-4 w-4 text-brand-accent animate-pulse" />
              <span className="text-brand-accent text-xs font-bold uppercase tracking-widest">
                Saubhagya Landmarks
              </span>
            </div>

            <div className="min-h-[120px] sm:min-h-[140px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentHeroIdx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3"
                >
                  <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight leading-none drop-shadow-[0_2px_5px_rgba(0,0,0,0.95)]">
                    {heroSlides[currentHeroIdx].name}
                  </h1>
                  <p className="text-slate-100 text-base sm:text-lg max-w-xl font-medium leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
                    {heroSlides[currentHeroIdx].tagline}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => openProjectDetails(heroSlides[currentHeroIdx].project)}
                className="px-6 py-3.5 bg-brand-accent text-brand-primary hover:bg-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg flex items-center gap-1.5"
              >
                View Plans
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                href="/contact?appointment=true"
                className="px-6 py-3.5 bg-slate-950/80 hover:bg-slate-900 text-white font-bold text-xs uppercase tracking-wider rounded-lg border border-slate-700 flex items-center gap-1.5 shadow-md"
              >
                Book Site Visit
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CORPORATE INFO & STATS SECTION */}
      <section className="bg-slate-50 py-16 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Content column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
                Credibility & Legacy
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary leading-tight">
                Shaping Nashik&apos;s Premium Real Estate Skyline With Integrity
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Saubhagya Reality is built on a foundation of structural trust, architectural innovation, and absolute legal transparency. Over the past two decades, we have evolved from a local developer to a premier real estate development partner specializing in high-end residential towers and state-of-the-art commercial hubs across Nashik.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Every project we undertake reflects our commitment to construction guidelines, including MIVAN monolithic casting, RERA registration, and environment-friendly green features. Our corporate structure is engineered to provide complete transparency throughout the booking, construction, and society handover pipelines.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="px-5 py-3 bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm font-semibold"
                >
                  Discover Our Leadership Journey
                </Link>
                <a
                  href="/images/about_story.png"
                  download="Saubhagya_Corporate_Brochure.png"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold text-xs uppercase tracking-wider rounded-lg bg-white shadow-sm font-semibold"
                >
                  <Download className="h-4 w-4 text-brand-accent" />
                  Download Corporate Brochure
                </a>
              </div>
            </motion.div>

            {/* Right Photo Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white h-[400px] group bg-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/office_workspace.png"
                  alt="Saubhagya Corporate Office"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                />
              </div>
            </motion.div>

          </div>

          {/* Stats Counters */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16 pt-12 border-t border-slate-200/50"
          >
            {STATS.map((stat, idx) => (
              <div
                key={idx}
                className="p-6 bg-white rounded-xl shadow-sm border border-slate-200 transition-all duration-300 text-center hover:shadow-md hover:border-brand-accent/25"
              >
                <span className="block font-display font-extrabold text-2xl sm:text-4xl text-brand-primary">
                  <Counter value={stat.count} />
                </span>
                <span className="block text-slate-500 text-[10px] sm:text-xs font-semibold tracking-wider mt-1 uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2.5 REAL ESTATE ECOSYSTEM & SERVICES */}
      <section className="py-20 bg-white border-b border-slate-200/50 relative overflow-hidden">
        {/* Decorative background gradients */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto mb-16 space-y-3"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Our Complete Ecosystem
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
              All Real Estate Facilities Under One Roof
            </h2>
            <p className="text-slate-500 text-sm sm:text-base font-light">
              From engineering and construction to direct financial assistance and property leasing, we manage the entire asset lifecycle.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                title: "Building & Development",
                tag: "Premium Quality Construction",
                desc: "We construct landmark residential towers and Grade-A commercial spaces using advanced monolithic MIVAN formwork and seismic-resilient designs.",
                features: ["Monolithic casting", "Zero masonry joints", "Vastu-compliant layouts"],
                icon: Building,
                color: "from-amber-500/10 to-amber-600/5",
              },
              {
                title: "Financing & Loans",
                tag: "Direct Banking Approvals",
                desc: "Simplify your home buying process. We have direct tie-ups with SBI, HDFC, ICICI, LIC, and Axis to expedite loan files and offer construction-linked payment plans.",
                features: ["Pre-approved banking tie-ups", "Direct documentation support", "Tailored interest packages"],
                icon: Coins,
                color: "from-emerald-500/10 to-emerald-600/5",
              },
              {
                title: "Rental & Leasing",
                tag: "High-Yield Property Management",
                desc: "Optimize your investment returns. Our leasing team matches commercial spaces with global retail brands and handles residential tenant placement.",
                features: ["Corporate space leasing", "Residential tenant screening", "Post-handover maintenance"],
                icon: Key,
                color: "from-indigo-500/10 to-indigo-600/5",
              },
              {
                title: "Real Estate Handovers",
                tag: "Legal Handovers & Design Care",
                desc: "Get end-to-end guidance including verified 30-year litigation-free search titles, smooth RERA handovers, and customized interior planning slots.",
                features: ["Litigation-free titles", "RERA documentation updates", "Bespoke interior planning"],
                icon: FileText,
                color: "from-slate-500/10 to-slate-600/5",
              },
            ].map((service, idx) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm hover:shadow-xl hover:border-brand-accent/30 transition-all duration-350 flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Subtle hover background highlight gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />

                  <div className="space-y-6">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-800 flex items-center justify-center border border-slate-200 group-hover:bg-brand-primary group-hover:text-brand-accent group-hover:border-brand-primary transition-all duration-300 shadow-sm">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div className="space-y-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-accent">
                        {service.tag}
                      </span>
                      <h4 className="font-display font-extrabold text-lg sm:text-xl text-brand-primary">
                        {service.title}
                      </h4>
                      <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-light">
                        {service.desc}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-5 mt-6 space-y-2">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex gap-2 items-center text-xs text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-brand-accent shrink-0" />
                        <span className="font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 3. STRUCTURAL QUALITY & CONSTRUCTION STANDARDS SECTION */}
      <section className="bg-[#faf8f5] py-16 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Image Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-xl h-[520px] border-4 border-slate-50"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/lobby_grand.png"
                alt="Engineering layouts & MIVAN construction"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Right details column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-amber-50 text-brand-accent border border-brand-accent/25">
                <ShieldCheck className="h-4.5 w-4.5" />
                <span className="text-xs font-extrabold uppercase tracking-wider">
                  MIVAN Technology & Quality Pillars
                </span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary leading-tight">
                Bespoke Engineering Formworks Engineered For Generations
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                We pride ourselves on using state-of-the-art aluminum formwork (MIVAN technology) for high-rise residential properties. By casting walls and slabs monolithically in a single concrete pour, we eliminate masonry joints completely. This significantly reduces water leakage issues, provides superior smooth finishes, and offers double the seismic load resistance compared to traditional brick layouts.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  "Seismic Zone III structurally designed reinforcements.",
                  "Procurement of premium grade steel (TATA/JSW) & concrete.",
                  "Strict third-party laboratory pressure audits.",
                  "Eco-sustainable green building layout integrations."
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start text-slate-700 text-sm font-semibold">
                    <CheckCircle2 className="h-5 w-5 text-brand-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. NASHIK INVESTMENT & LOCATION Desk */}
      <section className="py-16 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Column: Data Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
                Regional Growth Focus
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary leading-tight">
                Nashik: Maharashtra&apos;s High-Yield Real Estate Corridor
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Positioned strategically within the Mumbai-Pune-Nashik golden triangle, Nashik has transitioned into a prime corporate investment zone. Backed by extensive infrastructure works (including the Samruddhi Expressway and upcoming Semi-High-Speed Rail pipelines), property valuations are appreciating steadily.
              </p>

              {/* Data points card list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-2 shadow-sm">
                  <h4 className="font-display font-bold text-sm text-brand-primary">Highway Connectivity</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Immediate entry to Mumbai-Agra Highway (NH3), shortening logistics schedules and corporate commutes.
                  </p>
                </div>
                <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-2 shadow-sm">
                  <h4 className="font-display font-bold text-sm text-brand-primary">Growing IT & Agro Nodes</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Surging commercial demand driven by technology startups, wine parks, and heavy agricultural trade hubs.
                  </p>
                </div>
                <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-2 shadow-sm">
                  <h4 className="font-display font-bold text-sm text-brand-primary">Environmental Comfort</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Nashik&apos;s pleasant climate, high oxygen levels, and green belts attract major residential migrations.
                  </p>
                </div>
                <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-2 shadow-sm">
                  <h4 className="font-display font-bold text-sm text-brand-primary">Robust Rental Yields</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    High demand for corporate rentals and premium residential leases, yielding 5%-8% capital gains annually.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-xl h-[520px] border-4 border-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/bedroom_luxury.png"
                alt="Nashik real estate development"
                className="w-full h-full object-cover"
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* 5b. INTERACTIVE RERA COMPLIANCE & LEGAL CHECKER */}
      <section className="pt-16 pb-8 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Info Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-6"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
                Legal Integrity & Audits
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary leading-tight">
                MahaRERA Registration & Legal Compliance Verification
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Saubhagya Reality operates with absolute compliance guidelines. Select any of our Nashik projects to verify real-time MahaRERA registration certificate numbers, approved corporate status, possession estimates, and title deed clearance reviews.
              </p>
              
              <div className="flex flex-wrap gap-2 pt-2">
                {reraProjects.map((project, idx) => (
                  <button
                    key={project.name}
                    onClick={() => setReraProjectIdx(idx)}
                    className={`px-4 py-2 rounded-lg font-display font-semibold text-xs uppercase tracking-wider transition-all duration-300 ${
                      reraProjectIdx === idx
                        ? "bg-brand-primary text-white shadow-sm"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {project.name.replace("Saubhagya ", "")}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Right Audit Board Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 bg-white border border-slate-200 p-8 rounded-2xl shadow-xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-6 w-6 text-brand-accent" />
                  <h3 className="font-display font-bold text-lg text-brand-primary">
                    MahaRERA Certificate Details
                  </h3>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {reraProjects[reraProjectIdx].status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Registration Number</span>
                  <p className="font-display font-bold text-slate-800 mt-1">{reraProjects[reraProjectIdx].reraNo}</p>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Approved Usage</span>
                  <p className="font-display font-bold text-slate-800 mt-1">{reraProjects[reraProjectIdx].usage}</p>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Possession Timeline</span>
                  <p className="font-display font-bold text-slate-800 mt-1">{reraProjects[reraProjectIdx].possession}</p>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">Title Clearance</span>
                  <p className="font-display font-bold text-slate-800 mt-1">{reraProjects[reraProjectIdx].titleClearance}</p>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-5 space-y-4">
                <div className="flex gap-3 items-start p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <CheckCircle2 className="h-5 w-5 text-brand-accent shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-xs uppercase text-slate-800">Casting Quality Audit</h5>
                    <p className="text-slate-500 text-xs mt-0.5">{reraProjects[reraProjectIdx].auditStatus}</p>
                  </div>
                </div>
                
                <div className="flex gap-3 items-start p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <Landmark className="h-5 w-5 text-brand-accent shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-xs uppercase text-slate-800">Approved Loan Institutions</h5>
                    <p className="text-slate-500 text-xs mt-0.5">{reraProjects[reraProjectIdx].bankApprovals}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. FEATURED PROJECTS SECTION */}
      <section className="pt-8 pb-16 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4"
          >
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
                Architectural Showcase
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
                Featured Properties & Commercial Spaces
              </h2>
            </div>
            <div className="flex gap-3">
              <a
                href="/images/living_room_modern.png"
                download="Saubhagya_Portfolio.png"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-bold uppercase tracking-wider bg-white shadow-sm font-semibold"
              >
                <Download className="h-4 w-4 text-brand-accent" />
                Portfolio Brochure
              </a>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary text-xs font-bold uppercase tracking-wider shadow-sm font-semibold"
              >
                Explore All Projects
                <ArrowRight className="h-4.5 w-4.5" />
              </Link>
            </div>
          </motion.div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => openProjectDetails(project)}
                className="group relative cursor-pointer bg-slate-900 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 h-[480px] sm:h-[580px]"
              >
                {/* Background image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.images[0]}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                />

                {/* Overlays (No blue-gradient tint) */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-slate-950/20 to-transparent transition-opacity group-hover:opacity-95" />

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col justify-end space-y-4">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="inline-block px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-brand-primary bg-brand-accent rounded mb-3">
                        {project.category}
                      </span>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-brand-accent transition-colors">
                        {project.name}
                      </h3>
                      <div className="flex items-center gap-1.5 text-slate-300 text-xs sm:text-sm mt-1 font-light">
                        <MapPin className="h-4 w-4 text-brand-accent" />
                        <span>{project.location}</span>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-brand-accent group-hover:text-brand-primary flex items-center justify-center text-white transition-all transform group-hover:translate-x-1 group-hover:-translate-y-1">
                      <ArrowUpRight className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed line-clamp-2 opacity-80 group-hover:opacity-100 transition-opacity">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PRE-APPROVED LOAN PARTNERS GRID */}
      <section className="py-16 bg-[#faf8f5] border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-2"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Financial Pre-Approvals
            </span>
            <h3 className="font-display font-bold text-2xl text-brand-primary">
              Pre-Approved Banking Partners
            </h3>
            <p className="text-slate-500 text-xs sm:text-sm max-w-md mx-auto font-light">
              We coordinate loan documentation directly with major institutions, enabling swift title approvals.
            </p>
          </motion.div>

          {/* Partners Logotypes Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center"
          >
            {[
              "State Bank of India",
              "HDFC Housing Loan",
              "ICICI Bank Retail",
              "Axis Finance",
              "Bank of Baroda"
            ].map((partner, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="p-6 bg-slate-50 border border-slate-200 rounded-xl hover:shadow-md transition-shadow flex flex-col items-center justify-center gap-2 group"
              >
                <Landmark className="h-6 w-6 text-slate-400 group-hover:text-brand-accent transition-colors" />
                <span className="font-display font-bold text-xs uppercase tracking-wider text-slate-700 text-center">
                  {partner}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 8. VISUAL PORTFOLIO GALLERY */}
      <section className="py-16 bg-[#faf8f5] border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto mb-16 space-y-3"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-50 border border-slate-200 text-slate-600">
              <Images className="h-4.5 w-4.5 text-brand-accent" />
              <span className="text-xs font-bold uppercase tracking-wider">Visual Showcase</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
              Real Estate Development Gallery
            </h2>
            <p className="text-slate-500 text-sm font-light">
              Review actual construction renders and blueprints of our award-winning projects across Nashik.
            </p>
          </motion.div>

          {/* Masonry-Style Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { path: "/images/hero_estate_heights.png", label: "Residential Heights", desc: "Monolithic structures" },
              { path: "/images/hero_estate_villas.png", label: "Luxury Villas", desc: "Private green sanctuaries" },
              { path: "/images/hero_estate_commercial.png", label: "Corporate Hubs", desc: "Grade-A office networks" },
              { path: "/images/hero_estate_layout.png", label: "Structural Frameworks", desc: "Precision CAD configurations" }
            ].map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl aspect-[3/4] sm:aspect-[3/4] bg-slate-900 border border-slate-250"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.path}
                  alt={img.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/40 transition-colors" />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-slate-950/70 to-transparent flex flex-col justify-end text-white translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="font-display font-bold text-sm text-brand-accent">
                    {img.label}
                  </h4>
                  <span className="text-[10px] text-slate-300 font-light mt-0.5">
                    {img.desc}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CALL TO ACTION SECTION */}
      <section className="relative py-20 bg-brand-primary text-white overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#c5a880_1px,transparent_1px),linear-gradient(to_bottom,#c5a880_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8"
        >
          <div className="space-y-6">
            <Building className="h-12 w-12 text-brand-accent mx-auto animate-pulse" />
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              Ready to Secure Your Investment?
            </h2>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
              Partner with Nashik&apos;s most reliable developer. Connect with our corporate executives to schedule a customized project visit, inspect structural layouts, and review direct financial plans.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/contact?appointment=true"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-accent text-brand-primary hover:bg-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg"
            >
              <Calendar className="h-4.5 w-4.5" />
              Book Site Visit (Book Now)
            </Link>
            <a
              href="tel:+919876543210"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg border border-slate-700"
            >
              <Phone className="h-4.5 w-4.5 text-brand-accent" />
              Call Sales Desk
            </a>
          </div>
        </motion.div>
      </section>

      {/* Project details modal overlay */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
