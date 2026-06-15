"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Phone, Mail, MapPin, Clock, Calendar, CheckCircle, ArrowRight, ShieldCheck, Download, Globe, Building2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function ContactFormContent() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    project: "",
    message: "",
    bookAppointment: false,
    appointmentDate: "",
    appointmentTime: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Extract query params for pre-filling
  useEffect(() => {
    const enquiryProject = searchParams.get("enquiry");
    const scheduleAppointment = searchParams.get("appointment");

    setFormData((prev) => ({
      ...prev,
      project: enquiryProject || prev.project,
      bookAppointment: scheduleAppointment === "true" ? true : prev.bookAppointment,
    }));
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, bookAppointment: e.target.checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Simple validation
    if (!formData.name || !formData.email || !formData.phone) {
      setErrorMsg("Please fill in all required contact details.");
      return;
    }

    if (formData.bookAppointment && (!formData.appointmentDate || !formData.appointmentTime)) {
      setErrorMsg("Please select a date and time slot for your appointment.");
      return;
    }

    // Success state
    setIsSubmitted(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
      {/* Left Column: Direct Info & Map */}
      <div className="lg:col-span-5 space-y-8">
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
            Corporate Desk
          </span>
          <h2 className="font-display font-extrabold text-3xl text-brand-primary">
            Connect With Our Advisors
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Our corporate office is located in the premium commercial center of College Road. Reach out to schedule land inspections, document checks, or review pricing calculations.
          </p>
        </div>

        {/* Compact 2x2 Contact details grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex gap-3 items-start p-4 bg-slate-50 border border-slate-100 rounded-xl">
            <div className="p-2 bg-white text-brand-accent rounded-lg border border-slate-100 shrink-0">
              <Phone className="h-4 w-4" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-brand-primary">Sales & NRIs</h4>
              <p className="text-slate-500 text-xs mt-1 leading-normal">
                +91 98765-43210<br />
                nri@Saubhagyareality.com
              </p>
            </div>
          </div>

          <div className="flex gap-3 items-start p-4 bg-slate-50 border border-slate-100 rounded-xl">
            <div className="p-2 bg-white text-brand-accent rounded-lg border border-slate-100 shrink-0">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-brand-primary">CRM & Support</h4>
              <p className="text-slate-500 text-xs mt-1 leading-normal">
                +91 98765-43211<br />
                crm@Saubhagyareality.com
              </p>
            </div>
          </div>

          <div className="flex gap-3 items-start p-4 bg-slate-50 border border-slate-100 rounded-xl">
            <div className="p-2 bg-white text-brand-accent rounded-lg border border-slate-100 shrink-0">
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-brand-primary">Corporate HQ</h4>
              <p className="text-slate-500 text-xs mt-1 leading-normal">
                Saubhagya Heights, 3rd Floor, College Road, Nashik - 422005
              </p>
            </div>
          </div>

          <div className="flex gap-3 items-start p-4 bg-slate-50 border border-slate-100 rounded-xl">
            <div className="p-2 bg-white text-brand-accent rounded-lg border border-slate-100 shrink-0">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-brand-primary">Office Timings</h4>
              <p className="text-slate-500 text-xs mt-1 leading-normal">
                Mon - Sat: 9am - 7pm<br />
                Sun: Closed (By Appt.)
              </p>
            </div>
          </div>
        </div>

        {/* Compact Brochure Download CTA Card */}
        <div className="p-4 bg-white border border-slate-200 rounded-xl flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="font-display font-bold text-xs text-brand-primary uppercase tracking-wider">
              Project Brochure Kit
            </h4>
            <p className="text-slate-500 text-[10px] sm:text-xs leading-tight max-w-[200px]">
              Access blueprints, floor layouts, and pricing charts.
            </p>
          </div>
          <a
            href="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1200"
            download="Saubhagya_Corporate_Kit.png"
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-sm transition-colors duration-200"
          >
            <Download className="h-3.5 w-3.5 text-brand-accent" />
            Download Kit
          </a>
        </div>
      </div>

      {/* Right Column: Dynamic Form */}
      <div className="lg:col-span-7 bg-white rounded-2xl shadow-xl border border-slate-100 p-6 sm:p-10">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.form
              key="contact-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <h3 className="font-display font-bold text-xl sm:text-2xl text-brand-primary border-b border-slate-100 pb-4">
                Corporate Enquiry Form
              </h3>

              {errorMsg && (
                <div className="p-4 rounded-lg bg-red-50 text-red-700 text-xs sm:text-sm font-semibold">
                  {errorMsg}
                </div>
              )}

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-xs uppercase text-slate-400 font-bold tracking-wider">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-accent text-sm"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-xs uppercase text-slate-400 font-bold tracking-wider">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-accent text-sm"
                    placeholder="Enter email address"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-xs uppercase text-slate-400 font-bold tracking-wider">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-accent text-sm"
                    placeholder="e.g. +91 98765-43210"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="project" className="block text-xs uppercase text-slate-400 font-bold tracking-wider">
                    Property of Interest
                  </label>
                  <select
                    id="project"
                    name="project"
                    value={formData.project}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-accent text-sm bg-white"
                  >
                    <option value="">-- Select Project --</option>
                    <option value="Saubhagya Royal">Saubhagya Royal (Residential)</option>
                    <option value="Saubhagya Signature">Saubhagya Signature (Commercial)</option>
                    <option value="Saubhagya Imperial">Saubhagya Imperial (Residential)</option>
                    <option value="Saubhagya Corporate Hub">Saubhagya Corporate Hub (Commercial)</option>
                    <option value="Saubhagya Elite">Saubhagya Elite (Residential)</option>
                    <option value="Saubhagya Aurum">Saubhagya Aurum (Upcoming Residential)</option>
                    <option value="Saubhagya Prestige">Saubhagya Prestige (Upcoming Commercial)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block text-xs uppercase text-slate-400 font-bold tracking-wider">
                  Enquiry Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-accent text-sm"
                  placeholder="Tell us what you are looking for..."
                />
              </div>

              {/* Appointment Scheduler Toggle */}
              <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl space-y-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.bookAppointment}
                    onChange={handleCheckboxChange}
                    className="h-4.5 w-4.5 accent-brand-primary cursor-pointer"
                  />
                  <span className="font-display font-bold text-sm text-brand-primary">
                    Schedule a Site Visit Appointment
                  </span>
                </label>

                {formData.bookAppointment && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200"
                  >
                    <div className="space-y-2">
                      <label htmlFor="appointmentDate" className="block text-[10px] uppercase text-slate-400 font-bold tracking-wider">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        id="appointmentDate"
                        name="appointmentDate"
                        value={formData.appointmentDate}
                        onChange={handleChange}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-accent text-sm bg-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="appointmentTime" className="block text-[10px] uppercase text-slate-400 font-bold tracking-wider">
                        Time Slot
                      </label>
                      <select
                        id="appointmentTime"
                        name="appointmentTime"
                        value={formData.appointmentTime}
                        onChange={handleChange}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-accent text-sm bg-white"
                      >
                        <option value="">-- Select Slot --</option>
                        <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
                        <option value="12:00 PM - 02:00 PM">12:00 PM - 02:00 PM</option>
                        <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM</option>
                        <option value="04:00 PM - 06:00 PM">04:00 PM - 06:00 PM</option>
                      </select>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary rounded-lg text-sm font-bold uppercase tracking-wider shadow-md flex items-center justify-center gap-2"
              >
                Submit Corporate Request
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
            </motion.form>
          ) : (
            /* Success confirmation */
            <motion.div
              key="success-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 space-y-6 flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle className="h-10 w-10" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-2xl text-brand-primary">
                  Enquiry Submitted Successfully
                </h3>
                <p className="text-slate-500 text-sm max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Your corporate advisor will review the details and reach out to you at <strong>{formData.phone}</strong> in approximately 2 hours.
                </p>
              </div>

              {formData.bookAppointment && (
                <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-xl max-w-sm text-left flex gap-3.5 items-start">
                  <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-xs uppercase tracking-wider text-emerald-800">
                      Site Visit Scheduled
                    </h5>
                    <p className="text-emerald-700 text-xs mt-1">
                      Date: <strong>{formData.appointmentDate}</strong><br />
                      Time Slot: <strong>{formData.appointmentTime}</strong><br />
                      We will arrange a private transport pick-up for your inspection.
                    </p>
                  </div>
                </div>
              )}

              <button
                onClick={() => setIsSubmitted(false)}
                className="px-6 py-2.5 border border-slate-200 text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-50"
              >
                Submit New Enquiry
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const MAP_HTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <style>
    html, body, #map {
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      background: #090d16;
    }
    .leaflet-popup-content-wrapper {
      background: #090d16;
      color: #f8fafc;
      border: 1px solid #c5a880;
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      border-radius: 12px;
      padding: 4px;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5);
    }
    .leaflet-popup-tip {
      background: #090d16;
      border: 1px solid #c5a880;
    }
    .popup-title {
      font-weight: 800;
      color: #c5a880;
      font-size: 12px;
      margin-bottom: 3px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .popup-desc {
      font-size: 11px;
      color: #94a3b8;
      line-height: 1.4;
    }
    .leaflet-bar {
      border: 1px solid #1e293b !important;
      box-shadow: none !important;
      border-radius: 8px !important;
      overflow: hidden;
    }
    .leaflet-bar a {
      background-color: #0f172a !important;
      color: #94a3b8 !important;
      border-bottom: 1px solid #1e293b !important;
      transition: all 0.2s;
    }
    .leaflet-bar a:hover {
      background-color: #1e293b !important;
      color: #c5a880 !important;
    }
  </style>
</head>
<body>
  <div id="map"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    var map = L.map('map', {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView([19.988, 73.76], 12);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(map);

    var locations = [
      {
        id: 0,
        name: "Saubhagya Corporate HQ",
        coords: [20.0076, 73.7638],
        desc: "Saubhagya Heights, College Road, Nashik"
      },
      {
        id: 1,
        name: "Saubhagya Royal Experience Suite",
        coords: [20.0150, 73.7500],
        desc: "College Road Extension, Near Symbiosis School"
      },
      {
        id: 2,
        name: "Saubhagya Signature Corporate Gallery",
        coords: [19.9535, 73.7640],
        desc: "Pathardi Phata Junction, Mumbai-Agra Highway"
      }
    ];

    var goldIcon = L.icon({
      iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });

    var markersMap = {};

    locations.forEach(function(loc) {
      var popupContent = '<div class="popup-title">' + loc.name + '</div>' +
                         '<div class="popup-desc">' + loc.desc + '</div>';
      var marker = L.marker(loc.coords, {icon: goldIcon})
        .addTo(map)
        .bindPopup(popupContent);
      markersMap[loc.id] = marker;
    });

    var group = new L.featureGroup(Object.values(markersMap));
    map.fitBounds(group.getBounds().pad(0.15));

    window.addEventListener('message', function(event) {
      if (event.data && event.data.type === 'PAN_TO') {
        var id = event.data.id;
        var loc = locations.find(function(l) { return l.id === id; });
        if (loc) {
          map.setView(loc.coords, 14, { animate: true });
          if (markersMap[id]) {
            markersMap[id].openPopup();
          }
        }
      } else if (event.data && event.data.type === 'FIT_ALL') {
        map.fitBounds(group.getBounds().pad(0.15));
      }
    });
  </script>
</body>
</html>
`;

export default function ContactPage() {
  const [activeLocIdx, setActiveLocIdx] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const locations = [
    {
      id: 0,
      title: "Saubhagya Corporate HQ",
      tag: "HQ & Corporate Desk",
      address: "Saubhagya Heights, College Road, Nashik, MH - 422005",
      query: "Saubhagya Heights, College Road, Nashik",
      coords: [20.0076, 73.7638],
      access: "College Road Hub",
      parking: "Free Valet"
    },
    {
      id: 1,
      title: "Royal Experience Suite",
      tag: "Residential Lounge",
      address: "College Road Extension, Near Symbiosis School, Nashik, MH",
      query: "Symbiosis School, College Road Extension, Nashik",
      coords: [20.0150, 73.7500],
      access: "Extension Bypass",
      parking: "Free Valet"
    },
    {
      id: 2,
      title: "Signature Corporate Gallery",
      tag: "Commercial Space",
      address: "Pathardi Phata Junction, Mumbai-Agra Highway, Nashik, MH",
      query: "Pathardi Phata Junction, Mumbai-Agra Highway, Nashik",
      coords: [19.9535, 73.7640],
      access: "Agra Highway NH3",
      parking: "Free Valet"
    }
  ];

  useEffect(() => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage({
        type: 'PAN_TO',
        id: activeLocIdx
      }, '*');
    }
  }, [activeLocIdx]);

  return (
    <div className="w-full flex flex-col min-h-screen bg-white text-slate-900 font-body">
      {/* 1. HERO SECTION (Clean image, left-aligned, simple text with drop shadows) */}
      <section className="relative w-full h-[calc(100vh+4px)] bg-slate-900 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-95">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=1200"
            alt="Saubhagya main building facade"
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
                Corporate Support
              </span>
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight leading-none drop-shadow-[0_2px_5px_rgba(0,0,0,0.95)]">
              Contact & Enquire
            </h1>
            <p className="text-slate-100 text-base sm:text-lg max-w-xl font-medium leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
              Schedule a layout inspection or request brochure packages.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. FORM & INFO SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="py-12 bg-slate-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={
            <div className="w-full py-16 flex items-center justify-center">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-brand-accent" />
            </div>
          }>
            <ContactFormContent />
          </Suspense>
        </div>
      </motion.section>

      {/* 3. WIDE LANDSCAPE MAP SECTION */}
      <section className="py-12 bg-white border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Transit & Directions
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-primary">
              Real-Time Location Map
            </h2>
            <p className="text-slate-500 text-sm font-light">
              Interactive navigation covering all experience centers. Use the tabs below to focus the map and show directions.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-[500px] rounded-3xl overflow-hidden relative border border-slate-200 shadow-2xl bg-slate-900 group"
          >
            {/* Multi-marker Leaflet map iframe */}
            <iframe
              ref={iframeRef}
              srcDoc={MAP_HTML}
              className="w-full h-full border-0"
              allowFullScreen
              title="Saubhagya Real-Time Location Map"
            />

            {/* Left Info Overlay Card */}
            <div className="absolute bottom-6 left-6 right-6 md:right-auto md:max-w-md bg-slate-950/90 border border-slate-800 text-white p-6 rounded-2xl shadow-xl backdrop-blur-md space-y-4 z-20">
              {/* Location tabs inside translucent card */}
              <div className="flex gap-2 p-1 bg-slate-900/80 border border-slate-800 rounded-lg">
                {locations.map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() => setActiveLocIdx(loc.id)}
                    className={`flex-1 py-1.5 px-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all duration-200 ${
                      activeLocIdx === loc.id
                        ? "bg-brand-accent text-brand-primary"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {loc.title.replace("Saubhagya ", "")}
                  </button>
                ))}
              </div>

              {(() => {
                const activeLoc = locations[activeLocIdx];
                return (
                  <div className="space-y-4">
                    <div>
                      <span className="text-[9px] font-mono font-bold text-brand-accent uppercase tracking-widest block">
                        {activeLoc.tag}
                      </span>
                      <h4 className="font-display font-extrabold text-sm sm:text-base text-white mt-0.5">
                        {activeLoc.title}
                      </h4>
                      <p className="text-slate-400 text-xs mt-1.5 font-light leading-relaxed">
                        {activeLoc.address}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-[10px] border-t border-slate-800/80 pt-3.5">
                      <div>
                        <span className="text-slate-500 uppercase font-bold tracking-wider block">Access Point</span>
                        <span className="text-brand-accent font-semibold block mt-0.5">{activeLoc.access}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 uppercase font-bold tracking-wider block">Parking</span>
                        <span className="text-emerald-500 font-semibold block mt-0.5">{activeLoc.parking}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeLoc.query)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-brand-accent text-brand-primary hover:bg-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors"
                      >
                        <Globe className="h-3.5 w-3.5" /> Navigate
                      </a>
                      <button
                        onClick={() => {
                          if (iframeRef.current && iframeRef.current.contentWindow) {
                            iframeRef.current.contentWindow.postMessage({ type: 'FIT_ALL' }, '*');
                          }
                        }}
                        className="px-4 py-2.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors"
                        title="Fit all markers in view"
                      >
                        Show All
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
