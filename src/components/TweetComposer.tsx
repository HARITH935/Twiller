"use client";

import { useState, useRef, useEffect } from "react";
import { Image, BarChart2, Smile, CalendarDays, MapPin, Globe2 } from "lucide-react";
import LoadingSpinner from "./loading-spinner";

export default function TweetComposer({ onPost }: { onPost: (text: string) => void }) {
  const [text, setText] = useState("");
  const [posting, setPosting] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea height
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
    }
  }, [text]);

  const handlePost = async () => {
    if (!text.trim()) return;

    setPosting(true);
    await new Promise((res) => setTimeout(res, 500));

    onPost(text);
    setText("");
    setPosting(false);
  };

  return (
    <div className="flex gap-3 p-4 border-b border-gray-800">

      {/* Avatar */}
      <img src="/default.png" className="w-12 h-12 rounded-full" />

      {/* Input Section */}
      <div className="flex-1">

        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What is happening?!"
          className="w-full bg-transparent outline-none resize-none text-lg overflow-hidden"
          rows={1}
        />

        {text && (
          <div className="flex items-center gap-1 text-blue-400 text-sm mt-1">
            <Globe2 size={16} />
            <span>Everyone can reply</span>
          </div>
        )}

        <div className="flex justify-between items-center mt-3">
          {/* Icons */}
          <div className="flex gap-4 text-blue-500">
            <Image size={20} />
            <BarChart2 size={20} />
            <Smile size={20} />
            <CalendarDays size={20} />
            <MapPin size={20} />
          </div>

          <button
            onClick={handlePost}
            disabled={!text.trim() || posting}
            className={`px-4 py-2 rounded-full font-semibold text-white ${
              text.trim() ? "bg-blue-500" : "bg-blue-500/40"
            }`}
          >
            {posting ? <LoadingSpinner size="sm" /> : "Post"}
          </button>
        </div>
      </div>
    </div>
  );
}
