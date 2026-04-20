"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const EVENTS = [
  {
    title: "Wedding Reception",
    subtitle: "Batangas, Philippines",
    img: "/images/portfolio/sample8.jpg",
    alt: "Nellie with a newlywed couple at their wedding reception",
    offset: false,
  },
  {
    title: "Corporate Awards Night",
    subtitle: "AFC Annual Gala, Manila",
    img: "/images/portfolio/sample7.png",
    alt: "Nellie hosting the AFC Employee Annual Awards Night",
    offset: true,
  },
  {
    title: "Floral Gala",
    subtitle: "Grand Ballroom, Metro Manila",
    img: "/images/portfolio/sample13.jpg",
    alt: "Nellie standing in a stunning floral venue setup",
    offset: false,
  },
];

export default function Portfolio() {
  return (
    <section
      id="gallery"
      className="py-24 md:py-40 px-8 md:px-12"
      style={{ background: "#220e05" }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-24 md:mb-32 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-xl">
            <motion.h2
              className="text-5xl md:text-7xl font-light mb-6"
              style={{ fontFamily: "var(--font-noto-serif)", color: "#ffb8a6" }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              The Craft
            </motion.h2>
            <motion.p
              className="text-base leading-relaxed tracking-wide"
              style={{ color: "#986b56" }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              A selection of recent events captured in frames of intention — each gathering a story, each moment a masterpiece.
            </motion.p>
          </div>
          <motion.a
            href="#contact"
            className="text-xs uppercase tracking-[0.2em] pb-1 transition-all duration-300 shrink-0"
            style={{
              color: "#8ddcff",
              borderBottom: "1px solid #8ddcff",
              fontFamily: "var(--font-space-grotesk)",
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#b5c9d7"; (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = "#b5c9d7"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#8ddcff"; (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = "#8ddcff"; }}
          >
            Book an Event
          </motion.a>
        </div>

        {/* Event gallery — stacked, alternating offset */}
        <div className="flex flex-col gap-32 md:gap-48">
          {EVENTS.map((event, i) => (
            <motion.div
              key={event.title}
              className={event.offset ? "md:pl-24" : ""}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.05 * i }}
            >
              {/* Image — grayscale → color on hover */}
              <div className="relative overflow-hidden mb-8 aspect-[4/3]"
                onMouseEnter={(e) => { (e.currentTarget.querySelector("img") as HTMLImageElement | null)?.style.setProperty("filter", "grayscale(0%)"); }}
                onMouseLeave={(e) => { (e.currentTarget.querySelector("img") as HTMLImageElement | null)?.style.setProperty("filter", "grayscale(100%)"); }}
              >
                <Image
                  src={event.img}
                  alt={event.alt}
                  fill
                  className="object-cover object-top transition-all duration-1000"
                  style={{ filter: "grayscale(100%)" }}
                  sizes="(max-width: 768px) 100vw, 75vw"
                  quality={85}
                />
              </div>
              {/* Caption */}
              <div className="flex flex-col md:flex-row justify-between items-start gap-3 px-1">
                <h3
                  className="text-2xl md:text-4xl font-light"
                  style={{ fontFamily: "var(--font-noto-serif)", color: "#ffdfd2" }}
                >
                  {event.title}
                </h3>
                <p
                  className="text-xs uppercase tracking-[0.2em]"
                  style={{ color: "#986b56", fontFamily: "var(--font-space-grotesk)", marginTop: "0.5rem" }}
                >
                  {event.subtitle}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Pull quote block */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div
              className="flex items-center justify-center text-center px-12 md:px-24 py-24 md:py-40 mb-8"
              style={{ background: "#2b1308" }}
            >
              <p
                className="text-3xl md:text-5xl italic font-light leading-tight max-w-2xl"
                style={{ fontFamily: "var(--font-noto-serif)", color: "#ffdfd2" }}
              >
                &ldquo;Every gathering is a canvas. Every guest, a brushstroke.&rdquo;
              </p>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-start gap-3 px-1">
              <h3
                className="text-2xl md:text-4xl font-light"
                style={{ fontFamily: "var(--font-noto-serif)", color: "#ffdfd2" }}
              >
                The Philosophy
              </h3>
              <p
                className="text-xs uppercase tracking-[0.2em]"
                style={{ color: "#986b56", fontFamily: "var(--font-space-grotesk)", marginTop: "0.5rem" }}
              >
                Host Nellie &amp; Events, Philippines
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
