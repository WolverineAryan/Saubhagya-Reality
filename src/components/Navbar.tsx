"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu when pathname changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Achievements", href: "/achievements" },
    { name: "Projects", href: "/projects" },
    { name: "Why Us", href: "/why-us" },
    { name: "Contact", href: "/contact" },
    { name: "FAQs", href: "/faqs" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white shadow-low py-4 border-b border-slate-200"
          : "backdrop-blur-low bg-brand-primary/35 border-b border-brand-accent/10 py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <div className="bg-white  border-brand-accent/20 px-3 py-1.5 rounded-xl flex items-center gap-2.5 transition-all duration-300 group-hover:border-brand-accent/40 group-hover:shadow-lg group-hover:shadow-brand-accent/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo1.png"
                alt="Swabhagya Reality Logo Icon"
                className="h-9 w-auto object-contain transition-all duration-300 group-hover:scale-103"
              />
              <div className="h-6 w-[1px] " />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo2.png"
                alt="Swabhagya Reality Logo Text"
                className="h-9 w-auto object-contain transition-all duration-300 group-hover:scale-103"
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 relative ${
                    isActive
                      ? scrolled
                        ? "text-brand-primary font-semibold"
                        : "text-white font-semibold"
                      : scrolled
                      ? "text-slate-600 hover:text-brand-primary hover:bg-slate-100"
                      : "text-slate-200 hover:text-white hover:bg-slate-900/50"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span
                      className={`absolute bottom-1.5 left-4 right-4 h-[2px] rounded-full bg-brand-accent`}
                    />
                  )}
                </Link>
              );
            })}
            <Link
              href="/contact?appointment=true"
              className={`ml-4 px-5 py-2.5 rounded-full font-medium text-xs uppercase tracking-wider transition-all duration-300 ${
                scrolled
                  ? "bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary shadow-sm"
                  : "bg-brand-accent text-brand-primary hover:bg-white hover:text-brand-primary shadow-lg shadow-black/10"
              }`}
            >
              Book Visit
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${
                scrolled
                  ? "text-slate-700 hover:bg-slate-150"
                  : "text-white hover:bg-slate-900/50"
              }`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden fixed inset-x-0 top-[73px] bg-white border-b border-slate-200 shadow-2xl transition-all duration-300 ease-in-out origin-top ${
          mobileMenuOpen
            ? "opacity-100 scale-y-100 h-auto py-6"
            : "opacity-0 scale-y-0 h-0 pointer-events-none overflow-hidden"
        }`}
      >
        <div className="px-4 space-y-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`block px-4 py-3 rounded-xl font-medium text-base transition-colors ${
                  isActive
                    ? "bg-slate-50 text-brand-primary font-semibold border-l-4 border-brand-accent pl-3"
                    : "text-slate-600 hover:bg-slate-50 hover:text-brand-primary"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-4 px-4">
            <Link
              href="/contact?appointment=true"
              className="block w-full py-3 px-4 rounded-xl bg-brand-primary text-white text-center font-semibold text-sm hover:bg-brand-accent transition-colors"
            >
              Book Site Visit
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
