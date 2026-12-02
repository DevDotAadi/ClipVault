"use client";

import { BOOKING_URL } from "@/config/site";
import { CONTAINER_CLASS, VerticalGuides } from "@/components/Section";
import { ActionButton } from "@/components/ui/ActionButton";
import { Reveal } from "@/components/Reveal";

export default function ClosingCta() {
  return (
    <section
      id="footer-cta"
      data-theme="dark"
      aria-labelledby="closing-cta-heading"
      className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden bg-[var(--color-black)] py-[clamp(80px,10vw,136px)]"
    >
      {/* Background image */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="mx-auto h-full w-full max-w-[1240px] px-2 sm:px-4">
          <div className="relative h-full w-full overflow-hidden">
            <img
              src="/horizon.webp"
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      <VerticalGuides theme="dark" />

      <div className={`relative z-10 ${CONTAINER_CLASS} text-center`}>
        <Reveal>
          <h2
            id="closing-cta-heading"
            className="mx-auto max-w-[16ch] text-[clamp(36px,5.5vw,64px)] font-normal tracking-[-0.03em] leading-[1.04] text-white"
          >
            Let&apos;s clip your launch.
          </h2>
          <p className="mx-auto mt-5 max-w-[34rem] text-[18px] font-normal leading-[1.6] text-[var(--color-muted-dark)]">
            Book a call and we&apos;ll tell you what&apos;s worth clipping and
            where to post it.
          </p>
          <div className="mt-9 flex justify-center">
            <ActionButton href={BOOKING_URL} variant="primary-dark" external>
              Book a call
            </ActionButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
