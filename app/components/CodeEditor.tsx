"use client";

import { useState, useRef, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { Play, RotateCcw, Maximize2, Minimize2, Code2 } from "lucide-react";

interface CodeEditorProps {
    isDark: boolean;
    pageKey?: string; // Add pageKey to reset editor on page change
}

export default function CodeEditor({ isDark, pageKey }: CodeEditorProps) {
    const [html, setHtml] = useState("");

    const [css, setCss] = useState("");

    const [js, setJs] = useState("");

    const [activeTab, setActiveTab] = useState<"html" | "css" | "js">("html");
    const [output, setOutput] = useState("");
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isRunning, setIsRunning] = useState(false);
    const iframeRef = useRef<HTMLIFrameElement>(null);

    // Reset code editor when page changes
    useEffect(() => {
        setHtml("");
        setCss("");
        setJs("");
        setOutput("");
        setActiveTab("html");
    }, [pageKey]);

    const runCode = () => {
        setIsRunning(true);
        setTimeout(() => setIsRunning(false), 800);

        const combinedCode = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    ${css}
                    #error-display {
                        position: fixed;
                        top: 0;
                        left: 0;
                        right: 0;
                        background: #ff4444;
                        color: white;
                        padding: 12px;
                        font-family: monospace;
                        font-size: 13px;
                        display: none;
                        z-index: 9999;
                        border-bottom: 2px solid #991b1b;
                        white-space: pre-wrap;
                        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
                    }
                </style>
            </head>
            <body style="margin: 0;">
                <div id="error-display"></div>
                ${html}
                <script>
                    const display = document.getElementById('error-display');
                    window.onerror = function(msg, url, line, col, error) {
                        display.style.display = 'block';
                        display.textContent = '❌ Error: ' + msg + '\\nLine: ' + line + ' (Column: ' + col + ')';
                        return false;
                    };
                    window.onunhandledrejection = function(event) {
                        display.style.display = 'block';
                        display.textContent = '❌ Promise Error: ' + event.reason;
                    };
                    try {
                        ${js}
                    } catch (err) {
                        window.onerror(err.message, null, null, null, err);
                    }
                <\/script>
            </body>
            </html>
        `;
        setOutput(combinedCode);
    };

    const resetCode = () => {
        setHtml("");
        setCss("");
        setJs("");
        setOutput("");
    };

    const getCurrentCode = () => {
        switch (activeTab) {
            case "html": return html;
            case "css": return css;
            case "js": return js;
        }
    };

    const setCurrentCode = (value: string) => {
        switch (activeTab) {
            case "html": setHtml(value); break;
            case "css": setCss(value); break;
            case "js": setJs(value); break;
        }
    };

    const getLanguage = () => {
        switch (activeTab) {
            case "html": return "html";
            case "css": return "css";
            case "js": return "javascript";
        }
    };

    return (
        <div className={`${isDark ? "bg-[#1e1e1e]" : "bg-white"} h-screen flex flex-row overflow-hidden`}>
            {/* Left Column: Code Playground */}
            <div className={`flex-1 flex flex-col border-r ${isDark ? "border-white/10" : "border-gray-200"}`}>
                {/* Header - Gamified Style */}
                <div className={`px-4 py-3 border-b-4 ${isDark ? "bg-gradient-to-r from-[#7C3AED] to-[#EC4899] border-[#4C1D95]" : "bg-gradient-to-r from-[#7C3AED] to-[#EC4899] border-[#4C1D95]"}`}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <img src="/Home/new1.png" alt="Icon" className="w-12 h-12 object-contain" />
                            <div>
                                <h3 className="font-bold text-lg text-white tracking-wider drop-shadow-lg" style={{ fontFamily: "var(--font-minecraft)" }}>CODE PLAYGROUND</h3>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={resetCode}
                                style={{ fontFamily: "var(--font-minecraft)" }}
                                className="px-2 py-0.5 rounded-md font-bold text-[9px] bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-sm transition-all hover:scale-105 active:scale-95 shadow-sm flex items-center gap-1"
                                title="Clear All Code"
                            >
                                <RotateCcw size={12} />
                                CLEAR
                            </button>
                            <button
                                onClick={runCode}
                                style={{ fontFamily: "var(--font-minecraft)" }}
                                className={`px-3 py-0.5 rounded-md font-bold text-[9px] bg-green-500 hover:bg-green-600 text-white border border-green-700 shadow-[1px_1px_0px_#15803d] hover:translate-y-[1px] transition-all active:scale-95 flex items-center gap-1 ${isRunning ? "scale-110 shadow-xl brightness-110" : ""}`}
                            >
                                <Play size={12} className={isRunning ? "animate-ping" : ""} />
                                {isRunning ? "LAUNCHING..." : "RUN CODE"}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tabs - Pixel Style */}
                <div className={`flex items-center gap-1.5 px-3 py-2 border-b ${isDark ? "bg-[#1e1e1e] border-white/5" : "bg-white border-gray-100"}`}>
                    {[
                        { id: "html" as const, label: "HTML", color: "bg-gradient-to-r from-orange-500 to-red-500", icon: "/Home/html.png" },
                        { id: "css" as const, label: "CSS", color: "bg-gradient-to-r from-blue-500 to-cyan-500", icon: "/Home/css.png" },
                        { id: "js" as const, label: "JavaScript", color: "bg-gradient-to-r from-yellow-500 to-amber-500", icon: "/Home/js1.png" }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            style={{ fontFamily: "var(--font-minecraft)" }}
                            className={`px-3 py-1 rounded-md font-bold text-[10px] transition-all flex items-center gap-1.5 ${activeTab === tab.id
                                ? `${tab.color} text-white border-2 border-white/30 shadow-lg scale-105`
                                : isDark
                                    ? "bg-white/5 text-gray-400 hover:bg-white/10 border-2 border-transparent"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 border-2 border-transparent"
                                }`}
                        >
                            <img src={tab.icon} alt={tab.label} className="w-3.5 h-3.5 object-contain" />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Monaco Editor Area */}
                <div className="flex-1 overflow-hidden">
                    <Editor
                        height="100%"
                        language={getLanguage()}
                        value={getCurrentCode()}
                        onChange={(value) => setCurrentCode(value || "")}
                        theme={isDark ? "vs-dark" : "light"}
                        options={{
                            minimap: { enabled: false },
                            fontSize: 14,
                            lineNumbers: "on",
                            roundedSelection: true,
                            scrollBeyondLastLine: false,
                            automaticLayout: true,
                            tabSize: 2,
                            wordWrap: "on",
                            padding: { top: 16, bottom: 16 }
                        }}
                    />
                </div>
            </div>

            {/* Right Column: Live Preview Area */}
            <div className={`flex-1 flex flex-col ${isDark ? "bg-[#0a0a0b]" : "bg-[#f8fafc]"}`}>
                <div className="px-6 py-5 border-b-4 border-[#4C1D95] bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white flex items-center gap-2" style={{ fontFamily: "var(--font-minecraft)" }}>
                    <div className="p-1.5 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30">
                        <Maximize2 size={16} />
                    </div>
                    <span className="font-bold tracking-wider">LIVE PREVIEW</span>
                </div>

                <div className="flex-1 relative">
                    {!output ? (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center p-8 animate-in fade-in zoom-in duration-500">
                                <div className="text-6xl mb-6 drop-shadow-2xl">🚀</div>
                                <h3 className="text-xl font-bold text-gray-400 mb-2 uppercase tracking-widest" style={{ fontFamily: "var(--font-minecraft)" }}>Ready to Launch</h3>
                                <p className="text-gray-500 text-sm font-medium">Click <span className="text-green-500 font-bold">RUN CODE</span> to see results</p>
                            </div>
                        </div>
                    ) : (
                        <iframe
                            ref={iframeRef}
                            srcDoc={output}
                            title="Code Preview"
                            sandbox="allow-scripts"
                            className="w-full h-full bg-white shadow-inner"
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
