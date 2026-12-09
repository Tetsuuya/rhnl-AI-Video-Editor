import type { WorkItem } from "@/data/work";

// The write-up shown next to the video, in the viewer and on /work/[slug].
export default function WorkDetail({ item, heading = "h3" }: { item: WorkItem; heading?: "h1" | "h3" }) {
  const Title = heading;
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full border-2 border-ink bg-card px-3 py-1 text-xs font-extrabold">{item.label}</span>
        {item.badge && (
          <span className="rounded-full border-2 border-ink bg-cap px-3 py-1 text-xs font-extrabold">{item.badge}</span>
        )}
      </div>
      <Title
        className={`mt-3 font-extrabold tracking-tight ${
          heading === "h1" ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"
        }`}
      >
        {item.title}
      </Title>

      <p className="timecode mt-6">the brief</p>
      <p className="mt-2 leading-relaxed text-ink-soft">{item.brief}</p>

      <p className="timecode mt-6">what I did</p>
      <ol className="mt-3 space-y-2.5">
        {item.did.map((d, i) => (
          <li key={d} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
            <span className="font-mono text-sm font-bold text-ink">{String(i + 1).padStart(2, "0")}</span>
            <span>{d}</span>
          </li>
        ))}
      </ol>

      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {item.specs.map((s) => (
          <div key={s.label} className="rounded-xl border-2 border-line bg-bg px-3 py-2.5">
            <p className="text-lg font-extrabold leading-tight">{s.value}</p>
            <p className="font-mono text-[11px] text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <p className="mt-5 font-mono text-xs text-muted">{item.tools.join(" · ")}</p>
    </div>
  );
}
