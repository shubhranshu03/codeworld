'use client';

import { useTheme } from "../context/ThemeContext";
import { Check, Sparkles, Zap } from "lucide-react";
import Link from "next/link";
import Navbar from "../Componenet/Navbar";
import Footer from "../Componenet/Footer";

export default function PricingPage() {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const plans = [
        {
            name: "Free",
            price: "$0",
            period: "Forever",
            description: "Perfect for getting started with coding",
            features: [
                "Access to basic courses",
                "Code playground (HTML, CSS, JS)",
                "Community support",
                "Limited quiz attempts",
                "Basic progress tracking"
            ],
            buttonText: "Start Free",
            buttonLink: "/courses",
            popular: false,
            gradient: "from-blue-500 to-cyan-500"
        },
        {
            name: "Premium",
            price: "$12",
            period: "One-time payment",
            description: "Lifetime access to everything on CodeWorld",
            features: [
                "All courses & future updates",
                "Unlimited quiz attempts",
                "Advanced code playground",
                "Download course materials",
                "Certificate of completion",
                "Priority support",
                "Ad-free experience",
                "Exclusive community access"
            ],
            buttonText: "Get Lifetime Access",
            buttonLink: "/checkout",
            popular: true,
            gradient: "from-purple-500 to-pink-500"
        }
    ];

    return (
        <div className={`min-h-screen font-sans transition-colors duration-300 ${isDark ? 'bg-[#0a0a0b] text-white' : 'bg-gray-50 text-gray-900'}`}>
            <Navbar />

            {/* Header */}
            <div className="container mx-auto px-4 py-12 pt-24">
                <div className="text-center mb-8">
                    <h1
                        className="text-4xl md:text-5xl font-bold font-minecraft mb-4"
                        style={{ color: isDark ? '#ffffff' : '#111827' }}
                    >
                        Choose Your Plan
                    </h1>
                    <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Start learning for free or unlock everything with our one-time payment. No subscriptions, no hidden fees.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative rounded-3xl p-8 transition-all duration-300 hover:scale-105 ${plan.popular
                                ? `bg-gradient-to-br ${plan.gradient} shadow-2xl`
                                : isDark
                                    ? 'bg-white/5 border-2 border-white/10'
                                    : 'bg-white border-2 border-gray-200'
                                }`}
                        >
                            {/* Popular Badge */}
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                    <div className="bg-yellow-400 text-black px-6 py-2 rounded-full font-bold font-minecraft text-sm flex items-center gap-2 shadow-lg">
                                        <Zap size={16} />
                                        MOST POPULAR
                                    </div>
                                </div>
                            )}

                            {/* Plan Content */}
                            <div className={`p-6 ${plan.popular ? 'pt-8' : ''}`}>
                                <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                                <div className="flex items-baseline gap-1 mb-2">
                                    <span className="text-4xl font-bold">{plan.price}</span>
                                    <span className={`text-sm ${plan.popular ? 'text-white/80' : isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                        {plan.period}
                                    </span>
                                </div>
                                <p className={`text-sm mb-4 ${plan.popular ? 'text-white/90' : isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                    {plan.description}
                                </p>

                                {/* Features List - Compact */}
                                <ul className="space-y-2 mb-6 text-sm">
                                    {plan.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-2">
                                            <div className={`rounded-full p-0.5 mt-0.5 shrink-0 ${plan.popular
                                                ? 'bg-white/20'
                                                : isDark
                                                    ? 'bg-green-500/20'
                                                    : 'bg-green-100'
                                                }`}>
                                                <Check size={12} className={plan.popular ? 'text-white' : 'text-green-500'} />
                                            </div>
                                            <span className={plan.popular ? 'text-white' : ''}>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA Button */}
                                <Link href={plan.buttonLink}>
                                    <button className={`w-full py-3 rounded-xl font-bold font-minecraft text-base transition-all border-2 border-b-[4px] active:border-b-2 active:translate-y-[2px] ${plan.popular
                                        ? 'bg-white text-purple-600 border-white hover:bg-gray-100'
                                        : isDark
                                            ? 'bg-purple-600 text-white border-purple-500 hover:bg-purple-700'
                                            : 'bg-purple-600 text-white border-purple-700 hover:bg-purple-700'
                                        }`}>
                                        {plan.buttonText}
                                    </button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Referral Section */}
                {/* Referral Section - Unique Ticket UI */}
                <div className="mt-32 mb-20 max-w-5xl mx-auto px-4">
                    <div className="relative group">
                        {/* Glowing backdrop */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-[2.5rem] blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>

                        {/* Ticket Container */}
                        <div className={`relative flex flex-col md:flex-row overflow-hidden rounded-[2rem] border-2 shadow-2xl ${isDark
                            ? 'bg-[#0a0a0b] border-purple-500/30'
                            : 'bg-white border-purple-200'
                            }`}>

                            {/* Left Side - Main Content */}
                            <div className="flex-1 p-8 md:p-12 relative overflow-hidden">
                                {/* Background Pattern */}
                                <div className="absolute inset-0 opacity-10 pointer-events-none"
                                    style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '24px 24px', color: isDark ? '#a855f7' : '#d8b4fe' }}>
                                </div>

                                <div className="relative z-10">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 mb-6 text-purple-400 font-bold font-minecraft text-xs tracking-wider">
                                        LIMITED TIME OFFER
                                    </div>

                                    <h2 className="text-4xl md:text-5xl font-bold font-minecraft mb-4 leading-tight">
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 animate-gradient-x">Premium Pass</span>
                                        <br />
                                        <span style={{ color: isDark ? '#fff' : '#1f2937' }}>Referral Program</span>
                                    </h2>

                                    <div className="flex flex-col gap-4 mb-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center shrink-0">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-purple-500">
                                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                                    <circle cx="9" cy="7" r="4" />
                                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-purple-500 uppercase tracking-wider">For You</div>
                                                <div className="font-minecraft text-lg" style={{ color: isDark ? '#fff' : '#000' }}>1 Month Free Premium Access</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center shrink-0">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green-500">
                                                    <path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6" />
                                                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                                    <path d="M12 22V12" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-green-500 uppercase tracking-wider">For Your Friend</div>
                                                <div className="font-minecraft text-lg" style={{ color: isDark ? '#fff' : '#000' }}>Special Welcome Bonus</div>
                                            </div>
                                        </div>
                                    </div>

                                    <Link href="/referral">
                                        <button className="group relative w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold font-minecraft text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
                                            Invite Friends Now
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-1 transition-transform">
                                                <path d="M5 12h14M12 5l7 7-7 7" />
                                            </svg>
                                        </button>
                                    </Link>
                                </div>
                            </div>

                            {/* Ticket Divider (Perforation) */}
                            <div className="relative hidden md:flex flex-col items-center justify-between py-4 bg-transparent w-8 z-20">
                                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-gray-500/30 h-full"></div>
                                <div className={`w-8 h-8 rounded-full -mt-8 ${isDark ? 'bg-[#0a0a0b]' : 'bg-gray-50'}`}></div>
                                <div className={`w-8 h-8 rounded-full -mb-8 ${isDark ? 'bg-[#0a0a0b]' : 'bg-gray-50'}`}></div>
                            </div>

                            {/* Right Side - Ticket Stub (Digital Visual) */}
                            <div className={`relative w-full md:w-80 p-8 flex flex-col items-center justify-center text-center overflow-hidden ${isDark ? 'bg-purple-900/10' : 'bg-purple-50'
                                }`}>
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10"></div>

                                {/* Rotating Badge */}
                                <div className="relative w-32 h-32 mb-6">
                                    <svg viewBox="0 0 100 100" className="w-full h-full text-purple-500 animate-[spin_10s_linear_infinite]">
                                        <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent" />
                                        <text className="text-[11px] font-bold uppercase tracking-widest fill-current">
                                            <textPath href="#curve">
                                                CodeWorld • Premium Access • CodeWorld • Premium Access •
                                            </textPath>
                                        </text>
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white shadow-inner">
                                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-[spin_4s_linear_infinite]">
                                                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                                <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="relative font-mono text-xs opacity-50 mb-2" style={{ color: isDark ? '#fff' : '#000' }}>
                                    CW-VIP-ACCESS
                                </div>
                                <div className="relative w-full h-12 bg-white p-2 rounded opacity-80">
                                    <div className="w-full h-full bg-black/80" style={{
                                        maskImage: 'repeating-linear-gradient(90deg, #000 0px, #000 2px, transparent 2px, transparent 4px)'
                                    }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* FAQ Section */}
            <div className="max-w-3xl mx-auto mb-20 px-4">
                <h2
                    className="text-3xl md:text-4xl font-bold font-minecraft text-center mb-12"
                    style={{ color: isDark ? '#ffffff' : '#111827' }}
                >
                    Why Choose CodeWorld?
                </h2>

                <div className="space-y-4">
                    {[
                        {
                            q: "Is this course suitable for absolute beginners?",
                            a: "Absolutely! We start from the very basics - no prior coding knowledge required. You'll move from 'Hello World' to building complex apps step-by-step."
                        },
                        {
                            q: "What makes CodeWorld different from YouTube?",
                            a: "YouTube creates 'tutorial hell'. CodeWorld offers a structured, gamified path with interactive challenges, instant feedback, and a clear roadmap to mastery."
                        },
                        {
                            q: "Is the $12 fee really a one-time payment?",
                            a: "Yes! Unlike other platforms with monthly subscriptions, you pay once and own the course forever. This includes all future updates and new content."
                        },
                        {
                            q: "Do I get a certificate upon completion?",
                            a: "Yes, you'll earn a verifiable certificate of completion that you can showcase on your LinkedIn profile and resume to impress recruiters."
                        },
                        {
                            q: "What if I get stuck while learning?",
                            a: "You're never alone! Our AI-powered hint system guides you when you're stuck, and you gain access to our active community of learners for support."
                        }
                    ].map((faq, idx) => (
                        <div
                            key={idx}
                            className={`group rounded-2xl border transition-all duration-300 hover:shadow-lg ${isDark
                                ? 'bg-[#0a0a0b] border-white/10 hover:border-purple-500/50'
                                : 'bg-white border-gray-200 hover:border-purple-500/50'
                                }`}
                        >
                            <details className="group">
                                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                                    <h3 className="text-lg font-bold font-minecraft pr-6" style={{ color: isDark ? '#fff' : '#1f2937' }}>
                                        {faq.q}
                                    </h3>
                                    <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${isDark ? 'bg-white/5 group-hover:bg-purple-500/20' : 'bg-gray-100 group-hover:bg-purple-100'
                                        }`}>
                                        <svg
                                            className="w-5 h-5 transition-transform duration-300 group-open:rotate-180"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke={isDark ? '#fff' : '#000'}
                                            strokeWidth="2"
                                        >
                                            <path d="M6 9l6 6 6-6" />
                                        </svg>
                                    </div>
                                </summary>
                                <div className="px-6 pb-6 pt-0">
                                    <p className="leading-relaxed" style={{ color: isDark ? '#9ca3af' : '#4b5563' }}>
                                        {faq.a}
                                    </p>
                                </div>
                            </details>
                        </div>
                    ))}
                </div>

                {/* Additional Info */}
                <div className="text-center mb-16">
                    <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Questions? <Link href="/contact" className="text-purple-500 hover:text-purple-600 font-bold underline">Contact us</Link> anytime!
                    </p>
                </div>
            </div>

            <Footer />
        </div>
    );
}
