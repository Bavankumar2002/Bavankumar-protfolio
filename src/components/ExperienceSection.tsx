"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, ExternalLink, Layers, Smartphone, Globe } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32 border-t border-neutral-200/80 bg-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-[#7c5cff]">
            01 / Experience &amp; Live Deliverables
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0f0f12]">
            Building Production Systems
          </h2>
        </motion.div>

        {/* Scroll-animated timeline */}
        <div className="relative mt-14 pl-8 sm:pl-12">
          <div className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[2px] bg-neutral-200 rounded-full" />
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#7c5cff] via-[#9b82ff] to-[#0f0f12]"
          />

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl border border-neutral-200/90 bg-white p-6 sm:p-8 shadow-sm shadow-black/5"
          >
            <div className="absolute -left-[34px] sm:-left-[46px] top-8 flex h-6 w-6 items-center justify-center rounded-full border border-[#7c5cff] bg-white text-[#7c5cff] shadow-sm">
              <Briefcase className="h-3 w-3" />
            </div>

            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#0f0f12]">
                  {portfolioData.experience.role}
                </h3>
                <p className="mt-1 text-base font-medium text-[#7c5cff]">
                  {portfolioData.experience.company}
                </p>
              </div>
              <span className="rounded-full border border-[#7c5cff]/25 bg-[#7c5cff]/10 px-3.5 py-1 font-mono text-xs font-medium text-[#5b3ce8]">
                {portfolioData.experience.period}
              </span>
            </div>

            <ul className="mt-6 space-y-3 text-sm sm:text-base text-neutral-600">
              {portfolioData.experience.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7c5cff]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Live Delivered Apps */}
            <div className="mt-10">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-500">
                <Layers className="h-3.5 w-3.5 text-[#7c5cff]" />
                <span>Key Delivered Applications</span>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {portfolioData.experience.deliveredApps.map((app, index) => (
                  <motion.div
                    key={app.name}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="group flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 transition-colors hover:border-[#7c5cff]/50 hover:bg-white"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#7c5cff]">
                          {app.type === "Mobile Application" ? (
                            <Smartphone className="h-3.5 w-3.5" />
                          ) : (
                            <Globe className="h-3.5 w-3.5" />
                          )}
                          {app.type}
                        </span>
                        {app.url && (
                          <a
                            href={app.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-neutral-500 transition-colors group-hover:text-[#7c5cff]"
                          >
                            Live
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>

                      <h4 className="mt-2.5 text-base font-semibold text-[#0f0f12]">
                        {app.name}
                      </h4>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600">
                        {app.description}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {app.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-neutral-200 bg-white px-2 py-0.5 font-mono text-[11px] text-neutral-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
