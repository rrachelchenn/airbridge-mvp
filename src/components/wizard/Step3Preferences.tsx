import type { FlightOption } from '../../types/api'

type Step3PreferencesProps = {
  flight: FlightOption
  onLockIn: () => void
  loading?: boolean
}

export function Step3Preferences({ flight, onLockIn, loading }: Step3PreferencesProps) {
  const dateLabel = flight.departureDate
    ? new Date(flight.departureDate + 'T12:00:00').toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      })
    : '—'

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
        <div className="flex items-center gap-3">
          <span className="text-xl" aria-hidden>✓</span>
          <div>
            <div className="font-semibold text-slate-50">
              {flight.number} · {flight.departureTime} {flight.origin} → {flight.destination}
            </div>
            <div className="text-sm text-slate-300">{dateLabel}</div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Transportation mode
        </h3>
        <div className="mt-2 flex min-h-[44px] items-center gap-2 rounded-2xl border border-sky-500/40 bg-sky-500/10 px-4">
          <span aria-hidden>🚗</span>
          <span className="font-medium text-slate-50">Uber/Lyft</span>
          <span className="ml-auto text-xs text-slate-400">(fixed for demo)</span>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          How much time do you want?
        </h3>
        <div className="mt-2 flex min-h-[44px] items-center gap-2 rounded-2xl border border-sky-500/40 bg-sky-500/10 px-4">
          <span aria-hidden>⚡</span>
          <span className="font-medium text-slate-50">Just Right</span>
          <span className="ml-auto rounded-lg bg-sky-500/20 px-2 py-0.5 text-xs font-semibold text-sky-200">
            92%
          </span>
        </div>
        <p className="mt-1.5 text-xs text-slate-500">Balanced time vs certainty. (fixed for demo)</p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Advanced options
        </h3>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-slate-300">Checked baggage</span>
          <div className="h-6 w-10 rounded-full bg-white/10" aria-hidden />
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-sm text-slate-300">Traveling with children</span>
          <div className="h-6 w-10 rounded-full bg-white/10" aria-hidden />
        </div>
        <p className="mt-2 text-xs text-slate-500">Optional; cosmetic for this demo.</p>
      </div>

      <button
        type="button"
        onClick={onLockIn}
        disabled={loading}
        className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-600 to-violet-600 px-4 font-semibold text-white hover:from-sky-500 hover:to-violet-500 disabled:opacity-60"
      >
        {loading ? (
          <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
        ) : (
          <>
            <span aria-hidden>🔒</span>
            Lock In My Departure Time
          </>
        )}
      </button>
    </div>
  )
}
