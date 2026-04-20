"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const STATS = [
  { value: "200+", label: "Events Hosted" },
  { value: "5★",   label: "Client Rating" },
  { value: "8+",   label: "Years Experience" },
];

export default function Quote() {
  return (
    <section id="about" className="py-24 md:py-40" style={{ background: "#1b0a03" }}>
      <div className="max-w-6xl mx-auto px-8 md:px-12">

        {/* Pull quote */}
        <div className="max-w-4xl mx-auto text-center mb-24 md:mb-40">
          <motion.span className="material-symbols-outlined text-5xl mb-10 block"
            style={{ color: "#8ddcff" }} aria-hidden="true"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            format_quote
          </motion.span>

          <motion.blockquote
            className="text-2xl md:text-4xl italic font-light leading-relaxed mb-10"
            style={{ fontFamily: "var(--font-noto-serif)", color: "#ffdfd2" }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            &ldquo;Nellie made our wedding feel like it was being held together by magic. Every transition was seamless, every guest was smiling. We didn&rsquo;t have to worry about a single thing.&rdquo;
          </motion.blockquote>

          <motion.div className="flex flex-col items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}>
            <div className="h-px w-12 mb-5" style={{ background: "rgba(101,62,45,0.4)" }} />
            <cite className="not-italic text-xs uppercase tracking-[0.25em] font-semibold"
              style={{ fontFamily: "var(--font-space-grotesk)", color: "#b5c9d7" }}>
              Maria &amp; Jose — Wedding, Batangas 2024
            </cite>
          </motion.div>
        </div>

        {/* About — photo + text */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Portrait */}
          <motion.div className="relative"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/nellie-portrait.png"
                alt="Host Nellie smiling at an event"
                fill
                className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-1000"
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={85}
              />
            </div>
            {/* Decorative corner */}
            <div className="absolute -bottom-4 -right-4 w-20 h-20"
              style={{ border: "1px solid rgba(255,184,166,0.2)" }} />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.12 }}>
            <p className="text-xs uppercase tracking-[0.3em] mb-5"
              style={{ fontFamily: "var(--font-space-grotesk)", color: "#ffb8a6" }}>
              About Nellie
            </p>
            <h2 className="text-4xl md:text-5xl font-light leading-tight mb-6"
              style={{ fontFamily: "var(--font-noto-serif)", color: "#ffdfd2" }}>
              The face behind<br />every great event
            </h2>
            <div className="h-px w-12 mb-8" style={{ background: "rgba(255,184,166,0.3)" }} />
            <p className="text-base font-light leading-relaxed mb-4"
              style={{ color: "#986b56" }}>
              Nellie is a full-time professional event host with years of experience bringing warmth, energy, and grace to every occasion. From intimate garden weddings to grand corporate galas, she knows how to read the room and make every guest feel at home.
            </p>
            <p className="text-base font-light leading-relaxed mb-10"
              style={{ color: "#986b56" }}>
              Her hosting style blends natural charisma with meticulous preparation — so you can relax, knowing the program is in expert hands.
            </p>

            {/* Stats */}
            <div className="flex gap-10 pt-8" style={{ borderTop: "1px solid rgba(101,62,45,0.3)" }}>
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-light mb-1"
                    style={{ fontFamily: "var(--font-noto-serif)", color: "#ffb8a6" }}>
                    {stat.value}
                  </p>
                  <p className="text-xs uppercase tracking-widest"
                    style={{ fontFamily: "var(--font-space-grotesk)", color: "#986b56" }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
