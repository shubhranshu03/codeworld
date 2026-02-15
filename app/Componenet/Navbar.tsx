"use client";

import { useTheme } from "../context/ThemeContext";
import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = ["Course", "Blog", "Practice", "Pricing"];
const MOBILE_BREAKPOINT = 768;

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const [isMobile, setIsMobile] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navStyle = {
    position: "fixed" as const,
    top: 0,
    left: 0,
    right: 0,
    width: "100%",
    maxWidth: "100vw",
    zIndex: 20,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "clamp(0.5rem, 2vw, 0.75rem) clamp(1rem, 4vw, 1.5rem)",
    backgroundColor: isScrolled
      ? (isDark ? "rgba(10, 10, 12, 0.95)" : "rgba(255, 255, 255, 0.95)")
      : "transparent",
    borderBottom: "none",
    fontFamily: "var(--font-minecraft), 'Minecraftia', monospace",
    transition: "background-color 0.3s ease",
  };

  const textColor = isDark ? "#fff" : "#171717";
  const iconColor = isDark ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.85)";

  return (
    <nav className="app-nav" style={navStyle}>
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "32px",
            height: "32px",
            borderRadius: "6px",
            backgroundColor: "#7C3AED",
            color: "#fff",
            fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
            fontWeight: "bold",
          }}
        >
          C
        </span>
        <span
          style={{
            color: textColor,
            fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
            fontWeight: "bold",
            textShadow: isDark ? "0 0 8px rgba(255,255,255,0.3)" : "none",
          }}
        >
          CodeWorld
        </span>
      </div>

      {/* Center nav links - hidden on mobile */}
      {!isMobile && (
        <div
          className="app-nav-center"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "clamp(0.75rem, 2vw, 1.75rem)",
            flexWrap: "wrap",
          }}
        >
          {navLinks.map((label) => (
            <Link
              key={label}
              href={label === "Dashboard" ? "/dashboard" : label === "Practice" ? "/user-flow" : label === "Pricing" ? "/pricing" : "#"}
              className="inline-flex items-center gap-1 text-inherit no-underline"
            >
              <button
                type="button"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.25rem",
                  background: "none",
                  border: "none",
                  color: textColor,
                  fontFamily: "inherit",
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  padding: "0.25rem 0",
                }}
              >
                {label}
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  style={{ flexShrink: 0 }}
                >
                  <path
                    d="M2 3.5L5 6.5L8 3.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                </svg>
              </button>
            </Link>
          ))}
        </div>
      )}

      {/* Right: icons + button */}
      <div
        className="app-nav-right"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "clamp(0.5rem, 1.5vw, 1rem)",
          flexShrink: 0,
        }}
      >
        <button
          type="button"
          aria-label="Search"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "36px",
            height: "36px",
            background: "none",
            border: "none",
            color: iconColor,
            cursor: "pointer",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
        </button>
        <button
          type="button"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={(e) => {
            e.stopPropagation();
            toggleTheme();
          }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "36px",
            height: "36px",
            background: "none",
            border: "none",
            color: iconColor,
            cursor: "pointer",
          }}
        >
          {isDark ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
        {!isMobile && (
          <Link href="/signup">
            <button
              style={{
                padding: "0.5rem 1.25rem",
                backgroundColor: "#7C3AED",
                color: "#FFFFFF",
                fontFamily: "var(--font-minecraft), 'Minecraftia', monospace",
                fontSize: "0.85rem",
                fontWeight: "bold",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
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
              Sign Up
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
}
