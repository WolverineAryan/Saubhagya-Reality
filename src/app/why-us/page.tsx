"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, FlameKindling, Landmark, Award, Star, MessageSquareQuote, Check, Download, CalendarCheck, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/mockData";
import Link from "next/link";

export default function WhyUsPage() {
  const featuredStudies = [
    {
      name: "Vikrant Shinde",
      role: "Luxury 4 BHK Suite Owner, Saubhagya Royal",
      text: "Absolute structural and legal integrity. Saubhagya Reality was fully transparent about land title clearances from Day 1. The construction quality was exceptional, and we received the keys exactly 3 months ahead of the promised MahaRERA deadline.",
      initials: "VS"
    },
    {
      name: "Dr. Aniruddha Kulkarni",
      role: "Senior Cardiologist, Swabhagya Imperial",
      text: "Buying my home at Swabhagya Imperial was the smoothest process. The construction quality is phenomenal, and they kept every promise regarding the garden amenities, structural safety audits, and timely possession.",
      initials: "AK"
    },
    {
      name: "Meenakshi Shinde",
      role: "MD, Shinde Logistics (Swabhagya Corporate Hub)",
      text: "Swabhagya Corporate Hub has been the perfect choice for our central office. Excellent structural layout, massive power backup, VRF high-efficiency cooling layouts, and top-tier corporate maintenance services.",
      initials: "MS"
    },
    {
      name: "Rajesh Panchal",
      role: "VP, TechNashik Solutions (Swabhagya Signature)",
      text: "As an NRI, I was extremely concerned about legal clearances and title deeds. Swabhagya's team provided full transparency, sending weekly RERA updates and clear-title report verification. Truly professional developer.",
      initials: "RP"
    }
  ];

  const [activeStudyIdx, setActiveStudyIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStudyIdx((prev) => (prev + 1) % featuredStudies.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [featuredStudies.length]);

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

  const sellingPoints = [
    {
      title: "Monolithic MIVAN Structure",
      desc: "We cast our towers using structural aluminum formwork instead of brickwork, ensuring no leakage, high structural integrity, and earthquake resistance.",
      icon: ShieldCheck,
    },
    {
      title: "100% Clear Land Titles",
      desc: "Every plot we build on undergoes rigorous scrutiny. Our layouts have clean title reports, leading to fast pre-approvals from nationalized banks.",
      icon: Landmark,
    },
    {
      title: "Timely RERA Possessions",
      desc: "We prioritize construction timelines. Our customer relationship team sends monthly progress logs, ensuring you get keys on or before the committed RERA date.",
      icon: Award,
    },
    {
      title: "Bespoke Premium Layouts",
      desc: "Our architectural designs maximize cross-ventilation, daylighting, and Vastu orientation. High-altitude skydecks and green landscaping define our towers.",
      icon: FlameKindling,
    },
  ];

  const corporatePartners = [
    {
      company: "TechNashik Solutions",
      estate: "Saubhagya Signature, West Wing",
      congrats: "Congratulations on scaling to a 500+ seat digital delivery hub!",
      image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=800"
    },
    {
      company: "HDFC Corporate Center",
      estate: "Saubhagya Heights, Ground Floor",
      congrats: "Inaugurating Nashik's premier private wealth branch. Great success ahead!",
      image: "https://images.unsplash.com/photo-1579532561806-a5ebe560ff3c?auto=format&fit=crop&q=80&w=800"
    },
    {
      company: "Panchal Engineering Ltd",
      estate: "Saubhagya Corporate Hub, Block A",
      congrats: "Wishing success to your advanced research and casting design teams!",
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800"
    },
    {
      company: "Symbiosis Learning Hub",
      estate: "Saubhagya Royal Annex",
      congrats: "Proud to host your digital learning lounge and research hub!",
      image: "https://images.unsplash.com/photo-1517502884422-41eaaced0168?auto=format&fit=crop&q=80&w=800"
    },
    {
      company: "Mahindra Logistics HQ",
      estate: "Saubhagya Signature, Suite 501",
      congrats: "Congratulations on establishing your smart supply chain operations center!",
      image: "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&q=80&w=800"
    },
    {
      company: "Kirloskar Power Systems",
      estate: "Swabhagya Imperial, Block B",
      congrats: "Proud partners in hosting your sustainable energy laboratory!",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800"
    },
    {
      company: "ICICI Lombard Wealth",
      estate: "Saubhagya Corporate Hub, Suite 305",
      congrats: "Wishing great success to the regional financial team in their new workspace!",
      image: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&q=80&w=800"
    },
    {
      company: "Atlas Copco India",
      estate: "Saubhagya Signature, East Wing",
      congrats: "Congratulations on launching your state-of-the-art regional sales HQ!",
      image: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&q=80&w=800"
    },
    {
      company: "Cognizant Tech Center",
      estate: "Saubhagya Corporate Hub, Floor 4",
      congrats: "Partners in progress. Proud to host Nashik's biggest software hub!",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"
    },
    {
      company: "TATA Motors Finance",
      estate: "Saubhagya Heights, 2nd Floor",
      congrats: "Celebrating the grand opening of your commercial auto leasing center!",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=800"
    },
    {
      company: "Tata Motors R&D",
      estate: "Saubhagya Heights, Annex Plaza",
      congrats: "Inaugurating your engineering research hub. Keep innovating!",
      image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800"
    },
    {
      company: "Bosch India Sales Office",
      estate: "Saubhagya Corporate Hub, Suite 102",
      congrats: "Proud to host Bosch's premium regional automotive sales team!",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="w-full flex flex-col min-h-screen bg-white text-slate-900">
      {/* 1. HERO SECTION (Clean image, left-aligned, simple text with drop shadows) */}
      <section className="relative w-full h-[calc(100vh+4px)] bg-slate-900 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-95">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1200"
            alt="Saubhagya luxury build"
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
                Core Advantage
              </span>
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight leading-none drop-shadow-[0_2px_5px_rgba(0,0,0,0.95)]">
              Why Saubhagya Reality?
            </h1>
            <p className="text-slate-100 text-base sm:text-lg max-w-xl font-medium leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
              Bespoke construction quality, transparent titles, and RERA delivery.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 1.5 CORPORATE PARTNERS TICKER */}
      <section className="py-12 bg-white border-b border-slate-200/50 overflow-hidden relative">
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee-slow {
            display: flex;
            width: max-content;
            animation: marquee 50s linear infinite;
          }

        `}</style>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Commercial Synergy
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-primary">
              Welcome Our Corporate Partners
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm font-light">
              We congratulateNashik's leading business hubs and global brands establishing their corporate operations in our flagship estates.
            </p>
          </div>
        </div>

        {/* Marquee moving component container */}
        <div className="w-full relative py-4 bg-slate-50 border-y border-slate-100 flex items-center">
          {/* Left/Right shadows for premium scroll blending */}
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee-slow">
            {/* 12 corporate partners duplicated to form a seamless infinite loop */}
            {/* 12 corporate partners duplicated to form a seamless infinite loop */}
            {[...corporatePartners, ...corporatePartners].map((partner, idx) => (
              <div
                key={idx}
                className="w-96 bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden flex-shrink-0 mx-5 hover:shadow-2xl hover:border-brand-accent/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="h-40 overflow-hidden relative bg-slate-100 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={partner.image}
                    alt={partner.company}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-slate-950/20" />
                  <span className="absolute bottom-3 left-4 bg-brand-primary text-brand-accent px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-widest shadow-md">
                    {partner.estate}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-display font-bold text-sm sm:text-base text-brand-primary">
                      {partner.company}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 font-light leading-relaxed italic">
                      &quot;{partner.congrats}&quot;
                    </p>
                  </div>
                  <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-1.5 border-t border-slate-100 pt-3.5 shrink-0">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Verified Occupancy
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ADVANTAGES DETAIL */}
      <section className="pt-16 pb-0 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
                Our Standards
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary leading-tight">
                Designed to Outlast, Engineered to Inspire
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Saubhagya Reality is built on standard business ethics that separate us from speculative developers. We control the entire development lifecycle—from acquiring prime, litigation-free lands to procuring raw steel and managing structural casting audits.
              </p>
              
              {/* Checkmarks list */}
              <div className="space-y-3 pt-2">
                {[
                  "Independent third-party concrete pressure testing.",
                  "Zero deviations from municipal sanctioned floor layouts.",
                  "State-of-the-art water-proofing and piping infrastructure.",
                  "Post-handover property facility maintenance support."
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-2.5 items-center text-slate-800 text-sm font-semibold">
                    <div className="w-5 h-5 rounded-full bg-brand-accent/10 text-brand-accent flex items-center justify-center shrink-0">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  href="/contact?appointment=true"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm font-semibold"
                >
                  <CalendarCheck className="h-4 w-4 text-brand-accent" />
                  Book Site Visit (Book Now)
                </Link>
                <a
                  href="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1200"
                  download="Saubhagya_Valuation_Model.png"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-slate-350 text-slate-700 hover:bg-slate-100 text-xs font-bold uppercase tracking-wider rounded-lg bg-white shadow-sm font-semibold"
                >
                  <Download className="h-4 w-4 text-brand-accent" />
                  Download Quality Brochure
                </a>
              </div>
            </motion.div>

            {/* Features list cards */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {sellingPoints.map((point, idx) => {
                const IconComponent = point.icon;
                return (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="p-6 bg-slate-50 border border-slate-200/50 rounded-2xl hover:bg-white hover:shadow-xl hover:border-brand-accent/20 transition-all duration-300 space-y-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-brand-primary text-brand-accent flex items-center justify-center">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h4 className="font-display font-bold text-base text-brand-primary">
                      {point.title}
                    </h4>
                    <p className="text-slate-500 text-xs sm:text-sm font-light leading-relaxed">
                      {point.desc}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. ENGINEERING EXCELLENCE & QUALITY GRID */}
      <section className="pt-16 pb-16 bg-[#faf8f5] border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Engineering Resilience
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
              Milestones of Structural Quality
            </h2>
            <p className="text-slate-500 text-sm max-w-xl mx-auto font-light">
              We build using materials and technologies that meet international construction safety and environmental guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Monolithic MIVAN Casting",
                desc: "Advanced aluminum shuttering for joint-free, highly durable, leak-proof and seismic-resistant structures built to last generations.",
                image: "https://images.unsplash.com/photo-1534080391025-09795d197a5b?auto=format&fit=crop&q=80&w=800",
                tag: "Structural Integrity"
              },
              {
                title: "Eco-Sustainable Utilities",
                desc: "Centralized solar energy grids, rainwater harvesting borewells, and low-consumption LED lighting decrease operational maintenance fees.",
                image: "https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=800",
                tag: "Green Efficiency"
              },
              {
                title: "Legal Title Auditing",
                desc: "Zero litigation, certified 30-year clear title searches, and full RERA compliance ensure prompt housing approvals from nationalized banks.",
                image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800",
                tag: "100% Transparency"
              },
              {
                title: "Elite Gated Amenities",
                desc: "Thoughtfully designed skydecks, fitness centers, swimming pools, and CCTV-monitored private play sanctuaries for families.",
                image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
                tag: "Lifestyle Design"
              }
            ].map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-brand-accent/25 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 overflow-hidden relative bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-brand-primary text-brand-accent px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-widest shadow-md">
                      {card.tag}
                    </span>
                  </div>
                  <div className="p-6 space-y-2">
                    <h3 className="font-display font-bold text-base text-brand-primary group-hover:text-brand-accent transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm font-light leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <Link href="/projects" className="text-[10px] font-bold text-brand-primary hover:text-brand-accent uppercase tracking-wider flex items-center gap-1.5 transition-colors">
                    View Associated Projects
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLIENT REVIEWS & TRUST HUB */}
      <section className="pt-16 pb-8 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center space-y-3 mb-16"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Customer Voices
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
              Client Testimonials & Feedback Hub
            </h2>
            <p className="text-slate-500 text-sm max-w-xl mx-auto font-light">
              Explore multiple layouts of our customer feedback, ratings breakdown, and verified homeowner case studies.
            </p>
          </motion.div>

          {/* Layout 1: Trust Analytics Dashboard & Featured Case Study */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-stretch">
            {/* Column A (span 4): Ratings & Analytics Dashboard */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest block mb-1">Feedback Summary</span>
                  <h3 className="font-display font-bold text-xl text-brand-primary">Trust Scorecard</h3>
                </div>

                {/* Score Big Indicator */}
                <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="font-display font-black text-4xl text-brand-primary">4.9</span>
                  <div>
                    <div className="flex gap-0.5 text-brand-accent">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-brand-accent text-brand-accent" />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-1">Average Google & RERA Score</span>
                  </div>
                </div>

                {/* Breakdown Bars */}
                <div className="space-y-3 pt-2">
                  {[
                    { label: "Legality & Title Clearance", pct: 100, color: "bg-emerald-500" },
                    { label: "Construction & Concrete Quality", pct: 98, color: "bg-brand-primary" },
                    { label: "RERA Possession Timelines", pct: 97, color: "bg-brand-accent" }
                  ].map((bar, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold text-slate-700">
                        <span>{bar.label}</span>
                        <span>{bar.pct}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${bar.color} rounded-full`} style={{ width: `${bar.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 mt-6 text-slate-400 text-xs leading-relaxed font-light">
                * Based on post-occupancy surveys conducted for 380+ completed society handovers.
              </div>
            </motion.div>

            {/* Column B (span 8): Featured Case Study */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 bg-brand-primary border border-brand-accent/20 rounded-3xl p-8 sm:p-10 flex flex-col justify-between text-white relative overflow-hidden shadow-lg min-h-[360px] sm:min-h-[320px] lg:min-h-[unset]"
            >
              {/* Decorative accent icon */}
              <MessageSquareQuote className="absolute right-8 top-8 h-32 w-32 text-white/5 pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStudyIdx}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="space-y-6 relative z-10 flex flex-col justify-between h-full flex-1"
                >
                  <div className="space-y-6">
                    <span className="inline-block px-3 py-1 bg-brand-accent text-brand-primary text-[10px] font-extrabold uppercase tracking-widest rounded">
                      Featured Homeowner Study
                    </span>
                    <blockquote className="font-display font-medium text-lg sm:text-xl leading-relaxed text-slate-100 min-h-[140px] sm:min-h-[100px] flex items-center">
                      &quot;{featuredStudies[activeStudyIdx].text}&quot;
                    </blockquote>
                  </div>

                  <div className="flex items-center gap-4 pt-6 mt-6 border-t border-white/10 relative z-10">
                    <div className="w-12 h-12 rounded-full bg-brand-accent text-brand-primary font-display font-black text-lg flex items-center justify-center border-2 border-white/20 shrink-0">
                      {featuredStudies[activeStudyIdx].initials}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-brand-accent">
                        {featuredStudies[activeStudyIdx].name}
                      </h4>
                      <p className="text-slate-355 text-xs">{featuredStudies[activeStudyIdx].role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Layout 2: Testimonials Grid List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {TESTIMONIALS.slice(0, 3).map((review, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-xl hover:border-brand-accent/10 transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-brand-accent">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-brand-accent text-brand-accent" />
                      ))}
                    </div>
                    <MessageSquareQuote className="h-5 w-5 text-slate-200" />
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed">
                    &quot;{review.text}&quot;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-brand-primary text-brand-accent font-display font-bold flex items-center justify-center">
                    {review.image}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-brand-primary">
                      {review.name}
                    </h4>
                    <p className="text-slate-405 text-xs mt-0.5">{review.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4.5 CLIENT-COMPANY RELATIONSHIP VALUES */}
      <section className="py-16 bg-[#faf8f5] border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Partnerships for Life
            </span>
            <h2 className="font-display font-extrabold text-3xl text-brand-primary">
              Client & Developer Relationship
            </h2>
            <p className="text-slate-500 text-sm font-light">
              We build long-term relationships through close collaboration, digital transparency for NRIs, post-construction walkthrough audits, and celebratory handovers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Co-Design Consultations",
                desc: "Work alongside our principal architects to finalize layouts, select tile specs, and tailor electrical outlets to your lifestyle before concrete casting begins.",
                image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&q=80&w=800",
                tag: "Collaborative Planning"
              },
              {
                title: "Virtual NRI Advisory",
                desc: "Our overseas buyers track site milestones via weekly high-definition drone progress videos, live video tours, and verified digital legal files.",
                image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800",
                tag: "Global Support"
              },
              {
                title: "Pre-Possession Walks",
                desc: "Walk through your finished home alongside our engineering and plumbing supervisors to execute a 150-point comprehensive joint clearance checklist.",
                image: "https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&q=80&w=800",
                tag: "Joint Audit"
              },
              {
                title: "Possession Handover",
                desc: "A moment of shared joy. We hand over your keys with a certified 30-year clear title search report, construction manuals, and welcoming society kits.",
                image: "https://images.unsplash.com/photo-1516880711640-ef7db81be3e1?auto=format&fit=crop&q=80&w=800",
                tag: "Lifetime Key Handover"
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-xl hover:border-brand-accent/25 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="h-44 overflow-hidden relative bg-slate-100 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/20 mix-blend-multiply" />
                  <span className="absolute top-4 left-4 bg-brand-primary text-brand-accent px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-widest shadow-md">
                    {item.tag}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-base text-brand-primary group-hover:text-brand-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GATED COMMUNITY POSSESSION & HANDOVER TIMELINE */}
      <section className="pt-8 pb-16 bg-slate-50 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto mb-20 space-y-3"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Ownership Lifecycle
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
              Our Structured Possession Handover Timeline
            </h2>
            <p className="text-slate-500 text-sm font-light">
              From your initial booking to final keys handover, we follow a transparent milestone schedule compliant with MahaRERA guidelines.
            </p>
          </motion.div>

          <div className="relative">
            {/* Horizontal Line for Desktop */}
            <div className="hidden lg:block absolute top-7 left-[12.5%] right-[12.5%] h-0.5 bg-brand-accent/20 z-0" />

            {/* Vertical Line for Mobile/Tablet */}
            <div className="lg:hidden absolute left-1/2 -translate-x-1/2 top-7 bottom-7 w-0.5 bg-brand-accent/20 z-0" />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 relative z-10">
              {[
                { step: "01", title: "Booking & Legal Title Audit", desc: "Select your layout unit, complete your token receipt, and receive our certified 30-year title search clearance report." },
                { step: "02", title: "Customization & Casting Logs", desc: "Inspect monolithic concrete pours, finalize flooring selections, and receive monthly progress photo portfolios directly." },
                { step: "03", title: "Pre-Possession Joint Audit", desc: "Before key handover, our engineering supervisors walk through the suite with you to check electrical/sanitary fittings." },
                { step: "04", title: "Possession & Conveyance Deed", desc: "Receive your key sets, Occupancy Certificate (OC), society handover booklets, and complete the legal conveyance." }
              ].map((milestone, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: idx * 0.15 }}
                  className="flex flex-col items-center text-center space-y-6 relative"
                >
                  {/* Step Badge */}
                  <div className="w-14 h-14 rounded-full bg-brand-primary border-2 border-brand-accent text-brand-accent flex items-center justify-center font-display font-extrabold text-lg shadow-lg relative z-10">
                    {milestone.step}
                  </div>

                  {/* Card */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-205 shadow-sm hover:shadow-md transition-shadow w-full flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h4 className="font-display font-bold text-base text-brand-primary">
                        {milestone.title}
                      </h4>
                      <p className="text-slate-500 text-xs sm:text-sm font-light leading-relaxed">
                        {milestone.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
