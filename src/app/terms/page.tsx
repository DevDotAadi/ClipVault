import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | Clip Vault",
  robots: {
    index: false,
    follow: false,
  },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[var(--color-black)] text-white">
      <div className="mx-auto w-full max-w-[1240px] px-[clamp(20px,5vw,64px)] py-24">
        <h1 className="text-[clamp(32px,4.5vw,56px)] font-normal tracking-[-0.03em] leading-[1.08]">
          Terms of Service
        </h1>
        <p className="mt-4 text-[18px] text-[var(--color-muted-dark)]">
          Coming soon
        </p>
        <p className="mt-8">
          <Link
            href="/"
            className="text-[15px] font-medium text-white underline underline-offset-4 hover:text-[var(--color-accent)] transition-colors"
          >
            Back to Clip Vault
          </Link>
        </p>
      </div>
    </main>
  );
}
