import { motion } from 'framer-motion'

export default function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-black/10 bg-white/50 px-6 py-14 text-center dark:border-white/10 dark:bg-white/[0.02]"
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-pink-500/20 text-violet-500 ring-1 ring-violet-500/30">
        {Icon && <Icon className="h-7 w-7" />}
      </div>
      <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-zinc-500 dark:text-zinc-400">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:scale-[1.02] hover:brightness-110 active:scale-95"
        >
          {actionLabel}
        </button>
      )}
    </motion.div>
  )
}
