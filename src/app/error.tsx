"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex-1 bg-stone-50">
      <section className="mx-auto flex min-h-[480px] w-[92%] max-w-[900px] flex-col items-center justify-center text-center sm:w-[88%]">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#c02f2d]">
          Unexpected error
        </p>
        <h1 className="mt-3 text-3xl font-black text-[#014485] sm:text-4xl">
          We could not load this page
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
          Please try again or return to the homepage.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={retry}
            className="rounded-md bg-[#014485] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-md border border-[#014485] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#014485]"
          >
            Homepage
          </Link>
        </div>
      </section>
    </main>
  );
}
