import Image from "next/image";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { CASE_STUDIES, COMBINED_VIEWS, LAUNCH_PLAYBOOK } from "@/content/case-studies";

function FounderAvatar({ name, src }: { name: string; src?: string }) {
  if (src) {
    return (
      <Image
        src={src}
        alt={name}
        width={36}
        height={36}
        unoptimized
        className="h-9 w-9 shrink-0 rounded-full object-cover bg-[#EFEFEF]"
      />
    );
  }
  return (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#171717] text-[13px] font-medium text-white">
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

function ServiceTag({ service }: { service: string }) {
  return (
    <span className="inline-flex h-[21px] items-center rounded-[6px] bg-black/[0.06] px-2 text-[11px] font-medium text-[#666666]">
      {service}
    </span>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2 text-[13px] leading-[1.45] text-[#6B6B6B]">
      <span
        aria-hidden="true"
        className="mt-0.5 h-1 w-1 shrink-0 rounded-full bg-black/25"
      />
      <span>{text}</span>
    </li>
  );
}

export default function CaseStudies() {
  return (
    <Section
      id="case-studies"
      theme="light"
      labelledBy="case-studies-heading"
      withTopDivider
    >
      <Reveal>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h2
              id="case-studies-heading"
              className="text-[clamp(22px,2vw,26px)] font-medium tracking-[-0.03em] leading-[1.15] text-[#171717]"
            >
              Case studies
            </h2>
            <p className="mt-1 text-[12px] font-normal text-[#7d7d7d]">
              The launches, the results, and the founders behind them.
            </p>
          </div>
          <a
            href="/case-studies"
            className="inline-flex items-center gap-1 text-[12px] font-medium text-[#171717] hover:text-[#FF5A1F] transition-colors"
          >
            All case studies<span aria-hidden="true"> ↗</span>
          </a>
        </div>
      </Reveal>

      <div className="mt-6 -mx-3 sm:-mx-4 grid grid-cols-1 gap-x-4 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
        {CASE_STUDIES.map((cs) => {
          const showFounderName = cs.founderName !== cs.company;
          return (
            <article
              key={cs.id}
              className="group/card relative isolate flex w-full cursor-pointer flex-col rounded-[8px] p-3 sm:p-4 text-left outline-none transition-colors duration-150 ease-[ease] hover:bg-[#F5F5F5] motion-reduce:transition-none"
            >
              {/* Header row: avatar + company + date + service tag */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FounderAvatar name={cs.founderName} src={cs.founderAvatar} />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className="cursor-pointer truncate text-left text-[14px] font-medium text-[#171717] outline-none card-link after:absolute after:inset-0 after:z-[1] after:rounded-[8px] focus-visible:after:ring-2 focus-visible:after:ring-black/20"
                      >
                        {cs.company}
                      </span>
                      <span className="shrink-0 truncate text-[12px] text-[#7d7d7d]">
                        {cs.date}
                      </span>
                    </div>
                  </div>
                </div>
                <ServiceTag service={cs.service} />
              </div>

              {/* Headline outcome */}
              <p className="mt-4 min-h-[44px] text-[14px] font-normal leading-[1.45] text-[#444444] line-clamp-2">
                {cs.headline}
              </p>

              {/* Result bullets */}
              <ul className="mt-4 flex flex-col gap-2">
                {cs.results.map((result, i) => (
                  <Bullet key={i} text={result} />
                ))}
              </ul>

              {/* Founder row: name + title + links */}
              <div className="mt-5 flex items-start justify-between gap-3">
                <div className="flex items-start gap-2 min-w-0">
                  <div className="min-w-0">
                    {showFounderName && (
                      <span className="text-[13px] font-medium text-[#171717] leading-none block">
                        {cs.founderName}
                      </span>
                    )}
                    <p className="mt-0.5 text-[12px] text-[#7d7d7d] leading-none">
                      {cs.founderTitle}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 min-w-[120px]">
                  {cs.testimonialUrl && (
                    <a
                      href={cs.testimonialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[12px] font-medium text-[#171717] hover:text-[#FF5A1F] transition-colors text-right"
                    >
                      Client Testimonial<span aria-hidden="true"> ↗</span>
                    </a>
                  )}
                  <div className="flex flex-col items-end gap-1">
                    {cs.caseStudyUrl && (
                      <a
                        href={cs.caseStudyUrl}
                        className="text-[12px] font-medium text-[#171717] hover:text-[#FF5A1F] transition-colors text-right"
                      >
                        Read full case study<span aria-hidden="true"> ↗</span>
                      </a>
                    )}
                    {cs.launchUrl && (
                      <a
                        href={cs.launchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[12px] font-medium text-[#171717] hover:text-[#FF5A1F] transition-colors text-right"
                      >
                        View launch<span aria-hidden="true"> ↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Combined views stat */}
      <Reveal delay={60}>
        <div className="mt-12 border-t border-black/10 pt-8">
          <p className="text-[clamp(30px,4vw,46px)] font-normal tracking-[-0.03em] leading-[1.08] text-[#171717]">
            {COMBINED_VIEWS}
          </p>
          <p className="mt-2 text-[14px] font-normal text-[#6B6B6B]">
            combined views across all our launch distributions
          </p>
        </div>
      </Reveal>

      {/* How we run launches end-to-end (numbered playbook) */}
      <Reveal delay={120}>
        <div className="mt-12">
          <p className="text-[14px] font-medium tracking-[-0.01em] text-[#7d7d7d]">
            How we run our launches end-to-end
          </p>
          <div className="mt-6 space-y-4">
            {LAUNCH_PLAYBOOK.map((step) => (
              <div key={step.num} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="shrink-0 w-6 h-6 rounded-full border border-black/20 flex items-center justify-center text-[13px] font-medium text-[#171717] bg-white"
                >
                  {step.num}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[15px] font-medium tracking-[-0.01em] text-[#171717] leading-none">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#6B6B6B]">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
