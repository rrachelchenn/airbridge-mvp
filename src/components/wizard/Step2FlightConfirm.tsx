import type { FlightOption } from '../../types/api'

type Step2FlightConfirmProps = {
  flight: FlightOption
  onContinue: () => void
  onChange: () => void
  adjustedTime: string | null
  onAdjustedTimeChange: (value: string) => void
}

export function Step2FlightConfirm({
  flight,
  onContinue,
  onChange,
  adjustedTime,
  onAdjustedTimeChange,
}: Step2FlightConfirmProps) {
  const dateLabel = flight.departureDate
    ? new Date(flight.departureDate + 'T12:00:00').toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      })
    : '—'

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl border border-sky-500/40 bg-sky-500/10 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl" aria-hidden>✈</span>
            <div>
              <div className="font-semibold text-slate-50">{flight.number}</div>
              <div className="text-sm text-slate-300">{dateLabel}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onChange}
            className="min-h-[44px] min-w-[44px] rounded-xl px-3 text-sm font-medium text-sky-300 hover:bg-white/10"
          >
            ← Edit
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Select your departure
        </h3>
        <div className="mt-3 rounded-2xl border border-white/15 bg-white/5 p-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="flex items-baseline gap-2">
                <div className="text-xl font-semibold text-slate-50">
                  {adjustedTime || flight.departureTime}
                </div>
                <label className="text-[11px] text-slate-400">
                  <span className="sr-only">Adjust departure time</span>
                  <input
                    type="time"
                    value={adjustedTime || flight.departureTime}
                    onChange={(e) => onAdjustedTimeChange(e.target.value)}
                    className="ml-1 rounded-lg border border-white/10 bg-slate-900/60 px-2 py-1 text-xs text-slate-100 focus:outline-none"
                  />
                </label>
              </div>
              <div className="mt-1 text-sm text-slate-300">
                {flight.origin} → {flight.destination} · {flight.terminal}
              </div>
            </div>
            <div className="text-right text-sm text-slate-400">{flight.duration}</div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="flex min-h-[44px] items-center justify-center rounded-2xl bg-sky-600 px-4 font-semibold text-white hover:bg-sky-500"
      >
        Continue
      </button>
    </div>
  )
}
