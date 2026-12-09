import Image from "next/image";
import { work } from "@/data/work";

// A tilted, endlessly scrolling film strip of every video's poster frame.
export default function FilmStrip() {
  const frames = work.flatMap((w) => w.parts.map((p) => ({ src: p.poster, wide: !!w.wide, alt: w.title })));
  const loop = [...frames, ...frames]; // two copies so the scroll wraps seamlessly

  return (
    <div className="film-strip" aria-hidden="true">
      <div className="film-track">
        {loop.map((f, i) => (
          <div
            key={`${f.src}-${i}`}
            className={`relative h-[150px] shrink-0 overflow-hidden rounded-lg sm:h-[190px] ${
              f.wide ? "aspect-video" : "aspect-[9/16]"
            }`}
          >
            <Image src={f.src} alt="" fill sizes="340px" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
