"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "../context/ThemeContext";

export default function AuthPage() {
    const router = useRouter();
    const { theme } = useTheme();
    const [isLoading, setIsLoading] = useState(false);
    const [mode, setMode] = useState<"signup" | "login">("signup");

    const isDark = theme === "dark";

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate loading then redirect
        setTimeout(() => {
            router.push("/user-flow");
        }, 1500);
    };

    return (
        <div className="h-screen w-full bg-black relative overflow-hidden flex items-center justify-center md:justify-end md:pr-24 lg:pr-32 transition-all duration-500">
            {/* Video Background */}
            <video
                key={mode} // Subtle refresh on mode change if needed or just keep playing
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
            >
                <source src="/Home/signup1.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            {/* Backdrop Overlay */}
            <div className="absolute inset-0 bg-black/40 z-10"></div>

            {/* Auth Popup Modal */}
            <div
                className={`relative z-20 w-[min(420px,94vw)] rounded-3xl p-8 flex flex-col shadow-2xl animate-in fade-in zoom-in duration-500 transition-colors duration-300 ${isDark ? "bg-[#1a1a1c] text-white" : "bg-white text-gray-900"
                    }`}
            >
                {/* Logo Header */}
                <div className="flex flex-col items-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-[#7C3AED] rounded-xl flex items-center justify-center shadow-[4px_4px_0px_#4C1D95]">
                        <span className="text-white font-bold text-2xl" style={{ fontFamily: "var(--font-minecraft)" }}>C</span>
                    </div>
                    <span
                        className={`text-xl font-bold tracking-tight transition-colors duration-300 ${isDark ? "text-white" : "text-gray-900"}`}
                        style={{ fontFamily: "var(--font-minecraft)" }}
                    >
                        CodeWorld
                    </span>
                </div>

                {/* Google Sign In */}
                <button
                    className={`w-full py-3.5 px-6 rounded-xl font-bold flex items-center justify-start gap-4 shadow-[0px_4px_0px_rgba(0,0,0,0.05)] hover:shadow-[0px_2px_0px_rgba(0,0,0,0.05)] hover:translate-y-[2px] active:scale-[0.98] transition-all mb-6 ${isDark
                            ? "bg-[#2d2d2f] text-white border-2 border-white/5 hover:bg-[#323234]"
                            : "bg-white text-gray-900 border-2 border-gray-100 hover:bg-gray-50"
                        }`}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    <span className="flex-1 text-center" style={{ fontFamily: "Arial, sans-serif" }}>
                        {mode === "signup" ? "Continue with Google" : "Login with Google"}
                    </span>
                </button>

                {/* Separator */}
                <div className="flex items-center gap-4 mb-6">
                    <div className={`flex-1 h-px ${isDark ? "bg-white/10" : "bg-gray-200"}`}></div>
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">OR</span>
                    <div className={`flex-1 h-px ${isDark ? "bg-white/10" : "bg-gray-200"}`}></div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="email"
                        required
                        placeholder="Email"
                        className={`w-full rounded-xl px-4 py-3.5 transition-all text-sm outline-none border-2 ${isDark
                                ? "bg-white/5 border-white/5 text-white placeholder:text-gray-500 focus:border-[#7C3AED] focus:bg-white/10"
                                : "bg-gray-50 border-gray-100 text-gray-900 placeholder:text-gray-400 focus:border-[#7C3AED] focus:bg-white"
                            }`}
                    />
                    <div className="relative">
                        <input
                            type="password"
                            required
                            placeholder="Password"
                            className={`w-full rounded-xl px-4 py-3.5 transition-all text-sm outline-none border-2 ${isDark
                                    ? "bg-white/5 border-white/5 text-white placeholder:text-gray-500 focus:border-[#7C3AED] focus:bg-white/10"
                                    : "bg-gray-50 border-gray-100 text-gray-900 placeholder:text-gray-400 focus:border-[#7C3AED] focus:bg-white"
                                }`}
                        />
                        <div className={`absolute right-4 top-1/2 -translate-y-1/2 ${isDark ? "text-gray-600" : "text-gray-300"}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.644C3.542 8.502 7.232 6 12 6c4.768 0 8.458 2.502 9.964 5.678a1.012 1.012 0 010 .644C20.458 15.498 16.768 18 12 18c-4.768 0-8.458-2.502-9.964-5.678z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full py-4 mt-2 rounded-xl bg-[#7C3AED] text-white font-bold text-sm shadow-[4px_4px_0px_#4C1D95] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#4C1D95] active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        style={{ fontFamily: "var(--font-minecraft)" }}
                    >
                        {isLoading ? (
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                            mode === "signup" ? "Sign up for free" : "Log in now"
                        )}
                    </button>
                </form>

                {/* Footer */}
                <div className="mt-6 text-center text-[11px] leading-relaxed font-medium transition-colors duration-300">
                    {mode === "signup" ? (
                        <span className={isDark ? "text-gray-400" : "text-gray-500"}>
                            By signing up, I agree to CodeWorld&apos;s <Link href="#" className={`pb-0.5 ml-1 transition-colors border-b ${isDark ? "text-white border-white hover:text-gray-300" : "text-gray-900 border-gray-900 hover:text-gray-700"}`}>Terms</Link>.
                        </span>
                    ) : (
                        <Link href="#" className={`transition-colors underline underline-offset-4 ${isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900"}`}>Forgot your password?</Link>
                    )}
                </div>
                <div className="mt-8 text-center text-sm font-medium transition-colors duration-300">
                    {mode === "signup" ? (
                        <span className={isDark ? "text-gray-400" : "text-gray-600"}>
                            Already have an account? <button onClick={() => setMode("login")} className="text-[#7C3AED] border-b border-[#7C3AED] pb-0.5 ml-1 font-bold hover:text-[#6D28D9] transition-colors">Log in</button>
                        </span>
                    ) : (
                        <span className={isDark ? "text-gray-400" : "text-gray-600"}>
                            Don&apos;t have an account? <button onClick={() => setMode("signup")} className="text-[#7C3AED] border-b border-[#7C3AED] pb-0.5 ml-1 font-bold hover:text-[#6D28D9] transition-colors">Sign up</button>
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
