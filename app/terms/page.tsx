"use client";

import { useTheme } from "../context/ThemeContext";
import Navbar from "../Componenet/Navbar";
import Footer from "../Componenet/Footer";
import { FileText, ShieldCheck, Scale, AlertCircle } from "lucide-react";

export default function TermsPage() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const sections = [
        {
            icon: ShieldCheck,
            title: "Acceptance of Terms",
            content: "By accessing and using CodeWorld, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our platform."
        },
        {
            icon: Scale,
            title: "User Responsibilities",
            content: "Users are responsible for maintaining the confidentiality of their account information and for all activities that occur under their account. You agree to use the platform for lawful purposes only."
        },
        {
            icon: FileText,
            title: "Intellectual Property",
            content: "All content provided on CodeWorld, including but not limited to course materials, code examples, and graphics, is the property of CodeWorld and is protected by intellectual property laws."
        },
        {
            icon: AlertCircle,
            title: "Limitation of Liability",
            content: "CodeWorld provides educational content 'as is'. We do not guarantee employment or specific project outcomes and are not liable for any damages arising from the use of our platform."
        }
    ];

    return (
        <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDark ? "bg-[#0a0a0b] text-white" : "bg-gray-50 text-gray-900"}`}>
            <Navbar />

            <main className="flex-1 pt-32 pb-20">
                <div className="container mx-auto px-6 max-w-3xl">
                    {/* Header */}
                    <div className="mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <h1 className="text-4xl md:text-5xl font-bold font-minecraft mb-6 tracking-tight">
                            Terms of <span className="text-[#7C3AED]">Service</span>
                        </h1>
                        <p className="opacity-60 text-sm">
                            Last Updated: February 14, 2026
                        </p>
                        <div className="h-1 w-20 bg-[#7C3AED] mt-6 px-4"></div>
                    </div>

                    {/* Simple Text Content */}
                    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
                        {sections.map((section, idx) => (
                            <section key={idx} className="space-y-4">
                                <h2 className="text-2xl font-bold font-minecraft flex items-center gap-3">
                                    <span className="text-[#7C3AED] text-sm opacity-50">{idx + 1}.0</span>
                                    {section.title}
                                </h2>
                                <p className={`leading-relaxed text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                                    {section.content}
                                </p>
                            </section>
                        ))}
                    </div>

                    {/* Simple Footer Note */}
                    <div className={`mt-20 pt-10 border-t ${isDark ? "border-white/10" : "border-gray-200"}`}>
                        <p className="opacity-60 text-sm leading-relaxed">
                            Questions about our Terms should be sent to us at <span className="text-[#7C3AED] font-bold underline">support@codeworld.com</span>. We reserve the right to update these terms at any time without prior notice.
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
