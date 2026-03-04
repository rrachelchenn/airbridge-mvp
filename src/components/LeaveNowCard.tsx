import { motion } from 'framer-motion'
import type { ConfidenceTier, WindowBreakdown } from '../lib/eta'
import { formatClockTime, formatDuration } from '../lib/time'

type LeaveNowCardProps = {
  leaveAt: Date
  now: Date
  tier: ConfidenceTier
  breakdown: WindowBreakdown
  pulseKey: string
}

export function LeaveNowCard({ leaveAt, now, tier, breakdown, pulseKey }: LeaveNowCardProps) {
  const msUntil = leaveAt.getTime() - now.getTime()
  const shouldLeaveNow = msUntil <= 0

  return (
    <section className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-4 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-300">
            Leave {shouldLeaveNow ? 'now' : 'home at'}
          </div>
          <motion.div
            key={pulseKey}
            initial={{ scale: 0.98, opacity: 0.6 }}
            animate={{ scale: [0.98, 1.02, 1], opacity: [0.6, 1, 1] }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="mt-2 text-4xl font-semibold tracking-tight text-slate-50"
          >
            {formatClockTime(leaveAt)}
          </motion.div>
          <div className="mt-2 text-sm text-slate-200">
            {shouldLeaveNow ? 'Recommended departure window has started.' : `In ${formatDuration(msUntil)}.`}
          </div>
          <div className="mt-3 text-xs text-slate-300">
            Door-to-gate window: <span className="font-semibold text-slate-100">{breakdown.totalWindowMinutes}m</span>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-right">
          <div className="text-[10px] uppercase tracking-wide text-slate-300">Tier</div>
          <div className="mt-1 text-sm font-semibold text-slate-50">{tier.label}</div>
          <div className="mt-1 inline-flex items-center justify-end gap-2">
            <span className="rounded-lg bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-200">
              {tier.confidencePercent}% confident
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

