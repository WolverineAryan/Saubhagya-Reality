import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowRight, Download } from "lucide-react";

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Ecosystem Services", href: "/services" },
    { name: "Our Achievements", href: "/achievements" },
    { name: "Properties & Projects", href: "/projects" },
    { name: "Why Choose Us", href: "/why-us" },
    { name: "Contact & Enquiry", href: "/contact" },
    { name: "Frequently Asked Questions", href: "/faqs" },
  ];

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800">
      {/* Top CTA Bar */}
      <div className="border-b border-slate-800/80 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-2xl md:text-3xl text-white">
                Looking for your dream property in Nashik?
              </h3>
              <p className="text-slate-400 mt-2 text-sm md:text-base">
                Let our corporate consultants guide you to the perfect investment.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="/images/hero_estate_layout.png"
                download="Swabhagya_Corporate_Brochure.png"
                className="inline-flex items-center gap-2 px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs uppercase tracking-wider rounded-lg border border-slate-700 shadow-md"
              >
                <Download className="h-4 w-4 text-brand-accent" />
                Download Brochure
              </a>
              <Link
                href="/contact?appointment=true"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-accent text-brand-primary hover:bg-white font-semibold text-xs uppercase tracking-wider rounded-lg shadow-lg"
              >
                Book Site Visit
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Brief */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center group">
              <div className="bg-white border border-brand-accent/20 px-3 py-1.5 rounded-xl flex items-center gap-2.5 transition-all duration-300 group-hover:border-brand-accent/40 group-hover:shadow-lg group-hover:shadow-brand-accent/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logo1.png"
                  alt="Swabhagya Reality Logo Icon"
                  className="h-8 w-auto object-contain transition-all duration-300 group-hover:scale-103"
                />
                <div className="h-5 w-[1px] bg-slate-200" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logo2.png"
                  alt="Swabhagya Reality Logo Text"
                  className="h-8 w-auto object-contain transition-all duration-300 group-hover:scale-103"
                />
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Swabhagya Reality is Nashik&apos;s premier real estate developer. We build corporate infrastructures, residential landmarks, and commercial ecosystems engineered for generational growth.
            </p>
            <div className="pt-2">
              <a
                href="/images/hero_estate_layout.png"
                download="Swabhagya_Corporate_Brochure.png"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors border border-white/10"
              >
                <Download className="h-3.5 w-3.5 text-brand-accent" />
                Corporate Brochure (PDF)
              </a>
            </div>
            <div className="flex gap-4">
              {[
                { name: "facebook", icon: FacebookIcon },
                { name: "instagram", icon: InstagramIcon },
                { name: "linkedin", icon: LinkedinIcon },
                { name: "twitter", icon: TwitterIcon }
              ].map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={`https://${social.name}.com`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-slate-900 hover:bg-brand-accent hover:text-brand-primary flex items-center justify-center transition-colors text-slate-400 group"
                    aria-label={social.name}
                  >
                    <IconComponent className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-display font-bold text-lg text-brand-accent tracking-wider uppercase">
              Quick Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white text-sm flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Details */}
          <div className="space-y-6">
            <h4 className="font-display font-bold text-lg text-brand-accent tracking-wider uppercase">
              Corporate Office
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-400 text-sm items-start">
                <MapPin className="h-5 w-5 text-brand-accent shrink-0 mt-0.5" />
                <span>
                  Swabhagya Heights, 3rd Floor,
                  <br />
                  College Road, Near Yeola Petrol Pump,
                  <br />
                  Nashik, Maharashtra - 422005
                </span>
              </li>
              <li className="flex gap-3 text-slate-400 text-sm items-center">
                <Clock className="h-5 w-5 text-brand-accent shrink-0" />
                <span>Office Hours: 09:00 AM - 07:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h4 className="font-display font-bold text-lg text-brand-accent tracking-wider uppercase">
              Contact Channels
            </h4>
            <p className="text-slate-400 text-sm">
              Reach out directly to our sales and corporate support team.
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-400 text-sm items-center">
                <Phone className="h-5 w-5 text-brand-accent shrink-0" />
                <a href="tel:+912532587654" className="hover:text-white">
                  +91 (253) 258-7654
                </a>
              </li>
              <li className="flex gap-3 text-slate-400 text-sm items-center">
                <Phone className="h-5 w-5 text-brand-accent shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white">
                  +91 98765-43210
                </a>
              </li>
              <li className="flex gap-3 text-slate-400 text-sm items-center">
                <Mail className="h-5 w-5 text-brand-accent shrink-0" />
                <a href="mailto:info@swabhagyareality.com" className="hover:text-white">
                  info@swabhagyareality.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div className="border-t border-slate-900 bg-slate-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {currentYear} Swabhagya Reality. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">RERA Registration Details</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
