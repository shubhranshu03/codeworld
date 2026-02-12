"use client";

import { useEffect, useRef, useState } from "react";

export default function PracticeSection() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative w-full py-24 md:py-32 bg-[#050510] text-white overflow-hidden"
        >
            <div className="container mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-16">

                {/* Left Column: Text Content */}
                <div
                    className={`lg:w-1/2 transition-all duration-1000 ease-out transform ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
                        }`}
                >
                    <h2
                        className="font-bold mb-8 leading-snug"
                        style={{
                            fontFamily: "var(--font-minecraft), 'Minecraftia', monospace",
                            textShadow: "4px 4px 0px #4C1D95",
                            fontSize: "clamp(2rem, 5vw, 3rem)",
                        }}
                    >
                        Master <span className="text-[#7C3AED]">code</span> through <br />
                        hands-on challenges.
                    </h2>
                    <p className="text-gray-300 text-lg md:text-xl font-[family-name:var(--font-geist-mono)] leading-relaxed max-w-xl transition-opacity duration-1000 delay-300"
                        style={{ opacity: isVisible ? 1 : 0 }}
                    >
                        Improve your coding step by step with quick, practical challenges designed for every level.
                    </p>

                    <button className="mt-8 px-8 py-3 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold rounded-md shadow-[4px_4px_0px_rgba(255,255,255,0.2)] hover:shadow-[2px_2px_0px_rgba(255,255,255,0.2)] hover:translate-y-[2px] transition-all duration-200"
                        style={{ fontFamily: "var(--font-minecraft), 'Minecraftia', monospace" }}
                    >
                        Start Challenges
                    </button>
                </div>

                {/* Right Column: Visuals (Golden Card) */}
                <div className="lg:w-1/2 w-full relative flex flex-col items-center justify-center mt-10 lg:mt-0">

                    {/* Card Container - Bold Yellow Flat Style */}
                    <div className={`relative w-full max-w-sm transform transition-all duration-1000 cubic-bezier(0.34, 1.56, 0.64, 1) delay-200 ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-20 scale-90"
                        }`}>

                        {/* The Card Structure: Purple Background with Padding for Border Effect */}
                        <div className="bg-[#7C3AED] p-3 rounded-[2rem] shadow-[0_0_0_4px_rgba(124,58,237,0.2),0_20px_40px_rgba(0,0,0,0.5)] relative animate-float">

                            {/* 3D Bottom Lip Effect */}
                            <div className="absolute inset-0 bg-[#6D28D9] rounded-[2rem] translate-y-2 z-[-1]"></div>

                            {/* Inner Card content */}
                            <div className="bg-[#FFFBE6] rounded-[1.5rem] p-6 text-black relative h-full">

                                {/* Header */}
                                <div className="flex justify-between items-center mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-[#3B82F6] rounded-md flex items-center justify-center text-white text-lg font-bold shadow-sm">
                                            ∞
                                        </div>
                                        <span className="font-bold text-xl tracking-tight">Fibonacci</span>
                                    </div>
                                    <span className="bg-[#FEF08A] text-[#854D0E] text-xs font-bold px-3 py-1.5 rounded-full">20 XP</span>
                                </div>

                                {/* Dashed Line */}
                                <div className="w-full border-b-2 border-dashed border-gray-300 mb-5"></div>

                                {/* Badge */}
                                <div className="mb-4">
                                    <span className="bg-transparent text-[#CA8A04] text-[10px] font-bold px-3 py-1 rounded-md border-2 border-[#FACC15] tracking-wide">MEDIUM</span>
                                </div>

                                {/* Instructions */}
                                <div className="mb-4">
                                    <h4 className="font-bold text-sm mb-2">Instructions</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed font-[family-name:var(--font-geist-sans)]">
                                        Write a function using a <code className="bg-blue-100 text-blue-800 px-1 rounded mx-0.5">while</code> loop to generate the first 10 numbers of the Fibonacci sequence, where each number is the sum of the two preceding ones.
                                    </p>
                                </div>

                                {/* Code Terminal */}
                                <div className="bg-[#1E293B] rounded-lg p-5 font-[family-name:var(--font-geist-mono)] text-xs text-[#4ADE80] shadow-inner font-medium mb-4 flex flex-col gap-1.5">
                                    {[
                                        "0", "1", "1", "2", "3", "5", "# ... up to 34"
                                    ].map((line, index) => (
                                        <div
                                            key={index}
                                            className={`transition-all duration-500 ease-out ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
                                            style={{ transitionDelay: `${800 + (index * 100)}ms` }}
                                        >
                                            {line}
                                        </div>
                                    ))}
                                </div>

                                <div className="text-[10px] text-gray-500 text-center leading-tight">
                                    Ensure your sequence starts with 0 and 1, and contains exactly 10 integers.
                                </div>
                            </div>
                        </div>



                    </div>
                </div>
            </div>
        </section>
    );
}
