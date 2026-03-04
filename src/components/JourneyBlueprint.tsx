import type { WindowBreakdown } from '../lib/eta'

type JourneyBlueprintProps = {
  airportCode: string
  terminal: string
  breakdown: WindowBreakdown
}

type Step = {
  key: string
  title: string
  subtitle: string
  minutes: number
  accent: string
}

export function JourneyBlueprint({ airportCode, terminal, breakdown }: JourneyBlueprintProps) {
  const steps: Step[] = [
    {
      key: 'traffic',
      title: 'Traffic',
      subtitle: 'Real-time ETA + variance buffer',
      minutes: breakdown.trafficMinutes + breakdown.trafficVarianceMinutes,
      accent: 'bg-sky-500/20 ring-sky-400/30 text-sky-100',
    },
    {
      key: 'security',
      title: 'TSA Security',
      subtitle: `Terminal-specific surge modeling (${airportCode} · ${terminal})`,
      minutes: breakdown.securityMinutes,
      accent: 'bg-violet-500/20 ring-violet-400/30 text-violet-100',
    },
    {
      key: 'walk',
      title: 'Gate Walk',
      subtitle: 'Terminal walk-time baseline',
      minutes: breakdown.walkMinutes,
      accent: 'bg-emerald-500/20 ring-emerald-400/30 text-emerald-100',
    },
    {
      key: 'buffer',
      title: 'Your buffer',
      subtitle: 'Confidence tier buffer',
      minutes: breakdown.tierBufferMinutes,
      accent: 'bg-amber-500/20 ring-amber-400/30 text-amber-100',
    },
  ]

  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-card">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-50">Journey Blueprint</h3>
          <p className="mt-1 text-xs text-slate-300">
            How your door-to-gate time is composed.
          </p>
        </div>
        <div className="rounded-xl bg-black/30 px-3 py-2 text-right">
          <div className="text-[10px] uppercase tracking-wide text-slate-300">Total window</div>
          <div className="text-lg font-semibold text-slate-50">
            {breakdown.totalWindowMinutes}m
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="relative pl-10">
          <div className="absolute left-4 top-1 bottom-1 w-px bg-white/10" />
          <ol className="space-y-4">
            {steps.map((s, idx) => (
              <li key={s.key} className="relative">
                <div className="absolute left-0 top-0">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-2xl ring-1 ${s.accent}`}
                    aria-hidden="true"
                  >
                    <span className="text-sm font-semibold">{idx + 1}</span>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/20 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-slate-50">{s.title}</div>
                      <div className="mt-1 text-xs text-slate-300">{s.subtitle}</div>
                    </div>
                    <div className="rounded-xl bg-white/5 px-2.5 py-1.5 text-sm font-semibold text-slate-50">
                      {s.minutes}m
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

