"use client";

import { useTheme } from "../context/ThemeContext";
import Sidebar from "../Componenet/dashboard/Sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <div className={`flex h-screen w-full overflow-hidden transition-colors duration-300 ${isDark ? "bg-[#0a0a0a] text-white" : "bg-gray-50 text-gray-900"}`}>
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12">
                <div className="max-w-6xl mx-auto animate-in fade-in duration-700">
                    {children}
                </div>
            </main>
        </div>
    );
}
