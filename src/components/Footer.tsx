"use client";

const NAV_LINKS = [
  { label: "About",    href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery",  href: "#gallery" },
  { label: "Book Now", href: "#contact" },
  { label: "Contact",  href: "#contact" },
];

const SOCIAL_LINKS = [
  { label: "Facebook",  href: "https://www.facebook.com/HostNellie", icon: "group" },
  { label: "Instagram", href: "https://www.instagram.com/hostnellie", icon: "photo_camera" },
  { label: "Email",     href: "mailto:Hostnellieandevents@gmail.com", icon: "mail" },
];

export default function Footer() {
  return (
    <footer className="pt-24 pb-12 px-8 md:px-12" style={{ background: "#110600" }}>
      <div className="max-w-6xl mx-auto">

        {/* Top row: brand + nav */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20"
          style={{ borderBottom: "1px solid rgba(101,62,45,0.15)", paddingBottom: "3rem" }}>

          {/* Brand block */}
          <div>
            <a href="#"
              className="text-2xl md:text-3xl block tracking-[0.25em] uppercase mb-3"
              style={{ fontFamily: "var(--font-noto-serif)", color: "#ffdfd2" }}>
              Host Nellie
            </a>
            <p className="text-xs font-light tracking-widest max-w-xs"
              style={{ color: "#653e2d" }}>
              Professional Event Host — Weddings, Corporate, Milestones &amp; More.
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-10 gap-y-4 mt-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-[0.2em] transition-colors duration-200"
                style={{ fontFamily: "var(--font-space-grotesk)", color: "rgba(152,107,86,0.7)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#ffb8a6"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(152,107,86,0.7)"; }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Social + legal row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Social icons */}
          <div className="flex gap-6">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={s.label}
                className="transition-all duration-300"
                style={{ color: "rgba(152,107,86,0.5)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#ffb8a6"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(152,107,86,0.5)"; }}
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">{s.icon}</span>
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-xs uppercase tracking-[0.25em] mb-1"
              style={{ color: "rgba(152,107,86,0.4)" }}>
              &copy; {new Date().getFullYear()} Host Nellie &amp; Events. All rights reserved.
            </p>
            <p className="text-xs" style={{ color: "rgba(152,107,86,0.3)" }}>
              DTI Reg. No. — &nbsp;·&nbsp; BIR TIN —
            </p>
          </div>
        </div>

        {/* GenXcript branding */}
        <div className="mt-12 pt-8 text-center"
          style={{ borderTop: "1px solid rgba(101,62,45,0.1)" }}>
          <p className="text-xs mb-1" style={{ color: "rgba(152,107,86,0.3)" }}>
            Designed &amp; built by{" "}
            <a
              href="https://www.facebook.com/GenXcript"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-300"
              style={{ color: "rgba(255,184,166,0.45)" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#ffb8a6"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,184,166,0.45)"; }}
            >
              GenXcript
            </a>
          </p>
          <a
            href="https://www.facebook.com/GenXcript"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-wide transition-colors duration-300"
            style={{ color: "rgba(255,184,166,0.3)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#ffb8a6"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,184,166,0.3)"; }}
          >
            Want a website like this? Let&rsquo;s talk →
          </a>
        </div>
      </div>
    </footer>
  );
}
