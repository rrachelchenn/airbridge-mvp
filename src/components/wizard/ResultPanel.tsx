import { motion } from 'framer-motion'
import type { DepartureResult } from '../../types/api'

type ResultPanelProps = {
  result: DepartureResult
  onStartOver: () => void
}

export function ResultPanel({ result, onStartOver }: ResultPanelProps) {
  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5 shadow-soft">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Leave at
            </div>
            <motion.div
              key={result.leaveAt}
              initial={{ scale: 0.98, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="mt-1 text-4xl font-semibold tracking-tight text-slate-50"
            >
              {result.leaveAt}
            </motion.div>
          </div>
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
              Confident
            </div>
            <div className="text-lg font-semibold text-emerald-100">{result.confidence}</div>
          </div>
        </div>
      </section>

      <div className="space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Your journey
        </h3>
        {result.segments.map((seg, i) => (
          <div
            key={seg.name}
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/20 text-sm font-semibold text-sky-200">
                  {i + 1}
                </span>
                <div>
                  <div className="font-semibold text-slate-50">{seg.name}</div>
                  <div className="mt-0.5 text-xs text-slate-400">
                    {seg.source} · updated {seg.updatedAt}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold text-slate-50">{seg.minutes}m</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onStartOver}
        className="min-h-[44px] text-sm font-medium text-slate-400 hover:text-slate-200"
      >
        ← Start over
      </button>
    </div>
  )
}
