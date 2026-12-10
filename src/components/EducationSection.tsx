"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section id="education" className="relative py-24 sm:py-32 border-t border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/40 dark:bg-[#0f0f14] overflow-hidden transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-[#7c5cff]">
            05 / Credentials
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0f0f12] dark:text-white">
            Education &amp; Certifications
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#14141b] p-6 sm:p-8 shadow-sm shadow-black/5"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-[#7c5cff]/20 bg-[#7c5cff]/10 p-2.5 text-[#7c5cff]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-[#0f0f12] dark:text-white">Education</h3>
            </div>

            <div className="mt-6 space-y-5">
              {portfolioData.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#1a1a23] p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#7c5cff] dark:text-[#9b82ff]">{edu.period}</span>
                    <span className="rounded-full border border-[#7c5cff]/25 bg-[#7c5cff]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#5b3ce8] dark:text-[#b8a7ff]">
                      {edu.score}
                    </span>
                  </div>
                  <h4 className="mt-2 text-base font-semibold text-[#0f0f12] dark:text-white">{edu.degree}</h4>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">{edu.institution}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#14141b] p-6 sm:p-8 shadow-sm shadow-black/5"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-[#7c5cff]/20 bg-[#7c5cff]/10 p-2.5 text-[#7c5cff]">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-[#0f0f12] dark:text-white">Certifications</h3>
            </div>

            <div className="mt-6 space-y-4">
              {portfolioData.certifications.map((cert, index) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#1a1a23] p-5 transition-colors hover:border-[#7c5cff]/45"
                >
                  <h4 className="text-base font-semibold text-[#0f0f12] dark:text-white">{cert.title}</h4>
                  <p className="mt-1 font-mono text-xs text-[#7c5cff] dark:text-[#9b82ff]">{cert.issuer}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
