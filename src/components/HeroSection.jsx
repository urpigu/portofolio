import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useLenis } from "lenis/react";

export default function HeroSection() {
  const sectionRef = useRef(null);
  const taglineRef = useRef(null);
  const headlineRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const scrollHintRef = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content entrance — staggered and smoother
      const tl = gsap.timeline({ delay: 0.2 });
      tl.fromTo(
        taglineRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      )
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.4",
        )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          "-=0.4",
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          "-=0.3",
        )
        .fromTo(
          scrollHintRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: "power1.out" },
          "-=0.2",
        );

      // Scroll hint bouncing arrow
      gsap.to(scrollHintRef.current, {
        y: 8,
        duration: 1.4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: 2.5,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#080808" }}
    >
      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Tagline chip */}
        <div
          ref={taglineRef}
          style={{ opacity: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/4 text-white/80 text-xs font-thin tracking-widest mb-8"
        >
          D-IV Sistem Informasi Bisnis · Polinema
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          style={{
            opacity: 0,
            fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
            lineHeight: 1.1,
          }}
          className="text-white font-medium mb-8"
        >
          Halo, Selamat Datang di
          <br />
          <span
            className="font-semibold italic"
            style={{
              background:
                "linear-gradient(135deg, #e0e0e0 0%, #8899cc 50%, #c0aadd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Portofolio Saya.
          </span>
        </h1>

        {/* Subtext */}
        <p
          ref={subRef}
          style={{ opacity: 0 }}
          className="text-white/80 text-lg font-normal leading-relaxed max-w-xl mx-auto mb-12 tracking-wider"
        >
          Mahasiswa yang sedang belajar merakit antarmuka web, satu piksel dan
          satu baris kode pada satu waktu.
        </p>

        {/* CTA Group */}
        <div
          ref={ctaRef}
          style={{ opacity: 0 }}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              if (lenis)
                lenis.scrollTo("#projects", { lerp: 0.05, duration: 1.5 });
              else
                document
                  .querySelector("#projects")
                  ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3.5 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Lihat Proyek
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              if (lenis)
                lenis.scrollTo("#about", { lerp: 0.05, duration: 1.5 });
              else
                document
                  .querySelector("#about")
                  ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3.5 rounded-full border border-white/20 text-white/70 text-sm font-medium hover:border-white/50 hover:text-white transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Tentang Saya
          </a>
        </div>
      </div>

      {/* Scroll Hint */}
      <div
        ref={scrollHintRef}
        style={{ opacity: 0 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20 text-xs tracking-widest uppercase"
      >
        <span>Gulir Ke Bawah</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M8 3v10M3 9l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
