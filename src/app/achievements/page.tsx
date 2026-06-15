"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Award, 
  ShieldCheck, 
  Trophy, 
  Sparkles, 
  Building2, 
  CheckCircle2, 
  Download, 
  CalendarRange, 
  ArrowUpRight, 
  Calendar, 
  Star, 
  Quote, 
  BadgeCheck, 
  Check, 
  Shield, 
  RotateCw, 
  ChevronLeft, 
  ChevronRight, 
  FileText,
  Building,
  Target
} from "lucide-react";
import { AWARDS } from "@/data/mockData";
import Link from "next/link";

export default function AchievementsPage() {
  // States
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedAward, setSelectedAward] = useState<typeof AWARDS[0] | null>(null);
  const [activeHandoverIdx, setActiveHandoverIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [expandedCertIdx, setExpandedCertIdx] = useState<number | null>(null);
  const [activeTestiIdx, setActiveTestiIdx] = useState(0);
  const [verificationSuccess, setVerificationSuccess] = useState(false);

  // Categories list
  const categories = [
    { id: "all", label: "All Accolades" },
    { id: "corporate", label: "Corporate Trust" },
    { id: "design", label: "Architectural Design" },
    { id: "commercial", label: "Commercial" },
    { id: "engineering", label: "Engineering Quality" },
    { id: "sustainability", label: "Sustainability" }
  ];

  // Filtering awards
  const filteredAwards = activeCategory === "all" 
    ? AWARDS 
    : AWARDS.filter(award => award.category === activeCategory);

  // Handovers data
  const landmarkHandovers = [
    {
      id: "royal",
      title: "Saubhagya Royal",
      type: "Super-Premium Residential",
      year: "2024",
      stat: "Possession 3 Months Ahead of Schedule",
      desc: "Delivered ultra-premium 4 BHK residences utilizing monolithic aluminum MIVAN concrete casting. Secured Occupancy Certificate (OC) with zero compliance audits pending.",
      image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=800",
      highlights: ["MIVAN Monolithic casting", "Seismic Zone III compliance", "100% solar common grid"],
      blueprint: {
        rera: "P51600045892",
        concreteStrength: "M40 Audited Grade",
        steelRatio: "115 kg/cu.m TATA Fe 550D",
        wallCasting: "Monolithic Structural load shear walls",
        seismicFactor: "Designed for earthquake risk forces Zone III",
        greenAudit: "Water recycling grid + 30 kW Common Solar grid"
      }
    },
    {
      id: "hub",
      title: "Saubhagya Corporate Hub",
      type: "Grade-A Commercial Complex",
      year: "2023",
      stat: "100% Commercial Occupancy in 6 Months",
      desc: "Delivered central Nashik's premier business plaza with a double-glazed energy saving facade layout and fiber-optic backbone. Now hosting leading banks and MNC offices.",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800",
      highlights: ["VRF high-efficiency cooling", "Unitized double-glazed facade", "Four levels of parking"],
      blueprint: {
        rera: "P51600022648",
        concreteStrength: "M45 High Performance",
        steelRatio: "135 kg/cu.m Structural composite",
        wallCasting: "Column-free post-tensioned slab grids",
        seismicFactor: "Wind-tunnel force analysis compliance",
        greenAudit: "BMS optimized HVAC cycle + Rainwater well recharge"
      }
    },
    {
      id: "imperial",
      title: "Saubhagya Imperial",
      type: "Premium Gated Community",
      year: "2020",
      stat: "380+ Homeowners Handed Over Successfully",
      desc: "Completed Gangapur Road's most popular family estate with central parks, kids' sanctuaries, and rain-water harvesting. Handover completed within the RERA deadline.",
      image: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&q=80&w=800",
      highlights: ["CREDAI compliant handover", "Rainwater harvesting wells", "Complete RFID gated security"],
      blueprint: {
        rera: "P51600012543",
        concreteStrength: "M35 High Durability",
        steelRatio: "95 kg/cu.m Conventional reinforced",
        wallCasting: "Skeletal frame grid layout",
        seismicFactor: "Seismic load resistant column layout",
        greenAudit: "Greywater recycling + Organic waste converter"
      }
    }
  ];

  // Accreditations list
  const accreditations = [
    {
      title: "CREDAI Membership",
      code: "Reg: CR-NSK-2012",
      desc: "Adhering strictly to the CREDAI Code of Conduct, ensuring transparency in buyer-builder agreements, ethical marketing, and quality delivery specifications.",
      authority: "Confederation of Real Estate Developers' Associations of India",
      date: "Valid till Dec 2028"
    },
    {
      title: "ISO 9001:2015 Certification",
      code: "Cert: QMS-4921-2023",
      desc: "Certified Quality Management System covering raw material procurement audits, structural testing, and site execution safety metrics.",
      authority: "International Quality Registrar Audits",
      date: "Audited Oct 2025"
    },
    {
      title: "IS 1893 Seismic Code Compliance",
      code: "Zone III Standard",
      desc: "All high-rise towers designed and certified by structural engineering panels to survive Zone III seismic actions and heavy wind pressure grids.",
      authority: "National Structural Audits Panel",
      date: "Approved 2024"
    }
  ];

  // Testimonials
  const testimonials = [
    {
      quote: "Absolute structural and legal integrity. Saubhagya Reality was fully transparent about land title clearances from Day 1. The construction quality was exceptional, and we received the keys exactly 3 months ahead of the promised MahaRERA deadline.",
      author: "Vikrant Shinde",
      role: "Luxury 4 BHK Owner, Saubhagya Royal",
      rating: 5
    },
    {
      quote: "As a commercial tenant, timeline is money. Saubhagya Corporate Hub was handed over fully operational with premium double-glazed facades and dual-grid power infrastructures. The layout plans allowed for completely column-free modular offices.",
      author: "Ananya Deshpande",
      role: "VP Operations, Nationalized Banking Corporate Office",
      rating: 5
    },
    {
      quote: "Our experience moving into Saubhagya Imperial was incredibly smooth. Nisha Kulkarni and the CRM team handled our documentation, electricity transitions, and housing society formation with total transparency and promptness.",
      author: "Dr. Kedar Phadke",
      role: "Homeowner, Saubhagya Imperial",
      rating: 5
    }
  ];

  // Handlers for sliders
  const nextHandover = () => {
    setIsFlipped(false);
    setActiveHandoverIdx((prev) => (prev + 1) % landmarkHandovers.length);
  };

  const prevHandover = () => {
    setIsFlipped(false);
    setActiveHandoverIdx((prev) => (prev - 1 + landmarkHandovers.length) % landmarkHandovers.length);
  };

  const handleRequestVerification = () => {
    setVerificationSuccess(true);
    setTimeout(() => {
      setVerificationSuccess(false);
    }, 3000);
  };

  // Auto-swipe handovers slideshow every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIsFlipped(false);
      setActiveHandoverIdx((prev) => (prev + 1) % landmarkHandovers.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeHandoverIdx]);

  // Auto-swipe testimonials slideshow every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestiIdx((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeTestiIdx]);

  return (
    <div className="w-full flex flex-col min-h-screen bg-white text-slate-900 overflow-x-hidden">
      {/* 1. HERO SECTION WITH INTEGRATED KPI STATS */}
      <section className="relative w-full h-[calc(100vh+4px)] bg-slate-900 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-95">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200"
            alt="Real estate developments and achievements"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Vignette bottom filter just to blend, no color gradients */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/40 to-transparent z-1 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full flex flex-col justify-center space-y-12">
          {/* Hero text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl text-left space-y-4 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-950/80 border border-brand-accent/30 shadow-lg">
              <Trophy className="h-4 w-4 text-brand-accent animate-pulse" />
              <span className="text-brand-accent text-xs font-bold uppercase tracking-widest">
                Saubhagya Track Record
              </span>
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight leading-none drop-shadow-[0_2px_5px_rgba(0,0,0,0.95)]">
              Achievements & Accolades
            </h1>
            <p className="text-slate-100 text-base sm:text-lg max-w-xl font-medium leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
              Explore two decades of architectural awards, quality compliance certificates, and premium landmarks verified by independent auditors.
            </p>
          </motion.div>

          {/* Inline KPI Cards - True Glassmorphism */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            {detailedStats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative overflow-hidden bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-brand-accent/50 shadow-2xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between h-[230px]"
              >
                {/* Background glowing orb */}
                <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-brand-accent/5 rounded-full blur-xl group-hover:bg-brand-accent/15 transition-all duration-500 pointer-events-none" />
                
                <div className="space-y-3">
                  {/* Icon & Label row */}
                  <div className="flex justify-between items-center">
                    <div className="w-9 h-9 rounded-xl bg-white/10 text-brand-accent flex items-center justify-center border border-white/10 group-hover:bg-brand-accent group-hover:text-slate-950 group-hover:border-brand-accent transition-all duration-500">
                      <stat.icon className="h-4.5 w-4.5" />
                    </div>
                    <span className="text-[9px] text-slate-300 font-bold uppercase tracking-widest font-mono text-right bg-white/10 px-2 py-0.5 rounded border border-white/10 group-hover:border-brand-accent/30 group-hover:text-white transition-colors">
                      Verified
                    </span>
                  </div>

                  {/* Stat Number & Label */}
                  <div className="space-y-0.5">
                    <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight group-hover:text-brand-accent transition-colors">
                      {stat.count}
                    </h3>
                    <h4 className="text-slate-200 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                      {stat.label}
                    </h4>
                  </div>
                </div>

                {/* Description and Animated decorative line */}
                <div className="space-y-3 pt-3 border-t border-white/10">
                  <p className="text-slate-300 text-[10px] sm:text-xs leading-relaxed font-light line-clamp-2">
                    {stat.sub}
                  </p>
                  <div className="w-8 h-[1.5px] bg-brand-accent/50 rounded-full group-hover:w-full transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PREMIUM AWARDS & HONORS LISTING - WITH STATE INTERACTION */}
      <section className="py-16 bg-[#faf8f5] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Official Accolades
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
              Industry Awards & Honors
            </h2>
            <p className="text-slate-500 text-sm max-w-xl mx-auto font-light">
              Filter through our certificates and trophies. Click any award card to inspect the judging audits and qualified project specs.
            </p>

            {/* Interactive category filters */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300 ${
                    activeCategory === cat.id
                      ? "bg-slate-900 text-white shadow-lg border border-brand-accent/20"
                      : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {cat.label}
                  {activeCategory === cat.id && (
                    <motion.div
                      layoutId="activeFilterBorder"
                      className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-brand-accent rounded"
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Awards grid with layout animations */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]"
          >
            <AnimatePresence mode="popLayout">
              {filteredAwards.map((award) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  key={award.title}
                  onClick={() => setSelectedAward(award)}
                  className="bg-slate-50 border border-slate-200/60 rounded-3xl overflow-hidden hover:bg-white hover:shadow-2xl hover:border-brand-accent/30 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  {/* Image Header with Badge */}
                  <div className="relative h-60 overflow-hidden bg-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={award.image}
                      alt={award.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                    
                    {/* Category badge */}
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-950/90 text-brand-accent border border-brand-accent/30 shadow-md text-[10px] font-bold uppercase tracking-widest">
                      <Calendar className="h-3 w-3 text-brand-accent" />
                      {award.year}
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-accent block">
                        Awarding Body
                      </span>
                      <span className="text-white font-bold text-sm block">
                        {award.body}
                      </span>
                    </div>

                    {/* Interactive hover overlay */}
                    <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-4 py-2 bg-slate-900/90 text-brand-accent text-xs font-bold uppercase tracking-widest rounded-lg border border-brand-accent/30 shadow-lg flex items-center gap-1">
                        View Audit Details <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <h3 className="font-display font-extrabold text-xl text-brand-primary leading-tight group-hover:text-brand-accent transition-colors">
                        {award.title}
                      </h3>
                      <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed">
                        {award.desc}
                      </p>
                    </div>

                    {/* Shortened specs link */}
                    <div className="pt-4 border-t border-slate-200/65 flex justify-between items-center text-xs text-slate-400">
                      <span>Verification Audits</span>
                      <span className="text-brand-primary font-bold group-hover:text-brand-accent transition-colors flex items-center gap-0.5">
                        Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* INTERACTIVE DETAIL MODAL */}
        <AnimatePresence>
          {selectedAward && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
              onClick={() => { setSelectedAward(null); setVerificationSuccess(false); }}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full border border-slate-200 shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Image panel */}
                <div className="relative h-64 overflow-hidden bg-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selectedAward.image}
                    alt={selectedAward.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                  
                  {/* Close button */}
                  <button
                    onClick={() => { setSelectedAward(null); setVerificationSuccess(false); }}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950/60 hover:bg-slate-950 border border-white/20 text-white flex items-center justify-center font-bold text-sm shadow-md"
                  >
                    ×
                  </button>

                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="text-brand-accent text-xs font-bold uppercase tracking-widest">
                      Year {selectedAward.year} • {selectedAward.body}
                    </span>
                    <h3 className="font-display font-black text-2xl sm:text-3xl text-white mt-1 leading-tight">
                      {selectedAward.title}
                    </h3>
                  </div>
                </div>

                {/* Info panels */}
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="space-y-2">
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Official Citation Summary</span>
                    <p className="text-slate-650 text-sm sm:text-base leading-relaxed">
                      {selectedAward.desc}
                    </p>
                  </div>

                  <div className="p-5 bg-slate-50 border-l-4 border-brand-accent rounded-r-2xl space-y-2">
                    <span className="text-brand-accent text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5">
                      <Target className="h-4 w-4" /> Judging Audit Criteria
                    </span>
                    <p className="text-slate-700 text-xs sm:text-sm font-semibold leading-relaxed">
                      {selectedAward.criteria}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Qualified Landmark Submissions</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedAward.projects.map((proj) => (
                        <span key={proj} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold shadow-sm">
                          <CheckCircle2 className="h-3.5 w-3.5 text-brand-accent" />
                          {proj}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Dynamic request button */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between">
                    <span className="text-slate-450 text-xs flex items-center gap-1">
                      <ShieldCheck className="h-4 w-4 text-emerald-600" /> Audit record verified
                    </span>
                    <button
                      onClick={handleRequestVerification}
                      className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition-all duration-300 ${
                        verificationSuccess 
                          ? "bg-emerald-500 text-white" 
                          : "bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary"
                      }`}
                    >
                      {verificationSuccess ? (
                        <>
                           <Check className="h-4 w-4" /> Copy Emailed Successfully!
                        </>
                      ) : (
                        <>
                          <Download className="h-4 w-4" /> Request Audit Copies
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 4. LANDMARK HANDOVERS - WITH INTERACTIVE SLIDER & 3D FLIP CARD */}
      <section className="py-16 bg-slate-50 border-t border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center space-y-3 mb-16 max-w-2xl mx-auto"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent block">
              Structural Performance
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
              Interactive Handovers & Specs Viewer
            </h2>
            <p className="text-slate-500 text-sm font-light">
              Use the slideshow to review our structural delivery performance. Click the <strong>Flip Card</strong> button to rotate the card and inspect structural audits and RERA logs.
            </p>
          </motion.div>

          {/* Interactive slider component */}
          <div className="max-w-7xl mx-auto relative">
            <div className="perspective-1000 w-full min-h-[750px] md:min-h-[520px] relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHandoverIdx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full relative"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="w-full h-full relative transform-style-3d bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* FRONT SIDE */}
                    <div 
                      className="w-full h-full grid grid-cols-1 md:grid-cols-12 items-stretch backface-hidden"
                      style={{ backfaceVisibility: "hidden" }}
                    >
                      {/* Image panel */}
                      <div className="md:col-span-5 relative overflow-hidden min-h-[300px] md:min-h-full">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={landmarkHandovers[activeHandoverIdx].image}
                          alt={landmarkHandovers[activeHandoverIdx].title}
                          className="w-full h-full object-cover absolute inset-0"
                        />
                        <div className="absolute top-6 left-6 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-md z-10">
                          Handed Over
                        </div>
                      </div>

                      {/* Info Panel */}
                      <div className="md:col-span-7 p-6 sm:p-10 md:p-14 flex flex-col justify-between space-y-6">
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-accent block">
                              Completed Landmark ({landmarkHandovers[activeHandoverIdx].year})
                            </span>
                            <h3 className="font-display font-black text-2xl sm:text-3xl text-brand-primary">
                              {landmarkHandovers[activeHandoverIdx].title}
                            </h3>
                            <span className="inline-block text-xs font-bold text-slate-400 uppercase">
                              {landmarkHandovers[activeHandoverIdx].type}
                            </span>
                          </div>

                          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100/80 flex items-center gap-2 text-emerald-800 text-xs sm:text-sm font-semibold max-w-max">
                            <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
                            {landmarkHandovers[activeHandoverIdx].stat}
                          </div>

                          <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed">
                            {landmarkHandovers[activeHandoverIdx].desc}
                          </p>

                          {/* Bullet highlights */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 font-semibold border-t border-slate-100 pt-4">
                            {landmarkHandovers[activeHandoverIdx].highlights.map((hl) => (
                              <div key={hl} className="flex gap-2 items-center">
                                <Check className="h-4 w-4 text-brand-accent shrink-0" />
                                <span>{hl}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Flip control */}
                        <div className="pt-2 flex justify-between items-center border-t border-slate-100 pt-4">
                          <button
                            onClick={() => setIsFlipped(true)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-brand-accent hover:bg-slate-800 text-xs font-bold uppercase tracking-wider rounded-lg shadow border border-brand-accent/20"
                          >
                            <RotateCw className="h-3.5 w-3.5" /> Inspect Technical Specs
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* BACK SIDE (BLUEPRINT SPECIFICATION VIEW) */}
                    <div 
                      className="absolute inset-0 w-full h-full grid grid-cols-1 md:grid-cols-12 items-stretch backface-hidden bg-slate-950 text-white overflow-hidden"
                      style={{ 
                        backfaceVisibility: "hidden", 
                        transform: "rotateY(180deg)"
                      }}
                    >
                      {/* Left Column: Stylized Project Blueprint Image */}
                      <div className="md:col-span-5 relative overflow-hidden min-h-[300px] md:min-h-full border-r border-slate-800">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={landmarkHandovers[activeHandoverIdx].image}
                          alt={landmarkHandovers[activeHandoverIdx].title}
                          className="w-full h-full object-cover absolute inset-0 opacity-40 filter grayscale contrast-150"
                        />
                        {/* Blueprint overlay effect */}
                        <div className="absolute inset-0 bg-slate-900/80 mix-blend-multiply" />
                        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                          <span className="text-[10px] font-black uppercase tracking-widest text-brand-accent block">Engineering Schematic</span>
                          <span className="text-white font-mono text-xs mt-1 border border-white/20 px-2 py-0.5 rounded bg-slate-950/60">{landmarkHandovers[activeHandoverIdx].blueprint.rera}</span>
                        </div>
                      </div>

                      {/* Right Column: Blueprint specs */}
                      <div className="md:col-span-7 p-6 sm:p-10 md:p-14 flex flex-col justify-between space-y-6 bg-slate-900 relative">
                        {/* Grid background details to look like grid sketch */}
                        <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                        
                        <div className="relative z-10 space-y-6">
                          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                            <div>
                              <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-accent block">Engineering Spec Sheet</span>
                              <h3 className="font-display font-black text-2xl text-white mt-0.5">
                                {landmarkHandovers[activeHandoverIdx].title}
                              </h3>
                            </div>
                          </div>

                          {/* Technical details grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 text-xs">
                            <div className="space-y-1">
                              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[9px] block">Concrete Formulation Strength</span>
                              <p className="text-white font-bold font-mono border-b border-slate-800/80 pb-1.5">
                                {landmarkHandovers[activeHandoverIdx].blueprint.concreteStrength}
                              </p>
                            </div>
                            <div className="space-y-1">
                              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[9px] block">Reinforcement Steel Load Ratio</span>
                              <p className="text-white font-bold font-mono border-b border-slate-800/80 pb-1.5">
                                {landmarkHandovers[activeHandoverIdx].blueprint.steelRatio}
                              </p>
                            </div>
                            <div className="space-y-1">
                              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[9px] block">Wall casting framework</span>
                              <p className="text-white font-bold font-mono border-b border-slate-800/80 pb-1.5">
                                {landmarkHandovers[activeHandoverIdx].blueprint.wallCasting}
                              </p>
                            </div>
                            <div className="space-y-1">
                              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[9px] block">Seismic Code Protection</span>
                              <p className="text-white font-bold font-mono border-b border-slate-800/80 pb-1.5">
                                {landmarkHandovers[activeHandoverIdx].blueprint.seismicFactor}
                              </p>
                            </div>
                            <div className="col-span-1 sm:col-span-2 space-y-1">
                              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[9px] block">Sustainable Sourcing Green Audit</span>
                              <p className="text-brand-accent font-bold font-mono border-b border-slate-800/80 pb-1.5 flex items-center gap-1.5">
                                <ShieldCheck className="h-4 w-4 text-brand-accent shrink-0" />
                                {landmarkHandovers[activeHandoverIdx].blueprint.greenAudit}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Flip back controls */}
                        <div className="relative z-10 flex items-center justify-between border-t border-slate-800 pt-4 mt-4 text-xs">
                          <span className="text-slate-500 font-medium italic">Audit records certified by VJTI Structural Panels</span>
                          <button
                            onClick={() => setIsFlipped(false)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary text-xs font-bold uppercase tracking-wider rounded-lg shadow"
                          >
                            <RotateCw className="h-3.5 w-3.5" /> Back to Project Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider controls */}
            <div className="flex items-center justify-between mt-8 max-w-max mx-auto gap-6 bg-slate-900 text-white rounded-full p-2 border border-brand-accent/20 shadow-md">
              <button
                onClick={prevHandover}
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center transition-colors"
                aria-label="Previous Project"
              >
                <ChevronLeft className="h-5 w-5 text-brand-accent" />
              </button>
              <div className="flex gap-1.5">
                {landmarkHandovers.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => { setIsFlipped(false); setActiveHandoverIdx(idx); }}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      activeHandoverIdx === idx ? "bg-brand-accent w-6" : "bg-slate-600"
                    }`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={nextHandover}
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center transition-colors"
                aria-label="Next Project"
              >
                <ChevronRight className="h-5 w-5 text-brand-accent" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. QUALITY CERTIFICATIONS & ACCREDITATIONS - DYNAMIC ACCORDION */}
      <section className="py-16 bg-[#faf8f5] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left side text info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-8"
            >
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-accent block">
                  Quality Assurance
                </span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary leading-tight">
                  Certified Compliance & Quality Auditing Boards
                </h2>
                <p className="text-slate-650 text-base font-light leading-relaxed">
                  Saubhagya Reality sets structural benchmarks in Nashik. Click any of the corporate certificates on the right side to inspect validation codes, registrar authorities, and download credentials.
                </p>
              </div>

              <div className="p-6 bg-slate-900 text-white rounded-3xl border border-brand-accent/20 shadow-xl space-y-4">
                <div className="flex items-center gap-2 border-b border-brand-accent/20 pb-3">
                  <ShieldCheck className="h-5 w-5 text-brand-accent animate-pulse" />
                  <span className="font-display font-bold text-xs uppercase tracking-widest text-brand-accent">Corporate Sourcing Guarantees</span>
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-xs">
                  <div>
                    <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[10px]">Title Verification</span>
                    <span className="text-white font-bold block mt-1">100% Clear Title & Non-Encumb.</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[10px]">Quality Certs</span>
                    <span className="text-white font-bold block mt-1">Third-Party Concrete Audit</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[10px]">Structural Cast</span>
                    <span className="text-white font-bold block mt-1">Monolithic Aluminum MIVAN</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[10px]">Customer Security</span>
                    <span className="text-white font-bold block mt-1">MahaRERA Escrow Accounts</span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary text-xs font-bold uppercase tracking-wider rounded-lg shadow-md font-semibold"
                >
                  <CalendarRange className="h-4 w-4 text-brand-accent" />
                  Book Site Inspection
                </Link>
                <a
                  href="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=1200"
                  download="Saubhagya_Quality_Standards.png"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-slate-350 text-slate-750 hover:bg-slate-50 text-xs font-bold uppercase tracking-wider rounded-lg bg-white shadow-sm font-semibold"
                >
                  <Download className="h-4 w-4 text-brand-accent" />
                  Download Quality Guidelines
                </a>
              </div>
            </motion.div>

            {/* Right side accreditations certificates list - DYNAMIC ACCORDION */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-4"
            >
              {accreditations.map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-slate-50 border border-slate-200/60 rounded-3xl shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedCertIdx(expandedCertIdx === idx ? null : idx)}
                    className="w-full p-6 text-left flex justify-between items-center gap-4 hover:bg-slate-100/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-brand-accent shadow-sm">
                        <Shield className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">{item.code}</span>
                        <h4 className="font-display font-black text-base text-brand-primary leading-tight mt-0.5">{item.title}</h4>
                      </div>
                    </div>
                    <div className="p-1 rounded-full border border-slate-300 text-slate-500">
                      <motion.div
                        animate={{ rotate: expandedCertIdx === idx ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </motion.div>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {expandedCertIdx === idx && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 border-t border-slate-200/60 bg-white space-y-6">
                          <p className="text-slate-650 text-xs sm:text-sm font-light leading-relaxed">
                            {item.desc}
                          </p>

                          {/* Stylized Digital Gold-Foil Certificate Visual */}
                          <div className="p-6 rounded-2xl bg-amber-50/20 border-2 border-dashed border-brand-accent/30 shadow-inner text-center space-y-4 relative overflow-hidden">
                            {/* Certificate seal */}
                            <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-brand-accent/5 border border-brand-accent/10 flex items-center justify-center transform rotate-12">
                              <BadgeCheck className="h-10 w-10 text-brand-accent/25" />
                            </div>

                            <div className="space-y-1">
                              <span className="text-[8px] font-black uppercase tracking-widest text-brand-accent block">Official Accreditation Authority</span>
                              <span className="text-brand-primary font-display font-bold text-xs uppercase block">{item.authority}</span>
                            </div>

                            <div className="border-t border-brand-accent/20 border-b py-2 max-w-xs mx-auto space-y-0.5">
                              <span className="text-[7px] text-slate-400 uppercase tracking-widest block">Audit Status</span>
                              <span className="text-emerald-700 text-[10px] font-bold uppercase tracking-wider block flex items-center justify-center gap-1">
                                <CheckCircle2 className="h-3 w-3 text-emerald-600" /> Active & Verified Compliance
                              </span>
                            </div>

                            <div className="flex items-center justify-between text-[8px] text-slate-400 font-mono pt-1">
                              <span>Ref: {item.code.split(" ")[1]}</span>
                              <span>Issued: {item.date}</span>
                            </div>
                          </div>

                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400">Validate certification dossier online</span>
                            <button
                              onClick={() => alert(`Requested validation dossier for ${item.title}. Emailed code will be delivered within 5 mins.`)}
                              className="text-brand-primary font-bold hover:text-brand-accent transition-colors flex items-center gap-1"
                            >
                              Request validation audit <FileText className="h-3.5 w-3.5 text-brand-accent" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>

          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SLIDER */}
      <section className="py-16 bg-slate-955 text-white relative border-t border-slate-900 bg-slate-950">
        <div className="absolute inset-0 opacity-[0.01] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center space-y-3 mb-16 max-w-2xl mx-auto"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Client Feedback
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-accent">
              Landmark Handovers Reviews
            </h2>
            <p className="text-slate-400 text-sm font-light">
              Read direct reviews from luxury residential owners and Grade-A commercial tenants regarding Saubhagya Reality&apos;s construction quality and delivery integrity.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <div className="relative min-h-[280px] sm:min-h-[240px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestiIdx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-xl flex flex-col justify-between space-y-6 relative hover:border-brand-accent/30 transition-all duration-300 w-full"
                >
                  <div className="absolute top-6 right-8 text-brand-accent/20">
                    <Quote className="h-10 w-10 animate-pulse" />
                  </div>

                  <div className="space-y-4">
                    {/* Stars */}
                    <div className="flex gap-1">
                      {[...Array(testimonials[activeTestiIdx].rating)].map((_, i) => (
                        <Star key={i} className="h-4.5 w-4.5 text-brand-accent fill-brand-accent" />
                      ))}
                    </div>
                    
                    <p className="text-slate-300 text-xs sm:text-sm font-light italic leading-relaxed relative z-10">
                      &quot;{testimonials[activeTestiIdx].quote}&quot;
                    </p>
                  </div>

                  <div className="flex gap-3 items-center border-t border-slate-800/80 pt-4">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-brand-accent font-display font-bold text-sm border border-brand-accent/20">
                      {testimonials[activeTestiIdx].author[0]}
                    </div>
                    <div>
                      <h5 className="font-display font-extrabold text-sm text-slate-100">
                        {testimonials[activeTestiIdx].author}
                      </h5>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-0.5">
                        {testimonials[activeTestiIdx].role}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Testimonials indicator slider controls */}
            <div className="flex items-center justify-center gap-6 mt-8">
              <button
                onClick={() => setActiveTestiIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center border border-slate-800 transition-colors shadow-sm"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="h-5 w-5 text-brand-accent" />
              </button>
              
              <div className="flex gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestiIdx(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      activeTestiIdx === idx ? "bg-brand-accent w-6" : "bg-slate-700"
                    }`}
                    aria-label={`Testimonial slide ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => setActiveTestiIdx((prev) => (prev + 1) % testimonials.length)}
                className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center border border-slate-800 transition-colors shadow-sm"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="h-5 w-5 text-brand-accent" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Stats helper
const detailedStats = [
  { count: "50+", label: "Landmark Handovers", sub: "Residential & Commercial projects successfully delivered in Nashik", icon: Building2 },
  { count: "1.5M+", label: "Built Area (Sq. Ft.)", sub: "Premium structural concrete engineered to strict durability standards", icon: Trophy },
  { count: "100%", label: "MahaRERA Clearance", sub: "Zero legal disputes, clean titles, and fully public disclosures", icon: ShieldCheck },
  { count: "2.5M+", label: "Safe Man-Hours", sub: "Audited construction sites operating with zero major incidents", icon: BadgeCheck }
];
