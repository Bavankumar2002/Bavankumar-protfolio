"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const navItems = [
  { label: "Home", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-neutral-200 py-3.5 shadow-sm shadow-black/5"
          : "bg-white/85 backdrop-blur-md border-b border-neutral-100 py-4"
      }`}
    >
      {/* Subtle decorative purple circle peeking from top-left without overlapping nav text */}
      {!scrolled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 left-[16%] h-24 w-24 rounded-full bg-[#7c5cff]/20"
        />
      )}

      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6">
        {/* Left: Purple crescent mark + brand name */}
        <a
          href="#about"
          className="group flex items-center gap-2.5 text-sm font-bold tracking-tight text-[#0f0f12]"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#7c5cff] text-white shadow-sm transition-transform group-hover:scale-105">
            <span className="absolute right-0.5 h-4 w-4 rounded-full bg-white/95" />
            <span className="relative z-10 -ml-1.5 font-mono text-[10px] font-extrabold text-white">
              B
            </span>
          </span>
          <span className="text-[15px] font-bold tracking-tight text-[#0f0f12]">
            {portfolioData.profile.shortName}
            <span className="text-[#7c5cff]">.dev</span>
          </span>
        </a>

        {/* Center: Clean horizontal nav links */}
        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#0f0f12] transition-colors hover:text-[#7c5cff]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Outlined Contact Me button */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-md border border-neutral-800 bg-white px-4 py-2 text-xs font-semibold text-[#0f0f12] transition-all hover:bg-[#0f0f12] hover:text-white"
          >
            Contact Me
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-md border border-neutral-300 bg-white p-2 text-neutral-800 hover:bg-neutral-100"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden border-b border-neutral-200 bg-white/95 backdrop-blur-xl px-6 py-4"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-[#7c5cff]/10 hover:text-[#7c5cff]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-md border border-neutral-800 px-4 py-2 text-xs font-semibold text-[#0f0f12]"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
