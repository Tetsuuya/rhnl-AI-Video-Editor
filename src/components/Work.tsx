"use client";

import { useEffect, useState } from "react";
import { categories, work, type Category, type WorkItem } from "@/data/work";
import VideoCard from "./VideoCard";
import Player from "./Player";
import WorkDetail from "./WorkDetail";
import CopyLink from "./CopyLink";

export default function Work() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [open, setOpen] = useState<WorkItem | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const shown = work.filter((w) => filter === "all" || w.category === filter);
  const tall = shown.filter((w) => !w.wide);
  const wide = shown.filter((w) => w.wide);

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="timecode">00:00:12 · work</p>
          <h2 className="mt-3 text-4xl font-extrabold leading-none tracking-[-0.04em] sm:text-[54px]">
            Pick one. Hit play.
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setFilter(c.id)}
              className={`rounded-full border-2 px-4 py-2 text-[13px] font-bold transition ${
                filter === c.id ? "border-ink bg-ink text-bg" : "border-line text-ink-soft hover:border-ink hover:text-ink"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {tall.map((item) => (
          <VideoCard key={item.slug} item={item} onOpen={() => setOpen(item)} />
        ))}
      </div>
      {wide.map((item) => (
        <div key={item.slug} className="mt-7">
          <VideoCard item={item} onOpen={() => setOpen(item)} />
        </div>
      ))}

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/70 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={() => setOpen(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl border-2 border-b-0 border-ink bg-card sm:rounded-3xl sm:border-b-2 sm:shadow-[8px_8px_0_var(--ink)]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b-2 border-ink bg-card px-4 py-2.5 font-mono text-xs">
              <span className="flex items-center gap-2 truncate font-bold">
                <span className="blink h-2 w-2 rounded-full bg-rec" />
                {open.slug}.mp4
              </span>
              <span className="flex shrink-0 gap-4 text-ink-soft">
                <a href={`/work/${open.slug}`} target="_blank" rel="noreferrer" className="hover:text-ink">
                  new tab ↗
                </a>
                <CopyLink path={`/work/${open.slug}`} className="hover:text-ink" />
                <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="hover:text-ink">
                  ✕
                </button>
              </span>
            </div>
            <div className={open.wide ? "" : "md:flex"}>
              <div className={open.wide ? "border-b-2 border-ink" : "border-b-2 border-ink md:border-b-0 md:border-r-2"}>
                <Player item={open} autoPlay />
              </div>
              <div className="p-5 sm:p-7">
                <WorkDetail item={open} />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
