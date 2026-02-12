"use client";

import { useEffect, useRef, useState } from "react";

export default function CommunitySection() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.15 } // Trigger slightly earlier for smoother entry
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
            {/* Background Gradient for smooth transition from previous section */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-[#050510] pointer-events-none"></div>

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
                        Join <span className="text-[#8B5CF6]">CodeWorld</span>'s <br className="hidden md:block" />
                        Motivating Community
                    </h2>
                    <p className="text-gray-300 text-lg md:text-xl font-[family-name:var(--font-geist-mono)] leading-relaxed max-w-xl transition-opacity duration-1000 delay-300"
                        style={{ opacity: isVisible ? 1 : 0 }}
                    >
                        Building is always better together. At CodeWorld, we’re more than just a coding platform — we’re a community of builders. Join our forum and Discord to get help, share knowledge, compete in monthly challenges, and grow by building real projects together.
                    </p>

                    <button className="mt-8 px-8 py-3 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold rounded-md shadow-[4px_4px_0px_rgba(255,255,255,0.2)] hover:shadow-[2px_2px_0px_rgba(255,255,255,0.2)] hover:translate-y-[2px] transition-all duration-200"
                        style={{ fontFamily: "var(--font-minecraft), 'Minecraftia', monospace" }}
                    >
                        Join Discord
                    </button>
                </div>

                {/* Right Column: Visuals */}
                <div className="lg:w-1/2 w-full relative flex flex-col items-center lg:items-end mt-10 lg:mt-0">

                    {/* Bubbles Container */}
                    <div className="relative w-full max-w-lg h-[450px] md:h-[500px]">

                        {/* Chat Bubble 1 (Purple) - Tail Bottom Right */}
                        <div
                            className={`absolute top-0 right-4 md:right-12 bg-[#8B5CF6] text-white p-6 md:p-8 rounded-[2rem] rounded-br-none shadow-[4px_4px_0px_rgba(0,0,0,0.4)] max-w-[85%] md:max-w-sm transform transition-all duration-1000 cubic-bezier(0.34, 1.56, 0.64, 1) delay-200 ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-90"
                                }`}
                        >
                            <p className="font-[family-name:var(--font-geist-sans)] text-sm md:text-base leading-relaxed">
                                I’ve been grinding JavaScript on <strong>CodeWorld</strong> Anyone down to team up and ship something fun?
                            </p>
                            {/* Avatar Placeholder */}
                            <div className="absolute -right-12 bottom-0 w-12 h-12 bg-[#A3E635] rounded-full border-2 border-white flex items-center justify-center text-black font-bold shadow-md">
                                🐸
                            </div>
                        </div>

                        {/* Chat Bubble 2 (White) - Tail Top Left */}
                        <div
                            className={`absolute top-48 right-12 md:right-56 bg-white text-black p-5 md:p-6 rounded-[2rem] rounded-tl-none shadow-[4px_4px_0px_rgba(0,0,0,0.4)] max-w-[80%] md:max-w-xs transform transition-all duration-1000 cubic-bezier(0.34, 1.56, 0.64, 1) delay-500 ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-90"
                                }`}
                        >
                            <p className="font-[family-name:var(--font-geist-sans)] font-medium text-sm md:text-base">
                                super interested!! CodeWorld has great game dev resources. just messaged you :))
                            </p>
                            {/* Avatar Placeholder */}
                            <div className="absolute -left-12 top-0 w-12 h-12 bg-[#F59E0B] rounded-full border-2 border-white flex items-center justify-center text-white font-bold text-xl shadow-md">
                                👩‍💻
                            </div>
                        </div>

                        {/* Pixel Scene Placeholder (Bottom) */}
                        <div
                            className={`absolute bottom-0 right-0 md:right-10 transform transition-all duration-1000 ease-out delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                                }`}
                        >
                            {/* Simple CSS composition to represent the pixel art scene abstractly */}
                            <div className="relative w-64 h-32 md:scale-110 origin-bottom-right">
                                {/* Floor/Platform */}
                                <div className="absolute bottom-0 w-full h-16 bg-[#2D2D2D] transform skew-x-12 border-t-4 border-[#4C1D95] shadow-2xl"></div>
                                {/* Table */}
                                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-32 h-12 bg-[#7C3AED] rounded-sm transform shadow-lg flex items-center justify-center">
                                    <div className="w-20 h-8 bg-[#6D28D9] rounded-sm"></div>
                                </div>
                                {/* Characters (simple blocks w/ animations) */}
                                <div className="absolute bottom-16 left-10 w-8 h-8 bg-red-500 rounded-sm animate-bounce shadow-sm"></div>
                                <div className="absolute bottom-14 left-24 w-8 h-8 bg-blue-500 rounded-sm animate-bounce [animation-delay:0.3s] shadow-sm"></div>
                                <div className="absolute bottom-16 left-36 w-8 h-8 bg-green-500 rounded-sm animate-bounce [animation-delay:0.6s] shadow-sm"></div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
