import Link from "next/link";

export default function Nav({ home = true }: { home?: boolean }) {
  const href = (id: string) => (home ? `#${id}` : `/#${id}`);
  return (
    <header className="mx-auto max-w-6xl px-5 sm:px-7">
      <nav className="flex h-[76px] items-center justify-between">
        <Link href="/" className="group flex items-center gap-2.5 text-[19px] font-extrabold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-ink shadow-[3px_3px_0_var(--cap)] transition group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[5px_5px_0_var(--cap)]">
            <svg viewBox="0 0 16 16" className="h-[13px] w-[13px] fill-cap" aria-hidden="true">
              <path d="M4 2v12l10-6z" />
            </svg>
          </span>
          <span>
            rhenel<span className="text-rec">.s</span>
          </span>
        </Link>
        <div className="flex items-center gap-5 text-sm font-semibold text-ink-soft sm:gap-8">
          <a href={href("work")} className="transition hover:text-ink">
            Work
          </a>
          <a href={href("how")} className="hidden transition hover:text-ink sm:inline">
            How I work
          </a>
          <a
            href={href("contact")}
            className="rounded-xl border-2 border-ink px-4 py-2 text-ink transition hover:bg-ink hover:text-bg"
          >
            Hire me
          </a>
        </div>
      </nav>
    </header>
  );
}
