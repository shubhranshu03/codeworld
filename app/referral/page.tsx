'use client';

import { useTheme } from "../context/ThemeContext";
import { useState } from "react";
import { Copy, Check, Gift, Users, Mail, MessageCircle, Trophy, Star, Target } from "lucide-react";
import Navbar from "../Componenet/Navbar";
import Footer from "../Componenet/Footer";

export default function ReferralPage() {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [copied, setCopied] = useState(false);

    // Placeholder data
    const userId = "USER-CW-2025";
    const referralLink = `https://codeworld.com/signup?ref=${userId}`;
    const invitedCount = 0;
    const goalCount = 1; // Just 1 friend needed for 1 month

    const handleCopyLink = () => {
        navigator.clipboard.writeText(referralLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const shareViaEmail = () => {
        const subject = "Join me on CodeWorld - Get Premium Access!";
        const body = `Hey! I've been learning to code on CodeWorld and thought you might like it too. Use my referral link to get a special welcome bonus: ${referralLink}`;
        window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    const shareViaWhatsApp = () => {
        const message = `Hey! Join me on CodeWorld and let's learn coding together! 🚀 Get a special welcome bonus here: ${referralLink}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <div className={`min-h-screen lg:h-screen flex flex-col font-sans transition-colors duration-300 overflow-y-auto lg:overflow-hidden ${isDark ? 'bg-[#0a0a0b] text-white' : 'bg-gray-50 text-gray-900'}`}>
            <Navbar />

            <div className="flex-1 container mx-auto px-4 flex flex-col justify-start lg:justify-center h-auto lg:max-h-[calc(100vh-80px)] pt-28 lg:pt-16 pb-12 lg:pb-0">
                <div className="max-w-6xl mx-auto w-full grid grid-cols-12 gap-6 items-center">

                    {/* Hero Section - Left Side (Col 4) */}
                    <div className="col-span-12 lg:col-span-4 text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 mb-6 animate-bounce">
                            <Star size={14} className="text-yellow-400 fill-yellow-400" />
                            <span className="text-xs font-bold font-minecraft text-purple-400 tracking-wider">NEW QUEST</span>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold font-minecraft mb-4 leading-tight">
                            Referral <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Quest</span>
                        </h1>
                        <p className={`text-sm md:text-base mb-8 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            Invite 1 friend to unlock <strong className="text-purple-500">Premium Access</strong>.
                        </p>

                        {/* How To Steps - Vertical */}
                        <div className="space-y-4">
                            {[
                                { icon: <Copy size={16} />, title: "1. Get Link", desc: "Copy your unique link" },
                                { icon: <Users size={16} />, title: "2. Invite", desc: "Send to a friend" },
                                { icon: <Trophy size={16} />, title: "3. Reward", desc: "Unlock premium!" }
                            ].map((step, idx) => (
                                <div key={idx} className="flex items-center gap-3 group">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${isDark
                                        ? 'bg-[#121214] border-purple-500/30 group-hover:border-purple-500'
                                        : 'bg-white border-purple-100 group-hover:border-purple-500'
                                        }`}>
                                        <div className="text-purple-500">{step.icon}</div>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold font-minecraft">{step.title}</h4>
                                        <p className={`text-[10px] ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quest Card - Center (Col 4) */}
                    <div className="col-span-12 lg:col-span-4">
                        <div className={`relative p-6 rounded-[2rem] border-2 flex flex-col items-center text-center shadow-2xl ${isDark ? 'bg-[#0a0a0b] border-purple-500/50 shadow-purple-900/20' : 'bg-white border-purple-100 shadow-purple-200'
                            }`}>
                            <div className="absolute -top-6">
                                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/40 transform rotate-3 border-4 border-[#0a0a0b]">
                                    <Gift size={32} />
                                </div>
                            </div>

                            <div className="mt-10 mb-6 w-full">
                                <h2 className="text-2xl font-bold font-minecraft mb-1">Current Progress</h2>
                                <div className="flex justify-center items-center gap-2 text-xs font-bold tracking-wider text-purple-500 mb-4">
                                    <Target size={12} />
                                    <span>GOAL: 1 FRIEND</span>
                                </div>

                                {/* Circular Progress or Standard Bar */}
                                <div className="mb-4 p-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
                                    <div className="flex justify-between text-xs font-bold font-minecraft mb-2">
                                        <span>0%</span>
                                        <span className="text-purple-500">{invitedCount}/{goalCount}</span>
                                    </div>
                                    <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                                            style={{ width: `${(invitedCount / goalCount) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>

                            {/* Rewards Compact */}
                            <div className="w-full space-y-2">
                                <div className="flex items-center gap-3 p-3 rounded-xl border border-transparent hover:border-purple-500/30 hover:bg-purple-500/5 bg-purple-500/5 transition-all text-left">
                                    <Trophy size={16} className="text-purple-500" />
                                    <div>
                                        <div className="font-bold font-minecraft text-sm">1 Month Premium</div>
                                        <div className="text-[10px] opacity-70">For You</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-xl border border-transparent hover:border-green-500/30 hover:bg-green-500/5 bg-green-500/5 transition-all text-left">
                                    <Gift size={16} className="text-green-500" />
                                    <div>
                                        <div className="font-bold font-minecraft text-sm">Welcome Bonus</div>
                                        <div className="text-[10px] opacity-70">For Friend</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Actions - Right Side (Col 4) */}
                    <div className="col-span-12 lg:col-span-4 space-y-4">
                        {/* Link Card */}
                        <div className={`p-6 rounded-3xl border-2 ${isDark ? 'bg-[#121214] border-white/10' : 'bg-white border-gray-200'
                            }`}>
                            <h3 className="text-sm font-bold font-minecraft mb-4 flex items-center gap-2">
                                <div className="w-1.5 h-6 bg-purple-500 rounded-full"></div>
                                Your Unique Link
                            </h3>

                            <div className="space-y-3">
                                <div className={`flex items-center p-3 rounded-xl border-2 font-mono text-xs overflow-hidden ${isDark ? 'bg-black/30 border-white/10' : 'bg-gray-50 border-gray-200'
                                    }`}>
                                    <span className="truncate opacity-80">{referralLink}</span>
                                </div>

                                <button
                                    onClick={handleCopyLink}
                                    className={`w-full py-3 rounded-xl font-bold font-minecraft text-sm transition-all flex items-center justify-center gap-2 ${copied
                                        ? 'bg-green-500 text-white'
                                        : 'bg-white text-black hover:bg-gray-100 border-2 border-gray-200'
                                        }`}
                                >
                                    {copied ? <Check size={16} /> : <Copy size={16} />}
                                    {copied ? 'COPIED!' : 'COPY'}
                                </button>
                            </div>
                        </div>

                        {/* Share Card */}
                        <div className={`p-6 rounded-3xl border-2 ${isDark ? 'bg-[#121214] border-white/10' : 'bg-white border-gray-200'
                            }`}>
                            <h3 className="text-sm font-bold font-minecraft mb-4 flex items-center gap-2">
                                <div className="w-1.5 h-6 bg-pink-500 rounded-full"></div>
                                Quick Share
                            </h3>

                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={shareViaWhatsApp}
                                    className="p-3 rounded-xl bg-[#25D366] text-white font-bold font-minecraft text-sm hover:brightness-110 transition-all flex flex-col items-center gap-1"
                                >
                                    <MessageCircle size={20} />
                                    WhatsApp
                                </button>
                                <button
                                    onClick={shareViaEmail}
                                    className="p-3 rounded-xl bg-blue-500 text-white font-bold font-minecraft text-sm hover:brightness-110 transition-all flex flex-col items-center gap-1"
                                >
                                    <Mail size={20} />
                                    Email
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Minimal Footer */}
            <div className={`py-4 text-center text-xs opacity-50 ${isDark ? 'bg-[#050505]' : 'bg-gray-100'}`}>
                CodeWorld Referral Program © 2025
            </div>
        </div>
    );
}
