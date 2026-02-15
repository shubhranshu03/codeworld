"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "../../context/ThemeContext";
import { Save, PlusCircle, ArrowLeft, Globe } from "lucide-react";
import Link from "next/link";

export default function CreateCoursePage() {
    const router = useRouter();
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const [title, setTitle] = useState("");
    const [tagline, setTagline] = useState("");
    const [category, setCategory] = useState("Web Development");
    const [isSaving, setIsSaving] = useState(false);

    const handleCreate = () => {
        if (!title || !tagline) {
            alert("Please provide both a title and a tagline.");
            return;
        }

        setIsSaving(true);

        const newCourse = {
            id: Date.now().toString(),
            title,
            tagline,
            category,
            pages: [
                { title: "Introduction", content: "<h1>Welcome</h1><p>Start editing your course content...</p>", quiz: [] }
            ],
            lastModified: "Just now",
            status: "Draft" as const,
        };

        const existing = JSON.parse(localStorage.getItem("codeworld-courses") || "[]");
        localStorage.setItem("codeworld-courses", JSON.stringify([...existing, newCourse]));

        setTimeout(() => {
            setIsSaving(false);
            router.push("/dashboard");
        }, 1000);
    };

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center max-w-2xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header / Nav */}
            <div className="w-full flex items-center justify-between mb-12">
                <Link href="/dashboard" className={`flex items-center gap-2 text-sm font-bold uppercase tracking-widest transition-colors ${isDark ? "text-gray-500 hover:text-white" : "text-gray-400 hover:text-gray-900"}`}>
                    <ArrowLeft size={16} />
                    Back to Dashboard
                </Link>
                <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full bg-amber-500 animate-pulse`}></span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500">Draft Mode</span>
                </div>
            </div>

            {/* Content Area */}
            <div className={`w-full p-8 md:p-12 rounded-[2.5rem] border transition-all ${isDark ? "bg-[#111113] border-white/5 shadow-2xl shadow-black" : "bg-white border-gray-100 shadow-xl shadow-gray-200/50"
                }`}>
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold mb-3 tracking-tight" style={{ fontFamily: "var(--font-minecraft)" }}>
                        Create New Course
                    </h1>
                    <p className="text-gray-500 text-sm">Define your course basics to get started.</p>
                </div>

                <div className="space-y-8">
                    {/* Title Input */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Course Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Master JavaScript in 30 Days"
                            className={`w-full px-6 py-4 rounded-2xl outline-none border-2 focus:border-[#7C3AED] transition-all text-lg font-medium ${isDark ? "bg-white/5 border-white/5" : "bg-gray-50 border-gray-100 placeholder:text-gray-400"
                                }`}
                        />
                    </div>

                    {/* Tagline Input */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Tagline</label>
                        <textarea
                            value={tagline}
                            onChange={(e) => setTagline(e.target.value)}
                            placeholder="A brief catchy description of your course..."
                            rows={3}
                            className={`w-full px-6 py-4 rounded-2xl outline-none border-2 focus:border-[#7C3AED] transition-all text-sm resize-none ${isDark ? "bg-white/5 border-white/5" : "bg-gray-50 border-gray-100 placeholder:text-gray-400"
                                }`}
                        />
                    </div>

                    {/* Category Selection */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Category</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {["Web Development", "Data Science", "AI & ML", "Cybersecurity", "Mobile Apps", "UI/UX Design"].map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setCategory(cat)}
                                    className={`px-4 py-3 rounded-xl text-xs font-bold transition-all border-2 ${category === cat
                                            ? "border-[#7C3AED] bg-[#7C3AED]/10 text-[#7C3AED]"
                                            : isDark
                                                ? "border-white/5 bg-white/5 text-gray-400 hover:border-white/20"
                                                : "border-gray-50 bg-gray-50 text-gray-500 hover:border-gray-200"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Action Button */}
                    <button
                        onClick={handleCreate}
                        disabled={isSaving}
                        className="w-full mt-4 flex items-center justify-center gap-3 bg-[#7C3AED] text-white py-5 rounded-2xl font-bold shadow-xl shadow-[#7C3AED]/30 hover:scale-[1.02] active:scale-95 transition-all text-lg disabled:opacity-50"
                    >
                        {isSaving ? (
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                            <>
                                <PlusCircle size={22} />
                                Initialize Course Draft
                            </>
                        )}
                    </button>

                    <p className="text-[10px] text-gray-500 text-center font-bold tracking-widest uppercase opacity-50">
                        * You can add content and pages after initialization from the dashboard.
                    </p>
                </div>
            </div>
        </div>
    );
}
