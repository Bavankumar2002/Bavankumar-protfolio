"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (text: string, type: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 border-t border-neutral-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-gradient-to-br from-[#7c5cff]/10 via-white to-[#b8a7ff]/15 p-8 sm:p-12 shadow-sm shadow-black/5"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#7c5cff]">
              06 / Let&apos;s Connect
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0f0f12]">
              Ready to build something impactful?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              Available for Full-Stack Software Engineering, Python/Backend, Generative AI/ML,
              and Data &amp; BI Analyst roles. Reach out directly via email, phone, or LinkedIn.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              onClick={() => handleCopy(portfolioData.profile.email, "email")}
              className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-4 text-left shadow-xs transition-colors hover:border-[#7c5cff]/60"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-mono text-[#7c5cff]">
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email</span>
                </div>
                <div className="mt-1 truncate text-sm font-medium text-[#0f0f12]">
                  {portfolioData.profile.email}
                </div>
              </div>
              {copied === "email" ? (
                <Check className="h-4 w-4 shrink-0 text-[#7c5cff]" />
              ) : (
                <Copy className="h-4 w-4 shrink-0 text-neutral-400" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy(portfolioData.profile.phone, "phone")}
              className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-4 text-left shadow-xs transition-colors hover:border-[#7c5cff]/60"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-mono text-[#7c5cff]">
                  <Phone className="h-3.5 w-3.5" />
                  <span>Phone</span>
                </div>
                <div className="mt-1 truncate text-sm font-medium text-[#0f0f12]">
                  {portfolioData.profile.phone}
                </div>
              </div>
              {copied === "phone" ? (
                <Check className="h-4 w-4 shrink-0 text-[#7c5cff]" />
              ) : (
                <Copy className="h-4 w-4 shrink-0 text-neutral-400" />
              )}
            </button>

            <a
              href={portfolioData.profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs transition-colors hover:border-[#7c5cff]/60"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#7c5cff]">
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </div>
                <div className="mt-1 text-sm font-medium text-[#0f0f12]">Connect Profile</div>
              </div>
            </a>

            <a
              href={portfolioData.profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs transition-colors hover:border-[#7c5cff]/60"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#7c5cff]">
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </div>
                <div className="mt-1 text-sm font-medium text-[#0f0f12]">@Bavankumar2002</div>
              </div>
            </a>
          </div>
        </motion.div>

        <footer className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© 2026 {portfolioData.profile.name}. Built with Next.js &amp; Framer Motion.</p>
          <p className="font-mono">{portfolioData.profile.location}</p>
        </footer>
      </div>
    </section>
  );
}
