export function SkeletonCard({ round = false }) {
  return (
    <div className="animate-pulse rounded-2xl border border-black/5 bg-white/60 p-3.5 dark:border-white/5 dark:bg-white/[0.03]">
      <div
        className={`aspect-square w-full bg-zinc-200 dark:bg-zinc-800/80 ${
          round ? 'rounded-full' : 'rounded-xl'
        }`}
      />
      <div className="mt-3.5 h-4 w-3/4 rounded-md bg-zinc-200 dark:bg-zinc-800/80" />
      <div className="mt-2 h-3 w-1/2 rounded-md bg-zinc-200/80 dark:bg-zinc-800/60" />
    </div>
  )
}

export function SkeletonRow() {
  return (
    <div className="flex animate-pulse items-center gap-3 rounded-xl px-3 py-2.5">
      <div className="h-4 w-5 rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="h-11 w-11 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
      <div className="flex-1 space-y-2">
        <div className="h-3.5 w-44 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-3 w-28 rounded bg-zinc-200/80 dark:bg-zinc-800/70" />
      </div>
      <div className="h-3.5 w-10 rounded bg-zinc-200 dark:bg-zinc-800" />
    </div>
  )
}
