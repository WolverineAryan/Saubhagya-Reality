"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building, Coins, Key, FileText, CheckCircle2, ArrowRight, ShieldCheck, Landmark, Building2, Award, Sparkles } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<"building" | "financing" | "rentals" | "consultation">("building");

  const tabContent = {
    building: {
      title: "Building & Development Facilities",
      tagline: "Engineering Monolithic Frameworks Built for Generations",
      desc: "At Saubhagya Reality, we handle the entire construction lifecycle. From procuring raw, tested structural materials to pouring monolithic shear walls, we ensure your asset offers superior durability and safety.",
      image: "/images/about_story.png",
      highlights: [
        {
          title: "Monolithic MIVAN Formwork",
          detail: "We cast structural concrete walls and floor slabs in a single monolithic pour. This completely eliminates brick masonry joints, shielding your home from rainwater leakage and providing double the structural strength.",
        },
        {
          title: "Zone III Seismic Engineering",
          detail: "Nashik falls under earthquake Zone III. Our structural blueprints integrate TATA Fe 550D TMT reinforcement steel and M35/M40 grade concrete formulations, designed to withstand high seismic forces.",
        },
        {
          title: "Eco-Sustainable Utility Grids",
          detail: "Every development integrates 30 kW common solar grids to power lobbies, common pathway lights, and lifts, reducing monthly housing society maintenance costs by up to 30%.",
        },
      ],
      specs: [
        { label: "Casting Method", value: "Monolithic MIVAN Aluminum Shuttering" },
        { label: "Concrete Grade", value: "OPC 53 Grade M35/M40 Audited" },
        { label: "Steel Reinforcements", value: "TATA Tiscon / JSW Fe 550D TMT" },
        { label: "Water Infrastructure", value: "Rainwater Harvesting & STP Loops" },
      ],
    },
    financing: {
      title: "Direct Financing & Loan Assistance",
      tagline: "Expedited Banking Pre-Approvals & Custom Milestone Schedules",
      desc: "Securing capital for your property shouldn't be stressful. Our in-house Financial Advisory desk coordinates directly with major banking institutions to pre-approve your home or commercial loans.",
      image: "/images/image5.jpg",
      highlights: [
        {
          title: "Direct Banking Pre-Approvals",
          detail: "Our properties are pre-approved by India's leading financial institutions including SBI, HDFC, ICICI, LIC Housing, Axis, and Bank of Baroda, enabling title verification and loan approvals within days.",
        },
        {
          title: "Milestone-Linked Payment Plans",
          detail: "We design construction-linked payment schedules spread out over the project duration, ensuring you only pay based on RERA-certified concrete casting progress on-site.",
        },
        {
          title: "NRI Financial Advisory",
          detail: "Dedicated virtual assistance for NRIs. We coordinate NRE/NRO banking documentation, power of attorney setups, and home loan processing from overseas.",
        },
      ],
      specs: [
        { label: "Partner Institutions", value: "SBI, HDFC, ICICI, LIC, Axis, BoB" },
        { label: "Pre-Approval Timeline", value: "3 - 5 Working Days" },
        { label: "Payment Models", value: "Construction-linked (RERA Verified)" },
        { label: "Loan Ratios", value: "Up to 80%-90% of Agreement Value" },
      ],
    },
    rentals: {
      title: "Rental, Leasing & Property Management",
      tagline: "Maximizing Valuations and Unlocking High-Yield Passive Returns",
      desc: "For real estate investors, asset yield is paramount. We offer property management services, corporate leasing matching, and residential tenant coordination.",
      image: "/images/living_room_modern.png",
      highlights: [
        {
          title: "Corporate Office & Showroom Leasing",
          detail: "We match commercial spaces with nationalized banks, IT firms, and retail giants (like Bosch, Mahindra, ICICI Lombard) searching for premium Grade-A visibility in Nashik.",
        },
        {
          title: "Residential Tenant Placement",
          detail: "Our customer relations desk helps residential owners screen tenants, finalize legal lease agreements, and manage monthly rental handovers safely.",
        },
        {
          title: "Post-Possession Facility Maintenance",
          detail: "For 1 to 2 years post-handover, our dedicated facilities management coordinates landscaping, STP operations, lift servicing, and biometric security updates.",
        },
      ],
      specs: [
        { label: "Rental Yield Target", value: "5% - 8% Annual Capital Appreciation" },
        { label: "Corporate Partners", value: "TechNashik, HDFC, TATA Motors R&D, Bosch" },
        { label: "Lease Management", value: "In-house Legal Conveyance Agreements" },
        { label: "Estate Upkeep Desk", value: "24/7 Facility Response Teams" },
      ],
    },
    consultation: {
      title: "Real Estate Handovers & Consultations",
      tagline: "Total Legal Transparency, RERA Integrity, & Layout Revisions",
      desc: "We believe in establishing absolute trust. Our legal and architectural advisors guide you through title deeds, RERA audits, and custom layout revisions before final handovers.",
      image: "/images/office_workspace.png",
      highlights: [
        {
          title: "30-Year Litigation-Free Titles",
          detail: "We build strictly on plots with verified, clean 30-year search titles. All legal records are prepared and made available for direct customer audit.",
        },
        {
          title: "Interactive Layout Revisions",
          detail: "Before concrete slab casting, buyers can coordinate with Aditi Shinde (Chief Architectural Officer) to request room mergers, customized tiling, or bespoke electrical layout revisions.",
        },
        {
          title: "MahaRERA Regulatory Handovers",
          detail: "Strict compliance with MahaRERA guidelines. We manage public escrow account disclosures and provide monthly project progress reports to all registered buyers.",
        },
      ],
      specs: [
        { label: "Title Clearances", value: "Certified 30-Year Search Report" },
        { label: "Customization Deadline", value: "Prior to concrete slab casting" },
        { label: "Audit Standards", value: "MahaRERA Escrow Account Compliant" },
        { label: "Housing Society Transfer", value: "Complete Onboarding and Support" },
      ],
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  } as const;

  return (
    <div className="w-full flex flex-col min-h-screen bg-white text-slate-900">
      {/* 1. HERO SECTION (Consistent with other subpages, clean image with left text) */}
      <section className="relative w-full h-[calc(100vh+4px)] bg-slate-900 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-95">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/corporate_office.png"
            alt="Saubhagya Real Estate Services"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Vignette bottom filter */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/20 to-transparent z-1 pointer-events-none" />

        {/* Simple left text */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full flex items-center justify-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl text-left space-y-4 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-950/80 border border-brand-accent/30 shadow-lg">
              <Sparkles className="h-4 w-4 text-brand-accent animate-pulse" />
              <span className="text-brand-accent text-xs font-bold uppercase tracking-widest">
                Our Facilities & Services
              </span>
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight leading-none drop-shadow-[0_2px_5px_rgba(0,0,0,0.95)]">
              Complete Real Estate Ecosystem
            </h1>
            <p className="text-slate-100 text-base sm:text-lg max-w-xl font-medium leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
              Discover how we support your asset journey—from building and direct bank financing to property leasing, renting, and legal support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. SERVICES NAV DESK & DETAIL VIEW */}
      <section className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Interactive Navigation Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {[
              { id: "building", label: "Building & Development", icon: Building },
              { id: "financing", label: "Loans & Financing", icon: Coins },
              { id: "rentals", label: "Rental & Leasing", icon: Key },
              { id: "consultation", label: "Legal & Consultation", icon: FileText },
            ].map((tab) => {
              const IconComponent = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`p-6 rounded-2xl border text-left flex flex-col gap-4 transition-all duration-300 relative ${
                    isSelected
                      ? "border-brand-accent bg-slate-900 text-white shadow-xl translate-y-[-4px]"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100 hover:border-slate-300 hover:translate-y-[-2px]"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
                    isSelected ? "bg-brand-primary border-brand-accent text-brand-accent" : "bg-slate-50 border-slate-200 text-slate-600"
                  }`}>
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div>
                    <span className={`text-[10px] font-extrabold uppercase tracking-wider block ${
                      isSelected ? "text-brand-accent" : "text-slate-400"
                    }`}>
                      Real Estate Desk
                    </span>
                    <h4 className="font-display font-bold text-sm sm:text-base mt-1">
                      {tab.label}
                    </h4>
                  </div>
                  {isSelected && (
                    <span className="absolute bottom-[-1px] left-8 right-8 h-[2px] bg-brand-accent rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Interactive Content Block */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start"
            >
              
              {/* Left Column: Image & Quick Specs */}
              <div className="lg:col-span-5 space-y-8">
                <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white h-[320px] sm:h-[400px] bg-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tabContent[activeTab].image}
                    alt={tabContent[activeTab].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-slate-950/20" />
                </div>

                {/* Specification Table */}
                <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-4">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <ShieldCheck className="h-5 w-5 text-brand-accent" />
                    <span className="font-display font-bold text-xs uppercase tracking-widest text-brand-primary">
                      Technical Parameters
                    </span>
                  </div>
                  <div className="space-y-4 text-xs">
                    {tabContent[activeTab].specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex justify-between items-center border-b border-slate-100/50 pb-2 last:border-0 last:pb-0">
                        <span className="text-slate-400 font-medium">{spec.label}</span>
                        <span className="text-slate-800 font-bold text-right">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Detailed Highlights */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
                    Detailed Services
                  </span>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary leading-tight">
                    {tabContent[activeTab].title}
                  </h2>
                  <h3 className="font-sans font-bold text-slate-700 text-sm sm:text-base leading-relaxed">
                    {tabContent[activeTab].tagline}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-light">
                    {tabContent[activeTab].desc}
                  </p>
                </div>

                {/* Highlights List */}
                <div className="space-y-6">
                  {tabContent[activeTab].highlights.map((highlight, hIdx) => (
                    <div
                      key={hIdx}
                      className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-sm space-y-2 hover:shadow-md transition-shadow"
                    >
                      <div className="flex gap-2.5 items-center">
                        <CheckCircle2 className="h-5 w-5 text-brand-accent shrink-0" />
                        <h4 className="font-display font-extrabold text-sm sm:text-base text-brand-primary">
                          {highlight.title}
                        </h4>
                      </div>
                      <p className="text-slate-505 text-xs sm:text-sm leading-relaxed font-light pl-7">
                        {highlight.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Action CTA */}
                <div className="pt-4 flex flex-wrap gap-4 border-t border-slate-200/60">
                  <Link
                    href="/contact?appointment=true"
                    className="inline-flex items-center gap-1.5 px-6 py-3.5 bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm font-semibold"
                  >
                    Consult Our Team
                    <ArrowRight className="h-4.5 w-4.5" />
                  </Link>
                  <a
                    href="tel:+919876543210"
                    className="px-6 py-3.5 border border-slate-350 text-slate-700 hover:bg-slate-100 text-xs font-bold uppercase tracking-wider rounded-lg bg-white font-semibold"
                  >
                    Call Services Desk
                  </a>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 3. ADDITIONAL SERVICES CONTENT / ECOSYSTEM MATRIX */}
      <section className="py-20 bg-white border-b border-slate-200/50">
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
                Our Services Value Loop
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary leading-tight">
                A Comprehensive Real Estate Service Cycle
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base font-light font-light">
                Saubhagya Reality manages every stage of property ownership. Our building division designs and casts premium monolithic structures. Once you choose a layout, our financing desk coordinates mortgage files and pre-approvals directly with nationalized institutions.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base font-light font-light">
                For property investors, our rental and corporate leasing matching team coordinates leases with global brands establishing their corporate offices in Nashik. Finally, our legal consultants supervise RERA-compliant conveyances and long-term estate operations, completing the lifecycle.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  "Complete RERA escrow account integrity",
                  "Direct banking loan desk assistance",
                  "Verified corporate tenant placement loop",
                  "Long-term post-handover facility upkeep"
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start text-slate-700 text-sm font-semibold">
                    <CheckCircle2 className="h-5 w-5 text-brand-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Visual grid column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden h-[180px] border border-slate-100 shadow-sm bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/lobby_grand.png"
                    alt="Saubhagya casting quality"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 bg-slate-900 border border-brand-accent/20 rounded-2xl shadow-md text-white text-center">
                  <Award className="h-8 w-8 text-brand-accent mx-auto mb-2" />
                  <span className="font-display font-extrabold text-xl block text-brand-accent">MahaRERA</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-1 block">Litigation-free titles</span>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="p-6 bg-[#faf8f5] border border-slate-200 rounded-2xl shadow-sm text-center">
                  <Landmark className="h-8 w-8 text-slate-500 mx-auto mb-2" />
                  <span className="font-display font-extrabold text-xl block text-brand-primary">Pre-Approved</span>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest mt-1 block">SBI / HDFC / ICICI</span>
                </div>
                <div className="relative rounded-2xl overflow-hidden h-[180px] border border-slate-100 shadow-sm bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/pool_sky.png"
                    alt="Saubhagya workspace"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION */}
      <section className="relative py-20 bg-brand-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#c5a880_1px,transparent_1px),linear-gradient(to_bottom,#c5a880_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8"
        >
          <div className="space-y-6">
            <Building2 className="h-12 w-12 text-brand-accent mx-auto" />
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              Ready to Explore Our Real Estate Facilities?
            </h2>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
              Connect with our corporate office today. We will assist you with project site visits, documentation checks, and pre-approved loan estimates.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/contact?appointment=true"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-accent text-brand-primary hover:bg-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg"
            >
              Book Advisory Appointment
            </Link>
            <Link
              href="/projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg border border-slate-700"
            >
              Explore Our Portfolio
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
