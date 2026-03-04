import { useEffect, useMemo, useState } from 'react'
import {
  calculateDeparture,
  calculateUnifiedWindow,
  getTier,
} from './lib/eta'
import type {
  ConfidenceTier,
  ConfidenceTierId,
  EtaInputs,
  SecurityType,
  TransportMode,
} from './lib/eta'
import { formatClockTime } from './lib/time'
import { BottomSheet } from './components/BottomSheet'
import { ConfidenceTierDock } from './components/ConfidenceTierDock'
import { JourneyBlueprint } from './components/JourneyBlueprint'
import { LeaveNowCard } from './components/LeaveNowCard'

function nextBoardingTime(now: Date) {
  const d = new Date(now)
  d.setSeconds(0, 0)
  d.setMinutes(d.getMinutes() + 140) // default: ~2h 20m out (exec-friendly)
  const rounded = Math.ceil(d.getMinutes() / 5) * 5
  d.setMinutes(rounded)
  return d
}

function App() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 250)
    return () => window.clearInterval(t)
  }, [])

  const [tierId, setTierId] = useState<ConfidenceTierId>('sweet_spot')
  const [transportMode, setTransportMode] = useState<TransportMode>('rideshare')
  const [securityType, setSecurityType] = useState<SecurityType>('precheck')
  const [openTier, setOpenTier] = useState<ConfidenceTier | null>(null)

  const [baseBoardingTime] = useState(() => nextBoardingTime(new Date()))

  const etaInputs: EtaInputs = useMemo(
    () => ({
      airportCode: 'SFO',
      terminal: 'Terminal 1',
      transportMode,
      securityType,
    }),
    [securityType, transportMode],
  )

  const baseBreakdown = useMemo(() => calculateUnifiedWindow(etaInputs), [etaInputs, now])

  const departure = useMemo(
    () => calculateDeparture(baseBoardingTime, tierId, baseBreakdown),
    [baseBoardingTime, tierId, baseBreakdown],
  )

  const pulseKey = `${tierId}-${departure.leaveAt.getTime()}`

  return (
    <div className="min-h-[100dvh] w-full bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 px-3 py-6 flex justify-center">
      <div className="w-full max-w-[375px]">
        <div className="rounded-[28px] border border-white/10 bg-slate-950/60 shadow-soft overflow-hidden">
          <div className="h-[100dvh] max-h-[860px] flex flex-col">
            <header className="px-4 pt-5 pb-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    AirBridge
                  </div>
                  <h1 className="mt-1 text-xl font-semibold tracking-tight text-slate-50">
                    Unified Precision Departure
                  </h1>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-right">
                  <div className="text-[10px] uppercase tracking-wide text-slate-300">
                    Boarding
                  </div>
                  <div className="text-sm font-semibold text-slate-50">
                    {formatClockTime(baseBoardingTime)}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                  <div className="text-[10px] uppercase tracking-wide text-slate-300">
                    Flight
                  </div>
                  <div className="text-sm font-semibold text-slate-50">UA 542</div>
                  <div className="mt-0.5 text-xs text-slate-300">SFO → ORD</div>
                </div>
                <div className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                  <div className="text-[10px] uppercase tracking-wide text-slate-300">
                    Airport
                  </div>
                  <div className="text-sm font-semibold text-slate-50">
                    {etaInputs.airportCode} · {etaInputs.terminal}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-300">Door-to-gate guidance</div>
                </div>
              </div>
            </header>

            <main className="flex-1 overflow-y-auto px-4 pb-40">
              <LeaveNowCard
                leaveAt={departure.leaveAt}
                now={now}
                tier={departure.tier}
                breakdown={departure.breakdown}
                pulseKey={pulseKey}
              />

              <section className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-card">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-50">Inputs (MVP)</h2>
                    <p className="mt-1 text-xs text-slate-300">
                      Transport and security type shape your live window.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="touch-target rounded-xl px-3 text-sm font-medium text-slate-200 hover:bg-white/5 active:bg-white/10"
                    onClick={() => setOpenTier(getTier(tierId))}
                  >
                    Tier rationale
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-2xl border border-white/10 bg-slate-950/20 p-3">
                    <div className="text-[10px] uppercase tracking-wide text-slate-300">
                      Transport
                    </div>
                    <div className="mt-2 flex gap-2">
                      <button
                        type="button"
                        className={[
                          'touch-target flex-1 rounded-xl border px-3 text-sm font-semibold',
                          transportMode === 'rideshare'
                            ? 'border-sky-400/60 bg-sky-500/10 text-slate-50'
                            : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 active:bg-white/10',
                        ].join(' ')}
                        onClick={() => setTransportMode('rideshare')}
                      >
                        Uber/Lyft
                      </button>
                      <button
                        type="button"
                        className={[
                          'touch-target flex-1 rounded-xl border px-3 text-sm font-semibold',
                          transportMode === 'driving'
                            ? 'border-sky-400/60 bg-sky-500/10 text-slate-50'
                            : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 active:bg-white/10',
                        ].join(' ')}
                        onClick={() => setTransportMode('driving')}
                      >
                        Driving
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-950/20 p-3">
                    <div className="text-[10px] uppercase tracking-wide text-slate-300">
                      Security
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {([
                        ['standard', 'Standard'],
                        ['precheck', 'PreCheck'],
                        ['clear', 'CLEAR'],
                      ] as const).map(([id, label]) => (
                        <button
                          key={id}
                          type="button"
                          className={[
                            'touch-target rounded-xl border px-2 text-xs font-semibold',
                            securityType === id
                              ? 'border-violet-400/60 bg-violet-500/10 text-slate-50'
                              : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 active:bg-white/10',
                          ].join(' ')}
                          onClick={() => setSecurityType(id)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              <div className="mt-4">
                <JourneyBlueprint
                  airportCode={etaInputs.airportCode}
                  terminal={etaInputs.terminal}
                  breakdown={departure.breakdown}
                />
              </div>

              <section className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-card">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-50">Adaptability</h3>
                    <p className="mt-1 text-xs text-slate-300">
                      Confidence tiers update your departure instantly—so you can move with
                      conditions.
                    </p>
                  </div>
                  <div className="rounded-xl bg-black/30 px-3 py-2 text-right">
                    <div className="text-[10px] uppercase tracking-wide text-slate-300">
                      Buffer
                    </div>
                    <div className="text-sm font-semibold text-slate-50">
                      +{departure.breakdown.tierBufferMinutes}m
                    </div>
                  </div>
                </div>
              </section>
            </main>
          </div>
        </div>

        <div className="fixed bottom-3 left-1/2 w-full max-w-[375px] -translate-x-1/2 px-3">
          <ConfidenceTierDock
            selected={tierId}
            onSelect={setTierId}
            onOpenDetails={(t) => setOpenTier(t)}
          />
        </div>

        <BottomSheet
          open={!!openTier}
          title={openTier ? `${openTier.label} · ${openTier.confidencePercent}%` : 'Tier'}
          onClose={() => setOpenTier(null)}
        >
          {openTier ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-semibold text-slate-50">{openTier.blurb}</div>
                <div className="mt-2 text-xs text-slate-300">
                  Adds <span className="font-semibold text-slate-100">+{openTier.bufferMinutes} minutes</span> of
                  buffer beyond your live traffic, security, and walk-time window.
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/20 p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                  What this means
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-100">
                  {openTier.details.map((d) => (
                    <li key={d} className="flex gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-slate-400" />
                      <span className="text-sm text-slate-200">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/20 p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Three-tier logic (MVP)
                </div>
                <p className="mt-2 text-xs text-slate-300">
                  Safety Net approximates a larger variance buffer (e.g., \(3\sigma\)). Sweet Spot balances
                  time vs. certainty. Risk Taker minimizes buffer.
                </p>
              </div>
            </div>
          ) : null}
        </BottomSheet>
      </div>
    </div>
  )
}

export default App
