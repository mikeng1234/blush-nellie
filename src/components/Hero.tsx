"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Host Nellie at an elegant event"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(27,10,3,0.92) 0%, rgba(27,10,3,0.35) 55%, rgba(27,10,3,0.1) 100%)" }} />
      </div>

      {/* Content — bottom left */}
      <div className="relative z-10 px-8 md:px-12 pb-20 md:pb-32 w-full max-w-4xl">
        <motion.span
          className="block text-xs uppercase tracking-[0.45em] mb-6 font-medium"
          style={{ fontFamily: "var(--font-space-grotesk)", color: "#ffb8a6" }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Professional Event Host
        </motion.span>

        <motion.h1
          className="text-6xl md:text-9xl font-light leading-none mb-8 tracking-tight"
          style={{ fontFamily: "var(--font-noto-serif)", color: "#ffffff" }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
        >
          Host Nellie
        </motion.h1>

        <motion.p
          className="text-lg md:text-2xl font-light leading-relaxed tracking-wide max-w-lg mb-12"
          style={{ fontFamily: "var(--font-manrope)", color: "rgba(255,255,255,0.82)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
        >
          Weddings, corporate galas, birthdays &amp; beyond —
          every event deserves a host who makes it <em style={{ color: "#ffb8a6", fontStyle: "italic" }}>unforgettable</em>.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
        >
          <a href="#contact"
            className="text-xs tracking-[0.25em] uppercase px-8 py-4 text-center transition-all duration-300"
            style={{ background: "#ffb8a6", color: "#6c3020", fontFamily: "var(--font-space-grotesk)", fontWeight: 500 }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#ed9882"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#ffb8a6"; }}
          >
            Book Your Event
          </a>
          <a href="#about"
            className="text-xs tracking-[0.25em] uppercase px-8 py-4 text-center transition-all duration-300"
            style={{ border: "1px solid rgba(255,223,210,0.35)", color: "rgba(255,223,210,0.85)", fontFamily: "var(--font-space-grotesk)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "#ffb8a6"; (e.currentTarget as HTMLAnchorElement).style.color = "#ffb8a6"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,223,210,0.35)"; (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,223,210,0.85)"; }}
          >
            Meet Nellie
          </a>
        </motion.div>

        <motion.div
          className="mt-14 flex items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <span className="material-symbols-outlined text-4xl animate-bounce"
            style={{ color: "rgba(255,255,255,0.5)" }} aria-hidden="true">expand_more</span>
          <span className="text-xs uppercase tracking-[0.35em]"
            style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-space-grotesk)" }}>
            Scroll to Explore
          </span>
        </motion.div>
      </div>
    </section>
  );
}
