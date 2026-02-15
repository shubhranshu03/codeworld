"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { useTheme } from "../../context/ThemeContext";
import confetti from "canvas-confetti";
import Swal from "sweetalert2";
import {
    ArrowLeft, BookOpen, ChevronRight,
    FileText, Rocket, Sparkles, Clock, Lightbulb,
    Sun, Moon, CheckCircle2
} from "lucide-react";
import Link from "next/link";
import CodeEditor from "../../components/CodeEditor";

interface Course {
    id: string;
    title: string;
    tagline: string;
    category: string;
    pages: {
        title: string;
        content: string;
        hint?: {
            text: string;
            image: string;
            isActive: boolean;
        };
        quiz: any[];
    }[];
    lastModified: string;
    status: "Draft" | "Published";
}

const CourseQuiz = ({ quiz, isDark, onComplete }: { quiz: any[], isDark: boolean, onComplete: () => void }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<number, number | null>>({});
    const [isCompleted, setIsCompleted] = useState(false);

    // Randomize options once per quiz
    const [randomizedQuiz] = useState(() => {
        if (!quiz || quiz.length === 0) return [];
        return quiz.map(q => {
            const shuffled = q.options.map((opt: string, idx: number) => ({ opt, originalIdx: idx }));
            // Fisher-Yates shuffle
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
            const newCorrectIndex = shuffled.findIndex((item: { opt: string; originalIdx: number }) => item.originalIdx === q.correctIndex);
            return {
                question: q.question,
                options: shuffled.map((item: { opt: string; originalIdx: number }) => item.opt),
                correctIndex: newCorrectIndex
            };
        });
    });

    const triggerConfetti = useCallback(() => {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const playSound = () => {
            const audio = new Audio("/Home/f.wav");
            audio.volume = 0.5;
            audio.play().catch(e => console.log("Audio play deferred"));
        };

        // First burst immediately
        playSound();
        confetti({ ...defaults, particleCount: 50, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount: 50, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            playSound();
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 500);
    }, []);

    useEffect(() => {
        const totalQuestions = randomizedQuiz.length;
        const answeredCount = Object.keys(answers).length;

        if (totalQuestions > 0 && answeredCount === totalQuestions) {
            const allCorrect = randomizedQuiz.every((q, idx) => answers[idx] === q.correctIndex);
            if (allCorrect && !isCompleted) {
                setIsCompleted(true);
                triggerConfetti();
                setTimeout(onComplete, 3000);
            }
        }
    }, [answers, randomizedQuiz, isCompleted, triggerConfetti, onComplete]);

    if (!quiz || quiz.length === 0) return null;

    if (isCompleted) {
        return <div className="h-64 flex items-center justify-center" />;
    }

    const currentQuestion = randomizedQuiz[currentQuestionIndex];
    const selectedOpt = answers[currentQuestionIndex] ?? null;
    const isCorrect = selectedOpt === currentQuestion.correctIndex;
    const totalQuestions = randomizedQuiz.length;

    const handleNext = () => {
        if (currentQuestionIndex < totalQuestions - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        }
    };

    const handlePrevious = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prev => prev - 1);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* Progress Indicator */}
            <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                    <span className={`font-bold ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                        Question {currentQuestionIndex + 1} of {totalQuestions}
                    </span>
                    <span className={`${isDark ? "text-gray-400" : "text-gray-600"}`}>
                        {Object.keys(answers).length} / {totalQuestions} answered
                    </span>
                </div>
                <div className={`h-2 rounded-full overflow-hidden ${isDark ? "bg-white/5" : "bg-gray-200"}`}>
                    <div
                        className="h-full bg-gradient-to-r from-[#7C3AED] to-[#A78BFA] transition-all duration-500"
                        style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
                    />
                </div>
            </div>

            {/* Question Card */}
            <div className="animate-in slide-in-from-right-4 duration-500">
                <div className="space-y-6">
                    <div className="flex gap-4">
                        <span className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${selectedOpt !== null
                            ? (isCorrect ? "bg-green-500 text-white" : "bg-red-500 text-white")
                            : "bg-[#7C3AED]/10 text-[#7C3AED]"
                            }`}>
                            {currentQuestionIndex + 1}
                        </span>
                        <h4 className="text-2xl font-bold font-minecraft pt-1">{currentQuestion.question}</h4>
                    </div>

                    <div className="grid grid-cols-1 gap-4 ml-0 md:ml-14">
                        {currentQuestion.options.map((opt: string, optIdx: number) => (
                            <button
                                key={optIdx}
                                disabled={selectedOpt !== null}
                                onClick={() => setAnswers(prev => ({ ...prev, [currentQuestionIndex]: optIdx }))}
                                className={`p-6 rounded-2xl border-2 text-left transition-all ${selectedOpt === optIdx
                                    ? isCorrect
                                        ? "border-green-500 bg-green-500/10 text-green-500 shadow-[0_0_20px_rgba(34,197,94,0.2)]"
                                        : "border-red-500 bg-red-500/10 text-red-500"
                                    : selectedOpt !== null && optIdx === currentQuestion.correctIndex
                                        ? "border-green-500 bg-green-500/10 text-green-500"
                                        : isDark
                                            ? "border-white/10 bg-white/5 text-gray-300 hover:border-[#7C3AED]/50 hover:bg-[#7C3AED]/5"
                                            : "border-gray-200 bg-gray-50 text-gray-700 hover:border-[#7C3AED]/50 hover:bg-[#7C3AED]/5"
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    <span className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${selectedOpt === optIdx
                                        ? isCorrect
                                            ? "bg-green-500 text-white"
                                            : "bg-red-500 text-white"
                                        : selectedOpt !== null && optIdx === currentQuestion.correctIndex
                                            ? "bg-green-500 text-white"
                                            : isDark
                                                ? "bg-white/10 text-gray-400"
                                                : "bg-gray-200 text-gray-600"
                                        }`}>
                                        {String.fromCharCode(65 + optIdx)}
                                    </span>
                                    <span className="text-base font-medium flex-1">{opt}</span>
                                    {selectedOpt === optIdx && (
                                        isCorrect ? <Sparkles size={20} /> : <div className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold">!</div>
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between gap-4">
                <button
                    onClick={handlePrevious}
                    disabled={currentQuestionIndex === 0}
                    className={`px-6 py-3 rounded-xl font-bold font-minecraft transition-all flex items-center gap-2 border-2 border-b-[6px] active:border-b-2 active:translate-y-[4px] ${currentQuestionIndex === 0
                        ? "opacity-30 cursor-not-allowed border-transparent bg-gray-500/10 text-gray-400"
                        : isDark
                            ? "border-blue-500/30 bg-blue-500/10 text-blue-400 hover:border-blue-500 hover:bg-blue-500/20"
                            : "border-blue-200 bg-blue-50 text-blue-600 hover:border-blue-300"
                        }`}
                >
                    ← Previous
                </button>

                <div className="flex gap-2">
                    {randomizedQuiz.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentQuestionIndex(idx)}
                            className={`w-3 h-3 rounded-full transition-all ${idx === currentQuestionIndex
                                ? "bg-[#7C3AED] scale-125"
                                : answers[idx] !== undefined
                                    ? "bg-green-500"
                                    : isDark
                                        ? "bg-white/20 hover:bg-white/40"
                                        : "bg-gray-300 hover:bg-gray-400"
                                }`}
                        />
                    ))}
                </div>

                <button
                    onClick={handleNext}
                    disabled={currentQuestionIndex === totalQuestions - 1}
                    className={`px-6 py-3 rounded-xl font-bold font-minecraft transition-all flex items-center gap-2 border-2 border-b-[6px] active:border-b-2 active:translate-y-[4px] ${currentQuestionIndex === totalQuestions - 1
                        ? "opacity-30 cursor-not-allowed border-transparent bg-gray-500/10 text-gray-400"
                        : "border-[#7C3AED] bg-[#7C3AED] text-white hover:brightness-110"
                        }`}
                >
                    Next →
                </button>
            </div>
        </div>
    );
};

export default function CourseDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    const [course, setCourse] = useState<Course | null>(null);
    const [activePageIndex, setActivePageIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [showQuiz, setShowQuiz] = useState(false);
    const [completedPages, setCompletedPages] = useState<Set<number>>(new Set());
    const contentRef = useRef<HTMLDivElement>(null);

    // Static courses data (mirrors CourseExplore.tsx but with content)
    const STATIC_COURSES: Course[] = [
        {
            id: "1",
            title: "Python",
            tagline: "Learn programming fundamentals with Python.",
            category: "All",
            status: "Published",
            lastModified: "2024-01-01",
            pages: [
                {
                    title: "Introduction to Python",
                    content: "<h1>Welcome to Python!</h1><p>Python is a high-level, interpreted programming language known for its easy readability.</p><pre><code>print('Hello, World!')</code></pre>",
                    quiz: [
                        {
                            question: "What is the correct file extension for Python files?",
                            options: [".py", ".pt", ".pyt", ".python"],
                            correctIndex: 0
                        }
                    ]
                }
            ]
        },
        {
            id: "2",
            title: "HTML",
            tagline: "Create your first website with HTML.",
            category: "HTML",
            status: "Published",
            lastModified: "2024-01-01",
            pages: [
                {
                    title: "HTML Basics",
                    content: "<h1>Introduction to HTML</h1><p>HTML stands for HyperText Markup Language. It is the standard markup language for documents designed to be displayed in a web browser.</p><pre><code>&lt;!DOCTYPE html&gt;\n&lt;html&gt;\n&lt;body&gt;\n\n&lt;h1&gt;My First Heading&lt;/h1&gt;\n&lt;p&gt;My first paragraph.&lt;/p&gt;\n\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>",
                    quiz: [
                        {
                            question: "What does HTML stand for?",
                            options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyper Tool Markup Language"],
                            correctIndex: 0
                        }
                    ]
                }
            ]
        },
        // Add placeholders for other static IDs to prevent crashes, or copy full content if available
        { id: "3", title: "CSS", tagline: "Style your websites.", category: "CSS", status: "Published", lastModified: "", pages: [{ title: "CSS Intro", content: "<h1>CSS Content</h1>", quiz: [] }] },
        { id: "4", title: "JavaScript", tagline: "Make it interactive.", category: "All", status: "Published", lastModified: "", pages: [{ title: "JS Intro", content: "<h1>JS Content</h1>", quiz: [] }] },
        { id: "5", title: "Java", tagline: "Build robust apps.", category: "Java", status: "Published", lastModified: "", pages: [{ title: "Java Intro", content: "<h1>Java Content</h1>", quiz: [] }] },
        { id: "6", title: "Git", tagline: "Version control.", category: "Git", status: "Published", lastModified: "", pages: [{ title: "Git Intro", content: "<h1>Git Content</h1>", quiz: [] }] },
        { id: "7", title: "DSA", tagline: "Algorithms.", category: "DSA", status: "Published", lastModified: "", pages: [{ title: "DSA Intro", content: "<h1>DSA Content</h1>", quiz: [] }] },
        { id: "8", title: "AI", tagline: "Artificial Intelligence.", category: "AI", status: "Published", lastModified: "", pages: [{ title: "AI Intro", content: "<h1>AI Content</h1>", quiz: [] }] },
        { id: "9", title: "React", tagline: "Modern UI.", category: "All", status: "Published", lastModified: "", pages: [{ title: "React Intro", content: "<h1>React Content</h1>", quiz: [] }] },
    ];

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("codeworld-courses") || "[]");
        let found = saved.find((c: any) => c.id === id);

        // Fallback to static courses if not found in localStorage
        if (!found) {
            found = STATIC_COURSES.find(c => c.id === id);
        }

        if (found) {
            setCourse(found);
        } else {
            // Allow a brief moment before redirecting, or just show a "Not Found" state
            // router.push("/"); 
            // Commented out redirect to debug if it's just slow loading
        }
        setIsLoading(false);
    }, [id, router]);

    // Add copy buttons to code blocks
    useEffect(() => {
        if (!contentRef.current) return;

        const codeBlocks = contentRef.current.querySelectorAll('pre');

        codeBlocks.forEach((pre) => {
            // Skip if button already exists
            if (pre.querySelector('.copy-button')) return;

            const button = document.createElement('button');
            button.className = 'copy-button';
            button.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
            `;

            button.style.cssText = `
                position: absolute;
                top: 8px;
                right: 8px;
                padding: 6px 8px;
                background: rgba(124, 58, 237, 0.1);
                border: 1px solid rgba(124, 58, 237, 0.3);
                border-radius: 6px;
                color: #7C3AED;
                cursor: pointer;
                opacity: 0;
                transition: all 0.2s;
                font-size: 12px;
                display: flex;
                align-items: center;
                gap: 4px;
            `;

            button.addEventListener('click', () => {
                const code = pre.querySelector('code')?.textContent || pre.textContent || '';
                navigator.clipboard.writeText(code).then(() => {
                    button.innerHTML = `
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    `;
                    button.style.background = 'rgba(34, 197, 94, 0.1)';
                    button.style.borderColor = 'rgba(34, 197, 94, 0.3)';
                    button.style.color = '#22C55E';

                    setTimeout(() => {
                        button.innerHTML = `
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                            </svg>
                        `;
                        button.style.background = 'rgba(124, 58, 237, 0.1)';
                        button.style.borderColor = 'rgba(124, 58, 237, 0.3)';
                        button.style.color = '#7C3AED';
                    }, 2000);
                });
            });

            pre.style.position = 'relative';
            pre.addEventListener('mouseenter', () => {
                button.style.opacity = '1';
            });
            pre.addEventListener('mouseleave', () => {
                button.style.opacity = '0';
            });

            pre.appendChild(button);
        });
    }, [course, activePageIndex]);

    if (isLoading) return null;
    if (!course) return null;

    return (
        <div className={`min-h-screen transition-colors duration-300 ${isDark ? "bg-[#0a0a0a] text-white" : "bg-gray-50 text-gray-900"}`}>
            {/* Content Layout - Full Width Grid */}
            <div className="h-screen flex flex-col">
                {!showQuiz ? (
                    <div className="flex-1 grid grid-cols-12 gap-0 h-full">
                        {/* Left Column - Content */}
                        <div className={`col-span-4 h-screen overflow-y-auto border-r pb-32 ${isDark ? "border-white/10 bg-[#0a0a0a]" : "border-gray-200 bg-white"}`}>
                            <div className="p-8 space-y-6">
                                {/* Page Content */}
                                <div
                                    ref={contentRef}
                                    className={`prose prose-sm max-w-none ${isDark ? "prose-invert" : ""}`}
                                    dangerouslySetInnerHTML={{ __html: course.pages[activePageIndex]?.content || "" }}
                                />

                                {/* Hint Section */}
                                {course.pages[activePageIndex]?.hint?.isActive && (
                                    <div className={`mt-8 p-6 rounded-xl border ${isDark ? "bg-amber-500/5 border-amber-500/20" : "bg-amber-50 border-amber-200"}`}>
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                                                <Lightbulb size={20} />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-bold font-minecraft">Hint</h3>
                                            </div>
                                        </div>
                                        {course.pages[activePageIndex]?.hint?.text && (
                                            <p className={`text-sm leading-relaxed mb-4 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                                                {course.pages[activePageIndex]?.hint?.text}
                                            </p>
                                        )}
                                        {course.pages[activePageIndex]?.hint?.image && (
                                            <div className="rounded-lg overflow-hidden border border-amber-500/20">
                                                <img
                                                    src={course.pages[activePageIndex]?.hint?.image}
                                                    alt="Hint illustration"
                                                    className="w-full max-h-64 object-contain bg-black/5"
                                                />
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Buttons removed from here as they are now in the fixed footer */}
                            </div>
                        </div>

                        {/* Right Column - Code Editor */}
                        <div className="col-span-8">
                            <CodeEditor isDark={isDark} pageKey={`${id}-${activePageIndex}`} />
                        </div>
                    </div>
                ) : (
                    <div className="max-w-5xl mx-auto p-8 pb-32">
                        {/* Quiz Section - Separate View */}
                        {course.pages[activePageIndex]?.quiz && course.pages[activePageIndex].quiz.length > 0 && (
                            <CourseQuiz
                                key={`${id}-${activePageIndex}`}
                                quiz={course.pages[activePageIndex]?.quiz}
                                isDark={isDark}
                                onComplete={() => {
                                    if (activePageIndex < course.pages.length - 1) {
                                        setActivePageIndex(prev => prev + 1);
                                        setShowQuiz(false);
                                    } else {
                                        // If it's the last page, just stop showing quiz
                                        setShowQuiz(false);
                                    }
                                }}
                            />
                        )}
                    </div>
                )}
            </div>

            {/* Fixed Navigation Bar */}
            <div className={`fixed bottom-0 left-0 right-0 border-t z-[100] transition-all ${isDark
                ? "bg-[#0A0A0B] border-white/5 shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.5)]"
                : "bg-white border-gray-200 shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.1)]"
                }`}>
                {/* Progress Bar */}
                <div className="h-1 bg-gradient-to-r from-[#7C3AED] to-[#A78BFA] transition-all duration-500" style={{ width: `${((activePageIndex + 1) / course.pages.length) * 100}%` }} />

                <div className="container mx-auto max-w-7xl flex items-center justify-between gap-4 py-1 px-6">
                    <div className="flex items-center gap-6">
                        {/* Theme Toggle Button */}
                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-xl transition-all border-2 border-b-[4px] active:border-b-0 active:translate-y-[4px] ${isDark
                                ? "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/20"
                                : "bg-gray-100 border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-300"
                                }`}
                            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                        >
                            {isDark ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        <div className="hidden md:flex flex-col">
                            <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">
                                {showQuiz ? "Quiz Time!" : "Course Page"}
                            </span>
                            <span className="font-bold truncate max-w-[200px]">
                                {course.pages[activePageIndex]?.title}
                            </span>
                        </div>
                    </div>

                    {/* Mark Complete Button - Center */}
                    <div className="flex-1 flex justify-center">
                        <button
                            onClick={() => {
                                const isCompleted = completedPages.has(activePageIndex);

                                if (isCompleted) {
                                    Swal.fire({
                                        title: 'Already Completed!',
                                        html: `
                                            <div style="padding: 20px;">
                                                <div style="
                                                    background: linear-gradient(135deg, ${isDark ? '#1e293b 0%, #0f172a 100%' : '#f8fafc 0%, #e2e8f0 100%'});
                                                    border: 2px solid ${isDark ? '#334155' : '#cbd5e1'};
                                                    border-radius: 16px;
                                                    padding: 30px;
                                                    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
                                                ">
                                                    <div style="
                                                        width: 80px;
                                                        height: 80px;
                                                        margin: 0 auto 20px;
                                                        background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
                                                        border-radius: 50%;
                                                        display: flex;
                                                        align-items: center;
                                                        justify-content: center;
                                                        box-shadow: 0 8px 16px rgba(34, 197, 94, 0.3);
                                                    ">
                                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                                                            <polyline points="20 6 9 17 4 12"></polyline>
                                                        </svg>
                                                    </div>
                                                    <p style="
                                                        font-size: 18px;
                                                        color: ${isDark ? '#94a3b8' : '#64748b'};
                                                        line-height: 1.6;
                                                        margin: 0;
                                                        text-align: center;
                                                    ">
                                                        You've already marked this page as complete.<br/>
                                                        <strong style="color: ${isDark ? '#e2e8f0' : '#1e293b'};">Great job staying on track!</strong>
                                                    </p>
                                                </div>
                                            </div>
                                        `,
                                        confirmButtonText: 'Awesome!',
                                        confirmButtonColor: '#7C3AED',
                                        background: 'transparent',
                                        color: isDark ? '#ffffff' : '#000000',
                                        customClass: {
                                            popup: 'beautiful-popup',
                                            confirmButton: 'beautiful-button'
                                        },
                                        backdrop: `rgba(0, 0, 0, ${isDark ? '0.8' : '0.5'})`
                                    });
                                } else {
                                    Swal.fire({
                                        title: 'Mark as Complete',
                                        html: `
                                            <div style="padding: 20px;">
                                                <div style="
                                                    background: linear-gradient(135deg, ${isDark ? '#1e1b4b 0%, #312e81 100%' : '#ede9fe 0%, #ddd6fe 100%'});
                                                    border: 2px solid ${isDark ? '#4c1d95' : '#c4b5fd'};
                                                    border-radius: 16px;
                                                    padding: 30px;
                                                    box-shadow: 0 10px 25px -5px rgba(124, 58, 237, 0.2);
                                                ">
                                                    <div style="
                                                        width: 80px;
                                                        height: 80px;
                                                        margin: 0 auto 25px;
                                                        background: linear-gradient(135deg, #7C3AED 0%, #6d28d9 100%);
                                                        border-radius: 50%;
                                                        display: flex;
                                                        align-items: center;
                                                        justify-content: center;
                                                        box-shadow: 0 8px 16px rgba(124, 58, 237, 0.4);
                                                        animation: pulse 2s ease-in-out infinite;
                                                    ">
                                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                                        </svg>
                                                    </div>
                                                    <p style="
                                                        font-size: 20px;
                                                        font-weight: 600;
                                                        color: ${isDark ? '#e2e8f0' : '#1e293b'};
                                                        margin-bottom: 25px;
                                                        text-align: center;
                                                    ">
                                                        Did you really complete this lesson?
                                                    </p>
                                                    <div style="
                                                        display: flex;
                                                        align-items: center;
                                                        gap: 12px;
                                                        padding: 20px;
                                                        background: ${isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.8)'};
                                                        border: 2px solid ${isDark ? 'rgba(124, 58, 237, 0.3)' : 'rgba(124, 58, 237, 0.2)'};
                                                        border-radius: 12px;
                                                        backdrop-filter: blur(10px);
                                                        transition: all 0.3s ease;
                                                    ">
                                                        <input 
                                                            type="checkbox" 
                                                            id="confirm-complete" 
                                                            style="
                                                                width: 24px;
                                                                height: 24px;
                                                                cursor: pointer;
                                                                accent-color: #7C3AED;
                                                                flex-shrink: 0;
                                                            " 
                                                        />
                                                        <label 
                                                            for="confirm-complete" 
                                                            style="
                                                                font-size: 16px;
                                                                font-weight: 500;
                                                                cursor: pointer;
                                                                user-select: none;
                                                                color: ${isDark ? '#cbd5e1' : '#334155'};
                                                            "
                                                        >
                                                            Yes, I have completed this lesson
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                            <style>
                                                @keyframes pulse {
                                                    0%, 100% { transform: scale(1); }
                                                    50% { transform: scale(1.05); }
                                                }
                                                .beautiful-popup {
                                                    border-radius: 24px !important;
                                                    padding: 0 !important;
                                                }
                                                .beautiful-button {
                                                    border-radius: 12px !important;
                                                    padding: 12px 32px !important;
                                                    font-weight: 600 !important;
                                                    font-size: 16px !important;
                                                    box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3) !important;
                                                    transition: all 0.3s ease !important;
                                                }
                                                .beautiful-button:hover {
                                                    transform: translateY(-2px) !important;
                                                    box-shadow: 0 6px 16px rgba(124, 58, 237, 0.4) !important;
                                                }
                                            </style>
                                        `,
                                        showCancelButton: true,
                                        confirmButtonText: 'Submit',
                                        cancelButtonText: 'Cancel',
                                        confirmButtonColor: '#7C3AED',
                                        cancelButtonColor: '#6b7280',
                                        background: 'transparent',
                                        color: isDark ? '#ffffff' : '#000000',
                                        customClass: {
                                            popup: 'beautiful-popup',
                                            confirmButton: 'beautiful-button',
                                            cancelButton: 'beautiful-button'
                                        },
                                        backdrop: `rgba(0, 0, 0, ${isDark ? '0.8' : '0.5'})`,

                                        preConfirm: () => {
                                            const checkbox = document.getElementById('confirm-complete') as HTMLInputElement;
                                            if (!checkbox?.checked) {
                                                Swal.showValidationMessage('Please confirm that you completed the lesson');
                                                return false;
                                            }
                                            // Play sound when submit is clicked and validation passes
                                            const audio = new Audio("/Home/f2.wav");
                                            audio.volume = 0.6;
                                            audio.play().catch(e => console.log("Audio play deferred"));
                                            return true;
                                        }
                                    }).then((result) => {
                                        if (result.isConfirmed) {
                                            setCompletedPages(prev => new Set(prev).add(activePageIndex));
                                            Swal.fire({
                                                title: 'Page Completed!',
                                                html: `
                                                    <div style="padding: 20px;">
                                                        <div style="
                                                            background: linear-gradient(135deg, ${isDark ? '#064e3b 0%, #065f46 100%' : '#d1fae5 0%, #a7f3d0 100%'});
                                                            border: 2px solid ${isDark ? '#059669' : '#6ee7b7'};
                                                            border-radius: 16px;
                                                            padding: 30px;
                                                            box-shadow: 0 10px 25px -5px rgba(16, 185, 129, 0.3);
                                                        ">
                                                            <!-- Video Container -->
                                                            <div style="
                                                                position: relative;
                                                                width: 100%;
                                                                max-width: 400px;
                                                                margin: 0 auto 25px;
                                                                border-radius: 16px;
                                                                overflow: hidden;
                                                                box-shadow: 0 12px 24px rgba(16, 185, 129, 0.4);
                                                            ">
                                                                <video 
                                                                    autoplay 
                                                                    loop 
                                                                    muted 
                                                                    playsinline
                                                                    style="
                                                                        width: 100%;
                                                                        height: auto;
                                                                        display: block;
                                                                        border-radius: 16px;
                                                                    "
                                                                >
                                                                    <source src="/Home/video1.mp4" type="video/mp4">
                                                                    Your browser does not support the video tag.
                                                                </video>
                                                            </div>
                                                            
                                                            <p style="
                                                                font-size: 20px;
                                                                font-weight: 600;
                                                                color: ${isDark ? '#d1fae5' : '#065f46'};
                                                                margin-bottom: 15px;
                                                                text-align: center;
                                                            ">
                                                                Fantastic work!
                                                            </p>
                                                            <p style="
                                                                font-size: 16px;
                                                                color: ${isDark ? '#a7f3d0' : '#047857'};
                                                                line-height: 1.6;
                                                                margin: 0;
                                                                text-align: center;
                                                            ">
                                                                You've completed <strong>${course.pages[activePageIndex]?.title}</strong>.<br/>
                                                                Keep up the amazing progress!
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <style>
                                                        @keyframes successPulse {
                                                            0% { transform: scale(0); opacity: 0; }
                                                            50% { transform: scale(1.1); }
                                                            100% { transform: scale(1); opacity: 1; }
                                                        }
                                                        .swal2-title {
                                                            color: #ffffff !important;
                                                            font-family: 'Minecraft', 'Press Start 2P', monospace !important;
                                                        }
                                                    </style>
                                                `,
                                                confirmButtonText: 'Continue Learning',
                                                confirmButtonColor: '#10b981',
                                                background: 'transparent',
                                                color: isDark ? '#ffffff' : '#000000',
                                                customClass: {
                                                    popup: 'beautiful-popup',
                                                    confirmButton: 'beautiful-button'
                                                },
                                                backdrop: `rgba(0, 0, 0, ${isDark ? '0.8' : '0.5'})`
                                            });
                                        }
                                    });
                                }
                            }}
                            className={`px-6 py-2 rounded-xl font-bold font-minecraft transition-all flex items-center gap-2 border-2 border-b-[6px] active:border-b-2 active:translate-y-[4px] ${completedPages.has(activePageIndex)
                                ? "border-green-500 bg-green-500 text-white hover:brightness-110"
                                : "border-[#7C3AED] bg-[#7C3AED] text-white hover:brightness-110"
                                }`}
                        >
                            <CheckCircle2 size={18} />
                            {completedPages.has(activePageIndex) ? 'Completed' : 'Mark Complete'}
                        </button>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => {
                                if (showQuiz) setShowQuiz(false);
                                else setActivePageIndex(prev => Math.max(0, prev - 1));
                            }}
                            disabled={activePageIndex === 0 && !showQuiz}
                            className={`px-8 py-2 rounded-xl font-bold font-minecraft transition-all flex items-center gap-2 border-2 border-b-[6px] active:border-b-2 active:translate-y-[4px] ${activePageIndex === 0 && !showQuiz
                                ? "opacity-30 cursor-not-allowed border-transparent border-b-transparent bg-gray-500/10 text-gray-400"
                                : "hover:brightness-110"
                                } ${isDark
                                    ? "border-blue-500/30 bg-blue-500/10 text-blue-400 hover:border-blue-500 hover:bg-blue-500/20"
                                    : "border-blue-200 bg-blue-50 text-blue-600 hover:border-blue-300"
                                }`}
                        >
                            Back
                        </button>

                        {activePageIndex < course.pages.length - 1 || (!showQuiz && course.pages[activePageIndex]?.quiz?.length > 0) ? (
                            <button
                                onClick={() => {
                                    if (!showQuiz && course.pages[activePageIndex]?.quiz && course.pages[activePageIndex].quiz.length > 0) {
                                        setShowQuiz(true);
                                    } else {
                                        setActivePageIndex(prev => prev + 1);
                                        setShowQuiz(false);
                                    }
                                }}
                                className={`px-8 py-2 rounded-xl font-bold font-minecraft transition-all flex items-center gap-2 border-2 border-b-[6px] active:border-b-2 active:translate-y-[4px] border-[#7C3AED] bg-[#7C3AED] text-white hover:brightness-110`}
                            >
                                Next
                            </button>
                        ) : (
                            <button
                                className={`px-8 py-2 rounded-xl font-bold font-minecraft transition-all flex items-center gap-2 border-2 border-b-[6px] active:border-b-2 active:translate-y-[4px] border-green-500 bg-green-500 text-white hover:brightness-110`}
                            >
                                Complete
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
