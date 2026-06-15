"use client";

import React, { useState, useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight, MapPin, Landmark, ShieldCheck, CheckCircle2, ArrowRight, Download, CalendarCheck } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export interface Project {
  id: string;
  name: string;
  location: string;
  category: "Residential" | "Commercial" | "Ongoing" | "Upcoming";
  description: string;
  images: string[];
  price?: string;
  area?: string;
  status: string;
  amenities: string[];
  rera?: string;
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const [currentImgIdx, setCurrentImgIdx] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);

  // Reset image index when modal opens a new project
  useEffect(() => {
    if (project) {
      setCurrentImgIdx(0);
    }
  }, [project]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrevImage();
      if (e.key === "ArrowRight") handleNextImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, project, currentImgIdx]);

  if (!project) return null;

  const handleNextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImgIdx((prev) => (prev + 1) % project.images.length);
  };

  const handlePrevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImgIdx((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  const brochureImage = project.images.length > 0 ? project.images[0] : "/images/hero_estate_layout.png";
  const brochureName = `${project.name.replace(/\s+/g, "_")}_Brochure.png`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop Overlay (Solid, no backdrop-blur) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/90"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            ref={modalRef}
            className="relative w-full max-w-5xl bg-white rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh] border border-slate-200"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-900 border border-slate-700 text-white hover:bg-slate-800 transition-colors"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Column: Image Slideshow */}
            <div className="relative w-full md:w-1/2 h-[250px] sm:h-[320px] md:h-auto bg-slate-950 flex items-center justify-center group overflow-hidden">
              {project.images.length > 0 ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.images[currentImgIdx]}
                    alt={`${project.name} Slide ${currentImgIdx + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-8 text-center text-slate-400 space-y-4">
                  <ShieldCheck className="h-16 w-16 text-brand-accent animate-pulse" />
                  <span className="text-sm uppercase tracking-wider font-semibold">Teaser Release Active</span>
                </div>
              )}

              {/* Slider Arrows */}
              {project.images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-4 p-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 border border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Previous Image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-4 p-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 border border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Next Image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>

                  {/* Image Indicators */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 z-10">
                    {project.images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentImgIdx(idx);
                        }}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          idx === currentImgIdx ? "w-6 bg-brand-accent" : "w-2 bg-white/50"
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* Category Tag */}
              <span className="absolute top-4 left-4 bg-brand-accent text-brand-primary text-xs uppercase tracking-widest font-extrabold px-3 py-1.5 rounded shadow-sm">
                {project.category}
              </span>
            </div>

            {/* Right Column: Information Panel */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-slate-50">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-brand-primary">
                    {project.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-slate-500 mt-2 text-sm">
                    <MapPin className="h-4 w-4 text-brand-accent" />
                    <span>{project.location}</span>
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Key Spec Grid */}
                <div className="grid grid-cols-2 gap-4 border-t border-b border-slate-200 py-4">
                  {project.price && (
                    <div>
                      <span className="block text-xs uppercase text-slate-400 font-semibold tracking-wider">
                        Pricing From
                      </span>
                      <span className="font-display font-bold text-brand-primary text-lg">
                        {project.price}
                      </span>
                    </div>
                  )}
                  {project.area && (
                    <div>
                      <span className="block text-xs uppercase text-slate-400 font-semibold tracking-wider">
                        Carpet Area
                      </span>
                      <span className="font-display font-bold text-brand-primary text-lg">
                        {project.area}
                      </span>
                    </div>
                  )}
                  <div>
                    <span className="block text-xs uppercase text-slate-400 font-semibold tracking-wider">
                      Project Status
                    </span>
                    <span className="font-semibold text-emerald-600 text-sm">
                      {project.status}
                    </span>
                  </div>
                  {project.rera && (
                    <div>
                      <span className="block text-xs uppercase text-slate-400 font-semibold tracking-wider flex items-center gap-1">
                        <ShieldCheck className="h-3 w-3 text-brand-accent" /> RERA Reg.
                      </span>
                      <span className="font-mono text-slate-700 text-xs font-semibold">
                        {project.rera}
                      </span>
                    </div>
                  )}
                </div>

                {/* Amenities */}
                <div className="space-y-2">
                  <h4 className="text-xs uppercase text-slate-400 font-semibold tracking-wider">
                    Key Project Amenities
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {project.amenities.map((amenity) => (
                      <div key={amenity} className="flex items-center gap-2 text-slate-600 text-xs">
                        <CheckCircle2 className="h-4 w-4 text-brand-accent shrink-0" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-4 border-t border-slate-200 space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href={`/contact?enquiry=${encodeURIComponent(project.name)}`}
                    onClick={onClose}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-slate-900 text-white hover:bg-slate-800 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-center"
                  >
                    Direct Enquiry
                    <ArrowRight className="h-3.5 w-3.5 text-brand-accent" />
                  </Link>
                  <Link
                    href={`/contact?enquiry=${encodeURIComponent(project.name)}&appointment=true`}
                    onClick={onClose}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-accent text-brand-primary hover:bg-yellow-500 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-center shadow-sm"
                  >
                    <CalendarCheck className="h-3.5 w-3.5" />
                    Book Site Visit
                  </Link>
                </div>
                
                <a
                  href={brochureImage}
                  download={brochureName}
                  className="w-full inline-flex items-center justify-center gap-2 border border-slate-350 text-slate-600 hover:bg-slate-100 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-white shadow-sm"
                >
                  <Download className="h-4 w-4 text-brand-accent" />
                  Download Project Brochure
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
