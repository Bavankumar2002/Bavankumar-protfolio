"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section id="education" className="relative py-24 sm:py-32 border-t border-neutral-200/80 bg-neutral-50/40">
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
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0f0f12]">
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
            className="rounded-3xl border border-neutral-200/90 bg-white p-6 sm:p-8 shadow-sm shadow-black/5"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-[#7c5cff]/20 bg-[#7c5cff]/10 p-2.5 text-[#7c5cff]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-[#0f0f12]">Education</h3>
            </div>

            <div className="mt-6 space-y-5">
              {portfolioData.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#7c5cff]">{edu.period}</span>
                    <span className="rounded-full border border-[#7c5cff]/25 bg-[#7c5cff]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#5b3ce8]">
                      {edu.score}
                    </span>
                  </div>
                  <h4 className="mt-2 text-base font-semibold text-[#0f0f12]">{edu.degree}</h4>
                  <p className="mt-1 text-sm text-neutral-600">{edu.institution}</p>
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
            className="rounded-3xl border border-neutral-200/90 bg-white p-6 sm:p-8 shadow-sm shadow-black/5"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-[#7c5cff]/20 bg-[#7c5cff]/10 p-2.5 text-[#7c5cff]">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-[#0f0f12]">Certifications</h3>
            </div>

            <div className="mt-6 space-y-4">
              {portfolioData.certifications.map((cert, index) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 transition-colors hover:border-[#7c5cff]/45"
                >
                  <h4 className="text-base font-semibold text-[#0f0f12]">{cert.title}</h4>
                  <p className="mt-1 font-mono text-xs text-[#7c5cff]">{cert.issuer}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
