"use client";

import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "About",    href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery",  href: "#gallery" },
  { label: "Contact",  href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Global Navigation"
      className="fixed top-0 w-full z-50 flex justify-between items-center px-8 md:px-12 py-5 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(27,10,3,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(101,62,45,0.3)" : "none",
      }}
    >
      {/* Brand */}
      <a href="#" className="text-xl tracking-[0.25em] uppercase"
        style={{ fontFamily: "var(--font-noto-serif)", color: "#ffdfd2" }}>
        Host Nellie
      </a>

      {/* Desktop nav */}
      <div className="hidden md:flex gap-10 items-center">
        {NAV_LINKS.map((link) => (
          <a key={link.label} href={link.href}
            className="text-sm tracking-[0.2em] uppercase transition-colors duration-300"
            style={{ fontFamily: "var(--font-noto-serif)", color: "rgba(255,223,210,0.55)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#ffb8a6"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,223,210,0.55)"; }}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* CTA */}
      <a href="#contact"
        className="hidden md:block text-xs tracking-[0.25em] uppercase px-7 py-3 transition-all duration-300"
        style={{ background: "#ffb8a6", color: "#6c3020", fontFamily: "var(--font-space-grotesk)", fontWeight: 500 }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#ed9882"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#ffb8a6"; }}
      >
        Book Now
      </a>

      {/* Mobile hamburger */}
      <button className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen((v) => !v)} aria-expanded={menuOpen} aria-label="Toggle menu">
        <span className="block w-6 h-px transition-all duration-300"
          style={{ background: "#ffdfd2", transform: menuOpen ? "rotate(45deg) translate(3px, 3px)" : "none" }} />
        <span className="block w-6 h-px transition-all duration-300"
          style={{ background: "#ffdfd2", opacity: menuOpen ? 0 : 1 }} />
        <span className="block w-6 h-px transition-all duration-300"
          style={{ background: "#ffdfd2", transform: menuOpen ? "rotate(-45deg) translate(3px, -3px)" : "none" }} />
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full flex flex-col px-8 py-6 gap-5"
          style={{ background: "rgba(27,10,3,0.97)", borderTop: "1px solid #653e2d" }}>
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href}
              className="text-sm tracking-[0.2em] uppercase"
              style={{ fontFamily: "var(--font-noto-serif)", color: "rgba(255,223,210,0.7)" }}
              onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#contact"
            className="text-xs tracking-[0.25em] uppercase px-6 py-3 text-center mt-2"
            style={{ background: "#ffb8a6", color: "#6c3020", fontFamily: "var(--font-space-grotesk)" }}
            onClick={() => setMenuOpen(false)}>
            Book Now
          </a>
        </div>
      )}
    </nav>
  );
}
