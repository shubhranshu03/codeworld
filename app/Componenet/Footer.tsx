"use client";

import Image from "next/image";

export default function Footer() {
    return (
        <>
            {/* Smooth Transition Gradient */}
            <div className="w-full h-24 bg-gradient-to-b from-transparent to-[var(--background)] opacity-50" />

            <footer className="w-full bg-[var(--background)] border-t border-current/10 text-[var(--foreground)] transition-colors duration-300">
                <div className="container mx-auto px-6 lg:px-16 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

                        {/* Brand Section */}
                        <div className="col-span-1 md:col-span-1">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-[#7C3AED] rounded-lg flex items-center justify-center shadow-[2px_2px_0_rgba(255,255,255,0.2)]">
                                    <span className="text-white font-bold text-2xl" style={{ fontFamily: "var(--font-minecraft), monospace" }}>C</span>
                                </div>
                                <h3 className="text-2xl font-bold" style={{ fontFamily: "var(--font-minecraft), monospace" }}>
                                    CodeWorld
                                </h3>
                            </div>
                            <p className="opacity-70 text-sm leading-relaxed">
                                The ultimate coding learning platform for developers of all levels.
                            </p>
                        </div>

                        {/* Learn Section */}
                        <div>
                            <h4 className="font-bold mb-4">Learn</h4>
                            <ul className="space-y-2 opacity-70 text-sm">
                                <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Courses</a></li>
                                <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Challenges</a></li>
                                <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Projects</a></li>
                                <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Tutorials</a></li>
                            </ul>
                        </div>

                        {/* Community Section */}
                        <div>
                            <h4 className="font-bold mb-4">Community</h4>
                            <ul className="space-y-2 opacity-70 text-sm">
                                <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Discord</a></li>
                                <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Forum</a></li>
                                <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Events</a></li>
                            </ul>
                        </div>

                        {/* Company Section */}
                        <div>
                            <h4 className="font-bold mb-4">Company</h4>
                            <ul className="space-y-2 opacity-70 text-sm">
                                <li><a href="#" className="hover:text-[#7C3AED] transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Contact</a></li>
                                <li><a href="#" className="hover:text-[#7C3AED] transition-colors">Privacy Policy</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Section */}
                    <div className="border-t border-current/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="opacity-60 text-sm">
                            © 2026 CodeWorld. All rights reserved.
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-4">
                            <a href="#" className="w-8 h-8 rounded-full bg-current/5 hover:bg-[#7C3AED] hover:text-white flex items-center justify-center transition-colors">
                                <span className="text-sm">𝕏</span>
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-current/5 hover:bg-[#7C3AED] hover:text-white flex items-center justify-center transition-colors">
                                <span className="text-sm">in</span>
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-current/5 hover:bg-[#7C3AED] hover:text-white flex items-center justify-center transition-colors">
                                <span className="text-sm">GH</span>
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-current/5 hover:bg-[#7C3AED] hover:text-white flex items-center justify-center transition-colors">
                                <span className="text-sm">YT</span>
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
