export default function Loading() {
  return (
    <main className="flex-1 bg-stone-50" aria-busy="true" aria-label="Loading page">
      <div className="mx-auto w-[92%] max-w-[1280px] py-12 sm:w-[88%] sm:py-16">
        <div className="h-12 w-2/3 animate-pulse rounded-lg bg-stone-200" />
        <div className="mt-5 h-5 w-full animate-pulse rounded bg-stone-200" />
        <div className="mt-3 h-5 w-5/6 animate-pulse rounded bg-stone-200" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="h-48 animate-pulse rounded-xl border border-stone-200 bg-white"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
