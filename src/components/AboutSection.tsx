"use client";

import { motion } from "framer-motion";
import { Code2, Database, MapPin, Sparkles, Terminal } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const pillarIcons = [Code2, Terminal, Sparkles, Database];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 border-t border-neutral-200/80 bg-neutral-50/40 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-[#7c5cff]">
            {portfolioData.about.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0f0f12]">
            {portfolioData.about.heading}
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 items-start">
          {/* Left: Bio & Quick Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 rounded-3xl border border-neutral-200/90 bg-white p-6 sm:p-8 shadow-sm shadow-black/5"
          >
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-neutral-600">
              {portfolioData.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-neutral-200/80 pt-6">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-3.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#7c5cff]">
                  Current Role
                </div>
                <div className="mt-1 text-sm font-semibold text-[#0f0f12]">
                  {portfolioData.experience.role}
                </div>
                <div className="text-xs text-neutral-500">
                  {portfolioData.experience.company}
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-3.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#7c5cff]">
                  Location
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#0f0f12]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7c5cff]" />
                  <span>{portfolioData.profile.location}</span>
                </div>
                <div className="text-xs text-neutral-500">
                  Available for On-site &amp; Remote
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Core Focus Pillars */}
          <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
            {portfolioData.about.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index % pillarIcons.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="rounded-3xl border border-neutral-200/90 bg-white p-5 sm:p-6 shadow-sm shadow-black/5 transition-colors hover:border-[#7c5cff]/50"
                >
                  <div className="inline-flex rounded-xl border border-[#7c5cff]/20 bg-[#7c5cff]/10 p-2.5 text-[#7c5cff]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#0f0f12]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600">
                    {pillar.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
