import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { toolCategories } from "../data/tools";

export default function ToolsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header
      gsap.fromTo(
        ".tools-header",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        },
      );

      // Cards stagger
      gsap.fromTo(
        ".tools-card",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: { trigger: ".tools-grid", start: "top 80%" },
        },
      );

      // Badges stagger within each card
      document.querySelectorAll(".tools-card").forEach((card) => {
        gsap.fromTo(
          card.querySelectorAll(".tool-badge"),
          { opacity: 0, scale: 0.85 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "back.out(1.5)",
            stagger: 0.06,
            scrollTrigger: { trigger: card, start: "top 82%" },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="tools"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "#080808" }}
    >
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="tools-header mb-20" style={{ opacity: 0 }}>
          <p className="text-white/30 text-xs tracking-[0.25em] uppercase font-thin mb-8">
            002 — Alat & Teknologi
          </p>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <h2
              className="text-white font-medium leading-tight"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
              }}
            >
              Tools & Teknologi
            </h2>
            <p className="text-white/80 text-sm font-normal max-w-sm leading-relaxed tracking-wide">
              Berdasarkan Kurikulum yang telah ditempuh dan proyek nyata yang
              dikerjakan.
            </p>
          </div>
        </div>

        {/* Category Cards Grid */}
        <div className="tools-grid grid grid-cols-1 md:grid-cols-3 gap-5">
          {toolCategories.map(({ number, title, description, tools }) => (
            <div
              key={number}
              className="tools-card glass-card p-8 rounded-2xl relative overflow-hidden group flex flex-col justify-between min-h-[320px]"
              style={{ opacity: 0, background: "rgba(255,255,255,0.02)" }}
              onMouseEnter={(e) =>
                gsap.to(e.currentTarget, {
                  scale: 1.02,
                  y: -5,
                  duration: 0.4,
                  ease: "power3.out",
                })
              }
              onMouseLeave={(e) =>
                gsap.to(e.currentTarget, {
                  scale: 1,
                  y: 0,
                  duration: 0.4,
                  ease: "power3.out",
                })
              }
            >
              {/* Card Header */}
              <div className="mb-8">
                <span className="text-white/20 text-xs font-thin tracking-widest uppercase mb-4 block">
                  {number}
                </span>
                <h3 className="text-white/90 text-lg font-medium mb-2">
                  {title}
                </h3>
                <p className="text-white/80 text-sm font-normal leading-relaxed tracking-wide">
                  {description}
                </p>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="tool-badge"
                    style={{ opacity: 0 }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
