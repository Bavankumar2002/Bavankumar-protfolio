"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, FolderGit2, Sparkles } from "lucide-react";
import { portfolioData, ProjectItem } from "@/data/portfolio";

const categories = ["All", "Full-Stack", "Data & BI", "AI / ML", "Automation"] as const;
type CategoryFilter = (typeof categories)[number];

export function ProjectsSection({
  isStandalonePage = false,
}: {
  isStandalonePage?: boolean;
}) {
  const [selected, setSelected] = useState<CategoryFilter>("All");

  const filteredProjects: ProjectItem[] =
    selected === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === selected);

  return (
    <section
      id="projects"
      className={`relative border-t border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/45 dark:bg-white/[0.02] transition-colors duration-300 ${
        isStandalonePage ? "pt-32 pb-24 sm:pt-36 sm:pb-32" : "py-24 sm:py-32"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        {isStandalonePage && (
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono font-medium text-neutral-600 dark:text-neutral-400 transition-colors hover:text-[#7c5cff] dark:hover:text-[#9b82ff]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>
          </div>
        )}

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <span className="font-mono text-xs uppercase tracking-widest text-[#7c5cff]">
              03 / Featured Projects
            </span>
            {isStandalonePage ? (
              <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0f0f12] dark:text-white">
                AI, Data &amp; Full-Stack Engineering
              </h1>
            ) : (
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0f0f12] dark:text-white">
                AI, Data &amp; Full-Stack Engineering
              </h2>
            )}
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  selected === cat
                    ? "bg-[#7c5cff] text-white shadow-sm shadow-[#7c5cff]/25"
                    : "border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#14141b] text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-[#0f0f12] dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#14141b] p-6 sm:p-7 shadow-sm shadow-black/5 transition-colors hover:border-[#7c5cff]/50"
              >
                <div
                  className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br from-[#7c5cff]/15 to-[#b8a7ff]/20 blur-3xl opacity-70 transition-opacity group-hover:opacity-100"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7c5cff]/20 bg-[#7c5cff]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#5b3ce8] dark:text-[#b8a7ff]">
                      <Sparkles className="h-3 w-3 text-[#7c5cff]" />
                      {project.category}
                    </span>
                    <FolderGit2 className="h-4 w-4 text-neutral-400 transition-colors group-hover:text-[#7c5cff]" />
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-[#0f0f12] dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-justify text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-justify text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
                    {project.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7c5cff]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#1a1a23] px-2.5 py-1 font-mono text-[11px] text-neutral-700 dark:text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {!isStandalonePage && (
          <div className="mt-10 flex justify-center sm:justify-end">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#14141b] px-5 py-2.5 text-xs font-semibold text-[#0f0f12] dark:text-white shadow-xs transition-all hover:border-[#7c5cff] hover:text-[#7c5cff] dark:hover:text-[#9b82ff]"
            >
              Open Projects Page
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
