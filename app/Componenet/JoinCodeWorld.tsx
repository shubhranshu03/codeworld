"use client";

const FEATURES = [
  {
    icon: "book",
    color: "#5dade2",
    title: "Full access to all courses",
    description:
      "Unlock every course on CodeWorld—from Python and JavaScript to Data Structures, Git, and beyond. Learn at your own pace with structured, beginner-friendly content.",
  },
  {
    icon: "certificate",
    color: "#58d68d",
    title: "Course certificates",
    description:
      "Earn certificates as you complete courses. Showcase your skills in HTML, CSS, Java, AI, and more to boost your profile and career readiness.",
  },
  {
    icon: "mentor",
    color: "#5dade2",
    title: "Code mentors",
    description:
      "Get personalized feedback on your projects and connect with mentors who can guide you through tough concepts and code reviews when you need them.",
  },
  {
    icon: "ai",
    color: "#ec7063",
    title: "AI-powered practice",
    description:
      "Stuck on a problem? Use our AI assistant to debug code, get hints, and receive practice exercises tailored to your current level and goals.",
  },
  {
    icon: "build",
    color: "#5dade2",
    title: "Build & host projects",
    description:
      "Build real projects, run code in the browser, and host your creations right on CodeWorld—no extra setup or downloads required.",
  },
  {
    icon: "community",
    color: "#f5b041",
    title: "CodeWorld community",
    description:
      "Join learners worldwide for live workshops, coding challenges, and community events. Stay motivated and grow together.",
  },
];

function FeatureIcon({ type, color }: { type: string; color: string }) {
  const size = 40;
  const common = { stroke: color, strokeWidth: 1.8, fill: "none" };
  if (type === "book")
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" {...common}>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <path d="M8 7h8M8 11h8" />
      </svg>
    );
  if (type === "certificate")
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" {...common}>
        <path d="M12 15l4 2.5v-5l-4-2.5-4 2.5v5l4-2.5z" />
        <path d="M9 12l-4 2.5v5l4-2.5 4 2.5v-5L9 12z" />
        <path d="M15 12l4 2.5v5l-4-2.5-4 2.5v-5l4-2.5z" />
        <circle cx="12" cy="9" r="2" />
      </svg>
    );
  if (type === "mentor")
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" {...common}>
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    );
  if (type === "ai")
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" {...common}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M8 10h.01M12 10h.01M16 10h.01" />
      </svg>
    );
  if (type === "build")
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" {...common}>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  if (type === "community")
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" {...common}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  return null;
}

export default function JoinCodeWorld() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "100%",
        padding: "clamp(3rem, 8vw, 5rem) clamp(1rem, 4vw, 2rem)",
        fontFamily: "var(--font-minecraft), 'Minecraftia', sans-serif",
        background: `
          linear-gradient(to bottom, #000 0%, transparent 15%),
          linear-gradient(to top, #000 0%, transparent 10%),
          radial-gradient(ellipse 120% 100% at 50% -10%, rgba(255,255,255,0.14) 0%, transparent 50%),
          radial-gradient(ellipse 80% 60% at 90% 110%, rgba(147,112,219,0.2) 0%, transparent 45%),
          radial-gradient(ellipse 60% 80% at 10% 50%, rgba(93,173,226,0.12) 0%, transparent 50%),
          linear-gradient(135deg, #000000 0%, #0f0c29 25%, #302b63 50%, #24243e 75%, #16213e 100%)
        `,
        overflow: "hidden",
      }}
    >
      <div style={{ position: "relative", zIndex: 1, maxWidth: "1000px", margin: "0 auto" }}>
        <h2
          style={{
            color: "#fff",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "1rem",
          }}
        >
          Join CodeWorld
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.9)",
            fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
            textAlign: "center",
            lineHeight: 1.6,
            maxWidth: "640px",
            margin: "0 auto 2.5rem",
            fontFamily: "system-ui, -apple-system, sans-serif",
          }}
        >
          Make the move into tech with unlimited learning, CodeWorld perks, and
          support built around your goals. Starting at just $9.99/month.{" "}
          <a
            href="#"
            style={{
              color: "#5dade2",
              textDecoration: "underline",
              fontWeight: 500,
            }}
          >
            Learn more
          </a>
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            gap: "clamp(1.5rem, 3vw, 2rem)",
            marginBottom: "2.5rem",
          }}
        >
          {FEATURES.map((f) => (
            <div
              key={f.title}
              style={{
                padding: "1.5rem",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div style={{ marginBottom: "1rem" }}>
                <FeatureIcon type={f.icon} color={f.color} />
              </div>
              <h3
                style={{
                  color: "#fff",
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                  marginBottom: "0.5rem",
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: "0.9rem",
                  lineHeight: 1.5,
                  margin: 0,
                  fontFamily: "system-ui, -apple-system, sans-serif",
                }}
              >
                {f.description}
              </p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <button
            type="button"
            className="join-codeworld-btn"
            style={{
              padding: "0.75rem 2rem",
              backgroundColor: "#7C3AED",
              color: "#FFFFFF",
              fontFamily: "inherit",
              fontSize: "1rem",
              fontWeight: "bold",
              border: "none",
              borderRadius: "8px",
              boxShadow: "4px 4px 0px rgba(255,255,255,0.2)",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#6D28D9";
              e.currentTarget.style.transform = "translateY(2px)";
              e.currentTarget.style.boxShadow = "2px 2px 0px rgba(255,255,255,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#7C3AED";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "4px 4px 0px rgba(255,255,255,0.2)";
            }}
          >
            Join CodeWorld now
          </button>
        </div>
      </div>
    </section>
  );
}
