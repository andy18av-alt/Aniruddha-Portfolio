'use client'

import { useState } from "react";
import { Award, Play } from "lucide-react";
import { trackEvent } from "./sections/shared";

// be10X's interview about the hackathon result. Only the part about the
// result plays: the embed starts and stops at these times (in seconds),
// so the rest of the interview, which is about the course, never shows.
// Adjust these two numbers if the cut lands early or late.
const VIDEO_ID = "iLsN25z9QCA";
const START_SECONDS = 38;
const END_SECONDS = 93;

// =============== HACKATHON VIDEO CARD ===============
// Nothing loads from YouTube until the visitor taps play, and the embed uses
// youtube-nocookie.com, so the page stays fast and sets no YouTube cookies
// for people who never press play.
export default function HackathonVideoCard() {
  const [isPlaying, setIsPlaying] = useState(false);
  const minutes = Math.max(1, Math.round((END_SECONDS - START_SECONDS) / 60));

  const src =
    `https://www.youtube-nocookie.com/embed/${VIDEO_ID}` +
    `?start=${START_SECONDS}&end=${END_SECONDS}&autoplay=1&rel=0&playsinline=1&modestbranding=1`;

  const handlePlay = () => {
    setIsPlaying(true);
    trackEvent("hackathon_video_play");
  };

  return (
    <figure
      id="src-hackathon-video"
      className="grid md:grid-cols-12 gap-6 md:gap-10 items-center border border-white/10 rounded-2xl p-5 md:p-8 bg-gradient-to-b from-white/[0.03] to-transparent"
    >
      <div className="md:col-span-7">
        <div className="relative overflow-hidden rounded-[14px] border border-white/10 bg-gradient-to-br from-neutral-900 via-black to-neutral-950 aspect-video group">
          {isPlaying ? (
            <iframe
              src={src}
              title="Interview on placing 2nd runner-up at the Be10X AI Generalist Hackathon"
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button
              type="button"
              onClick={handlePlay}
              aria-label={`Play the ${minutes}-minute interview clip about the Be10X AI Generalist Hackathon`}
              className="absolute inset-0 cursor-pointer flex flex-col items-center justify-center p-6 text-center"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.18),transparent_55%),radial-gradient(circle_at_80%_90%,rgba(255,255,255,0.06),transparent_50%)]"
              />
              <div className="relative flex flex-col items-center space-y-3">
                <div className="h-14 w-14 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
                <div>
                  <div className="text-[14px] font-medium text-white tracking-tight">Watch the interview clip</div>
                  <div className="mt-1 text-[11px] text-neutral-400 uppercase tracking-[0.2em]">About {minutes} minute · plays on YouTube</div>
                </div>
              </div>
            </button>
          )}
        </div>
      </div>

      <figcaption className="md:col-span-5">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-neutral-400 font-medium">
          <Award className="w-3.5 h-3.5 text-neutral-300" strokeWidth={1.5} />
          <span>In my own words</span>
        </div>
        <div className="mt-4 font-display text-2xl lg:text-[28px] tracking-[-0.03em] text-white leading-[1.15]">
          2nd Runner-up, Be10X AI Generalist Hackathon
        </div>
        <p className="mt-4 text-[14px] leading-[1.7] text-neutral-300 font-light">
          At work I used to set the problem statements for hackathons. This time I was on the other side, and landed a working solution.
        </p>
        <div className="mt-5 text-[11px] text-neutral-500">Interview by be10X</div>
      </figcaption>
    </figure>
  );
}
