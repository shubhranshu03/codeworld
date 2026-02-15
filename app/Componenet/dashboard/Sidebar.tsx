"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "../../context/ThemeContext";
import {
    LayoutDashboard,
    PlusCircle,
    BookOpen,
    Settings,
    LogOut,
    ChevronRight,
    Sun,
    Moon
} from "lucide-react";

const menuItems = [
    { icon: LayoutDashboard, label: "Home", href: "/dashboard" },
    { icon: PlusCircle, label: "Create Course", href: "/dashboard/create" },
    { icon: BookOpen, label: "Create Pages", href: "/dashboard/pages" },
    { icon: Settings, label: "Shared Assets", href: "/dashboard/assets" },
];

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <aside className={`w-20 md:w-64 h-full border-r transition-all duration-300 flex flex-col ${isDark ? "bg-[#111113] border-white/5" : "bg-white border-gray-100 shadow-sm"
            }`}>
            {/* Brand Header */}
            <div className="p-4 md:p-6 mb-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-[#7C3AED] rounded-xl flex items-center justify-center shadow-[4px_4px_0px_#4C1D95] shrink-0">
                    <span className="text-white font-bold text-xl" style={{ fontFamily: "var(--font-minecraft)" }}>C</span>
                </div>
                <span className={`hidden md:block text-lg font-bold tracking-tight transition-colors duration-300 ${isDark ? "text-white" : "text-gray-900"}`} style={{ fontFamily: "var(--font-minecraft)" }}>
                    Admin
                </span>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 px-2 md:px-4 space-y-2">
                {menuItems.map((item) => {
                    const active = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 p-3 rounded-xl transition-all group ${active
                                ? "bg-[#7C3AED] text-white shadow-lg"
                                : `hover:translate-x-1 ${isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"}`
                                }`}
                        >
                            <item.icon size={22} className={active ? "animate-pulse" : "group-hover:scale-110 transition-transform"} />
                            <span className="hidden md:block font-medium text-sm">{item.label}</span>
                            {active && <ChevronRight className="hidden md:ml-auto md:block" size={16} />}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer Actions */}
            <div className="p-4 md:p-6 mt-auto border-t border-transparent space-y-4">
                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${isDark ? "text-gray-400 hover:text-white hover:bg-white/5" : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                        }`}
                >
                    {isDark ? <Sun size={22} /> : <Moon size={22} />}
                    <span className="hidden md:block text-sm font-medium">{isDark ? "Light Mode" : "Dark Mode"}</span>
                </button>

                {/* Exit to site */}
                <button
                    onClick={() => router.push("/")}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${isDark ? "text-gray-400 hover:text-red-400 hover:bg-red-500/10" : "text-gray-500 hover:text-red-500 hover:bg-red-50"
                        }`}
                >
                    <LogOut size={22} />
                    <span className="hidden md:block text-sm font-medium">Exit Panel</span>
                </button>
            </div>
        </aside>
    );
}
