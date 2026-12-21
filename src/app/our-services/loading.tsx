export default function ServicesLoading() {
  return (
    <main className="min-h-[520px] bg-stone-50 py-12" aria-busy="true">
      <div className="mx-auto w-[92%] max-w-[1280px] sm:w-[88%]">
        <div className="h-12 w-72 animate-pulse rounded-lg bg-stone-200" />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="h-64 animate-pulse rounded-xl border border-stone-200 bg-white"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
