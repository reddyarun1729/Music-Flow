export default function EqualizerBars({ className = '' }) {
  return (
    <span className={`inline-flex h-4 items-end gap-[2px] ${className}`} aria-hidden="true">
      <span className="eq-bar w-[3px] rounded-full bg-gradient-to-t from-violet-500 to-pink-500 h-full" />
      <span className="eq-bar w-[3px] rounded-full bg-gradient-to-t from-violet-500 to-pink-500 h-full" />
      <span className="eq-bar w-[3px] rounded-full bg-gradient-to-t from-violet-500 to-pink-500 h-full" />
      <span className="eq-bar w-[3px] rounded-full bg-gradient-to-t from-violet-500 to-pink-500 h-full" />
    </span>
  )
}
