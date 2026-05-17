import { useState, useRef, useEffect, useCallback } from "react";
import { gsap } from "gsap";
import { playlist } from "../data/playlist";

export default function PlaygroundSection() {
  const sectionRef = useRef(null);
  const audioRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const currentTrack = playlist[currentIndex];

  const togglePlay = () => setIsPlaying((p) => !p);

  const goNext = useCallback(() => {
    setIsPlaying((prev) => {
      if (prev) setTimeout(() => setIsPlaying(true), 200);
      return false;
    });
    setProgress(0);
    setCurrentIndex((i) => (i + 1) % playlist.length);
  }, []);

  const goPrev = useCallback(() => {
    setIsPlaying((prev) => {
      if (prev) setTimeout(() => setIsPlaying(true), 200);
      return false;
    });
    setProgress(0);
    setCurrentIndex((i) => (i - 1 + playlist.length) % playlist.length);
  }, []);

  // Entrance Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".playground-fade",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Audio Events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => setProgress(audio.currentTime);
    const onMeta = () => setDuration(audio.duration);
    const onEnd = () => goNext();

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("ended", onEnd);

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("ended", onEnd);
    };
  }, [currentIndex, goNext]);

  // Play/Pause
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [isPlaying, currentIndex]);

  const onScrub = (e) => {
    const t = Number(e.target.value);
    audioRef.current.currentTime = t;
    setProgress(t);
  };

  const fmt = (t) => {
    if (isNaN(t)) return "0:00";
    return `${Math.floor(t / 60)}:${Math.floor(t % 60)
      .toString()
      .padStart(2, "0")}`;
  };

  const pct = duration ? (progress / duration) * 100 : 0;

  // Stacked card positions
  const getStyle = (idx) => {
    const diff = (idx - currentIndex + playlist.length) % playlist.length;
    if (diff === 0)
      return {
        transform: "translateX(0) scale(1)",
        zIndex: 30,
        opacity: 1,
        filter: "none",
      };
    if (diff === 1)
      return {
        transform: "translateX(20%) scale(0.9)",
        zIndex: 20,
        opacity: 0.45,
        filter: "blur(2px)",
      };
    if (diff === playlist.length - 1)
      return {
        transform: "translateX(-20%) scale(0.9)",
        zIndex: 20,
        opacity: 0.45,
        filter: "blur(2px)",
      };
    return {
      transform: "scale(0.85)",
      zIndex: 10,
      opacity: 0,
      filter: "blur(4px)",
    };
  };

  return (
    <section
      id="playground"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center py-20"
      style={{ background: "#080808" }}
    >
      {/* Player Layout */}
      <div
        className="playground-fade relative w-full max-w-md mx-auto px-6"
        style={{ opacity: 0 }}
      >
        {/* Stacked Cover Art */}
        <div
          className="relative w-full mx-auto mb-6"
          style={{ aspectRatio: "1/1", maxWidth: "320px" }}
        >
          {playlist.map((track, idx) => (
            <img
              key={idx}
              src={track.cover}
              alt={track.title}
              className="absolute inset-0 w-full h-full object-cover rounded-2xl"
              style={{
                ...getStyle(idx),
                transition:
                  "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s ease, filter 0.5s ease",
                boxShadow:
                  idx === currentIndex ? "0 20px 60px rgba(0,0,0,0.6)" : "none",
              }}
            />
          ))}
        </div>

        {/* Track Info */}
        <div className="text-center mt-8 mb-6">
          <h3 className="text-white font-medium text-lg tracking-wide">
            {currentTrack.title}
          </h3>
          <p className="text-white/40 text-sm tracking-wider mt-1">
            {currentTrack.artist}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6 px-2">
          <div className="relative h-1 w-full bg-white/8 rounded-full overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 bg-white/80 rounded-full pointer-events-none transition-[width] duration-200 ease-linear"
              style={{ width: `${pct}%` }}
            />
            <input
              type="range"
              min="0"
              max={duration || 100}
              value={progress}
              onChange={onScrub}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
          <div className="flex justify-between text-white/30 text-[10px] tracking-widest mt-2 font-medium">
            <span>{fmt(progress)}</span>
            <span>{fmt(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-10">
          <button
            onClick={goPrev}
            className="text-white/40 hover:text-white transition-colors duration-200"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 19l-9-7 9-7v14zm-10-14h2v14h-2v-14z" />
            </svg>
          </button>

          <button
            onClick={togglePlay}
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-white/40 hover:bg-white/5 transition-all duration-200"
          >
            {isPlaying ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M6 19h4v-14h-4v14zm8-14v14h4v-14h-4z" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="ml-0.5"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          <button
            onClick={goNext}
            className="text-white/40 hover:text-white transition-colors duration-200"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5l9 7-9 7v-14zm10 0h-2v14h2v-14z" />
            </svg>
          </button>
        </div>

        {/* Dot Indicator */}
        <div className="flex items-center justify-center gap-1.5 mt-8">
          {playlist.map((_, idx) => (
            <div
              key={idx}
              className={`rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? "bg-white/80 w-4 h-1"
                  : "bg-white/15 w-1 h-1"
              }`}
            />
          ))}
        </div>
      </div>

      <audio ref={audioRef} src={currentTrack.src} />
    </section>
  );
}
