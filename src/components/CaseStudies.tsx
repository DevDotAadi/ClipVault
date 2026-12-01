import Image from "next/image";
import { CONTAINER_CLASS } from "@/components/Section";
import { CASE_STUDIES } from "@/content/case-studies";

export default function CaseStudies() {
  return (
    <section id="case-studies" className="relative py-24">
      <div className={CONTAINER_CLASS}>
        {/* Section Header */}
        <div
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between pb-14"
        >
          <div>
            <p className="text-sm text-neutral-400">
              Distribution breakdowns
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-950">
              Case studies
            </h2>
            <p className="mt-3 text-base text-neutral-500">
              The launches, why they broke the feed, and how we engineer the same lift.
            </p>
          </div>
          <a
            href="#book-call"
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full bg-neutral-100 hover:bg-neutral-200/80 px-4 py-2 text-sm font-medium text-neutral-900 transition-colors"
          >
            All breakdowns <span aria-hidden>›</span>
          </a>
        </div>

        {/* Alternating 2-Column Rows (NEVER grid-cols-3) */}
        <div className="divide-y divide-dashed divide-neutral-200 border-t border-dashed border-neutral-200">
          {CASE_STUDIES.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={item.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center py-16 lg:py-20"
              >
                {/* TEXT COLUMN */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm">
                    <Image
                      src={item.companyIcon}
                      alt={item.company}
                      width={16}
                      height={16}
                      unoptimized
                      className="h-4 w-4 rounded object-cover"
                    />
                    <span className="font-semibold text-neutral-950">
                      {item.company}
                    </span>
                    <span className="text-neutral-400">{item.date}</span>
                  </div>

                  <h3 className="mt-3 text-2xl sm:text-[28px] font-semibold tracking-tight leading-[1.2] text-neutral-950">
                    {item.headline}
                  </h3>

                  <ul className="mt-5 space-y-2.5 text-sm text-neutral-600">
                    <li className="flex items-start gap-2">
                      <span className="text-neutral-400 select-none">↳</span>
                      <span className="font-medium text-neutral-800">
                        {item.playbookTag}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-neutral-400 select-none">↳</span>
                      <span>{item.resultMetric}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-neutral-400 select-none">↳</span>
                      <span>{item.ourPlaybook}</span>
                    </li>
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={item.breakdownHref}
                      className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 hover:bg-neutral-800 px-5 py-2.5 text-sm font-medium text-white transition-colors"
                    >
                      Read breakdown <span aria-hidden>›</span>
                    </a>
                    <a
                      href={item.launchUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200/80 px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors"
                    >
                      View launch <span aria-hidden>𝕏</span>
                    </a>
                  </div>
                </div>

                {/* MEDIA COLUMN */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-neutral-100 border border-neutral-200/70">
                    <Image
                      src={item.mediaUrl}
                      alt={`${item.company} launch`}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="h-full w-full object-cover"
                    />
                    {item.viewsBadge && (
                      <span
                        className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-neutral-950 shadow-sm"
                      >
                        {item.viewsBadge}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <Image
                        src={item.founderAvatar}
                        alt={item.founderName}
                        width={36}
                        height={36}
                        unoptimized
                        className="h-9 w-9 rounded-full object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-neutral-950">
                          {item.founderName}
                        </p>
                        <p className="truncate text-xs text-neutral-500">
                          {item.founderRole}
                        </p>
                      </div>
                    </div>

                    <a
                      href="#book-call"
                      className="shrink-0 inline-flex items-center gap-1 rounded-full bg-neutral-100 hover:bg-neutral-200/80 px-4 py-2 text-xs font-medium text-neutral-800 transition-colors"
                    >
                      See our playbook <span aria-hidden>›</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
