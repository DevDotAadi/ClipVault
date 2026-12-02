import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/app/Footer";
import { ActionButton } from "@/components/ui/ActionButton";
import { CONTAINER_CLASS, VerticalGuides } from "@/components/Section";
import { WEEKLY_RADAR_POOL, getWeeklyRadar } from "@/content/weekly-radar";

type Props = { params: Promise<{ slug: string }> };

function parseMetric(value?: string): number | null {
  if (!value) return null;
  const v = value.trim().toUpperCase().replace(/,/g, "");
  const m = v.match(/^([0-9]*\.?[0-9]+)\s*([KMB])?$/);
  if (!m) return null;
  const n = Number(m[1]);
  const mult = m[2] === "B" ? 1_000_000_000 : m[2] === "M" ? 1_000_000 : m[2] === "K" ? 1_000 : 1;
  return n * mult;
}

function saveRatio(views?: string, bookmarks?: string, likes?: string) {
  const v = parseMetric(views);
  const b = parseMetric(bookmarks);
  const l = parseMetric(likes);
  if (b && v) {
    const per10k = (b / v) * 10000;
    return `${per10k >= 10 ? per10k.toFixed(0) : per10k.toFixed(1)} per 10K views`;
  }
  if (b && l) {
    return `${((b / l) * 100).toFixed(1)}% of likes`;
  }
  return "N/A";
}

export function generateStaticParams() {
  return WEEKLY_RADAR_POOL.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = WEEKLY_RADAR_POOL.find((e) => e.slug === slug);
  if (!item) return { title: "Radar | Clip Vault" };
  return {
    title: `${item.article.headline} | Clip Vault Radar`,
    description: item.summary,
  };
}

function ScoreBar({ label, score }: { label: string; score: number }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-[13px] text-black/60">{label}</span>
      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              className={`h-1.5 w-5 rounded-full ${n <= score ? "bg-[#171717]" : "bg-black/10"}`}
            />
          ))}
        </div>
        <span className="w-8 text-right text-[12px] font-medium tabular-nums text-black/50">{score}/5</span>
      </div>
    </div>
  );
}

export default async function RadarArticlePage({ params }: Props) {
  const { slug } = await params;
  const item = WEEKLY_RADAR_POOL.find((e) => e.slug === slug);
  if (!item) notFound();

  const { items } = getWeeklyRadar(new Date("2026-12-01T12:00:00Z"));
  const more = items.filter((e) => e.slug !== item.slug).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-paper)] text-[#111111]" style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}>
      <Navbar />

      <main id="main-content" className="relative flex-1">
        <section data-theme="light" className="relative overflow-hidden bg-[var(--color-paper)] pt-10 pb-16 sm:pt-14 sm:pb-20">
          <VerticalGuides theme="light" />
          <div className={`relative z-10 ${CONTAINER_CLASS}`}>
            <Link href="/radar" className="inline-flex items-center gap-1.5 text-[13px] font-medium text-black/50 transition-colors hover:text-black">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
              Back to Radar
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-[12px] font-medium text-black/45">{item.dateLabel}</span>
              {item.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="inline-flex h-[22px] items-center rounded-[6px] bg-black/[0.06] px-2 text-[11px] font-medium text-[#666]">{tag}</span>
              ))}
            </div>

            <h1 className="mt-5 max-w-[920px] text-[34px] sm:text-[46px] lg:text-[54px] font-medium tracking-[-0.035em] leading-[1.08] text-[#111]">
              {item.article.headline}
            </h1>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 min-w-0">
                {item.avatarUrl ? (
                  <Image src={item.avatarUrl} alt={item.authorName} width={40} height={40} unoptimized className="h-10 w-10 shrink-0 rounded-full object-cover bg-[#EFEFEF]" />
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#171717] text-[14px] font-medium text-white">{item.authorName.charAt(0).toUpperCase()}</div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-medium text-[#171717]">{item.authorName}</p>
                  <p className="truncate text-[12px] text-black/45">{item.handle}{item.followers ? ` · ${item.followers}` : ""}</p>
                </div>
              </div>
              <ActionButton href={item.platformUrl} variant="secondary-light" external>
                View original post
              </ActionButton>
            </div>

            <div className="mt-10 overflow-hidden rounded-[20px] bg-black shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
              {item.mp4Url ? (
                <video src={item.mp4Url} poster={item.thumbnailUrl} controls playsInline preload="metadata" className="block aspect-[16/9] w-full bg-black object-contain" />
              ) : (
                <Image src={item.thumbnailUrl} alt={item.postCopy} width={1600} height={900} unoptimized className="block aspect-[16/9] w-full object-cover" />
              )}
            </div>

            <div className="mt-6 max-w-[68ch]">
              <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-black/40">Original post</p>
              <p className="mt-2 text-[16px] leading-[1.65] text-[#333]">{item.postCopy}</p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <div className="border-t border-dashed border-black/15 pt-6">
                  <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-black/45">Performance and signal</p>
                  <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-5">
                    {[
                      { label: "Views", value: item.views ?? "N/A" },
                      { label: "Likes", value: item.likes ?? "N/A" },
                      { label: "Reposts", value: item.reposts ?? "N/A" },
                      { label: "Bookmarks", value: item.bookmarks ?? "N/A" },
                      { label: "Save ratio", value: saveRatio(item.views, item.bookmarks, item.likes) },
                    ].map((s) => (
                      <div key={s.label}>
                        <p className="text-[22px] font-medium tracking-[-0.02em] text-[#111] tabular-nums">{s.value}</p>
                        <p className="mt-1 text-[12px] text-black/45">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[16px] border border-black/[0.08] bg-white p-5 sm:p-6">
                  <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-black/45">Clip Vault radar score</p>
                  <div className="mt-4 flex flex-col gap-3">
                    <ScoreBar label="Hook" score={item.radarScore.hook} />
                    <ScoreBar label="Pacing & Edit" score={item.radarScore.pacing} />
                    <ScoreBar label="Post Copy" score={item.radarScore.postCopy} />
                    <ScoreBar label="Distribution" score={item.radarScore.distribution} />
                    <ScoreBar label="Save Intent" score={item.radarScore.saveIntent} />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-14 max-w-[68ch]">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-black/45">Clip Vault take</p>
                <p className="mt-3 text-[17px] leading-[1.7] text-[#333]">{item.summary}</p>
              </div>

              <div className="mt-12">
                <h2 className="text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] leading-[1.15] text-[#111]">What made it work</h2>
                <p className="mt-4 text-[16px] leading-[1.75] text-[#444]">{item.article.performanceNotes}</p>
              </div>

              <div className="mt-12">
                <h2 className="text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] leading-[1.15] text-[#111]">Hook & pacing breakdown</h2>
                <div className="mt-5 flex flex-col gap-5">
                  {item.article.whatWorked.map((point, i) => (
                    <div key={i} className="flex gap-4">
                      <span className="mt-0.5 w-6 shrink-0 text-[13px] font-medium tabular-nums text-black/35">0{i + 1}</span>
                      <p className="text-[16px] leading-[1.75] text-[#444]">{point}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12">
                <h2 className="text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] leading-[1.15] text-[#111]">How Clip Vault would replicate it</h2>
                <p className="mt-4 text-[16px] leading-[1.75] text-[#444]">{item.article.clipVaultPlaybook}</p>
              </div>
            </div>

            {more.length > 0 && (
              <div className="mt-16 border-t border-dashed border-black/15 pt-10">
                <div className="flex items-end justify-between gap-4">
                  <h2 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.025em] text-[#111]">More from this week's radar</h2>
                  <Link href="/radar" className="text-[13px] font-medium text-black/50 hover:text-black transition-colors">View all</Link>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {more.map((m) => (
                    <Link key={m.slug} href={`/radar/${m.slug}`} className="group rounded-[16px] border border-black/[0.08] bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]">
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[10px] bg-[#EFEFEF]">
                        <Image src={m.thumbnailUrl} alt={m.postCopy} fill unoptimized className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
                      </div>
                      <p className="mt-3 text-[13px] font-medium text-[#171717] line-clamp-2">{m.article.headline}</p>
                      <p className="mt-1 text-[12px] text-black/45">{m.authorName} · {m.views ?? ""} views</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-14 flex flex-col items-start gap-4 border-t border-dashed border-black/15 pt-10 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[22px] sm:text-[26px] font-medium tracking-[-0.025em] text-[#111]">Launching soon?</p>
                <p className="mt-1 text-[14px] text-black/55">We will turn your launch into a feed-ready clip system.</p>
              </div>
              <ActionButton href="/#book-call" variant="primary-light">Book a call</ActionButton>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
