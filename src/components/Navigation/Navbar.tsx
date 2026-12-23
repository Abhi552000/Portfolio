"use client";

import React, { useState, useEffect } from "react";
import { FileText, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navLinks = [
    { name: "Experience", href: "#experience" },
    { name: "Architecture", href: "#architecture" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const sectionIds = ["hero", "experience", "architecture", "projects", "skills", "contact"];
      const scrollPosition = window.scrollY + 180;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const targetId = window.location.hash.replace("#", "");
      if (targetId === "hero") return;
      const elem = document.getElementById(targetId);
      if (elem) {
        setTimeout(() => {
          const navOffset = 80;
          const elementPosition = elem.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navOffset;
          window.scrollTo({
            top: Math.max(0, offsetPosition),
            behavior: "smooth",
          });
          setActiveSection(targetId);
          window.history.replaceState(null, "", window.location.pathname);
        }, 150);
      }
    }
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    (e.currentTarget as HTMLElement)?.blur();
    const targetId = href.replace("#", "");
    setMobileMenuOpen(false);
    document.body.style.overflow = "unset";

    if (targetId === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (typeof window !== "undefined" && window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      setActiveSection("hero");
      return;
    }

    const elem = document.getElementById(targetId);
    if (elem) {
      const navOffset = 80;
      const elementPosition = elem.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: "smooth",
      });
      if (typeof window !== "undefined" && window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      setActiveSection(targetId);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "bg-[#e7edf4]/92 backdrop-blur-md border-b border-slate-300/90"
          : "bg-[#dce5f0]/75 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <nav className="max-w-5xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#hero"
          onClick={(e) => scrollToSection(e, "#hero")}
          className="flex items-center gap-2.5 text-slate-900 shrink-0 group"
        >
          <span className="w-8 h-8 rounded-lg bg-[#1e3a5f] text-[#f4f7fb] flex items-center justify-center font-mono text-xs font-bold tracking-tight group-hover:bg-[#0f766e] transition-colors">
            AS
          </span>
          <span className="font-semibold text-sm tracking-tight text-slate-900">
            Abhishek Singh
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const id = link.href.substring(1);
            const isActive = activeSection === id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "text-[#0f766e] bg-[#f4f7fb] border border-slate-300/80 font-medium shadow-2xs"
                    : "text-slate-700 hover:text-slate-900 hover:bg-[#f4f7fb]/60"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Desktop Resume Button */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1e3a5f] hover:bg-[#162c49] text-[#f4f7fb] font-medium text-xs sm:text-sm transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg border border-slate-300 bg-[#f4f7fb] text-slate-700 hover:text-slate-900 transition-colors shrink-0"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden mx-4 mt-1 mb-3 p-4 rounded-xl bg-[#f4f7fb] border border-slate-300 shadow-lg flex flex-col gap-1 transition-all duration-200 origin-top ${
          mobileMenuOpen
            ? "opacity-100 scale-y-100 pointer-events-auto"
            : "opacity-0 scale-y-0 pointer-events-none h-0 p-0 m-0 border-0 overflow-hidden"
        }`}
      >
        {navLinks.map((link) => {
          const id = link.href.substring(1);
          const isActive = activeSection === id;
          return (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className={`px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-teal-50 text-[#0f766e] font-medium border border-teal-200"
                  : "text-slate-700 hover:bg-slate-200/60"
              }`}
            >
              {link.name}
            </a>
          );
        })}
        <div className="pt-2 mt-1 border-t border-slate-300">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenResume();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1e3a5f] text-[#f4f7fb] font-medium text-sm"
          >
            <FileText className="w-4 h-4" />
            <span>View / Download Resume</span>
          </button>
        </div>
      </div>
    </header>
  );
};
