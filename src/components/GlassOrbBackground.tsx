"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function GlassOrbBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-0 top-1/2 -translate-y-1/2 z-0 flex items-center justify-end select-none overflow-hidden"
    >
      {/* Ambient purple glow behind the orbital planet */}
      <div className="absolute right-[-60px] h-80 w-80 sm:h-[420px] sm:w-[420px] rounded-full bg-[#7c5cff]/20 dark:bg-[#7c5cff]/30 blur-3xl" />

      {/* Floating 3D Orbital Planet from reference design */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 1.5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[240px] sm:w-[340px] lg:w-[430px] opacity-75 dark:opacity-85 drop-shadow-[0_0_40px_rgba(124,92,255,0.35)]"
      >
        <Image
          src="/bg-orbital-planet.png"
          alt=""
          width={431}
          height={536}
          priority
          className="w-full h-auto object-contain"
        />
      </motion.div>
    </div>
  );
}
