"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function CallToAction() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="w-full py-24 bg-[#050510] relative overflow-hidden"
        >
            <div className="container mx-auto px-6 lg:px-16">
                <div
                    className={`relative rounded-[2rem] overflow-hidden transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"
                        }`}
                >
                    {/* Gradient Background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#6D28D9]" />

                    {/* Animated Background Pattern */}
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.2)_0%,transparent_50%)]" />
                        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.15)_0%,transparent_50%)]" />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 text-center py-10 md:py-12 px-6 md:px-12">
                        <h2
                            className="font-bold text-white mb-4 leading-tight"
                            style={{ fontFamily: "var(--font-minecraft), monospace", fontSize: "clamp(2rem, 5vw, 3rem)" }}
                        >
                            Ready to Start Coding?
                        </h2>
                        <p className="text-white/90 text-sm md:text-base max-w-2xl mx-auto mb-6 font-[family-name:var(--font-geist-mono)]">
                            Join thousands who have already transformed their coding journey with CodeWorld
                        </p>

                        <button
                            className="px-8 py-3 bg-white text-[#7C3AED] font-bold text-base rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.4)] hover:scale-105 transition-all duration-300"
                            style={{ fontFamily: "var(--font-minecraft), monospace" }}
                        >
                            Get Started Now
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
