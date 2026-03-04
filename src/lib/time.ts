export function clampMs(ms: number) {
  if (!Number.isFinite(ms)) return 0
  return Math.max(0, ms)
}

export function formatClockTime(d: Date) {
  const hours = d.getHours()
  const minutes = d.getMinutes()
  const ampm = hours >= 12 ? 'PM' : 'AM'
  const h12 = hours % 12 === 0 ? 12 : hours % 12
  const mm = String(minutes).padStart(2, '0')
  return `${h12}:${mm} ${ampm}`
}

export function formatDuration(ms: number) {
  const total = Math.floor(clampMs(ms) / 1000)
  const m = Math.floor(total / 60)
  const s = total % 60
  if (m <= 0) return `${s}s`
  return `${m}m ${String(s).padStart(2, '0')}s`
}

