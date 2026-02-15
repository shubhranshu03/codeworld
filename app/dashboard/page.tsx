"use client";

import { useTheme } from "../context/ThemeContext";
import { PlusCircle, Search, Filter, Trash2, Clock, BookOpen, Globe, Edit2 } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

interface Course {
    id: string;
    title: string;
    tagline: string;
    category: string;
    pages: any[];
    lastModified: string;
    status: "Draft" | "Published";
}

export default function DashboardPage() {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const [courses, setCourses] = useState<Course[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editTitle, setEditTitle] = useState("");
    const [editTagline, setEditTagline] = useState("");

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("codeworld-courses") || "[]");
        setCourses(saved);
        setIsLoading(false);
    }, []);

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this course?")) {
            const updated = courses.filter(c => c.id !== id);
            setCourses(updated);
            localStorage.setItem("codeworld-courses", JSON.stringify(updated));
        }
    };

    const togglePublish = (id: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        const updated = courses.map(c => {
            if (c.id === id) {
                return {
                    ...c,
                    status: c.status === "Published" ? "Draft" : "Published"
                } as Course;
            }
            return c;
        });

        setCourses(updated);
        localStorage.setItem("codeworld-courses", JSON.stringify(updated));
    };

    const startEditing = (course: Course, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setEditingId(course.id);
        setEditTitle(course.title);
        setEditTagline(course.tagline);
    };

    const saveEdit = (id: string) => {
        const updated = courses.map(c => {
            if (c.id === id) {
                return {
                    ...c,
                    title: editTitle,
                    tagline: editTagline
                };
            }
            return c;
        });

        setCourses(updated);
        localStorage.setItem("codeworld-courses", JSON.stringify(updated));
        setEditingId(null);
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditTitle("");
        setEditTagline("");
    };

    if (isLoading) return null;

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-1" style={{ fontFamily: "var(--font-minecraft)" }}>
                        Admin Home
                    </h1>
                    <p className={isDark ? "text-gray-400" : "text-gray-500"}>
                        Welcome back! Here's an overview of your educational content.
                    </p>
                </div>
                <Link href="/dashboard/create">
                    <button className="flex items-center gap-2 bg-[#7C3AED] text-white px-6 py-3 rounded-xl font-bold shadow-[4px_4px_0px_#4C1D95] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#4C1D95] transition-all active:scale-95">
                        <PlusCircle size={20} />
                        Create New Course
                    </button>
                </Link>
            </div>

            {/* Course Grid/List */}
            {courses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {courses.map((course) => (
                        <div
                            key={course.id}
                            className={`group p-6 rounded-[2rem] border transition-all hover:scale-[1.02] relative cursor-pointer ${isDark
                                ? "bg-[#111113] border-white/5 hover:border-white/10"
                                : "bg-white border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-200/50"
                                }`}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${course.status === "Published"
                                    ? "bg-green-500/10 text-green-500"
                                    : "bg-amber-500/10 text-amber-500"
                                    }`}>
                                    {course.status}
                                </div>
                                <div className="flex items-center gap-1">
                                    {editingId !== course.id && (
                                        <button
                                            onClick={(e) => startEditing(course, e)}
                                            className={`p-2 rounded-lg transition-colors relative z-10 ${isDark ? "hover:bg-blue-500/10 text-gray-400 hover:text-blue-500" : "hover:bg-blue-50 text-gray-500 hover:text-blue-600"}`}
                                            title="Edit course"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                    )}
                                    <button
                                        onClick={(e) => togglePublish(course.id, e)}
                                        className={`p-2 rounded-lg transition-colors relative z-10 ${course.status === "Published"
                                            ? isDark
                                                ? "bg-green-500/10 text-green-500 hover:bg-green-500/20"
                                                : "bg-green-50 text-green-600 hover:bg-green-100"
                                            : isDark
                                                ? "hover:bg-amber-500/10 text-gray-400 hover:text-amber-500"
                                                : "hover:bg-amber-50 text-gray-500 hover:text-amber-600"
                                            }`}
                                        title={course.status === "Published" ? "Unpublish course" : "Publish course"}
                                    >
                                        <Globe size={16} />
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            handleDelete(course.id);
                                        }}
                                        className={`p-2 rounded-lg transition-colors relative z-10 ${isDark ? "hover:bg-red-500/10 text-gray-400 hover:text-red-500" : "hover:bg-red-50 text-gray-500 hover:text-red-600"}`}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>

                            {editingId !== course.id && (
                                <Link href={`/courses/${course.id}`} className="absolute inset-0 rounded-[2rem]">
                                    <span className="sr-only">View {course.title}</span>
                                </Link>
                            )}

                            {editingId === course.id ? (
                                <div className="space-y-4 relative z-10" onClick={(e) => e.stopPropagation()}>
                                    <div>
                                        <label className={`text-xs font-bold uppercase tracking-widest mb-2 block ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                                            Course Title
                                        </label>
                                        <input
                                            type="text"
                                            value={editTitle}
                                            onChange={(e) => setEditTitle(e.target.value)}
                                            className={`w-full px-4 py-2 rounded-xl border text-lg font-bold ${isDark
                                                ? "bg-white/5 border-white/10 text-white focus:border-[#7C3AED]"
                                                : "bg-white border-gray-200 text-gray-900 focus:border-[#7C3AED]"
                                                } outline-none transition-colors`}
                                        />
                                    </div>
                                    <div>
                                        <label className={`text-xs font-bold uppercase tracking-widest mb-2 block ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                                            Tagline
                                        </label>
                                        <textarea
                                            value={editTagline}
                                            onChange={(e) => setEditTagline(e.target.value)}
                                            rows={2}
                                            className={`w-full px-4 py-2 rounded-xl border text-sm ${isDark
                                                ? "bg-white/5 border-white/10 text-gray-300 focus:border-[#7C3AED]"
                                                : "bg-white border-gray-200 text-gray-600 focus:border-[#7C3AED]"
                                                } outline-none transition-colors resize-none`}
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => saveEdit(course.id)}
                                            className="flex-1 bg-[#7C3AED] text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-[#6D28D9] transition-colors"
                                        >
                                            Save
                                        </button>
                                        <button
                                            onClick={cancelEdit}
                                            className={`flex-1 px-4 py-2 rounded-xl font-bold text-sm transition-colors ${isDark
                                                ? "bg-white/5 text-gray-400 hover:bg-white/10"
                                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                                }`}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-xl font-bold mb-2 line-clamp-1" style={{ fontFamily: "var(--font-minecraft)" }}>
                                        {course.title}
                                    </h3>
                                    <p className={`text-sm mb-6 line-clamp-2 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                                        {course.tagline}
                                    </p>

                                    <div className={`flex items-center justify-between pt-6 border-t ${isDark ? "border-white/5" : "border-gray-50"}`}>
                                        <div className="flex items-center gap-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                                            <div className="flex items-center gap-1.5">
                                                <BookOpen size={12} className="text-[#7C3AED]" />
                                                {course.pages.length} Pages
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Clock size={12} className="text-[#7C3AED]" />
                                                {course.lastModified}
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                /* Empty State */
                <div className={`p-20 text-center rounded-[2.5rem] border ${isDark ? "bg-[#111113] border-white/5" : "bg-white border-gray-100 shadow-sm"
                    }`}>
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-gray-500/10 flex items-center justify-center text-gray-500">
                            <PlusCircle size={32} />
                        </div>
                        <h2 className="text-xl font-bold" style={{ fontFamily: "var(--font-minecraft)" }}>No Courses Yet</h2>
                        <p className="text-gray-500 max-w-xs mx-auto">Click the button above to start building your first coding course.</p>
                    </div>
                </div>
            )}
        </div>
    );
}
