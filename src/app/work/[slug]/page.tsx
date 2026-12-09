import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Player from "@/components/Player";
import WorkDetail from "@/components/WorkDetail";
import CopyLink from "@/components/CopyLink";
import { work } from "@/data/work";
import { profile } from "@/data/site";

// One shareable page per video: /work/<slug>
export const dynamicParams = false;

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = work.find((w) => w.slug === slug);
  if (!item) return {};
  return {
    title: `${item.title} | Rhenel.s`,
    description: item.summary,
    openGraph: { title: item.title, description: item.summary, images: [item.parts[0].poster] },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const item = work.find((w) => w.slug === slug);
  if (!item) notFound();

  return (
    <>
      <Nav home={false} />
      <main className="mx-auto max-w-5xl px-5 pb-16 pt-4 sm:px-7">
        <div className="flex items-center justify-between font-mono text-xs text-ink-soft">
          <Link href="/#work" className="hover:text-ink">
            ← all videos
          </Link>
          <CopyLink path={`/work/${item.slug}`} className="hover:text-ink" />
        </div>

        <div
          className={`mt-4 overflow-hidden rounded-3xl border-2 border-ink bg-card shadow-[8px_8px_0_var(--ink)] ${
            item.wide ? "" : "md:flex"
          }`}
        >
          <div className={item.wide ? "border-b-2 border-ink" : "border-b-2 border-ink md:border-b-0 md:border-r-2"}>
            <Player item={item} />
          </div>
          <div className="p-5 sm:p-8">
            <WorkDetail item={item} heading="h1" />
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-ink px-6 py-6 text-bg sm:px-8">
          <p className="text-xl font-extrabold">Want a video like this for your channel?</p>
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent(`About: ${item.title}`)}`}
            className="btn btn-cap"
          >
            Let&apos;s talk ▸
          </a>
        </div>
      </main>
    </>
  );
}
