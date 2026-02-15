"use client";

import { useTheme } from "../context/ThemeContext";
import Navbar from "../Componenet/Navbar";
import Footer from "../Componenet/Footer";

export default function PrivacyPage() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const sections = [
        {
            title: "Information We Collect",
            content: "We collect information you provide directly to us, such as when you create an account, progress through courses, or contact us for support. This may include your name, email address, and learning preferences."
        },
        {
            title: "How We Use Your Data",
            content: "We use the information we collect to provide, maintain, and improve our services, including personalize your learning experience, processing your progress, and communicating with you about updates and new features."
        },
        {
            title: "Data Security",
            content: "We use reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access. However, no method of transmission over the Internet is 100% secure."
        },
        {
            title: "Your Privacy Choices",
            content: "You may access, update, or delete your account information at any time by logging into your account settings. You can also opt out of promotional communications by following the instructions in those messages."
        },
        {
            title: "Changes to This Policy",
            content: "We may change this Privacy Policy from time to time. If we make changes, we will notify you by revising the date at the top of the policy and, in some cases, we may provide you with additional notice."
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
                            Privacy <span className="text-[#7C3AED]">Policy</span>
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
                            If you have any questions about our Privacy Policy, please contact us at <span className="text-[#7C3AED] font-bold underline">privacy@codeworld.com</span>. Your privacy is our top priority.
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
