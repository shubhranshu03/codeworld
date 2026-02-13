"use client";

import { useRef, useEffect, useState } from "react";

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Attempt play initially (autoplay requires mute usually)
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch((error) => {
        console.error("Video autoplay failed:", error);
      });
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (video) {
          if (entry.isIntersecting) {
            // Check if we can play unmuted (user interaction happened?)
            // We respect the current state
            video.play().catch(e => console.log("Play on scroll failed", e));
          } else {
            video.pause();
          }
        }
      },
      {
        threshold: 0.5, // Trigger when 50% of the section is visible
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[100dvh] flex items-center justify-center overflow-hidden bg-black text-white"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-70"
      >
        <source src="/Home/home4.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Audio Control */}
      <button
        onClick={toggleMute}
        className="absolute bottom-8 right-8 z-20 bg-black/50 p-3 rounded-full hover:bg-black/70 transition-colors backdrop-blur-sm border border-white/20"
        aria-label={isMuted ? "Unmute video" : "Mute video"}
      >
        {isMuted ? (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75L21 12m0 0l-3.75 2.25M21 12H3" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M22 2L2 22" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
          </svg>
        )}
      </button>

      {/* Content Overlay */}
      <div
        className={`relative z-10 container mx-auto px-4 text-center transition-all duration-1000 ease-out transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
      >
        <div
          className="hero-title mb-6"
          style={{
            color: "#FFFFFF",
            fontFamily: "var(--font-minecraft), 'Minecraftia', monospace",
            fontSize: "clamp(1.75rem, 7vw, 3.5rem)",
            fontWeight: "bold",
            lineHeight: "1.2",
            textShadow:
              "2px 2px 0px #4C1D95",
          }}
        >
          Stop consuming. Start creating.
        </div>
        <p
          className="text-sm md:text-base lg:text-lg max-w-2xl mx-auto mb-8 text-gray-200 drop-shadow-md font-[family-name:var(--font-geist-mono)]"
          style={{
            textShadow: "1px 1px 2px rgba(0,0,0,0.8)"
          }}
        >
          Immerse yourself in a world of code and creativity. <br className="hidden md:block" />
          Where every line shapes the future.
        </p>
        <button
          className="transition-all duration-300 transform hover:scale-105"
          style={{
            marginTop: "1.5rem",
            padding: "0.75rem 1.75rem",
            backgroundColor: "#7C3AED",
            color: "#FFFFFF",
            fontFamily: "var(--font-minecraft), 'Minecraftia', monospace",
            fontSize: "clamp(0.85rem, 2.25vw, 1.1rem)",
            fontWeight: "bold",
            border: "none",
            borderRadius: "6px",
            boxShadow: "4px 4px 0px rgba(255,255,255,0.2)",
            cursor: "pointer",
            textTransform: "capitalize",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#6D28D9";
            e.currentTarget.style.transform = "scale(1.05) translateY(2px)";
            e.currentTarget.style.boxShadow = "2px 2px 0px rgba(255,255,255,0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#7C3AED";
            e.currentTarget.style.transform = "scale(1) translateY(0)";
            e.currentTarget.style.boxShadow = "4px 4px 0px rgba(255,255,255,0.2)";
          }}
        >
          Learn More
        </button>
      </div>

      {/* Smooth Transition Overlays */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none"></div>

      {/* Decorative Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-60 z-0 pointer-events-none"></div>
    </section>
  );
}
