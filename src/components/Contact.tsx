"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 md:py-40"
      style={{ background: "#1b0a03" }}
    >
      <div className="max-w-6xl mx-auto px-8 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-start">

        {/* Form */}
        <motion.div
          className="p-8 md:p-12 order-2 lg:order-1"
          style={{ background: "#220e05", border: "1px solid rgba(101,62,45,0.2)" }}
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <form action="#" className="space-y-10">
            <div>
              <label
                htmlFor="name"
                className="block text-xs uppercase tracking-[0.2em] mb-4"
                style={{ fontFamily: "var(--font-space-grotesk)", color: "#b5c9d7" }}
              >
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Full Name"
                className="input-underline"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs uppercase tracking-[0.2em] mb-4"
                style={{ fontFamily: "var(--font-space-grotesk)", color: "#b5c9d7" }}
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="email@address.com"
                className="input-underline"
              />
            </div>

            <div>
              <label
                htmlFor="occasion"
                className="block text-xs uppercase tracking-[0.2em] mb-4"
                style={{ fontFamily: "var(--font-space-grotesk)", color: "#b5c9d7" }}
              >
                The Occasion
              </label>
              <textarea
                id="occasion"
                name="occasion"
                rows={4}
                placeholder="Tell me about the event you have in mind..."
                className="input-underline resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-5 text-xs uppercase tracking-[0.3em] transition-all duration-500"
              style={{
                background: "#ffb8a6",
                color: "#6c3020",
                fontFamily: "var(--font-space-grotesk)",
                fontWeight: 500,
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#b5c9d7"; (e.currentTarget as HTMLButtonElement).style.color = "#30434e"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#ffb8a6"; (e.currentTarget as HTMLButtonElement).style.color = "#6c3020"; }}
            >
              Submit Inquiry
            </button>
          </form>
        </motion.div>

        {/* Info side */}
        <motion.div
          className="order-1 lg:order-2 lg:pt-8"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <h2
            className="text-4xl md:text-6xl font-light leading-[1.1] mb-8"
            style={{ fontFamily: "var(--font-noto-serif)", color: "#ffb8a6" }}
          >
            Commence the Collaboration
          </h2>
          <p
            className="text-base font-light leading-relaxed mb-14 max-w-md"
            style={{ color: "#986b56" }}
          >
            Nellie accepts a limited number of engagements each season to ensure absolute dedication to every occasion. Reach out early to secure your date.
          </p>

          <div className="space-y-8">
            <div className="flex items-center gap-5 group">
              <span
                className="material-symbols-outlined text-2xl transition-transform duration-300 group-hover:scale-110"
                style={{ color: "#8ddcff" }}
                aria-hidden="true"
              >
                mail
              </span>
              <a
                href="mailto:Hostnellieandevents@gmail.com"
                className="text-base tracking-widest transition-colors duration-300 pb-px"
                style={{ color: "#ffb8a6", borderBottom: "1px solid rgba(101,62,45,0.3)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = "#8ddcff"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = "rgba(101,62,45,0.3)"; }}
              >
                Hostnellieandevents@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-5 group">
              <span
                className="material-symbols-outlined text-2xl transition-transform duration-300 group-hover:scale-110"
                style={{ color: "#8ddcff" }}
                aria-hidden="true"
              >
                phone
              </span>
              <a
                href="tel:+639926186313"
                className="text-base tracking-widest transition-colors duration-300 pb-px"
                style={{ color: "#ffb8a6", borderBottom: "1px solid rgba(101,62,45,0.3)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = "#8ddcff"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = "rgba(101,62,45,0.3)"; }}
              >
                +63 992 618 6313
              </a>
            </div>
            <div className="flex items-center gap-5 group">
              <span
                className="material-symbols-outlined text-2xl transition-transform duration-300 group-hover:scale-110"
                style={{ color: "#8ddcff" }}
                aria-hidden="true"
              >
                photo_camera
              </span>
              <a
                href="https://www.instagram.com/hostnellie"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base tracking-widest transition-colors duration-300 pb-px"
                style={{ color: "#ffb8a6", borderBottom: "1px solid rgba(101,62,45,0.3)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = "#8ddcff"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = "rgba(101,62,45,0.3)"; }}
              >
                @hostnellie
              </a>
            </div>
            <div className="flex items-center gap-5 group">
              <span
                className="material-symbols-outlined text-2xl transition-transform duration-300 group-hover:scale-110"
                style={{ color: "#8ddcff" }}
                aria-hidden="true"
              >
                location_on
              </span>
              <span
                className="text-base tracking-widest pb-px"
                style={{ color: "#ffb8a6", borderBottom: "1px solid rgba(101,62,45,0.3)" }}
              >
                Metro Manila, Philippines
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
