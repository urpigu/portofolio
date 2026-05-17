import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { projects, statusColor } from "../data/projects";

export default function ProjectsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".projects-header",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);


  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "#080808" }}
    >
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="projects-header mb-16" style={{ opacity: 0 }}>
          <p className="text-white/30 text-xs tracking-[0.25em] uppercase font-thin mb-8">
            003 — Hasil Karya
          </p>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <h2
              className="text-white font-medium leading-tight"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
              }}
            >
              Proyek <span className="font-semibold italic">Pilihan</span>
            </h2>
            <p className="text-white/80 text-sm font-normal max-w-sm leading-relaxed tracking-wide">
              Beberapa karya yang merepresentasikan kemampuan teknis dan
              analitis saya.
            </p>
          </div>
        </div>
      </div>

      {/* Auto-scrolling Marquee — full width, pause on hover */}
      <div className="relative w-full overflow-hidden py-8 mt-4">
        <div className="marquee-track flex w-max">
          {/* Group A */}
          <div className="flex gap-6 shrink-0 pr-6">
            {projects.map((project) => (
              <div
                key={`a-${project.id}`}
                className="bento-card shrink-0 w-[80vw] md:w-[50vw] lg:w-[38vw] flex flex-col justify-between"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  minHeight: "260px",
                }}
                onMouseEnter={(e) => {
                  const card = e.currentTarget;
                  gsap.to(card, { background: "rgba(255,255,255,0.05)", duration: 0.4, ease: "power3.out" });
                  gsap.to(card.querySelector(".project-icon"), { rotation: 10, scale: 1.1, duration: 0.4, ease: "back.out(2)" });
                }}
                onMouseLeave={(e) => {
                  const card = e.currentTarget;
                  gsap.to(card, { background: "rgba(255,255,255,0.02)", duration: 0.4, ease: "power3.out" });
                  gsap.to(card.querySelector(".project-icon"), { rotation: 0, scale: 1, duration: 0.4, ease: "power3.out" });
                }}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
          {/* Group B (identical clone) */}
          <div className="flex gap-6 shrink-0 pr-6">
            {projects.map((project) => (
              <div
                key={`b-${project.id}`}
                className="bento-card shrink-0 w-[80vw] md:w-[50vw] lg:w-[38vw] flex flex-col justify-between"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  minHeight: "260px",
                }}
                onMouseEnter={(e) => {
                  const card = e.currentTarget;
                  gsap.to(card, { background: "rgba(255,255,255,0.05)", duration: 0.4, ease: "power3.out" });
                  gsap.to(card.querySelector(".project-icon"), { rotation: 10, scale: 1.1, duration: 0.4, ease: "back.out(2)" });
                }}
                onMouseLeave={(e) => {
                  const card = e.currentTarget;
                  gsap.to(card, { background: "rgba(255,255,255,0.02)", duration: 0.4, ease: "power3.out" });
                  gsap.to(card.querySelector(".project-icon"), { rotation: 0, scale: 1, duration: 0.4, ease: "power3.out" });
                }}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <>
      {/* Top section */}
      <div>
        {/* Icon + Status row */}
        <div className="flex items-start justify-between mb-5">
          <span className="project-icon text-3xl inline-block">{project.icon}</span>
          <div className="flex items-center gap-3">
            <span
              className={`text-xs px-2.5 py-1 rounded-full border font-thin ${statusColor[project.status]}`}
            >
              {project.status}
            </span>
            <span className="text-white/25 text-xs">{project.year}</span>
          </div>
        </div>

        {/* Tag */}
        <p className="text-white/30 text-xs tracking-[0.2em] uppercase font-thin mb-4">
          {project.tag}
        </p>

        {/* Title */}
        <h3 className="project-title text-white/95 text-xl font-medium leading-snug mb-6 inline-block">
          {project.title}
        </h3>
      </div>

      {/* Bottom section */}
      <div className="flex items-end justify-between">
        {/* Tech badges */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-white/70 text-sm font-normal tracking-wide"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Github button */}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 ml-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-white/50 text-sm font-normal tracking-wide hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-200"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
          Github
        </a>
      </div>
    </>
  );
}
