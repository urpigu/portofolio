import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useLenis } from "lenis/react";
import SmkLogo from "../assets/images/logo/Logo_SMK Telkom Malang.png";
import PolinemaLogo from "../assets/images/logo/Logo_Politeknik Negeri Malang.png";

export default function AboutSection() {
  const sectionRef = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in all .fade-item elements with stagger
      gsap.fromTo(
        ".about-fade",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { value: "6", label: "Semester Aktif" },
    { value: "15+", label: "Mata Kuliah" },
    { value: "3+", label: "Proyek Nyata" },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center py-20 overflow-hidden"
      style={{ background: "#080808" }}
    >
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left — Text Content */}
          <div>
            <p
              className="about-fade text-white/30 text-xs tracking-[0.25em] uppercase font-thin mb-6"
              style={{ opacity: 0 }}
            >
              001 — Kisah Saya
            </p>
            <h2
              className="about-fade text-white font-medium mb-8 leading-tight"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                opacity: 0,
              }}
            >
              Saya percaya sistem yang baik{" "}
              <span className="font-semibold italic">
                mengubah cara bisnis bekerja.
              </span>
            </h2>
            <p
              className="about-fade text-white/80 text-base font-normal leading-relaxed mb-6 tracking-wide"
              style={{ opacity: 0 }}
            >
              Halo, saya Anak Agung Ngurah Sadhu Gunawan, biasa dipanggil Gun.
              Saat ini saya adalah mahasiswa semester 6 di Program Studi D-IV
              Sistem Informasi Bisnis, Politeknik Negeri Malang. Meskipun latar
              belakang saya berkaitan dengan sistem bisnis, ketertarikan utama
              saya ada pada desain antarmuka (UI/UX) dan pengembangan front-end.
            </p>
            <p
              className="about-fade text-white/80 text-base font-normal leading-relaxed mb-12 tracking-wide"
              style={{ opacity: 0 }}
            >
              Sejujurnya, saya sudah mengerjakan berbagai proyek sejak semester
              awal, namun sayangnya tidak semua berhasil saya dokumentasikan
              dengan baik. Proyek yang dapat saya tunjukkan di sini hanyalah
              dari semester 5 dan 6 dua periode di mana saya mulai lebih sadar
              akan pentingnya menyimpan dan membagikan hasil kerja.
            </p>

            {/* CTA inline */}
            <div
              className="about-fade flex items-center gap-6"
              style={{ opacity: 0 }}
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
                className="text-white/80 text-sm font-medium hover:text-white transition-colors underline underline-offset-4 decoration-white/20 hover:decoration-white/60"
              >
                Lihat semua proyek →
              </a>
            </div>
          </div>

          {/* Right — Stats + Decorative */}
          <div className="flex flex-col gap-6">
            {/* Stats row */}
            <div
              className="about-fade grid grid-cols-3 gap-5"
              style={{ opacity: 0 }}
            >
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center"
                >
                  <div className="text-white font-medium mb-3 text-4xl">
                    {value}
                  </div>
                  <div className="text-white/50 text-xs tracking-[0.1em] uppercase font-medium">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Education card */}
            <div
              className="about-fade glass-card rounded-2xl p-10 flex flex-col items-center text-center w-full"
              style={{ opacity: 0 }}
            >
              <div className="flex flex-col items-center gap-5 mb-12">
                <img
                  src={SmkLogo}
                  alt="SMK Telkom Malang"
                  className="h-16 w-auto object-contain opacity-80"
                />
                <div>
                  <div className="text-white/95 text-base font-medium mb-2">
                    SMK Telkom Malang
                  </div>
                  <div className="text-white/80 text-sm font-normal">
                    Rekayasa Perangkat Lunak (RPL)
                  </div>
                  <div className="text-white/50 text-sm mt-3 font-thin">
                    Juli 2020 – Mei 2023
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-5">
                <img
                  src={PolinemaLogo}
                  alt="Politeknik Negeri Malang"
                  className="h-16 w-auto object-contain opacity-80"
                />
                <div>
                  <div className="text-white/95 text-base font-medium mb-2">
                    Politeknik Negeri Malang
                  </div>
                  <div className="text-white/80 text-sm font-normal">
                    Teknologi Informasi, D-IV Sistem Informasi Bisnis
                  </div>
                  <div className="text-white/50 text-sm mt-3 font-thin">
                    Agustus 2023 – Sekarang
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
