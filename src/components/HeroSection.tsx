"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // 3D interactive tilt motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 18 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const bgTranslateX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const bgTranslateY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const fgTranslateX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const fgTranslateY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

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
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center bg-white dark:bg-[#0b0b0f] pt-28 pb-16 overflow-hidden transition-colors duration-300"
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
                className="text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight text-[#0f0f12] dark:text-white leading-[1.08]"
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
                  <text className="fill-[#0f0f12] dark:fill-neutral-200 text-[8.5px] font-semibold uppercase tracking-[0.19em]">
                    <textPath href="#heroBadgeCircle" startOffset="0%">
                      B.TECH CSE • 8.75 CGPA • PYTHON &amp; AI •
                    </textPath>
                  </text>
                </svg>
                <div className="absolute flex h-12 w-12 flex-col items-center justify-center rounded-full bg-[#0f0f12] dark:bg-[#7c5cff] text-white shadow-md">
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
              className="mt-4 max-w-lg text-justify text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300"
            >
              Hi! I&apos;m <strong className="font-semibold text-[#0f0f12] dark:text-white">{portfolioData.profile.name}</strong>, a Software Engineer{" "}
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
                className="inline-flex items-center gap-2.5 rounded-md bg-[#0f0f12] dark:bg-[#7c5cff] px-6 py-3 text-xs font-semibold text-white shadow-md shadow-black/15 transition-all hover:bg-[#7c5cff] dark:hover:bg-[#6a48f5]"
              >
                <Mail className="h-3.5 w-3.5" />
                Hire Me
              </a>

              <Link
                href="/projects"
                className="text-xs font-semibold text-[#0f0f12] dark:text-white underline underline-offset-4 decoration-2 decoration-[#0f0f12] dark:decoration-white transition-colors hover:text-[#7c5cff] hover:decoration-[#7c5cff]"
              >
                See Portfolio
              </Link>

              <div className="flex items-center gap-2">
                <a
                  href={portfolioData.profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#16161e] p-2 text-neutral-700 dark:text-neutral-200 transition-colors hover:border-[#7c5cff] hover:text-[#7c5cff]"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={portfolioData.profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#16161e] p-2 text-neutral-700 dark:text-neutral-200 transition-colors hover:border-[#7c5cff] hover:text-[#7c5cff]"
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
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#0f0f12] dark:text-white">
                  <span>Explore my</span>
                  <span className="inline-block h-[1.5px] w-10 bg-[#7c5cff] transition-all group-hover:w-14" />
                </div>
                <div className="text-sm font-bold text-[#0f0f12] dark:text-white group-hover:text-[#7c5cff] transition-colors">
                  Delivered Apps
                </div>
              </a>

              <div className="flex items-center gap-1.5 text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
                <MapPin className="h-3.5 w-3.5 text-[#7c5cff]" />
                <span>{portfolioData.profile.location}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: 3D Layered Editorial Composition (Reference-style) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            onMouseMove={handleHeroMouseMove}
            onMouseLeave={handleHeroMouseLeave}
            style={{ perspective: 1100 }}
            className="lg:col-span-6 relative flex items-center justify-center min-h-[420px] sm:min-h-[490px] select-none"
          >
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative flex items-center justify-center w-full max-w-[440px] h-[420px] sm:h-[490px]"
            >
              {/* Soft Purple Ambient Glow (deepest layer) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
                style={{ transform: "translateZ(-60px)" }}
              >
                <div className="h-72 w-72 rounded-full bg-[#7c5cff]/20 blur-3xl" />
              </div>

              {/* Giant Bold Purple "PY" Backdrop + Vertical Tagline */}
              <motion.div
                aria-hidden="true"
                style={{
                  x: bgTranslateX,
                  y: bgTranslateY,
                  transform: "translateZ(-30px)",
                }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="relative flex items-center justify-center">
                  <span className="font-black tracking-tighter text-[#7c5cff]/85 text-[13.5rem] sm:text-[16.5rem] lg:text-[18rem] leading-none">
                    BK
                  </span>
                  <span className="absolute left-[18%] sm:left-[20%] top-1/2 -translate-y-1/2 -rotate-90 origin-center font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.24em] text-white/90 whitespace-nowrap">
                    Python · AI · Full-Stack
                  </span>
                </div>
              </motion.div>

              {/* Sweeping Animated Squiggly Line */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 460 220"
                fill="none"
                style={{
                  x: fgTranslateX,
                  y: fgTranslateY,
                  transform: "translateZ(45px)",
                }}
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-auto z-30"
              >
                <motion.path
                  d="M 12 168 C 44 108, 72 192, 108 132 C 144 72, 168 176, 212 108 C 256 40, 286 154, 338 82 C 374 32, 412 104, 448 56"
                  className="stroke-[#0f0f12] dark:stroke-white/85"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ duration: 1.4, delay: 0.3, ease: "easeInOut" }}
                />
              </motion.svg>

              {/* 3D Floating Transparent Character Cutout */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ transform: "translateZ(25px)" }}
                className="relative z-20 flex items-end justify-center w-[280px] sm:w-[330px] lg:w-[350px]"
              >
                <Image
                  src="/hero-developer.png"
                  alt="3D illustration of Bavankumar Baskar, Software Engineer"
                  width={864}
                  height={1152}
                  priority
                  className="w-full h-auto object-contain drop-shadow-[0_26px_32px_rgba(15,15,18,0.24)]"
                />
              </motion.div>

              {/* Floating 3D Status Pill (top-right) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4,
                }}
                style={{
                  x: fgTranslateX,
                  y: fgTranslateY,
                  transform: "translateZ(65px)",
                }}
                className="absolute top-6 right-2 sm:right-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white/95 dark:bg-[#16161e]/95 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-semibold text-[#0f0f12] dark:text-white shadow-lg shadow-black/10 whitespace-nowrap"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                Open to Work
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.4 }}
          className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-neutral-200/80 dark:border-neutral-800 pt-8"
        >
          {portfolioData.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#14141b] p-4 transition-colors hover:border-[#7c5cff]/50"
            >
              <div className="font-mono text-2xl font-bold text-[#0f0f12] dark:text-white">{stat.value}</div>
              <div className="mt-1 text-xs font-semibold text-[#7c5cff] dark:text-[#9b82ff]">{stat.label}</div>
              <div className="mt-0.5 text-[11px] text-neutral-500 dark:text-neutral-400">{stat.detail}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
