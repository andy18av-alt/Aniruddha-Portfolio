'use client'

import { useRef, useState } from "react";
import { MessageSquareText, Play, Sparkles } from "lucide-react";
import { openAskAI, trackEvent } from "./sections/shared";

// "Ask me about…" chips under the AI twin video. Each opens Ask AI with the question.
const ASK_CHIPS = [
  { label: "Trust & Safety", question: "How has Aniruddha approached Trust & Safety?" },
  { label: "What he built with AI", question: "What has he actually built with AI?" },
  { label: "Business impact", question: "What measurable business outcomes has he delivered?" },
];

// =============== AI TWIN CARD ===============
// Moved from the hero (where it sat under the real portrait) into About,
// so the synthetic twin no longer competes with the photo on the first screen.
export default function AITwinCard({ hasCaptions = false }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayVideo = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
      trackEvent("twin_video_play");
    }
  };

  return (
    <div className="w-full max-w-[420px]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-neutral-400 font-medium">
          <Play className="w-3.5 h-3.5 text-neutral-300" />
          <span>Meet my AI twin</span>
        </div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-white/10 bg-white/[0.03] text-[9.5px] uppercase tracking-[0.2em] text-neutral-400">
          <Sparkles className="w-3 h-3 text-emerald-400" />
          <span>AI Executive Twin</span>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[16px] border border-white/10 bg-gradient-to-br from-neutral-900 via-black to-neutral-950 group">
        <video
          ref={videoRef}
          controls={isPlaying}
          preload="none"
          poster="/executive-welcome-poster.jpg"
          playsInline
          className="w-full aspect-video object-cover"
        >
          <source src="/Executive_Welcome_Aniruddha_Vanshiv.mp4" type="video/mp4" />
          {hasCaptions && (
            <track
              kind="captions"
              src="/Executive_Welcome_Aniruddha_Vanshiv.vtt"
              srcLang="en"
              label="English"
              default
            />
          )}
          Your browser does not support the video tag.
        </video>

        {!isPlaying && (
          <button
            type="button"
            onClick={handlePlayVideo}
            aria-label="Play the 28-second AI executive introduction"
            className="absolute inset-0 z-10 cursor-pointer flex flex-col items-center justify-center p-6 bg-gradient-to-b from-black/30 via-black/55 to-black/85 transition-all group-hover:bg-black/60"
          >
            <div className="relative flex flex-col items-center text-center space-y-3">
              <div className="h-12 w-12 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all duration-300">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
              <div>
                <div className="text-[13px] font-medium text-white tracking-tight">AI Executive Introduction</div>
                <div className="mt-1 text-[11px] text-neutral-400 uppercase tracking-[0.2em]">Synthetic Twin • 28 Seconds</div>
              </div>
            </div>
          </button>
        )}
      </div>

      <div className="mt-4">
        <div className="text-[10px] uppercase tracking-[0.22em] text-neutral-500 mb-2.5">Ask me about</div>
        <div className="flex flex-wrap gap-2">
          {ASK_CHIPS.map((c) => (
            <button
              key={c.label}
              type="button"
              onClick={() => {
                trackEvent("ask_ai_chip", { topic: c.label, from: "about" });
                openAskAI({ question: c.question });
              }}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-white/10 bg-white/[0.02] text-[11.5px] text-neutral-300 hover:text-white hover:border-white/25 hover:bg-white/[0.06] active:scale-[0.98] transition"
            >
              <MessageSquareText className="w-3 h-3 text-neutral-500" />
              {c.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
