import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 bg-stone-50">
      <section className="mx-auto flex min-h-[480px] w-[92%] max-w-[900px] flex-col items-center justify-center text-center sm:w-[88%]">
        <p className="text-7xl font-black text-[#c02f2d]">404</p>
        <h1 className="mt-2 text-3xl font-black text-[#014485] sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
          The page may have moved or the address may be incorrect.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-md bg-[#014485] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white"
          >
            Homepage
          </Link>
          <Link
            href="/our-services"
            className="rounded-md border border-[#014485] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#014485]"
          >
            View services
          </Link>
        </div>
      </section>
    </main>
  );
}
