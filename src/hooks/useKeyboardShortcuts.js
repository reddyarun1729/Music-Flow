import { useEffect } from 'react'

export function useKeyboardShortcuts({
  onTogglePlay,
  onNext,
  onPrev,
  onSeekDelta,
  onToggleMute,
  onToggleShuffle,
  onCycleRepeat,
  onFocusSearch,
}) {
  useEffect(() => {
    function handleKeyDown(e) {
      const tag = document.activeElement?.tagName?.toLowerCase()
      const isEditable =
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        document.activeElement?.isContentEditable

      if (e.key === '/' && !isEditable) {
        e.preventDefault()
        onFocusSearch?.()
        return
      }

      if (isEditable) return

      if (e.code === 'Space') {
        e.preventDefault()
        onTogglePlay?.()
      } else if (e.key === 'ArrowRight' && e.shiftKey) {
        e.preventDefault()
        onNext?.()
      } else if (e.key === 'ArrowLeft' && e.shiftKey) {
        e.preventDefault()
        onPrev?.()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        onSeekDelta?.(5)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        onSeekDelta?.(-5)
      } else if (e.key.toLowerCase() === 'm') {
        onToggleMute?.()
      } else if (e.key.toLowerCase() === 's') {
        onToggleShuffle?.()
      } else if (e.key.toLowerCase() === 'r') {
        onCycleRepeat?.()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    onTogglePlay,
    onNext,
    onPrev,
    onSeekDelta,
    onToggleMute,
    onToggleShuffle,
    onCycleRepeat,
    onFocusSearch,
  ])
}
