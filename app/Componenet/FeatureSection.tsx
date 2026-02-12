"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";

// Individual Bento Card Component
const BentoCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
    const divRef = useRef<HTMLDivElement>(null);
    const [isFocused, setIsFocused] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!divRef.current) return;

        const div = divRef.current;
        const rect = div.getBoundingClientRect();

        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    const handleFocus = () => {
        setIsFocused(true);
        setOpacity(1);
    };

    const handleBlur = () => {
        setIsFocused(false);
        setOpacity(0);
    };

    const handleMouseEnter = () => {
        setOpacity(1);
    };

    const handleMouseLeave = () => {
        setOpacity(0);
    };

    return (
        <div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={`relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A15] p-8 shadow-2xl transition-transform duration-300 hover:scale-[1.02] ${className}`}
        >
            {/* Spotlight Effect */}
            <div
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
                style={{
                    opacity,
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(124, 58, 237, 0.15), transparent 40%)`,
                }}
            />
            {/* Border Glow */}
            <div
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
                style={{
                    opacity,
                    background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, rgba(124, 58, 237, 0.4), transparent 40%)`,
                    zIndex: -1, // Behind the content but lighting up the border
                }}
            />

            <div className="relative z-10 h-full flex flex-col justify-between">
                {children}
            </div>
        </div>
    );
};

export default function FeatureSection() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="w-full py-24 bg-[#050510] text-white relative overflow-hidden"
        >
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 lg:px-16">

                {/* Section Header */}
                <div className={`text-center mb-16 space-y-4 transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                    <h2 className="font-bold" style={{ fontFamily: "var(--font-minecraft), monospace", fontSize: "clamp(2rem, 5vw, 3rem)" }}>
                        Why <span className="text-[#7C3AED]">CodeWorld?</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto font-[family-name:var(--font-geist-mono)]">
                        Everything you need to go from beginner to pro, all in one place.
                    </p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">

                    {/* Card 1: Project Based - Large Span */}
                    <BentoCard className="md:col-span-2 min-h-[300px] group">
                        <div className="space-y-4">
                            <div className="w-12 h-12 rounded-lg overflow-hidden group-hover:scale-110 transition-transform duration-300">
                                <Image src="/Home/ms1.jpg" alt="Project Based" width={48} height={48} className="w-full h-full object-cover" />
                            </div>
                            <h3 className="text-2xl font-bold font-[family-name:var(--font-minecraft)]">Project-Based Learning</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Don't just watch tutorials. Build real applications like Spotify clones, e-commerce stores, and AI chatbots directly in your browser.
                            </p>
                        </div>
                        {/* Visual Decoration */}
                        <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-30 group-hover:opacity-50 transition-opacity duration-500">
                            <div className="w-full h-full bg-gradient-to-t from-[#0A0A15] to-transparent absolute bottom-0 z-10" />
                            {/* Abstract Code Grid */}
                            <div className="w-full h-full border border-gray-800/50 rounded-tl-xl bg-[#0f0f1f] p-4 font-mono text-[10px] text-green-500/50 overflow-hidden select-none">
                                {Array.from({ length: 15 }).map((_, i) => (
                                    <div key={i} className="truncate">
                                        {`const project_${i} = await build(awesome);`}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </BentoCard>

                    {/* Card 2: Community - Tall Span */}
                    <BentoCard className="md:row-span-2 min-h-[300px] group">
                        <div className="space-y-4 h-full flex flex-col">
                            <div className="w-12 h-12 rounded-lg overflow-hidden group-hover:scale-110 transition-transform duration-300">
                                <Image src="/Home/ms2.jpg" alt="Global Community" width={48} height={48} className="w-full h-full object-cover" />
                            </div>
                            <h3 className="text-2xl font-bold font-[family-name:var(--font-minecraft)]">Global Community</h3>
                            <p className="text-gray-400 text-sm leading-relaxed mb-auto">
                                Join 2000+ developers from around the world. Get help 24/7, find coding buddies, and share your wins.
                            </p>

                            {/* Floating Avatars Animation */}
                            <div className="relative h-32 mt-6 w-full overflow-hidden">
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
                                    <div className="absolute top-2 left-2 w-8 h-8 rounded-full border-2 border-[#0A0A15] animate-float overflow-hidden" style={{ animationDelay: "0s" }}>
                                        <Image src="/Home/n1.jpg" alt="User 1" width={32} height={32} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute bottom-2 right-4 w-10 h-10 rounded-full border-2 border-[#0A0A15] animate-float overflow-hidden" style={{ animationDelay: "1s" }}>
                                        <Image src="/Home/n2.jpg" alt="User 2" width={40} height={40} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute top-8 right-8 w-6 h-6 rounded-full border-2 border-[#0A0A15] animate-float overflow-hidden" style={{ animationDelay: "2s" }}>
                                        <Image src="/Home/n4.jpg" alt="User 3" width={24} height={24} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute bottom-8 left-6 w-7 h-7 rounded-full border-2 border-[#0A0A15] animate-float overflow-hidden" style={{ animationDelay: "1.5s" }}>
                                        <Image src="/Home/n5.jpg" alt="User 4" width={28} height={28} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute top-1/2 left-1/4 w-9 h-9 rounded-full border-2 border-[#0A0A15] animate-float overflow-hidden" style={{ animationDelay: "0.5s" }}>
                                        <Image src="/Home/n6.jpg" alt="User 5" width={36} height={36} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute top-4 right-1/4 w-7 h-7 rounded-full border-2 border-[#0A0A15] animate-float overflow-hidden" style={{ animationDelay: "2.5s" }}>
                                        <Image src="/Home/n7.jpg" alt="User 6" width={28} height={28} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute bottom-4 left-1/3 w-6 h-6 rounded-full border-2 border-[#0A0A15] animate-float overflow-hidden" style={{ animationDelay: "1.2s" }}>
                                        <Image src="/Home/n8.jpg" alt="User 7" width={24} height={24} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute top-1/3 right-1/3 w-8 h-8 rounded-full border-2 border-[#0A0A15] animate-float overflow-hidden" style={{ animationDelay: "0.8s" }}>
                                        <Image src="/Home/n9.jpg" alt="User 8" width={32} height={32} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute bottom-1/3 left-1/2 w-7 h-7 rounded-full border-2 border-[#0A0A15] animate-float overflow-hidden" style={{ animationDelay: "1.8s" }}>
                                        <Image src="/Home/n1.jpg" alt="User 9" width={28} height={28} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute top-1/4 left-3/4 w-11 h-11 rounded-full border-2 border-[#0A0A15] animate-float overflow-hidden" style={{ animationDelay: "2.2s" }}>
                                        <Image src="/Home/n11.jpg" alt="User 10" width={44} height={44} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute bottom-1/4 right-1/2 w-10 h-10 rounded-full border-2 border-[#0A0A15] animate-float overflow-hidden" style={{ animationDelay: "0.3s" }}>
                                        <Image src="/Home/n12.jpg" alt="User 11" width={40} height={40} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute top-3/4 left-1/5 w-12 h-12 rounded-full border-2 border-[#0A0A15] animate-float overflow-hidden" style={{ animationDelay: "2.8s" }}>
                                        <Image src="/Home/new1.jpg" alt="User 12" width={48} height={48} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute bottom-1/2 right-1/5 w-11 h-11 rounded-full border-2 border-[#0A0A15] animate-float overflow-hidden" style={{ animationDelay: "1.3s" }}>
                                        <Image src="/Home/new2.jpg" alt="User 13" width={44} height={44} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute top-1/2 right-2/3 w-10 h-10 rounded-full border-2 border-[#0A0A15] animate-float overflow-hidden" style={{ animationDelay: "0.7s" }}>
                                        <Image src="/Home/real1.jpg" alt="User 14" width={40} height={40} className="w-full h-full object-cover" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </BentoCard>

                    {/* Card 3: Gamified - Small */}
                    <BentoCard className="min-h-[200px] group">
                        <div className="space-y-3">
                            <div className="w-10 h-10 rounded-lg overflow-hidden group-hover:rotate-12 transition-transform duration-300">
                                <Image src="/Home/ms3.jpg" alt="Gamified Progress" width={40} height={40} className="w-full h-full object-cover" />
                            </div>
                            <h3 className="text-xl font-bold font-[family-name:var(--font-minecraft)]">Gamified Progress</h3>
                            <p className="text-gray-400 text-xs">
                                Earn XP, badges, and climb the leaderboard as you master new skills.
                            </p>
                        </div>
                    </BentoCard>

                    {/* Card 4: Career Ready - Small */}
                    <BentoCard className="min-h-[200px] group">
                        <div className="space-y-3">
                            <div className="w-10 h-10 rounded-lg overflow-hidden group-hover:-rotate-12 transition-transform duration-300">
                                <Image src="/Home/ms4.jpg" alt="Career Ready" width={40} height={40} className="w-full h-full object-cover" />
                            </div>
                            <h3 className="text-xl font-bold font-[family-name:var(--font-minecraft)]">Career Ready</h3>
                            <p className="text-gray-400 text-xs">
                                Build a portfolio that gets you hired. Resume reviews and interview prep included.
                            </p>
                        </div>
                    </BentoCard>

                </div>
            </div>
        </section>
    );
}
