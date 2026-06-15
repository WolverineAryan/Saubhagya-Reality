"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare, Phone, Mail, FileQuestion, Download } from "lucide-react";
import { FAQS } from "@/data/mockData";
import Link from "next/link";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    if (openIndex === idx) {
      setOpenIndex(null);
    } else {
      setOpenIndex(idx);
    }
  };

  return (
    <div className="w-full flex flex-col min-h-screen bg-white text-slate-900">
      {/* 1. HERO SECTION (Clean image, left-aligned, simple text with drop shadows) */}
      <section className="relative w-full h-[calc(100vh+4px)] bg-slate-900 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-95">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800"
            alt="Corporate meeting room"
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
                Information Desk
              </span>
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight leading-none drop-shadow-[0_2px_5px_rgba(0,0,0,0.95)]">
              Frequently Asked Questions
            </h1>
            <p className="text-slate-100 text-base sm:text-lg max-w-xl font-medium leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
              Legal titles, booking procedures, and structural specs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. ACCORDION LIST */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="pt-16 pb-8 bg-[#faf8f5]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "border-brand-accent bg-slate-50/50 shadow-md"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  {/* Trigger Header */}
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none gap-4"
                  >
                    <div className="flex gap-3.5 items-start">
                      <FileQuestion className={`h-5 w-5 shrink-0 mt-0.5 transition-colors ${
                        isOpen ? "text-brand-accent" : "text-slate-400"
                      }`} />
                      <span className="font-display font-bold text-sm sm:text-base text-brand-primary">
                        {faq.question}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-brand-accent shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {/* Collapsible Answer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-6 pb-6 pl-14 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 pt-4 bg-white">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* 2b. HOME LOAN & TAX BENEFIT REBATES GUIDE */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="pt-8 pb-16 bg-[#faf8f5] border-t border-slate-200/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Financial Guides
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-primary">
              Home Loan Interest Tax Benefit Guide
            </h2>
            <p className="text-slate-500 text-sm font-light">
              Under Indian Income Tax rules, home buyers enjoy significant tax exemptions. Review the core benefits and required documentation check-list below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Benefits Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <h4 className="font-display font-bold text-base text-brand-primary">Section 24(b): Interest Exemptions</h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Deduct up to <strong>₹2 Lakhs</strong> per financial year on home loan interest payments for self-occupied residential property.
                </p>
              </div>
              
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <h4 className="font-display font-bold text-base text-brand-primary">Section 80C: Principal Exemptions</h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Claim principal loan repayments, stamp duty, and registration charges up to <strong>₹1.5 Lakhs</strong> per year.
                </p>
              </div>
            </div>

            {/* Right: Documentation checklist */}
            <div className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-md space-y-4">
              <h4 className="font-display font-bold text-base text-brand-primary border-b border-slate-100 pb-3">
                Documentation Checklist
              </h4>
              <ul className="space-y-3 text-slate-600 text-xs sm:text-sm">
                {[
                  "No-Objection Certificate (NOC) from developer",
                  "MahaRERA allocation letter & registered sale agreement",
                  "Title search report & structural stability certificate",
                  "Bank loan interest/principal certificate for the financial year",
                  "Possession letter & Occupancy Certificate copy"
                ].map((doc, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent shrink-0 mt-2" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 3. STILL HAVE QUESTIONS CTA */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="py-16 bg-slate-50 border-t border-slate-200"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-2">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-brand-primary">
              Still Have Questions?
            </h3>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              If your question isn&apos;t covered here, get in touch with our relationship managers for direct assistance.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm font-semibold"
            >
              <MessageSquare className="h-4 w-4 text-brand-accent" />
              Write To Advisors
            </Link>
            <a
              href="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=1200"
              download="Swabhagya_FAQ_Dossier.png"
              className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-bold uppercase tracking-wider rounded-lg bg-white shadow-sm font-semibold"
            >
              <Download className="h-4 w-4 text-brand-accent" />
              Download FAQ Brochure
            </a>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
