"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "./Navbar";

const CROSSFADE_DURATION = 1.5; // seconds for smoother crossfade

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);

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

      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 1
        }}
      >
        <source src="/Home/video2.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay for Readability */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)",
          zIndex: 2
        }}
      />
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
