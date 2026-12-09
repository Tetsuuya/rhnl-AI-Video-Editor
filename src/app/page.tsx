import Image from "next/image";
import Nav from "@/components/Nav";
import FilmStrip from "@/components/FilmStrip";
import Work from "@/components/Work";
import { profile, socials, stats, steps, tools } from "@/data/site";

export default function Home() {
  return (
    <>
      <Nav />

      <main>
        {/* Hero */}
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-6 sm:px-7 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:pb-20 lg:pt-10">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src={profile.photo}
                alt={profile.name}
                width={88}
                height={88}
                priority
                className="h-11 w-11 rounded-full border-2 border-ink object-cover"
              />
              <p className="text-sm font-semibold leading-snug text-ink-soft">
                <span className="text-ink">{profile.name}</span>
                <br />
                {profile.role} · {profile.location.split(",").pop()?.trim()}, remote
              </p>
            </div>

            <h1 className="mt-7 text-[3.3rem] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-7xl lg:text-[82px]">
              Videos that
              <br />
              <span className="cap-mark">stop the scroll.</span>
            </h1>

            <p className="mt-7 max-w-[470px] text-lg leading-relaxed text-ink-soft">
              I write, voice, animate and edit faceless shorts for YouTube, TikTok and Reels. You send a topic. I send
              back a finished video.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a href="#work" className="btn btn-dark">
                <svg viewBox="0 0 16 16" className="h-3 w-3 fill-current" aria-hidden="true">
                  <path d="M4 2.5v11L13.5 8z" />
                </svg>
                Watch my work
              </a>
              <a href="#contact" className="btn btn-light">
                Let&apos;s talk
              </a>
            </div>

            <div className="mt-8 flex gap-6 text-[13px] text-muted">
              {stats.map((s) => (
                <div key={s.label}>
                  <b className="block text-[22px] font-extrabold tracking-tight text-ink">{s.value}</b>
                  {s.label}
                </div>
              ))}
            </div>
          </div>

          {/* Fan of phones: the middle one plays the showreel */}
          <div className="relative mx-auto h-[430px] w-full max-w-[470px] sm:h-[560px]">
            <div className="absolute left-0 top-[60px] aspect-[9/16] w-[160px] -rotate-[8deg] overflow-hidden rounded-[26px] border-[3px] border-ink bg-soft shadow-[8px_8px_0_var(--ink)] sm:top-[70px] sm:w-[230px]">
              <Image src="/videos/leper-king.jpg" alt="" fill sizes="230px" className="object-cover" />
            </div>
            <div className="absolute right-0 top-[60px] aspect-[9/16] w-[160px] rotate-[8deg] overflow-hidden rounded-[26px] border-[3px] border-ink bg-soft shadow-[8px_8px_0_var(--ink)] sm:top-[70px] sm:w-[230px]">
              <Image src="/videos/the-odyssey.jpg" alt="" fill sizes="230px" className="object-cover" />
            </div>
            <div className="absolute left-1/2 top-0 z-10 aspect-[9/16] w-[205px] -translate-x-1/2 overflow-hidden rounded-[26px] border-[3px] border-ink bg-soft shadow-[8px_8px_0_var(--ink)] sm:w-[268px]">
              <span className="absolute left-3.5 top-3.5 z-10 flex items-center gap-1.5 rounded-lg bg-ink/75 px-2 py-1 text-[11px] font-bold text-bg">
                <span className="blink h-[7px] w-[7px] rounded-full bg-rec" />
                REC
              </span>
              <video
                src="/videos/showreel.mp4"
                poster="/videos/jesus-part-1.jpg"
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            </div>
            <span className="absolute -left-1 bottom-6 z-20 -rotate-[5deg] rounded-xl border-2 border-ink bg-card px-3 py-2 text-[13px] font-extrabold shadow-[3px_3px_0_var(--ink)] sm:bottom-10">
              🎙️ voice + captions
            </span>
            <span className="absolute -right-1 top-2 z-20 rotate-[6deg] rounded-xl border-2 border-ink bg-cap px-3 py-2 text-[13px] font-extrabold shadow-[3px_3px_0_var(--ink)]">
              3D · 2D · motion
            </span>
          </div>
        </div>

        <FilmStrip />

        {/* Work */}
        <section id="work" className="mx-auto max-w-6xl scroll-mt-6 px-5 pt-24 sm:px-7 sm:pt-28">
          <Work />
        </section>

        {/* How I work */}
        <section id="how" className="mx-auto max-w-6xl scroll-mt-6 px-5 pt-24 sm:px-7 sm:pt-28">
          <p className="timecode">00:00:45 · how I work</p>
          <h2 className="mt-3 text-4xl font-extrabold leading-none tracking-[-0.04em] sm:text-[54px]">
            Topic in. Video out.
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {steps.map((s, i) => (
              <div key={s.title} className="border-t-[3px] border-ink pt-5">
                <p
                  className={`text-[56px] font-extrabold leading-none tracking-[-0.04em] ${
                    i === 0 ? "text-cap [-webkit-text-stroke:2px_var(--ink)]" : "outline-num"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3.5 text-xl font-extrabold">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-11 flex flex-wrap items-center gap-2.5">
            <span className="pr-2 text-sm font-semibold text-muted">Tools</span>
            {tools.map((t) => (
              <span
                key={t.name}
                className="flex items-center gap-2 rounded-xl border-2 border-line bg-card px-3.5 py-2 text-sm font-bold"
              >
                {t.icon && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`/tools/${t.icon}.svg`} alt="" className="h-4 w-4" />
                )}
                {t.name}
              </span>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-6 px-5 pt-24 sm:px-7 sm:pt-28">
          <div className="grid items-center gap-10 rounded-[32px] bg-ink px-7 py-14 text-bg sm:px-14 sm:py-[72px] lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="timecode" style={{ color: "var(--cap)" }}>00:01:00 · contact</p>
              <h2 className="mt-4 text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
                Got a topic?
                <br />
                <span className="cap-mark text-ink">Let&apos;s film it.</span>
              </h2>
              <p className="mt-5 text-[17px] text-[#bdb8ac]">
                Send me your idea or script. {profile.availability}.
              </p>
            </div>
            <div>
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent("Video project")}`}
                className="btn btn-cap break-all"
              >
                ✉ {profile.email}
              </a>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-cap">
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 pb-12 pt-8 text-[13px] text-muted sm:px-7">
        <span>
          <span className="text-rec">●</span> REC stopped · © 2026 {profile.name}
        </span>
        <span>
          {profile.location} · remote
        </span>
      </footer>
    </>
  );
}
