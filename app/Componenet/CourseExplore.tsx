"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const CATEGORIES = ["All", "AI", "CSS", "Java", "Git", "DSA", "HTML"] as const;

const COURSES = [
  {
    id: "1",
    title: "Python",
    category: "All",
    description:
      "Learn programming fundamentals such as variables, control flow, and loops with the most popular language for beginners.",
    tag: "BEGINNER",
    color: "#2d5a27",
    video: null as string | null,
  },
  {
    id: "2",
    title: "HTML",
    category: "HTML",
    description:
      "Create your first website with HTML, the building blocks of the web and dive into the structure of web pages.",
    tag: "BEGINNER",
    color: "#e34c26",
    video: "/Home/html%20(1).mp4",
  },
  {
    id: "3",
    title: "CSS",
    category: "CSS",
    description:
      "Learn to use CSS selectors and properties to stylize your HTML pages with colors, fonts, and layouts.",
    tag: "BEGINNER",
    color: "#264de4",
    video: "/Home/css%20(1).mp4",
  },
  {
    id: "4",
    title: "JavaScript",
    category: "All",
    description:
      "Add interactivity to your websites with JavaScript. Master the language of the browser.",
    tag: "BEGINNER",
    color: "#f7df1e",
    video: null as string | null,
  },
  {
    id: "5",
    title: "Java",
    category: "Java",
    description:
      "Build robust applications with Java. Learn object-oriented programming and the JVM ecosystem.",
    tag: "BEGINNER",
    color: "#ed8b00",
    video: "/Home/java%20(1).mp4",
  },
  {
    id: "6",
    title: "Git",
    category: "Git",
    description:
      "Master version control with Git. Track changes, collaborate with others, and manage your codebase.",
    tag: "BEGINNER",
    color: "#f05032",
    video: "/Home/git%20(1).mp4",
  },
  {
    id: "7",
    title: "DSA",
    category: "DSA",
    description:
      "Data Structures and Algorithms. Learn arrays, linked lists, trees, graphs, and problem-solving patterns.",
    tag: "INTERMEDIATE",
    color: "#6c5ce7",
    video: "/Home/dsa%20(1).mp4",
  },
  {
    id: "8",
    title: "AI",
    category: "AI",
    description:
      "Introduction to Artificial Intelligence. Explore machine learning basics and practical AI applications.",
    tag: "BEGINNER",
    color: "#00b894",
    video: "/Home/ai%20(1).mp4",
  },
  {
    id: "9",
    title: "React",
    category: "All",
    description:
      "Build modern user interfaces with React. Components, hooks, and state management.",
    tag: "INTERMEDIATE",
    color: "#61dafb",
    video: null as string | null,
  },
];

export default function CourseExplore() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [dynamicCourses, setDynamicCourses] = useState<any[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Reveal Observer
    const el = sectionRef.current;
    if (el) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setIsVisible(true);
        },
        { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }
  }, []);

  useEffect(() => {
    // Dynamic Data Loading
    const saved = JSON.parse(localStorage.getItem("codeworld-courses") || "[]");
    setDynamicCourses(saved.filter((c: any) => c.status === "Published"));
  }, []);

  const allCourses = [
    ...COURSES.map(c => ({
      ...c,
      tagline: c.description
    })),
    ...dynamicCourses
  ];

  const filteredCourses = allCourses.filter((course) => {
    const matchCategory =
      activeCategory === "All" || course.category === activeCategory;
    const matchSearch =
      search.trim() === "" ||
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      (course.tagline || "").toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <section
      ref={sectionRef}
      className="course-section-reveal"
      style={{
        background: "linear-gradient(180deg, #0a0a0c 0%, #000000 100%)",
        minHeight: "100vh",
        width: "100%",
        maxWidth: "100%",
        padding: "clamp(2rem, 5vw, 4rem) clamp(1rem, 4vw, 2.5rem) clamp(3rem, 6vw, 5rem)",
        fontFamily: "var(--font-minecraft), 'Minecraftia', sans-serif",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), background 0.3s ease",
      }}
    >
      <div style={{ width: "100%", maxWidth: "1600px", margin: "0 auto" }}>
        {/* Header */}
        <h2
          style={{
            color: "#fff",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "0.75rem",
            lineHeight: 1.2,
          }}
        >
          Enter CodeWorld — Your coding adventure starts here
        </h2>
        <p
          className="course-section-subtitle"
          style={{
            color: "rgba(255,255,255,0.85)",
            fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
            textAlign: "center",
            maxWidth: "600px",
            margin: "0 auto 2.5rem",
            lineHeight: 1.5,
          }}
        >
          Play through interactive lessons, unlock projects, and level up your
          skills step by step.
        </p>

        {/* Search + Categories */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              flex: "1 1 200px",
              minWidth: "min(200px, 100%)",
              maxWidth: "100%",
              padding: "0.6rem 1rem",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.05)",
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="2"
              className="opacity-50"
              style={{ flexShrink: 0, marginRight: "0.5rem" }}
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                flex: 1,
                background: "none",
                border: "none",
                color: "#fff",
                fontSize: "0.95rem",
                outline: "none",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              alignItems: "center",
            }}
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "0.5rem 1rem",
                  borderRadius: "9999px",
                  border:
                    activeCategory === cat
                      ? "1px solid #7C3AED"
                      : "1px solid rgba(255,255,255,0.4)",
                  background: activeCategory === cat ? "#7C3AED" : "transparent",
                  color: "#fff",
                  fontFamily: "inherit",
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  if (activeCategory !== cat) {
                    e.currentTarget.style.borderColor = "#7C3AED";
                    e.currentTarget.style.background = "rgba(124, 58, 237, 0.1)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeCategory !== cat) {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)";
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Course grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))",
            gap: "clamp(1rem, 2vw, 1.5rem)",
          }}
        >
          {filteredCourses.map((course) => (
            <article
              key={course.id}
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                background: "color-mix(in srgb, var(--foreground) 4%, var(--background))",
                border: "1px solid color-mix(in srgb, var(--foreground) 8%, transparent)",
                cursor: "pointer",
                transition: "transform 0.2s, box-shadow 0.2s, background 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  height: "140px",
                  background: course.color,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {course.video ? (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                    src={course.video}
                  />
                ) : (
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "100%",
                      height: "100%",
                      fontSize: "2.5rem",
                      color: "rgba(255,255,255,0.9)",
                      fontWeight: "bold",
                    }}
                  >
                    {course.title.slice(0, 2)}
                  </span>
                )}
              </div>
              <div style={{ padding: "1.25rem" }}>
                <span
                  style={{
                    color: "var(--foreground)",
                    opacity: 0.5,
                    fontSize: "0.75rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  COURSE
                </span>
                <h3
                  style={{
                    color: "var(--foreground)",
                    fontSize: "1.25rem",
                    fontWeight: "bold",
                    margin: "0.25rem 0 0.5rem",
                  }}
                >
                  {course.title}
                </h3>
                <p
                  style={{
                    color: "var(--foreground)",
                    opacity: 0.8,
                    fontSize: "0.9rem",
                    lineHeight: 1.5,
                    margin: 0,
                    fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
                    fontWeight: "normal",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical" as const,
                    overflow: "hidden",
                  }}
                >
                  {course.tagline}
                </p>
                <span
                  style={{
                    display: "inline-block",
                    marginTop: "0.75rem",
                    padding: "0.2rem 0.5rem",
                    borderRadius: "4px",
                    background: "color-mix(in srgb, var(--foreground) 10%, transparent)",
                    color: "var(--foreground)",
                    fontSize: "0.7rem",
                    fontWeight: "bold",
                  }}
                >
                  {course.tag}
                </span>
                <Link href={`/courses/${course.id}`}>
                  <button
                    style={{
                      display: "block",
                      width: "100%",
                      marginTop: "1.25rem",
                      padding: "0.6rem",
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
                    Start Adventure
                  </button>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <p
            style={{
              color: "rgba(255,255,255,0.6)",
              textAlign: "center",
              padding: "3rem",
            }}
          >
            No courses match your search.
          </p>
        )}
      </div>
    </section>
  );
}
