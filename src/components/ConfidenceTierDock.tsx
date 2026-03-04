import { CONFIDENCE_TIERS } from '../lib/eta'
import type { ConfidenceTier, ConfidenceTierId } from '../lib/eta'

type ConfidenceTierDockProps = {
  selected: ConfidenceTierId
  onSelect: (id: ConfidenceTierId) => void
  onOpenDetails: (tier: ConfidenceTier) => void
}

export function ConfidenceTierDock({
  selected,
  onSelect,
  onOpenDetails,
}: ConfidenceTierDockProps) {
  return (
    <div className="pointer-events-auto">
      <div className="rounded-3xl border border-white/10 bg-slate-950/70 backdrop-blur px-3 py-3 shadow-soft">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-300">
              Confidence Tier
            </div>
            <div className="mt-1 text-sm text-slate-100">Toggle to match your risk appetite.</div>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {CONFIDENCE_TIERS.map((tier) => {
            const isActive = tier.id === selected
            return (
              <button
                key={tier.id}
                type="button"
                className={[
                  'touch-target w-full rounded-2xl border px-2 py-2 text-left transition',
                  isActive
                    ? 'border-sky-400/60 bg-sky-500/10 ring-1 ring-sky-400/40'
                    : 'border-white/10 bg-white/5 hover:bg-white/10 active:bg-white/10',
                ].join(' ')}
                onClick={() => onSelect(tier.id)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-xs font-semibold text-slate-50">{tier.label}</div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onOpenDetails(tier)
                    }}
                    className="touch-target min-w-[44px] min-h-[44px] -m-2 flex items-center justify-center rounded-xl text-slate-400 hover:bg-white/10 hover:text-slate-200"
                    aria-label={`${tier.label} details`}
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </button>
                </div>
                <div className="mt-1 text-[11px] leading-snug text-slate-300">{tier.softLabel}</div>
                <div className="mt-2 text-[11px] font-semibold text-slate-100">
                  +{tier.bufferMinutes}m
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

