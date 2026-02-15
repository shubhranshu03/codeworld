"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import {
    Bold, Italic, List, ListOrdered, Quote, Undo, Redo,
    Code, Image as ImageIcon, Link as LinkIcon, Heading1, Heading2, Heading3
} from "lucide-react";
import { useEffect } from "react";

interface EditorProps {
    content: string;
    onChange: (content: string) => void;
}

const MenuBar = ({ editor }: { editor: any }) => {
    if (!editor) return null;

    const addImage = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = (e: any) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (readerEvent: any) => {
                    editor.chain().focus().setImage({ src: readerEvent.target.result }).run();
                };
                reader.readAsDataURL(file);
            }
        };
        input.click();
    };

    const setLink = () => {
        const url = window.prompt("Enter URL");
        if (url) {
            editor.chain().focus().setLink({ href: url }).run();
        }
    };

    return (
        <div className="flex flex-wrap gap-1 p-2 border-b border-white/5 bg-white/[0.02] sticky top-0 z-10 backdrop-blur-md">
            <button
                onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                className={`p-2 rounded-lg transition-all ${editor.isActive("heading", { level: 1 }) ? "bg-[#7C3AED] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
                title="Heading 1"
            >
                <Heading1 size={18} />
            </button>
            <button
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                className={`p-2 rounded-lg transition-all ${editor.isActive("heading", { level: 2 }) ? "bg-[#7C3AED] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
                title="Heading 2"
            >
                <Heading2 size={18} />
            </button>
            <button
                onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                className={`p-2 rounded-lg transition-all ${editor.isActive("heading", { level: 3 }) ? "bg-[#7C3AED] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
                title="Heading 3"
            >
                <Heading3 size={18} />
            </button>
            <div className="w-[1px] h-6 bg-white/10 mx-1 self-center" />
            <button
                onClick={() => editor.chain().focus().toggleBold().run()}
                className={`p-2 rounded-lg transition-all ${editor.isActive("bold") ? "bg-[#7C3AED] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
                title="Bold"
            >
                <Bold size={18} />
            </button>
            <button
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className={`p-2 rounded-lg transition-all ${editor.isActive("italic") ? "bg-[#7C3AED] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
                title="Italic"
            >
                <Italic size={18} />
            </button>
            <button
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                className={`p-2 rounded-lg transition-all ${editor.isActive("bulletList") ? "bg-[#7C3AED] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
                title="Bullet List"
            >
                <List size={18} />
            </button>
            <button
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                className={`p-2 rounded-lg transition-all ${editor.isActive("orderedList") ? "bg-[#7C3AED] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
                title="Ordered List"
            >
                <ListOrdered size={18} />
            </button>
            <button
                onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                className={`p-2 rounded-lg transition-all ${editor.isActive("codeBlock") ? "bg-[#7C3AED] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
                title="Code Block"
            >
                <Code size={18} />
            </button>
            <div className="w-[1px] h-6 bg-white/10 mx-1 self-center" />
            <button
                onClick={addImage}
                className="p-2 rounded-lg transition-all text-gray-400 hover:bg-white/5 hover:text-white"
                title="Add Image"
            >
                <ImageIcon size={18} />
            </button>
            <button
                onClick={setLink}
                className={`p-2 rounded-lg transition-all ${editor.isActive("link") ? "bg-[#7C3AED] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
                title="Add Link"
            >
                <LinkIcon size={18} />
            </button>
            <div className="w-[1px] h-6 bg-white/10 mx-1 self-center" />
            <button
                onClick={() => editor.chain().focus().undo().run()}
                className="p-2 rounded-lg transition-all text-gray-400 hover:bg-white/5 hover:text-white"
                title="Undo"
            >
                <Undo size={18} />
            </button>
            <button
                onClick={() => editor.chain().focus().redo().run()}
                className="p-2 rounded-lg transition-all text-gray-400 hover:bg-white/5 hover:text-white"
                title="Redo"
            >
                <Redo size={18} />
            </button>
        </div>
    );
};

export default function Editor({ content, onChange }: EditorProps) {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: {
                    levels: [1, 2, 3],
                },
            }),
            Image,
            Link.configure({
                openOnClick: false,
            }),
        ],
        immediatelyRender: false,
        content,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: "prose prose-invert prose-sm sm:prose lg:prose-lg xl:prose-2xl max-w-none focus:outline-none min-h-[400px] p-6",
            },
        },
    });

    // Keep editor content in sync with external changes if needed (e.g. when fetching new course)
    useEffect(() => {
        if (editor && content !== editor.getHTML()) {
            editor.commands.setContent(content);
        }
    }, [content, editor]);

    return (
        <div className="w-full border border-white/5 rounded-2xl overflow-hidden bg-white/[0.01]">
            <MenuBar editor={editor} />
            <EditorContent editor={editor} />
        </div>
    );
}
