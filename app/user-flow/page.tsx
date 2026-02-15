"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type FlowStage = "intro" | "selection" | "loading" | "reveal";

interface Course {
    id: string;
    title: string;
    tagline: string;
    category: string;
    pages: any[];
    lastModified: string;
    status: "Draft" | "Published";
}

export default function UserFlowPage() {
    const [stage, setStage] = useState<FlowStage>("intro");
    const [level, setLevel] = useState<string>("");
    const [progress, setProgress] = useState(0);
    const [courses, setCourses] = useState<Course[]>([]);
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const router = useRouter();

    // Fetch courses from localStorage
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("codeworld-courses") || "[]");
        const publishedCourses = saved.filter((c: Course) => c.status === "Published");
        setCourses(publishedCourses);

        // Select a random course or the first one
        if (publishedCourses.length > 0) {
            const randomIndex = Math.floor(Math.random() * publishedCourses.length);
            setSelectedCourse(publishedCourses[randomIndex]);
        }
    }, []);

    // Handling Stage Transitions
    useEffect(() => {
        if (stage === "intro") {
            const video = videoRef.current;
            if (!video) return;

            const handleVideoEnded = () => {
                setStage("selection");
            };

            video.addEventListener("ended", handleVideoEnded);
            return () => video.removeEventListener("ended", handleVideoEnded);
        }

        if (stage === "loading") {
            const duration = 3500; // 3.5 seconds
            const interval = 50;
            const step = (100 / (duration / interval));

            const timer = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(timer);
                        return 100;
                    }
                    return prev + step;
                });
            }, interval);

            const timeout = setTimeout(() => {
                setStage("reveal");
            }, duration);

            return () => {
                clearInterval(timer);
                clearTimeout(timeout);
            };
        }
    }, [stage]);

    const handleLevelSelect = (selectedLevel: string) => {
        setLevel(selectedLevel);
        setStage("loading");
    };

    return (
        <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center font-sans">
            {/* STAGE 1: INTRO VIDEO */}
            {stage === "intro" && (
                <video
                    ref={videoRef}
                    autoPlay
                    muted={false}
                    playsInline
                    className="absolute top-0 left-0 w-full h-full object-cover z-0"
                >
                    <source src="/Home/user3.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            )}

            {/* STAGE 2: LEVEL SELECTION */}
            {stage === "selection" && (
                <div className="relative z-10 text-center px-6 max-w-4xl w-full animate-in fade-in slide-in-from-bottom-5 duration-1000">
                    <h2
                        className="text-white text-3xl md:text-5xl font-bold mb-4"
                        style={{ fontFamily: "var(--font-minecraft), monospace" }}
                    >
                        Fine-tuning your experience
                    </h2>
                    <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
                        Choose your current coding level to help us prepare the perfect curriculum for you.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4">
                        {[
                            { id: "beginner", title: "Beginner", color: "#4ade80" },
                            { id: "intermediate", title: "Intermediate", color: "#60a5fa" },
                            { id: "advance", title: "Advance", color: "#c084fc" }
                        ].map((opt) => (
                            <button
                                key={opt.id}
                                onClick={() => handleLevelSelect(opt.id)}
                                className="px-6 md:px-10 py-3 md:py-4 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-base md:text-lg hover:bg-[#7C3AED] hover:border-[#7C3AED] transition-all duration-300 transform hover:scale-105 active:scale-95"
                                style={{ fontFamily: "var(--font-minecraft), monospace" }}
                            >
                                {opt.title}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* STAGE 3: LOADING STATE */}
            {stage === "loading" && (
                <div className="relative z-10 text-center px-6 max-w-lg w-full">
                    <h2
                        className="text-white text-xl md:text-3xl font-bold mb-8 animate-pulse"
                        style={{ fontFamily: "var(--font-minecraft), monospace", lineHeight: "1.3" }}
                    >
                        We are creating best course for you
                    </h2>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden border border-white/5">
                        <div
                            className="h-full bg-gradient-to-r from-[#7C3AED] to-[#A78BFA] transition-all duration-300 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <p className="text-white/40 mt-4 text-sm font-mono uppercase tracking-widest">
                        Level: {level} ... {Math.round(progress)}%
                    </p>
                </div>
            )}

            {/* STAGE 4: REVEAL ALL COURSES */}
            {stage === "reveal" && (
                <div className="relative z-10 w-full max-w-6xl px-6 animate-in fade-in zoom-in duration-1000">
                    {courses.length > 0 ? (
                        <div className="space-y-8">
                            {/* Header */}
                            <div className="text-center">
                                <h2
                                    className="text-white text-3xl md:text-5xl font-bold mb-4"
                                    style={{ fontFamily: "var(--font-minecraft), monospace" }}
                                >
                                    Choose Your Path
                                </h2>
                                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                                    Select a course that matches your interests and start your learning journey.
                                </p>
                            </div>

                            {/* Course Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {courses.map((course, index) => (
                                    <article
                                        key={course.id}
                                        style={{
                                            backgroundColor: "#1a1a1c",
                                            borderRadius: "16px",
                                            overflow: "hidden",
                                            border: "1px solid rgba(255,255,255,0.1)",
                                            boxShadow: "0 20px 40px rgba(0,0,0,0.6), 0 0 20px rgba(124, 58, 237, 0.2)",
                                            animationDelay: `${index * 100}ms`
                                        }}
                                        className="animate-in slide-in-from-bottom-4 duration-500"
                                    >
                                        {/* Card Header with Gradient */}
                                        <div
                                            style={{
                                                height: "150px",
                                                background: "linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)",
                                                position: "relative",
                                                overflow: "hidden",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center"
                                            }}
                                        >
                                            <div style={{
                                                fontSize: "3rem",
                                                fontWeight: "bold",
                                                color: "rgba(255,255,255,0.15)",
                                                fontFamily: "var(--font-minecraft), monospace",
                                                textTransform: "uppercase"
                                            }}>
                                                {course.category}
                                            </div>
                                        </div>

                                        {/* Card Body */}
                                        <div style={{ padding: "1.5rem" }}>
                                            <span
                                                style={{
                                                    color: "rgba(255,255,255,0.5)",
                                                    fontSize: "0.7rem",
                                                    textTransform: "uppercase",
                                                    letterSpacing: "0.1em",
                                                    fontWeight: "600"
                                                }}
                                            >
                                                {course.category}
                                            </span>
                                            <h3
                                                style={{
                                                    color: "#FFFFFF",
                                                    fontSize: "1.25rem",
                                                    fontWeight: "bold",
                                                    margin: "0.5rem 0 0.75rem",
                                                    fontFamily: "var(--font-minecraft), monospace",
                                                    lineHeight: "1.2"
                                                }}
                                            >
                                                {course.title}
                                            </h3>
                                            <p
                                                style={{
                                                    color: "rgba(255,255,255,0.7)",
                                                    fontSize: "0.9rem",
                                                    lineHeight: 1.6,
                                                    margin: "0 0 1rem",
                                                    display: "-webkit-box",
                                                    WebkitLineClamp: 3,
                                                    WebkitBoxOrient: "vertical",
                                                    overflow: "hidden"
                                                }}
                                            >
                                                {course.tagline}
                                            </p>
                                            <div className="flex items-center gap-2 mb-6">
                                                <span className="px-2 py-1 bg-white/10 rounded text-white/60 text-xs font-bold uppercase">
                                                    {course.pages.length} Modules
                                                </span>
                                                <span className="px-2 py-1 bg-green-500/20 rounded text-green-400 text-xs font-bold uppercase">
                                                    Published
                                                </span>
                                            </div>

                                            <button
                                                onClick={() => router.push(`/courses/${course.id}`)}
                                                style={{
                                                    display: "block",
                                                    width: "100%",
                                                    padding: "0.75rem",
                                                    backgroundColor: "#7C3AED",
                                                    color: "#FFFFFF",
                                                    fontFamily: "var(--font-minecraft), 'Minecraftia', monospace",
                                                    fontSize: "0.9rem",
                                                    fontWeight: "bold",
                                                    border: "none",
                                                    borderRadius: "8px",
                                                    cursor: "pointer",
                                                    transition: "all 0.2s",
                                                    boxShadow: "0 4px 10px rgba(124, 58, 237, 0.4)"
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.backgroundColor = "#6D28D9";
                                                    e.currentTarget.style.transform = "translateY(-2px)";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.backgroundColor = "#7C3AED";
                                                    e.currentTarget.style.transform = "translateY(0)";
                                                }}
                                            >
                                                Start Learning
                                            </button>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="text-center text-white p-8 bg-white/5 rounded-2xl border border-white/10 max-w-md mx-auto">
                            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-minecraft)" }}>
                                No Courses Available
                            </h3>
                            <p className="text-white/60 mb-6">
                                There are no published courses yet. Please create and publish a course from the dashboard.
                            </p>
                            <button
                                onClick={() => router.push("/")}
                                className="px-6 py-3 bg-[#7C3AED] text-white rounded-xl font-bold hover:bg-[#6D28D9] transition-all"
                            >
                                Go to Home
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Skip/Exit Button (Always visible) */}
            <button
                onClick={() => router.push("/")}
                className="absolute top-8 left-8 z-20 text-white/50 hover:text-white transition-colors flex items-center gap-2 font-mono uppercase text-xs tracking-tighter"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                <span>Exit Flow</span>
            </button>
        </div>
    );
}
