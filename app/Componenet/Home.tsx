"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "./Navbar";

const CROSSFADE_DURATION = 1.5; // seconds for smoother crossfade

export default function Home() {
  const videoRef0 = useRef<HTMLVideoElement>(null);
  const videoRef1 = useRef<HTMLVideoElement>(null);
  const [sources, setSources] = useState(["/Home/home6.mp4", "/Home/home7.mp4"]);
  const [opacity0, setOpacity0] = useState(1);
  const [opacity1, setOpacity1] = useState(0);
  const currentActiveIndex = useRef(0);
  const transitioning = useRef(false);

  const startCrossfadeTo = (toIndex: 0 | 1) => {
    if (transitioning.current) return;
    transitioning.current = true;

    const nextVideo = toIndex === 0 ? videoRef0.current : videoRef1.current;
    if (nextVideo) {
      nextVideo.currentTime = 0;
      nextVideo.play().catch(e => console.log("Play failed", e));
    }

    if (toIndex === 1) {
      setOpacity0(0);
      setOpacity1(1);
    } else {
      setOpacity1(0);
      setOpacity0(1);
    }

    currentActiveIndex.current = toIndex;

    setTimeout(() => {
      transitioning.current = false;
      const prevVideo = toIndex === 0 ? videoRef1.current : videoRef0.current;
      prevVideo?.pause();

      // After transition is done, ensure the NEXT video to play is always home7
      // If we just transitioned to 1 (home7), make sure 0 is set to home7 for next loop
      // If we just transitioned to 0 (which would be home7 in later loops), make sure 1 is home7
      setSources(prev => {
        const nextSources = [...prev];
        nextSources[toIndex === 0 ? 1 : 0] = "/Home/home7.mp4";
        return nextSources;
      });
    }, CROSSFADE_DURATION * 1000);
  };

  const setupVideo = (ref: React.RefObject<HTMLVideoElement | null>, index: 0 | 1) => {
    const video = ref.current;
    if (!video) return;

    const onTimeUpdate = () => {
      if (video.duration && !transitioning.current && currentActiveIndex.current === index) {
        const timeLeft = video.duration - video.currentTime;
        if (timeLeft <= CROSSFADE_DURATION && timeLeft > 0) {
          startCrossfadeTo(index === 0 ? 1 : 0);
        }
      }
    };

    video.addEventListener("timeupdate", onTimeUpdate);
    return () => video.removeEventListener("timeupdate", onTimeUpdate);
  };

  useEffect(() => {
    const cleanup0 = setupVideo(videoRef0, 0);
    const cleanup1 = setupVideo(videoRef1, 1);
    return () => {
      cleanup0?.();
      cleanup1?.();
    };
  }, [sources]); // Re-register when sources change to ensure current refs are handled

  const videoStyle = (opacity: number) => ({
    position: "absolute" as const,
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover" as const,
    opacity,
    transition: `opacity ${CROSSFADE_DURATION}s cubic-bezier(0.4, 0, 0.2, 1)`,
  });

  return (
    <div
      style={{
        width: "100%",
        minWidth: "100%",
        maxWidth: "100vw",
        height: "100vh",
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Navbar />
      <video
        ref={videoRef0}
        autoPlay
        muted
        playsInline
        style={videoStyle(opacity0)}
      >
        <source src={sources[0]} type="video/mp4" />
      </video>
      <video
        ref={videoRef1}
        muted
        playsInline
        style={videoStyle(opacity1)}
      >
        <source src={sources[1]} type="video/mp4" />
      </video>
      <div
        style={{
          position: "absolute",
          top: "54%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          zIndex: 5,
          width: "100%",
          padding: "0 1rem",
        }}
      >
        <div
          className="hero-title"
          style={{
            color: "#FFFFFF",
            fontFamily: "var(--font-minecraft), 'Minecraftia', monospace",
            fontSize: "clamp(1.5rem, 5vw, 3rem)",
            fontWeight: "bold",
            textShadow:
              "4px 4px 0px #4C1D95",
            marginBottom: "1rem",
          }}
        >
          Welcome To CodeWorld
        </div>
        <p
          style={{
            color: "#FFFFFF",
            fontSize: "clamp(1rem, 2.2vw, 1.35rem)",
            maxWidth: "800px",
            margin: "0 auto 2rem",
            lineHeight: 1.4,
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontWeight: "700",
            textShadow: "0 2px 4px rgba(0,0,0,0.3)",
          }}
        >
          Learn faster with a community that builds, shares, and grows together.
          <br />
          Stop watching. Start building.
        </p>
        <Link href="/user-flow" style={{ display: "inline-block", marginTop: "1.5rem" }}>
          <button
            type="button"
            style={{
              padding: "0.75rem 1.75rem",
              backgroundColor: "#7C3AED",
              color: "#FFFFFF",
              fontFamily: "var(--font-minecraft), 'Minecraftia', monospace",
              fontSize: "clamp(0.85rem, 2.25vw, 1.1rem)",
              fontWeight: "bold",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              textTransform: "capitalize",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#6D28D9";
              e.currentTarget.style.transform = "translateY(2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#7C3AED";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Start Now
          </button>
        </Link>
      </div>
      {/* Gradient fade at bottom for smooth scroll transition */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "120px",
          background: "linear-gradient(to bottom, transparent, rgba(10, 10, 12, 0.6), #0a0a0c)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />
    </div>
  );
}
