import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-ink px-6 text-center text-bone grain">
      <div>
        <p className="font-mono text-sm text-signal">404</p>
        <h1 className="mt-4 font-display text-6xl leading-[0.9] md:text-8xl">
          This page left
          <br />
          <span className="italic text-mist">the building.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-bone/60">
          The template or industry you&apos;re looking for doesn&apos;t exist. Head back to the library to browse all 120 designs.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 font-medium text-ink transition hover:bg-bone"
        >
          <ArrowLeft className="size-4" aria-hidden /> Back to the library
        </Link>
      </div>
    </main>
  );
}
