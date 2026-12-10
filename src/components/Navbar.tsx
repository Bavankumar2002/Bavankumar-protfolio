"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const navItems = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Education", href: "/#education" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const saved = window.localStorage.getItem("theme");
    const initial = saved === "dark" ? "dark" : "light";
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
    document.documentElement.style.colorScheme = initial;
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    window.localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-[#0f0f14]/95 backdrop-blur-xl border-b border-neutral-200 dark:border-neutral-800 py-3.5 shadow-sm shadow-black/5"
          : "bg-white/85 dark:bg-[#0f0f14]/85 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-800/70 py-4"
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
        {/* Left: Brand mark + brand name */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-bold tracking-tight text-[#0f0f12] dark:text-white"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full shadow-sm transition-transform group-hover:scale-105">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="h-7 w-7"
            >
              <circle cx="16" cy="16" r="16" fill="#7c5cff" />
              <path
                fill="#ffffff"
                fillRule="evenodd"
                clipRule="evenodd"
                d="M10.5 8H17.5C20.5 8 22.3 9.6 22.3 12C22.3 13.7 21.3 14.9 19.7 15.4C21.8 15.9 23 17.4 23 19.5C23 22.2 20.9 24 17.7 24H10.5V8ZM13.7 10.6V14.4H17.1C18.4 14.4 19.2 13.7 19.2 12.5C19.2 11.3 18.4 10.6 17.1 10.6H13.7ZM13.7 17V21.3H17.4C18.9 21.3 19.8 20.5 19.8 19.15C19.8 17.8 18.9 17 17.4 17H13.7Z"
              />
            </svg>
          </span>
          <span className="text-[15px] font-bold tracking-tight text-[#0f0f12] dark:text-white">
            {portfolioData.profile.shortName}
            <span className="text-[#7c5cff]">.dev</span>
          </span>
        </Link>

        {/* Center: Clean horizontal nav links */}
        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = item.href === "/projects" && pathname === "/projects";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors hover:text-[#7c5cff] dark:hover:text-[#9b82ff] ${
                  isActive
                    ? "text-[#7c5cff] dark:text-[#9b82ff]"
                    : "text-[#0f0f12] dark:text-neutral-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Theme Toggle + Outlined Contact Me button */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="inline-flex items-center justify-center rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#16161e] p-2 text-neutral-800 dark:text-neutral-200 transition-colors hover:border-[#7c5cff] hover:text-[#7c5cff] dark:hover:border-[#7c5cff] dark:hover:text-[#9b82ff]"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          <Link
            href="/#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-md border border-neutral-800 dark:border-neutral-600 bg-white dark:bg-[#16161e] px-4 py-2 text-xs font-semibold text-[#0f0f12] dark:text-white transition-all hover:bg-[#0f0f12] hover:text-white dark:hover:bg-[#7c5cff] dark:hover:border-[#7c5cff]"
          >
            Contact Me
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#16161e] p-2 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800"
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
          className="md:hidden border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-[#0f0f14]/95 backdrop-blur-xl px-6 py-4"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = item.href === "/projects" && pathname === "/projects";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2 text-sm font-medium hover:bg-[#7c5cff]/10 hover:text-[#7c5cff] ${
                    isActive
                      ? "bg-[#7c5cff]/10 text-[#7c5cff] dark:text-[#9b82ff]"
                      : "text-neutral-700 dark:text-neutral-200"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-md border border-neutral-800 dark:border-neutral-600 px-4 py-2 text-xs font-semibold text-[#0f0f12] dark:text-white"
            >
              Contact Me
            </Link>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
