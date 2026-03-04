import type { FormEvent } from 'react'

type Step1InputProps = {
  flightNumber: string
  homeZip: string
  date: string
  onFlightNumberChange: (v: string) => void
  onHomeZipChange: (v: string) => void
  onDateChange: (v: string) => void
  onSubmit: () => void
  loading?: boolean
  error?: string
}

export function Step1Input({
  flightNumber,
  homeZip,
  date,
  onFlightNumberChange,
  onHomeZipChange,
  onDateChange,
  onSubmit,
  loading,
  error,
}: Step1InputProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  const minDate = new Date().toISOString().slice(0, 10)

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-400">
          Flight number
        </label>
        <div className="mt-1.5 flex min-h-[44px] items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4">
          <span className="text-slate-400" aria-hidden>
            ✈
          </span>
          <input
            type="text"
            placeholder="e.g. UA 452"
            value={flightNumber}
            onChange={(e) => onFlightNumberChange(e.target.value)}
            className="min-h-[44px] flex-1 bg-transparent text-slate-50 placeholder:text-slate-500 focus:outline-none"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-400">
          Home address (ZIP)
        </label>
        <div className="mt-1.5 flex min-h-[44px] items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4">
          <span className="text-slate-400" aria-hidden>
            📍
          </span>
          <input
            type="text"
            inputMode="numeric"
            placeholder="e.g. 94102"
            value={homeZip}
            onChange={(e) => onHomeZipChange(e.target.value.replace(/\D/g, '').slice(0, 5))}
            className="min-h-[44px] flex-1 bg-transparent text-slate-50 placeholder:text-slate-500 focus:outline-none"
            required
          />
        </div>
        <p className="mt-1.5 text-xs text-slate-500">SFO only for this demo.</p>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-400">
          Departure date
        </label>
        <div className="mt-1.5 flex min-h-[44px] items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4">
          <span className="text-slate-400" aria-hidden>
            📅
          </span>
          <input
            type="date"
            min={minDate}
            value={date}
            onChange={(e) => onDateChange(e.target.value)}
            className="min-h-[44px] flex-1 bg-transparent text-slate-50 focus:outline-none [color-scheme:dark]"
            required
          />
        </div>
      </div>

      {error && (
        <p className="rounded-xl bg-red-500/15 px-3 py-2 text-sm text-red-200">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-sky-600 px-4 font-semibold text-white hover:bg-sky-500 disabled:opacity-60"
      >
        {loading ? (
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
        ) : (
          <>
            <span aria-hidden>🔍</span>
            Enter flight details
          </>
        )}
      </button>
    </form>
  )
}
