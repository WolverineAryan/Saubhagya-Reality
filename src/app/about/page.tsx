"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Calendar, Target, Shield, Award, Users, Download, CalendarCheck, Crown, ShieldCheck, Sparkles, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { TEAM_MEMBERS, MILESTONES } from "@/data/mockData";
import Link from "next/link";

export default function AboutPage() {
  const [activeEmployeeIdx, setActiveEmployeeIdx] = useState(0);
  const detailedEmployees = [
    {
      name: "Priya Thormise",
      role: "Chief Architectural Officer",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
      education: "Sir J.J. School of Architecture, Mumbai",
      experience: "12+ Years in Luxury Design",
      projects: ["Saubhagya Royal (Nashik)", "Saubhagya Imperial (Gangapur Road)"],
      focus: "Cross-ventilation layout grids, sustainable double-glazed layouts, structural lighting flow.",
      quote: "Architecture is not just about physical spaces; it is about how daylight and ventilation flow to inspire people daily.",
      bio: "Priya spearheads all layout designs, facade aesthetics, and landscape integrations. She blends global design trends with Nashik's local wind and sun path sustainability guidelines."
    },
    {
      name: "Amit Deshmukh",
      role: "Director of Civil Engineering",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800",
      education: "M.Tech in Structural Engineering, VJTI Mumbai",
      experience: "18+ Years in Heavy Construction",
      projects: ["Saubhagya Signature (Pathardi Phata)", "Saubhagya Corporate Hub (Mumbai Naka)"],
      focus: "Monolithic MIVAN cast technology, Seismic Zone III code compliance, concrete pressure limits.",
      quote: "We don't build projects to last years; we engineer reinforced monolithic structures built for generations.",
      bio: "Amit monitors construction quality control pipelines. He ensures concrete mix audits, monolithic casting timelines, and steel reinforcement safety codes conform strictly to national benchmarks."
    },
    {
      name: "Vikram Rane",
      role: "VP - Corporate Sales & Relations",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800",
      education: "MBA in Real Estate & Finance, Symbiosis Pune",
      experience: "14+ Years in Legal Conveyance",
      projects: ["All Flagship Commercial Leases", "MahaRERA Corporate Filings"],
      focus: "MahaRERA clear-title compliance, institutional bank pre-approvals, client relations.",
      quote: "Our customer relationships are built on clear titles, legal transparency, and timely possessions.",
      bio: "Vikram coordinates land title clearances, customer bookings pipelines, pre-approvals from nationalized banks, and the legal documentation handover schedules."
    },
    {
      name: "Sanjay Mehta",
      role: "Chief Project Officer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800",
      education: "B.E. in Civil Engineering, COEP Pune",
      experience: "20+ Years in Sourcing & Operations",
      projects: ["Saubhagya Royal", "Saubhagya Corporate Hub"],
      focus: "Supply chain schedules, vendor compliance audits, monolithic casting logistics.",
      quote: "Timely delivery is not a goal; it is a mathematical consequence of perfect supply chain coordination.",
      bio: "Sanjay coordinates resource planning, raw material sourcing pipelines, and equipment leases, keeping our RERA possession schedules strictly ahead of deadlines."
    },
    {
      name: "Nisha Kulkarni",
      role: "Head of Customer Relations",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800",
      education: "Masters in Corporate CRM, Mumbai University",
      experience: "10+ Years in Premium Relations",
      projects: ["Saubhagya Imperial", "Saubhagya Elite"],
      focus: "Post-possession handovers, customized tiling reviews, society registrations.",
      quote: "Real estate relationships do not end at key possession; that is exactly where they begin.",
      bio: "Nisha leads our relationship desk. She assists home buyers during customized floor tiling submissions, society registrations, documentation updates, and handles smooth transitions to Co-operative Housing Societies."
    }
  ];

  // Auto-swipe employees detailed showcase every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveEmployeeIdx((prev) => (prev + 1) % detailedEmployees.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [activeEmployeeIdx, detailedEmployees.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="w-full flex flex-col min-h-screen bg-white text-slate-900">
      {/* 1. HERO SECTION (Clean image, left-aligned, simple text with drop shadows) */}
      <section className="relative w-full h-[calc(100vh+4px)] bg-slate-900 flex items-center overflow-hidden">
        {/* Banner image with full visibility */}
        <div className="absolute inset-0 z-0 opacity-95">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1549818039-45d3c1ff9a5b?auto=format&fit=crop&q=80&w=800"
            alt="Saubhagya Corporate Office"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Vignette bottom filter just to blend, no color gradients */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/20 to-transparent z-1 pointer-events-none" />

        {/* Simple left-aligned text with drop shadows */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full flex items-center justify-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl text-left space-y-4 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-950/80 border border-brand-accent/30 shadow-lg">
              <span className="text-brand-accent text-xs font-bold uppercase tracking-widest">
                Corporate History
              </span>
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight leading-none drop-shadow-[0_2px_5px_rgba(0,0,0,0.95)]">
              Saubhagya Reality
            </h1>
            <p className="text-slate-100 text-base sm:text-lg max-w-xl font-medium leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
              A legacy of structural trust and architectural innovation in Nashik.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. ROYAL DIRECTOR SECTION */}
      <section className="py-16 bg-[#faf8f5] relative overflow-hidden">
        {/* Subtle gold grid overlay details */}
        <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#c5a880_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Director photo column - Gold framed, shadow glowing */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col items-center lg:items-start space-y-6"
            >
              <div className="relative w-full max-w-[420px] h-[480px] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(197,168,128,0.15)] border-[6px] border-slate-900 ring-4 ring-brand-accent/25">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={TEAM_MEMBERS.director.image}
                  alt={TEAM_MEMBERS.director.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
              </div>
              <div className="text-center lg:text-left bg-slate-900 p-5 rounded-2xl border border-brand-accent/30 w-full max-w-[420px] shadow-lg text-white">
                <h4 className="font-display font-extrabold text-xl text-brand-accent">
                  {TEAM_MEMBERS.director.name}
                </h4>
                <p className="text-slate-400 text-xs font-semibold tracking-widest uppercase mt-1">
                  {TEAM_MEMBERS.director.role}
                </p>
              </div>
            </motion.div>

            {/* Director bio column - Royal themed */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-8"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-900 text-brand-accent border border-brand-accent/30 shadow-md">
                  <Crown className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">
                    Founder&apos;s Royal Legacy
                  </span>
                </div>
                <h2 className="font-display font-black text-3xl sm:text-5xl text-brand-primary leading-none">
                  Architecting Trusts & Premium Landmarks
                </h2>
              </div>
              
              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <div className="p-6 bg-slate-50 border-l-4 border-brand-accent rounded-r-2xl shadow-sm space-y-2">
                  <span className="text-brand-accent text-xs font-bold uppercase tracking-wider block">Founder&apos;s Core Message</span>
                  <p className="font-medium text-slate-800 italic text-base">
                    &quot;At Saubhagya Reality, we do not just build structural spaces; we engineer environments where businesses flourish and families build lifetimes of memories. Our relationship with our clients is built on total transparency and quality.&quot;
                  </p>
                </div>
                <p>{TEAM_MEMBERS.director.bio}</p>
                <p>
                  <strong>Relation & Focus:</strong> Mr. Rajesh Thormise believes that trust is built on clear communication. He has established strict corporate governance practices within the company, ensuring all projects have clear titles, are certified by structural engineering firms, and are delivered exactly on schedule.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact?appointment=true"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary text-xs font-bold uppercase tracking-wider rounded-lg shadow-md font-semibold"
                >
                  <CalendarCheck className="h-4.5 w-4.5 text-brand-accent" />
                  Book Private Site Visit
                </Link>
                <a
                  href="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1200"
                  download="Saubhagya_Corporate_Profile.png"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-slate-355 text-slate-755 hover:bg-slate-50 text-xs font-bold uppercase tracking-wider rounded-lg bg-white shadow-sm font-semibold"
                >
                  <Download className="h-4.5 w-4.5 text-brand-accent" />
                  Download Company Profile
                </a>
              </div>

              {/* Core Values grid - Royal Columns */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-slate-100">
                {[
                  { icon: Shield, title: "Royal Integrity", desc: "Clear titles & compliance" },
                  { icon: Target, title: "Precision Quality", desc: "MIVAN structural casting" },
                  { icon: Award, title: "Iron Commitment", desc: "Strict RERA schedule adherence" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-slate-900 text-brand-accent shadow-md">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h5 className="font-bold text-xs uppercase tracking-wider text-slate-800">{item.title}</h5>
                      <p className="text-slate-500 text-[10px] sm:text-xs mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. ADDITIONAL DEVELOPMENT IMAGES GRID - Web Image Asymmetric Masonry */}
      <section className="py-16 bg-slate-50 border-t border-b border-slate-200/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Column: text details */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col justify-between h-full space-y-8"
            >
              <div className="space-y-6">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-accent block">
                  Our Development Landmarks
                </span>
                <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-brand-primary leading-tight tracking-tight">
                  Architectural Standards & Engineering Blueprints
                </h2>
                <p className="text-slate-600 text-base leading-relaxed font-light">
                  Every project we construct carries the signature Saubhagya quality blueprint. By using high-grade structural designs and cooperating with leading materials suppliers, we ensure our landmark villas and commercial plazas offer lasting value, low operational cost structures, and elegant facade layouts.
                </p>
                
                <div className="space-y-4 pt-2">
                  {[
                    "Premium concrete formulations audited by third-party laboratories.",
                    "Unitized double-glazed facade layouts for sound and thermal comfort.",
                    "Intelligent ventilation slots aligned with local sun paths."
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-start text-slate-700 text-sm sm:text-base font-semibold">
                      <Check className="h-5 w-5 text-brand-accent shrink-0 mt-1" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Blueprint Specifications Box - Fills space and aligns layout */}
              <div className="p-6 bg-slate-900 text-white rounded-3xl border border-brand-accent/30 shadow-xl space-y-4 mt-6">
                <div className="flex items-center gap-2 border-b border-brand-accent/20 pb-3">
                  <ShieldCheck className="h-5 w-5 text-brand-accent animate-pulse" />
                  <span className="font-display font-bold text-xs uppercase tracking-widest text-brand-accent">Engineering Blueprint Specifications</span>
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-xs">
                  <div>
                    <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[10px]">Casting Framework</span>
                    <span className="text-white font-bold block mt-1">Monolithic MIVAN Aluminum</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[10px]">Reinforcement Steel</span>
                    <span className="text-white font-bold block mt-1">TATA Tiscon Fe 550D TMT</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[10px]">Concrete Grade Strength</span>
                    <span className="text-white font-bold block mt-1">M35 / M40 OPC 53 Audited</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[10px]">Seismic Code Protection</span>
                    <span className="text-white font-bold block mt-1">IS 1893:2016 Zone III</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Eye-catching Web Image Masonry */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-4">
              {/* Large landscape image */}
              <div className="col-span-12 relative rounded-2xl overflow-hidden shadow-xl h-[300px] group border-4 border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=800"
                  alt="Saubhagya luxury residential suites towers"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="text-white font-display font-bold text-sm tracking-wide">High-rise Tower Facades</span>
                </div>
              </div>
              
              {/* Left tall card */}
              <div className="col-span-6 relative rounded-2xl overflow-hidden shadow-lg h-[340px] group border-4 border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1592595896551-12b371d546d5?auto=format&fit=crop&q=80&w=800"
                  alt="Bespoke luxury villa properties"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white font-display font-bold text-xs tracking-wide">Bespoke Villas Layout</span>
                </div>
              </div>

              {/* Right tall card */}
              <div className="col-span-6 relative rounded-2xl overflow-hidden shadow-lg h-[340px] mt-4 group border-4 border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800"
                  alt="Grade-A corporate office lobby layouts"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white font-display font-bold text-xs tracking-wide">Grade-A Corporate Lobby</span>
                </div>
              </div>

              {/* Small accent image */}
              <div className="col-span-12 relative rounded-2xl overflow-hidden shadow-lg h-[200px] group border-4 border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&q=80&w=800"
                  alt="Monolithic concrete casting blueprint"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white font-display font-bold text-xs tracking-wide">MIVAN Concrete Cast Quality blueprint</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE DETAILED EMPLOYEE SHOWCASE */}
      <section className="pt-16 pb-8 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Core Management
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
              The Big Faces of Saubhagya Reality
            </h2>
            <p className="text-slate-500 text-sm font-light">
              Our professional project execution is spearheaded by industry veterans across architectural engineering and customer relation pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left side selector tabs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 flex flex-col gap-4"
            >
              {detailedEmployees.map((employee, idx) => (
                <button
                  key={employee.name}
                  onClick={() => setActiveEmployeeIdx(idx)}
                  className={`w-full p-4 rounded-2xl border text-left flex gap-4 items-center transition-all duration-300 ${
                    activeEmployeeIdx === idx
                      ? "border-brand-accent bg-slate-900 text-white shadow-xl translate-x-2"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:border-slate-300"
                  }`}
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0 bg-slate-300">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={employee.image}
                      alt={employee.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-display font-bold text-sm leading-tight">
                      {employee.name}
                    </h4>
                    <span className={`text-[10px] font-bold uppercase tracking-wider block mt-0.5 ${activeEmployeeIdx === idx ? "text-brand-accent" : "text-slate-500"}`}>
                      {employee.role}
                    </span>
                  </div>
                  <ArrowRight className={`h-4.5 w-4.5 transition-transform ${activeEmployeeIdx === idx ? "text-brand-accent rotate-0 translate-x-0.5" : "text-slate-400 -rotate-45"}`} />
                </button>
              ))}
            </motion.div>

            {/* Right side detail board */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-lg min-h-[500px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEmployeeIdx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8"
                >
                  {/* Photo Column */}
                  <div className="md:col-span-5 relative rounded-2xl overflow-hidden h-[340px] md:h-[400px] border-4 border-white shadow-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={detailedEmployees[activeEmployeeIdx].image}
                      alt={detailedEmployees[activeEmployeeIdx].name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info Column */}
                  <div className="md:col-span-7 space-y-6">
                    <div className="border-b border-slate-200 pb-4">
                      <h3 className="font-display font-black text-2xl text-brand-primary">
                        {detailedEmployees[activeEmployeeIdx].name}
                      </h3>
                      <span className="block text-brand-accent text-xs font-bold uppercase tracking-wider mt-1">
                        {detailedEmployees[activeEmployeeIdx].role}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-slate-400 uppercase font-bold tracking-wider block">Education Credentials</span>
                        <p className="font-display font-bold text-slate-800 mt-1">{detailedEmployees[activeEmployeeIdx].education}</p>
                      </div>
                      <div>
                        <span className="text-slate-400 uppercase font-bold tracking-wider block">Expertise Domain</span>
                        <p className="font-display font-bold text-slate-800 mt-1">{detailedEmployees[activeEmployeeIdx].experience}</p>
                      </div>
                    </div>

                    <div className="p-4 bg-white border border-slate-200 rounded-2xl italic text-slate-700 text-xs sm:text-sm leading-relaxed relative shadow-sm">
                      <span className="absolute -top-3.5 left-4 px-2 py-0.5 bg-slate-900 text-brand-accent font-display text-[9px] uppercase tracking-wider rounded font-bold border border-brand-accent/20">Personal Creed</span>
                      &quot;{detailedEmployees[activeEmployeeIdx].quote}&quot;
                    </div>

                    <div className="space-y-2 text-xs sm:text-sm">
                      <span className="text-slate-400 uppercase font-bold tracking-wider block">Detailed bio</span>
                      <p className="text-slate-600 leading-relaxed font-light">
                        {detailedEmployees[activeEmployeeIdx].bio}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span className="text-slate-400 text-xs uppercase font-bold tracking-wider block">Key Landmarks Delivered</span>
                      <div className="flex flex-wrap gap-2">
                        {detailedEmployees[activeEmployeeIdx].projects.map((proj) => (
                          <span key={proj} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-semibold shadow-sm">
                            <Sparkles className="h-3 w-3 text-brand-accent" />
                            {proj}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. TIMELINE JOURNEY SECTION */}
      <section className="pt-8 pb-16 bg-[#faf8f5] relative overflow-hidden">
        {/* Subtle grid patterns */}
        <div className="absolute inset-0 opacity-[0.01] bg-[radial-gradient(#c5a880_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto mb-16 space-y-3"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Company Milestones & Legacy
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
              Our Journey Over The Years
            </h2>
            <p className="text-slate-500 text-sm max-w-xl mx-auto font-light">
              From our humble beginnings to our position as a leader in premium development, verified by years of landmark delivery.
            </p>
          </motion.div>

          {/* Timeline Wrapper */}
          <div className="space-y-24 relative">
            {/* Continuous Vertical Timeline line down the middle (desktop only) */}
            <div className="absolute left-1/2 top-4 bottom-4 w-0.5 bg-slate-100 -translate-x-1/2 hidden lg:block" />

            {MILESTONES.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center relative"
                >
                  {/* Timeline Center Node Dot (desktop only) */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-4 border-white bg-brand-accent shadow-md hidden lg:flex items-center justify-center z-20">
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-primary" />
                  </div>

                  {/* Image Column */}
                  <div className={`col-span-12 lg:col-span-6 ${isEven ? "lg:order-1" : "lg:order-2"} order-1`}>
                    <div className="relative overflow-hidden rounded-3xl h-[280px] sm:h-[360px] md:h-[400px] shadow-lg border border-slate-150 group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={milestone.image}
                        alt={milestone.title}
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                      />
                      {/* Calendar tag overlay */}
                      <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-slate-900/95 text-brand-accent border border-brand-accent/30 shadow-md backdrop-blur-sm">
                        <Calendar className="h-4 w-4 text-brand-accent" />
                        <span className="text-sm font-bold tracking-wider">{milestone.year}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className={`col-span-12 lg:col-span-6 ${isEven ? "lg:order-2 text-left" : "lg:order-1 lg:text-right text-left"} order-2 space-y-4`}>
                    <div className="space-y-2">
                      <span className="text-xs font-extrabold uppercase tracking-widest text-brand-accent block">
                        Milestone Development
                      </span>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-primary">
                        {milestone.title}
                      </h3>
                    </div>
                    <p className={`text-slate-600 text-sm sm:text-base font-light leading-relaxed max-w-xl ${!isEven ? "lg:ml-auto" : ""}`}>
                      {milestone.desc}
                    </p>
                    <div className="pt-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
                        Corporate Archive <ArrowUpRight className="h-4 w-4 text-brand-accent" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. MATERIAL QUALITY STANDARDS & BRAND PARTNERS GRID */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto mb-16 space-y-3"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Material Sourcing & Quality Standards
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
              Approved Construction Materials & Sourcing
            </h2>
            <p className="text-slate-500 text-sm font-light">
              We never compromise on structural inputs. Below are the official brands and grades of material integrated into every Saubhagya development.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { category: "Cement & Casting", brand: "UltraTech / ACC Gold", spec: "OPC 53 Grade high-strength concrete mixture for foundation columns." },
              { category: "Structural Steel", brand: "TATA Tiscon / JSW", spec: "Fe 550D TMT reinforcement steel bars for earthquake-proof integrity." },
              { category: "Sanitary & Bath", brand: "Jaquar / Kohler", spec: "Premium diverters, wall-hung closets, and water-saving bathroom fittings." },
              { category: "Electricals & Wiring", brand: "RR Kabel / Polycab", spec: "FR-LSH (Flame Retardant Low Smoke Halogen) copper wiring." }
            ].map((material, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition-shadow"
              >
                <span className="block text-[10px] font-extrabold uppercase tracking-widest text-brand-accent">
                  {material.category}
                </span>
                <h4 className="font-display font-bold text-base text-brand-primary">
                  {material.brand}
                </h4>
                <p className="text-slate-500 text-xs font-light leading-relaxed">
                  {material.spec}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
