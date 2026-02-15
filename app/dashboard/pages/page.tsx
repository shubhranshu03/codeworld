"use client";

import { useState, useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";
import {
    PlusCircle, Save, Trash2, ChevronRight,
    BookOpen, Layers, Type, Trash, Lightbulb, Image,
    Sun, Moon
} from "lucide-react";
import Editor from "../../Componenet/dashboard/Editor";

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

export default function CoursePagesManagement() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    const [courses, setCourses] = useState<Course[]>([]);
    const [selectedCourseId, setSelectedCourseId] = useState<string>("");
    const [activeCourse, setActiveCourse] = useState<Course | null>(null);
    const [activePageIndex, setActivePageIndex] = useState(0);
    const [isSaving, setIsSaving] = useState(false);

    // Initial load of courses
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("codeworld-courses") || "[]");
        setCourses(saved);
        if (saved.length > 0) {
            setSelectedCourseId(saved[0].id);
            setActiveCourse(saved[0]);
        }
    }, []);

    const fetchCourseContent = (id: string) => {
        const course = courses.find(c => c.id === id);
        if (course) {
            setActiveCourse(course);
            setActivePageIndex(0);
            setSelectedCourseId(id);
        }
    };

    const handleSave = () => {
        if (!activeCourse) return;
        setIsSaving(true);

        const updatedCourse = {
            ...activeCourse,
            lastModified: "Just now",
        };

        const updatedCoursesList = courses.map(c =>
            c.id === updatedCourse.id ? updatedCourse : c
        );

        localStorage.setItem("codeworld-courses", JSON.stringify(updatedCoursesList));
        setCourses(updatedCoursesList);

        setTimeout(() => {
            setIsSaving(false);
            alert("Changes saved successfully!");
        }, 800);
    };

    const addPage = () => {
        if (!activeCourse) return;
        const newPage = { title: `New Page ${activeCourse.pages.length + 1}`, content: "", quiz: [] };
        const updatedCourse = {
            ...activeCourse,
            pages: [...activeCourse.pages, newPage]
        };
        setActiveCourse(updatedCourse);
        setActivePageIndex(updatedCourse.pages.length - 1);
    };

    const removePage = (index: number) => {
        if (!activeCourse || activeCourse.pages.length <= 1) return;
        const newPages = activeCourse.pages.filter((_, i) => i !== index);
        const updatedCourse = {
            ...activeCourse,
            pages: newPages
        };
        setActiveCourse(updatedCourse);
        setActivePageIndex(Math.max(0, activePageIndex - 1));
    };

    const updatePageTitle = (title: string) => {
        if (!activeCourse) return;
        const newPages = [...activeCourse.pages];
        newPages[activePageIndex].title = title;
        setActiveCourse({ ...activeCourse, pages: newPages });
    };

    const updatePageContent = (content: string) => {
        if (!activeCourse) return;
        const newPages = [...activeCourse.pages];
        newPages[activePageIndex].content = content;
        setActiveCourse({ ...activeCourse, pages: newPages });
    };

    const initializeHint = () => {
        if (!activeCourse) return;
        const newPages = [...activeCourse.pages];
        if (!newPages[activePageIndex].hint) {
            newPages[activePageIndex].hint = {
                text: "",
                image: "",
                isActive: false
            };
            setActiveCourse({ ...activeCourse, pages: newPages });
        }
    };

    const updateHintText = (text: string) => {
        if (!activeCourse) return;
        const newPages = [...activeCourse.pages];
        if (!newPages[activePageIndex].hint) initializeHint();
        newPages[activePageIndex].hint = {
            ...newPages[activePageIndex].hint!,
            text
        };
        setActiveCourse({ ...activeCourse, pages: newPages });
    };

    const updateHintImage = (image: string) => {
        if (!activeCourse) return;
        const newPages = [...activeCourse.pages];
        if (!newPages[activePageIndex].hint) initializeHint();
        newPages[activePageIndex].hint = {
            ...newPages[activePageIndex].hint!,
            image
        };
        setActiveCourse({ ...activeCourse, pages: newPages });
    };

    const toggleHintActive = () => {
        if (!activeCourse) return;
        const newPages = [...activeCourse.pages];
        if (!newPages[activePageIndex].hint) {
            newPages[activePageIndex].hint = {
                text: "",
                image: "",
                isActive: true
            };
        } else {
            newPages[activePageIndex].hint.isActive = !newPages[activePageIndex].hint.isActive;
        }
        setActiveCourse({ ...activeCourse, pages: newPages });
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Check if file is an image
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file');
            return;
        }

        // Check file size (limit to 2MB)
        if (file.size > 2 * 1024 * 1024) {
            alert('Image size should be less than 2MB');
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = reader.result as string;
            updateHintImage(base64String);
        };
        reader.readAsDataURL(file);
    };

    if (courses.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8">
                <Layers size={48} className="text-gray-500 mb-4 opacity-50" />
                <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "var(--font-minecraft)" }}>No Courses Found</h2>
                <p className="text-gray-500 mb-6">Create a course first before managing its pages.</p>
                <button
                    onClick={() => window.location.href = "/dashboard/create"}
                    className="bg-[#7C3AED] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2"
                >
                    <PlusCircle size={20} />
                    Create Your First Course
                </button>
            </div>
        );
    }

    return (
        <>
            <div className="space-y-8 animate-in fade-in duration-700 pb-32">
                {/* Header: Course Selector */}
                <div className={`p-8 rounded-[2rem] border flex flex-col md:flex-row items-center justify-between gap-6 ${isDark ? "bg-[#111113] border-white/5 shadow-2xl" : "bg-white border-gray-100 shadow-sm"
                    }`}>
                    <div className="flex-1 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-[#7C3AED]/10 text-[#7C3AED]">
                                <BookOpen size={24} />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold font-minecraft tracking-tight">Manage Pages</h1>
                                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Select a course to edit content</p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {courses.map(course => (
                                <button
                                    key={course.id}
                                    onClick={() => fetchCourseContent(course.id)}
                                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border-2 ${selectedCourseId === course.id
                                        ? "border-[#7C3AED] bg-[#7C3AED]/10 text-[#7C3AED]"
                                        : isDark
                                            ? "border-white/5 bg-white/5 text-gray-400 hover:border-white/10"
                                            : "border-gray-50 bg-gray-50 text-gray-500 hover:border-gray-200"
                                        }`}
                                >
                                    {course.title}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={handleSave}
                        disabled={isSaving || !activeCourse}
                        className="flex items-center gap-2 bg-[#7C3AED] text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-[#7C3AED]/30 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
                    >
                        {isSaving ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                            <>
                                <Save size={20} />
                                Save Changes
                            </>
                        )}
                    </button>
                </div>

                {activeCourse && (
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {/* Page List Sidebar */}
                        <div className="lg:col-span-1 space-y-4">
                            <div className={`p-6 rounded-[2rem] border min-h-[400px] ${isDark ? "bg-[#111113] border-white/5" : "bg-white border-gray-100"
                                }`}>
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#7C3AED]">Course Pages</h3>
                                    <button
                                        onClick={addPage}
                                        className="p-1.5 rounded-lg bg-[#7C3AED] text-white hover:bg-[#6D28D9] transition-all active:scale-95"
                                    >
                                        <PlusCircle size={16} />
                                    </button>
                                </div>

                                <div className="space-y-2">
                                    {activeCourse.pages.map((page, idx) => (
                                        <div key={idx} className="group flex items-center gap-2">
                                            <button
                                                onClick={() => setActivePageIndex(idx)}
                                                className={`flex-1 text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center justify-between ${activePageIndex === idx
                                                    ? "bg-[#7C3AED] text-white shadow-lg lg:scale-105"
                                                    : isDark
                                                        ? "bg-white/5 text-gray-400 hover:text-white"
                                                        : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                                                    }`}
                                            >
                                                <span className="truncate">{idx + 1}. {page.title || "Untitled"}</span>
                                                {activePageIndex === idx && <ChevronRight size={14} />}
                                            </button>
                                            {activeCourse.pages.length > 1 && (
                                                <button
                                                    onClick={() => removePage(idx)}
                                                    className="opacity-0 group-hover:opacity-100 p-2 rounded-lg text-red-500 hover:bg-red-500/10 transition-all"
                                                >
                                                    <Trash size={14} />
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Editor Content Area */}
                        <div className="lg:col-span-3 space-y-6">
                            <div className={`p-8 rounded-[2.5rem] border space-y-8 ${isDark ? "bg-[#111113] border-white/5" : "bg-white border-gray-100 shadow-sm"
                                }`}>
                                <div className="space-y-4 max-w-md">
                                    <div className="flex items-center gap-2 text-[#7C3AED]">
                                        <Type size={16} />
                                        <label className="text-[10px] font-bold uppercase tracking-widest">Page Title</label>
                                    </div>
                                    <input
                                        type="text"
                                        value={activeCourse.pages[activePageIndex]?.title || ""}
                                        onChange={(e) => updatePageTitle(e.target.value)}
                                        placeholder="Enter page title..."
                                        className={`w-full px-6 py-4 rounded-2xl outline-none border-2 focus:border-[#7C3AED] transition-all font-bold text-xl ${isDark ? "bg-white/5 border-white/5" : "bg-gray-50 border-gray-100"
                                            }`}
                                    />
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-[#7C3AED]">
                                        <Layers size={16} />
                                        <label className="text-[10px] font-bold uppercase tracking-widest">Page Content</label>
                                    </div>
                                    <Editor
                                        key={`${selectedCourseId}-${activePageIndex}`}
                                        content={activeCourse.pages[activePageIndex]?.content || ""}
                                        onChange={updatePageContent}
                                    />
                                </div>

                                {/* Hint Section */}
                                <div className={`p-8 rounded-[2.5rem] border space-y-6 ${isDark ? "bg-white/[0.02] border-white/5" : "bg-gray-50 border-gray-200"
                                    }`}>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-[#7C3AED]">
                                            <Lightbulb size={20} />
                                            <h3 className="text-xl font-bold font-minecraft">Page Hint</h3>
                                        </div>
                                        <button
                                            onClick={toggleHintActive}
                                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeCourse.pages[activePageIndex]?.hint?.isActive
                                                ? "bg-green-500 text-white shadow-lg"
                                                : "bg-gray-500/20 text-gray-500 hover:bg-gray-500/30"
                                                }`}
                                        >
                                            {activeCourse.pages[activePageIndex]?.hint?.isActive ? "Active" : "Inactive"}
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        <div>
                                            <label className={`text-xs font-bold uppercase tracking-widest mb-2 block ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                                                Hint Text
                                            </label>
                                            <textarea
                                                value={activeCourse.pages[activePageIndex]?.hint?.text || ""}
                                                onChange={(e) => updateHintText(e.target.value)}
                                                placeholder="Enter helpful hint text for students..."
                                                rows={4}
                                                className={`w-full px-6 py-4 rounded-2xl outline-none border-2 focus:border-[#7C3AED] transition-all resize-none ${isDark ? "bg-white/5 border-white/5" : "bg-white border-gray-100"
                                                    }`}
                                            />
                                        </div>

                                        <div>
                                            <label className={`text-xs font-bold uppercase tracking-widest mb-2 block ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                                                <div className="flex items-center gap-2">
                                                    <Image size={14} />
                                                    Hint Image
                                                </div>
                                            </label>

                                            {!activeCourse.pages[activePageIndex]?.hint?.image ? (
                                                <div className="relative">
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleImageUpload}
                                                        className="hidden"
                                                        id="hint-image-upload"
                                                    />
                                                    <label
                                                        htmlFor="hint-image-upload"
                                                        className={`flex items-center justify-center gap-3 w-full px-6 py-8 rounded-2xl border-2 border-dashed cursor-pointer transition-all ${isDark
                                                            ? "bg-white/5 border-white/10 hover:border-[#7C3AED] hover:bg-white/10"
                                                            : "bg-gray-50 border-gray-200 hover:border-[#7C3AED] hover:bg-gray-100"
                                                            }`}
                                                    >
                                                        <Image size={24} className="text-[#7C3AED]" />
                                                        <div className="text-center">
                                                            <p className="font-bold text-sm mb-1">Click to upload image</p>
                                                            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 2MB</p>
                                                        </div>
                                                    </label>
                                                </div>
                                            ) : (
                                                <div className="space-y-3">
                                                    <div className="relative rounded-xl overflow-hidden border-2 border-white/5 group">
                                                        <img
                                                            src={activeCourse.pages[activePageIndex]?.hint?.image}
                                                            alt="Hint preview"
                                                            className="w-full max-h-64 object-contain bg-black/20"
                                                        />
                                                        <button
                                                            onClick={() => updateHintImage("")}
                                                            className="absolute top-3 right-3 p-2 rounded-lg bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                    <label
                                                        htmlFor="hint-image-upload"
                                                        className={`flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl cursor-pointer transition-all text-sm font-bold ${isDark
                                                            ? "bg-white/5 hover:bg-white/10"
                                                            : "bg-gray-100 hover:bg-gray-200"
                                                            }`}
                                                    >
                                                        <Image size={16} />
                                                        Change Image
                                                    </label>
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleImageUpload}
                                                        className="hidden"
                                                        id="hint-image-upload"
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Quiz Section */}
                                <div className={`p-8 rounded-[2.5rem] border space-y-8 ${isDark ? "bg-white/[0.02] border-white/5" : "bg-gray-50 border-gray-200"
                                    }`}>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-[#7C3AED]">
                                            <PlusCircle size={20} />
                                            <h3 className="text-xl font-bold font-minecraft">Page Quizzes</h3>
                                        </div>
                                        <button
                                            onClick={() => {
                                                const newPages = [...activeCourse.pages];
                                                const quizzes = [...(newPages[activePageIndex].quiz || [])];
                                                quizzes.push({
                                                    question: "New Question?",
                                                    options: ["Option 1", "Option 2", "Option 3", "Option 4"],
                                                    correctIndex: 0
                                                });
                                                newPages[activePageIndex].quiz = quizzes;
                                                setActiveCourse({ ...activeCourse, pages: newPages });
                                            }}
                                            className="flex items-center gap-2 bg-[#7C3AED] text-white px-4 py-2 rounded-xl text-xs font-bold transition-all hover:scale-105 active:scale-95"
                                        >
                                            <PlusCircle size={14} />
                                            Add Question
                                        </button>
                                    </div>

                                    <div className="space-y-6">
                                        {(activeCourse.pages[activePageIndex]?.quiz || []).map((q: any, qIdx: number) => (
                                            <div key={qIdx} className={`p-6 rounded-2xl border ${isDark ? "bg-black/20 border-white/5" : "bg-white border-gray-100 shadow-sm"} space-y-4`}>
                                                <div className="flex items-center justify-between gap-4">
                                                    <div className="flex-1 flex items-center gap-3">
                                                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-gray-500/10 px-2 py-1 rounded">Q{qIdx + 1}</span>
                                                        <input
                                                            type="text"
                                                            value={q.question}
                                                            onChange={(e) => {
                                                                const newPages = [...activeCourse.pages];
                                                                newPages[activePageIndex].quiz[qIdx].question = e.target.value;
                                                                setActiveCourse({ ...activeCourse, pages: newPages });
                                                            }}
                                                            placeholder="Enter question..."
                                                            className={`flex-1 bg-transparent border-b-2 border-transparent focus:border-[#7C3AED] outline-none font-bold py-1 transition-all`}
                                                        />
                                                    </div>
                                                    <button
                                                        onClick={() => {
                                                            const newPages = [...activeCourse.pages];
                                                            newPages[activePageIndex].quiz = newPages[activePageIndex].quiz.filter((_: any, i: number) => i !== qIdx);
                                                            setActiveCourse({ ...activeCourse, pages: newPages });
                                                        }}
                                                        className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-6">
                                                    {q.options.map((opt: string, optIdx: number) => (
                                                        <div key={optIdx} className="flex items-center gap-3 group">
                                                            <button
                                                                onClick={() => {
                                                                    const newPages = [...activeCourse.pages];
                                                                    newPages[activePageIndex].quiz[qIdx].correctIndex = optIdx;
                                                                    setActiveCourse({ ...activeCourse, pages: newPages });
                                                                }}
                                                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${q.correctIndex === optIdx
                                                                    ? "border-green-500 bg-green-500 text-white"
                                                                    : "border-gray-500 group-hover:border-[#7C3AED]"
                                                                    }`}
                                                            >
                                                                {q.correctIndex === optIdx && <span className="text-[10px] font-bold">✓</span>}
                                                            </button>
                                                            <input
                                                                type="text"
                                                                value={opt}
                                                                onChange={(e) => {
                                                                    const newPages = [...activeCourse.pages];
                                                                    newPages[activePageIndex].quiz[qIdx].options[optIdx] = e.target.value;
                                                                    setActiveCourse({ ...activeCourse, pages: newPages });
                                                                }}
                                                                className={`flex-1 text-sm bg-transparent border-b border-transparent focus:border-[#7C3AED] outline-none py-1 transition-all ${q.correctIndex === optIdx ? "text-green-500 font-bold" : "text-gray-400"
                                                                    }`}
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                        {(activeCourse.pages[activePageIndex]?.quiz || []).length === 0 && (
                                            <div className="text-center py-12 opacity-30 select-none">
                                                <p className="text-sm font-bold uppercase tracking-[0.2em]">No quizes for this page</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {activeCourse && (
                <div className={`fixed bottom-0 left-0 right-0 py-1 px-6 border-t z-[100] transition-all ${isDark
                    ? "bg-[#0A0A0B] border-white/5 shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.5)]"
                    : "bg-white border-gray-200 shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.1)]"
                    }`}>
                    <div className="container mx-auto max-w-7xl flex items-center justify-between gap-4">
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
                                <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Current Page</span>
                                <span className="font-bold truncate max-w-[200px]">{activeCourse.pages[activePageIndex]?.title}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 ml-auto">
                            <button
                                onClick={() => setActivePageIndex(Math.max(0, activePageIndex - 1))}
                                disabled={activePageIndex === 0}
                                className={`px-8 py-2 rounded-xl font-bold font-minecraft transition-all flex items-center gap-2 border-2 border-b-[6px] active:border-b-2 active:translate-y-[4px] ${activePageIndex === 0
                                    ? "opacity-50 cursor-not-allowed border-transparent border-b-transparent bg-gray-500/10"
                                    : "hover:brightness-110"
                                    } ${isDark
                                        ? "border-blue-500/30 bg-blue-500/10 text-blue-400 hover:border-blue-500 hover:bg-blue-500/20"
                                        : "border-blue-200 bg-blue-50 text-blue-600 hover:border-blue-300"
                                    }`}
                            >
                                Back
                            </button>
                            <button
                                onClick={() => setActivePageIndex(Math.min(activeCourse.pages.length - 1, activePageIndex + 1))}
                                disabled={activePageIndex === activeCourse.pages.length - 1}
                                className={`px-8 py-2 rounded-xl font-bold font-minecraft transition-all flex items-center gap-2 border-2 border-b-[6px] active:border-b-2 active:translate-y-[4px] ${activePageIndex === activeCourse.pages.length - 1
                                    ? "opacity-50 cursor-not-allowed border-transparent border-b-transparent bg-gray-500/10"
                                    : "hover:brightness-110"
                                    } ${isDark
                                        ? "border-[#7C3AED] bg-[#7C3AED] text-white"
                                        : "border-[#7C3AED] bg-[#7C3AED] text-white"
                                    }`}
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
