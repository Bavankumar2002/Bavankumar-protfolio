"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Mail, MapPin, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % portfolioData.profile.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center bg-white pt-28 pb-16 overflow-hidden"
    >
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-6xl px-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
          {/* Left Column: Editorial Headline, Circular Badge, Intro, CTAs */}
          <div className="lg:col-span-6">
            <div className="relative inline-block">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight text-[#0f0f12] leading-[1.08]"
              >
                <span className="block">Building.</span>
                <span className="mt-1 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-block h-5 w-5 rounded-full bg-[#7c5cff] shrink-0"
                  />
                  <span
                    aria-hidden="true"
                    className="inline-block h-[1.5px] w-7 bg-[#7c5cff]/70 shrink-0"
                  />
                  <span>Python &amp;</span>
                </span>
                <span className="block mt-1">Full-Stack</span>
              </motion.h1>

              {/* Circular rotating stamp badge (mirrors reference "5 Years" badge) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="hidden md:flex absolute -right-24 -top-2 h-24 w-24 items-center justify-center"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="h-full w-full animate-[spin_18s_linear_infinite]"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="heroBadgeCircle"
                      d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <text className="fill-[#0f0f12] text-[8.5px] font-semibold uppercase tracking-[0.19em]">
                    <textPath href="#heroBadgeCircle" startOffset="0%">
                      B.TECH CSE • 8.75 CGPA • PYTHON &amp; AI •
                    </textPath>
                  </text>
                </svg>
                <div className="absolute flex h-12 w-12 flex-col items-center justify-center rounded-full bg-[#0f0f12] text-white shadow-md">
                  <span className="text-xs font-bold leading-none">8.75</span>
                  <span className="text-[8px] tracking-wider text-neutral-300 mt-0.5">CGPA</span>
                </div>
              </motion.div>
            </div>

            {/* Rotating Role Subtitle */}
            <div className="mt-4 h-7 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={portfolioData.profile.roles[roleIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="font-mono text-sm font-semibold text-[#7c5cff]"
                >
                  {portfolioData.profile.roles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Short editorial intro with inline horizontal line */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="mt-4 max-w-lg text-[15px] leading-relaxed text-neutral-700"
            >
              Hi! I&apos;m <strong className="font-semibold text-[#0f0f12]">{portfolioData.profile.name}</strong>, a Software Engineer{" "}
              <span
                aria-hidden="true"
                className="inline-block align-middle mx-1 h-[1.5px] w-8 bg-neutral-400"
              />{" "}
              building scalable Python backends, AI/ML workflows, and Next.js &amp; React Native apps.
            </motion.p>

            {/* Primary & Secondary CTAs (Hire Me black pill/btn + See Portfolio underlined) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="mt-7 flex flex-wrap items-center gap-6"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-md bg-[#0f0f12] px-6 py-3 text-xs font-semibold text-white shadow-md shadow-black/15 transition-all hover:bg-[#7c5cff]"
              >
                <Mail className="h-3.5 w-3.5" />
                Hire Me
              </a>

              <a
                href="#projects"
                className="text-xs font-semibold text-[#0f0f12] underline underline-offset-4 decoration-2 decoration-[#0f0f12] transition-colors hover:text-[#7c5cff] hover:decoration-[#7c5cff]"
              >
                See Portfolio
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={portfolioData.profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-md border border-neutral-200 bg-white p-2 text-neutral-700 transition-colors hover:border-[#7c5cff] hover:text-[#7c5cff]"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={portfolioData.profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-md border border-neutral-200 bg-white p-2 text-neutral-700 transition-colors hover:border-[#7c5cff] hover:text-[#7c5cff]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            {/* Bottom-left anchor (mirrors "Meet my / recent Clients") */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="mt-12 flex items-end justify-between max-w-md"
            >
              <a href="#experience" className="group inline-block">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#0f0f12]">
                  <span>Explore my</span>
                  <span className="inline-block h-[1.5px] w-10 bg-[#7c5cff] transition-all group-hover:w-14" />
                </div>
                <div className="text-sm font-bold text-[#0f0f12] group-hover:text-[#7c5cff] transition-colors">
                  Delivered Apps
                </div>
              </a>

              <div className="flex items-center gap-1.5 text-[11px] font-mono text-neutral-500">
                <MapPin className="h-3.5 w-3.5 text-[#7c5cff]" />
                <span>{portfolioData.profile.location}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Clean Purple Typographic Frame ("PY") + Developer Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[430px]"
          >
            {/* Soft Purple Glow + Giant Bold "PY" Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="h-72 w-72 rounded-full bg-[#7c5cff]/12 blur-2xl" />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none select-none font-black tracking-tighter text-[#7c5cff]/25 text-[13rem] sm:text-[16rem] lg:text-[17.5rem] leading-none"
            >
              PY
            </div>

            {/* Sweeping subtle wave SVG behind the card */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 180"
              fill="none"
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-auto z-10 opacity-45"
            >
              <path
                d="M12 132 C 48 80, 74 162, 114 96 C 154 30, 178 144, 224 78 C 270 12, 294 128, 344 58 C 374 16, 396 64, 412 34"
                stroke="#7c5cff"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Foreground Monochrome Developer Showcase Card */}
            <div className="relative z-20 w-full max-w-[340px] rounded-2xl border border-neutral-800 bg-[#0f0f12] p-6 text-white shadow-2xl shadow-[#7c5cff]/15">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-[#7c5cff]" />
                  <span className="font-mono text-xs font-semibold text-neutral-200">
                    bavan_dev.py
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7c5cff]/20 px-2.5 py-0.5 text-[10px] font-medium text-[#b8a7ff]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7c5cff]" />
                  Open to Work
                </span>
              </div>

              <div className="mt-4 font-mono text-xs leading-relaxed text-neutral-300 space-y-1.5">
                <div>
                  <span className="text-[#7c5cff]">name</span> ={" "}
                  <span className="text-white">&quot;{portfolioData.profile.name}&quot;</span>
                </div>
                <div>
                  <span className="text-[#7c5cff]">role</span> ={" "}
                  <span className="text-emerald-300">&quot;Software Developer&quot;</span>
                </div>
                <div>
                  <span className="text-[#7c5cff]">stack</span> = [
                  <span className="text-amber-200">&quot;Python&quot;</span>,{" "}
                  <span className="text-amber-200">&quot;FastAPI&quot;</span>,{" "}
                  <span className="text-amber-200">&quot;Django&quot;</span>,{" "}
                  <span className="text-amber-200">&quot;Next.js&quot;</span>]
                </div>
                <div>
                  <span className="text-[#7c5cff]">ai_ml</span> = [
                  <span className="text-sky-300">&quot;RAG&quot;</span>,{" "}
                  <span className="text-sky-300">&quot;LangChain&quot;</span>,{" "}
                  <span className="text-sky-300">&quot;OpenCV&quot;</span>]
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-3.5">
                <div className="rounded-lg bg-white/5 px-3 py-2">
                  <div className="font-mono text-base font-bold text-white">3+</div>
                  <div className="text-[10px] text-neutral-400">Live Production Apps</div>
                </div>
                <div className="rounded-lg bg-white/5 px-3 py-2">
                  <div className="font-mono text-base font-bold text-[#b8a7ff]">4+</div>
                  <div className="text-[10px] text-neutral-400">Python &amp; AI Projects</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.4 }}
          className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-neutral-200/80 pt-8"
        >
          {portfolioData.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 transition-colors hover:border-[#7c5cff]/50"
            >
              <div className="font-mono text-2xl font-bold text-[#0f0f12]">{stat.value}</div>
              <div className="mt-1 text-xs font-semibold text-[#7c5cff]">{stat.label}</div>
              <div className="mt-0.5 text-[11px] text-neutral-500">{stat.detail}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
