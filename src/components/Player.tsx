"use client";

import { useState } from "react";
import type { WorkItem } from "@/data/work";

// Plays an item's video. Series get Part 1 / Part 2 tabs, and Part 1 rolls into Part 2 when it ends.
export default function Player({ item, autoPlay = false }: { item: WorkItem; autoPlay?: boolean }) {
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(autoPlay);
  const part = item.parts[index];
  const series = item.parts.length > 1;

  const frame = item.wide
    ? "aspect-video w-full"
    : "mx-auto aspect-[9/16] w-[min(100%,37vh)] md:w-[340px]";

  return (
    <div className={item.wide ? "w-full" : "md:w-[340px] md:shrink-0"}>
      <div className={`${frame} overflow-hidden bg-ink`}>
        {part.youtube ? (
          <iframe
            key={part.youtube}
            src={`https://www.youtube-nocookie.com/embed/${part.youtube}?autoplay=${started ? 1 : 0}`}
            title={`${item.title} ${part.label}`}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            className="h-full w-full"
          />
        ) : (
          <video
            key={part.src}
            src={part.src}
            poster={part.poster}
            controls
            playsInline
            autoPlay={started}
            preload="metadata"
            onPlay={() => setStarted(true)}
            onEnded={() => index < item.parts.length - 1 && setIndex(index + 1)}
            className="h-full w-full object-contain"
          />
        )}
      </div>

      {series && (
        <div className="flex gap-2 border-t-2 border-ink bg-card p-3">
          {item.parts.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => {
                setIndex(i);
                setStarted(true);
              }}
              className={`flex-1 rounded-xl border-2 px-3 py-2 text-sm font-extrabold transition ${
                i === index ? "border-ink bg-cap text-ink" : "border-line text-ink-soft hover:border-ink"
              }`}
            >
              {p.label} · {p.duration}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
