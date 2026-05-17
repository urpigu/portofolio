import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useLenis } from "lenis/react";
import WhatsAppLogo from "../assets/images/logo/Logo_WhatsApp.png";

const navLinks = [
  { href: "#home", label: "Beranda" },
  { href: "#about", label: "About" },
  { href: "#tools", label: "Tools" },
  { href: "#projects", label: "Project" },
  { href: "#playground", label: "Music" },
];

export default function Navbar() {
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    // Entrance animation
    gsap.fromTo(
      navRef.current,
      { y: -30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.3 },
    );

    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    if (lenis) {
      lenis.scrollTo(href, { lerp: 0.05, duration: 1.5 });
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      ref={navRef}
      style={{ opacity: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 pt-6"
    >
      <div
        className={`max-w-3xl mx-auto flex items-center justify-between px-8 h-14 rounded-full transition-all duration-500 ${
          scrolled
            ? "glass-card shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleClick(e, "#home")}
          className="text-white/90 text-sm font-medium tracking-[0.2em] uppercase hover:text-white transition-colors"
        >
          Portfolio<span className="text-white/30">.</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                onClick={(e) => handleClick(e, href)}
                className="text-white/50 text-sm font-medium hover:text-white/90 transition-colors duration-200 tracking-wide"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          id="nav-cta"
          href="https://wa.me/message/3IRDA25CMNQRF1"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() =>
            gsap.to("#nav-cta", {
              scale: 1.05,
              y: -2,
              duration: 0.3,
              ease: "back.out(2)",
            })
          }
          onMouseLeave={() =>
            gsap.to("#nav-cta", {
              scale: 1,
              y: 0,
              duration: 0.3,
              ease: "power2.out",
            })
          }
          className="hidden md:inline-flex items-center gap-2 text-sm font-medium px-5 py-2 border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-colors tracking-wide rounded-full"
        >
          <img
            src={WhatsAppLogo}
            alt="WhatsApp"
            className="w-4 h-4 object-contain opacity-80"
          />
          Kontak
        </a>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-px bg-white/70 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-5 h-px bg-white/70 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-5 h-px bg-white/70 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-2 max-w-5xl mx-auto glass-card rounded-2xl px-6 py-4">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleClick(e, href)}
              className="block py-3 text-white/60 hover:text-white border-b border-white/5 last:border-0 transition-colors text-sm tracking-wide"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
