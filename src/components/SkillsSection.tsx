"use client";

import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 border-t border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#0b0b0f] transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-[#7c5cff]">
            04 / Technical Arsenal
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0f0f12] dark:text-white">
            Full-Stack, AI &amp; Data Stack
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: groupIndex * 0.08 }}
              className={`rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#14141b] p-6 shadow-sm shadow-black/5 transition-colors hover:border-[#7c5cff]/45 ${
                groupIndex === 3 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-[#0f0f12] dark:text-white">{group.title}</h3>
                  <p className="font-mono text-xs text-[#7c5cff] dark:text-[#9b82ff]">{group.subtitle}</p>
                </div>
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#1a1a23] p-2 text-[#7c5cff]">
                  <Cpu className="h-4 w-4" />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: Math.min(skillIndex * 0.03, 0.3),
                    }}
                    whileHover={{ y: -2 }}
                    className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#1a1a23] px-3 py-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-200 transition-colors hover:border-[#7c5cff]/50 hover:bg-[#7c5cff]/10 hover:text-[#5b3ce8] dark:hover:text-[#b8a7ff]"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
