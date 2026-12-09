"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { WorkItem } from "@/data/work";

const PlayIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
    <path d="M4 2.5v11L13.5 8z" />
  </svg>
);

// A video card: shows the poster, plays a muted preview on hover, opens the viewer on click.
export default function VideoCard({ item, onOpen }: { item: WorkItem; onOpen: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [previewing, setPreviewing] = useState(false);
  const part = item.parts[0];
  const duration = item.parts.map((p) => p.duration).join(" + ");

  function start() {
    const v = ref.current;
    if (!v || !window.matchMedia("(hover: hover)").matches) return;
    v.currentTime = 0;
    v.play().then(() => setPreviewing(true)).catch(() => {});
  }
  function stop() {
    ref.current?.pause();
    setPreviewing(false);
  }

  const thumb = (
    <div
      className={`relative overflow-hidden bg-soft ${
        item.wide ? "aspect-video border-b-2 border-ink md:border-b-0 md:border-r-2" : "aspect-[9/14] border-b-2 border-ink"
      }`}
    >
      <Image
        src={part.poster}
        alt={item.title}
        fill
        sizes={item.wide ? "(min-width: 768px) 640px, 100vw" : "(min-width: 768px) 360px, 90vw"}
        className="object-cover object-[center_30%]"
      />
      {!part.youtube && (
        <video
          ref={ref}
          src={part.src}
          muted
          loop
          playsInline
          preload="none"
          className={`absolute inset-0 h-full w-full object-cover object-[center_30%] transition-opacity duration-300 ${
            previewing ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
      <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-card px-2.5 py-1 text-[11px] font-extrabold">
        {item.label}
      </span>
      {item.badge && (
        <span className="absolute right-3 top-3 rounded-full border-2 border-ink bg-cap px-2.5 py-1 text-[11px] font-extrabold">
          {item.badge}
        </span>
      )}
      <span className="absolute bottom-3 left-3 rounded-md bg-ink/80 px-2 py-1 font-mono text-[11px] font-bold text-bg">
        {duration}
      </span>
      <span className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-ink text-bg transition group-hover:bg-cap group-hover:text-ink">
        <PlayIcon className="h-3.5 w-3.5 fill-current" />
      </span>
    </div>
  );

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
      className={`lift group w-full overflow-hidden rounded-[20px] border-2 border-ink bg-card text-left outline-none ${
        item.wide ? "grid md:grid-cols-[1.5fr_1fr]" : "block"
      }`}
    >
      {thumb}
      <div className={item.wide ? "self-center p-5 sm:p-7" : "p-4 sm:p-5"}>
        <h3 className={`font-extrabold tracking-tight ${item.wide ? "text-2xl" : "text-lg"}`}>{item.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.summary}</p>
      </div>
    </button>
  );
}
