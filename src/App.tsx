import { useState, useCallback } from 'react'
import { fetchFlights } from './lib/api'
import { fetchDeparture } from './lib/api'
import type { FlightOption } from './types/api'
import type { DepartureResult } from './types/api'
import { Step1Input } from './components/wizard/Step1Input'
import { Step2FlightConfirm } from './components/wizard/Step2FlightConfirm'
import { Step3Preferences } from './components/wizard/Step3Preferences'
import { ResultPanel } from './components/wizard/ResultPanel'

type Step = 1 | 2 | 3 | 'result'

const today = () => new Date().toISOString().slice(0, 10)

function App() {
  const [step, setStep] = useState<Step>(1)
  const [flightNumber, setFlightNumber] = useState('')
  const [homeZip, setHomeZip] = useState('')
  const [date, setDate] = useState(today())
  const [selectedFlight, setSelectedFlight] = useState<FlightOption | null>(null)
  const [overrideDepartureTime, setOverrideDepartureTime] = useState<string | null>(null)
  const [result, setResult] = useState<DepartureResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleStep1Submit = useCallback(async () => {
    setError(null)
    setLoading(true)
    try {
      const { flights: list } = await fetchFlights(flightNumber.trim(), date)
      if (!list?.length) {
        setError('No flights found. Try another number or date.')
        setLoading(false)
        return
      }
      setSelectedFlight(list[0])
      setOverrideDepartureTime(null)
      setStep(2)
    } catch (e) {
      // With client-side fallback in fetchFlights, we should not land here often.
      setError('We had trouble looking up that flight, so we’re using a smart default for the demo.')
      setSelectedFlight({
        id: 'local-fallback',
        number: flightNumber.trim() || 'UA 542',
        departureTime: '08:00',
        departureDate: date.slice(0, 10),
        origin: 'SFO',
        destination: 'ORD',
        terminal: 'Terminal 1',
        duration: '4h 35m',
      })
      setStep(2)
    } finally {
      setLoading(false)
    }
  }, [flightNumber, date])

  const handleStep2Continue = useCallback(() => {
    setStep(3)
  }, [])

  const handleStep2Edit = useCallback(() => {
    setStep(1)
    setError(null)
    setOverrideDepartureTime(null)
  }, [])

  const handleLockIn = useCallback(async () => {
    if (!selectedFlight) return
    setError(null)
    setLoading(true)
    try {
      const data = await fetchDeparture({
        flightNumber: selectedFlight.number,
        homeZip: homeZip.trim(),
        date,
        departureTime: overrideDepartureTime || selectedFlight.departureTime,
      })
      setResult(data)
      setStep('result')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to get departure time.')
    } finally {
      setLoading(false)
    }
  }, [selectedFlight, homeZip, date])

  const handleStartOver = useCallback(() => {
    setStep(1)
    setResult(null)
    setSelectedFlight(null)
    setError(null)
  }, [])

  return (
    <div className="min-h-[100dvh] w-full bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 px-3 py-6 flex justify-center">
      <div className="w-full max-w-[375px]">
        <div className="rounded-[28px] border border-white/10 bg-slate-950/60 shadow-soft overflow-hidden">
          <div className="min-h-[100dvh] max-h-[860px] flex flex-col">
            <header className="px-4 pt-5 pb-4 border-b border-white/5">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                AirBridge
              </div>
              <h1 className="mt-1 text-xl font-semibold tracking-tight text-slate-50">
                {step === 1 && 'Departure Setup'}
                {step === 2 && 'Select your departure'}
                {step === 3 && 'Customize your journey'}
                {step === 'result' && 'Leave at'}
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                {step === 1 && 'Enter your flight details'}
                {step === 2 && 'Confirm your flight'}
                {step === 3 && 'Lock in your departure time'}
                {step === 'result' && 'Your door-to-gate plan'}
              </p>
              <div className="mt-3 flex gap-2">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`h-2 w-2 rounded-full ${
                      (step === s || (step === 'result' && s === 3)) ? 'bg-sky-500' : 'bg-white/20'
                    }`}
                    aria-hidden
                  />
                ))}
                <span className="ml-2 text-xs text-slate-500">
                  Step {step === 'result' ? 3 : step} of 3
                </span>
              </div>
            </header>

            <main className="flex-1 overflow-y-auto px-4 py-5">
              {step === 1 && (
                <Step1Input
                  flightNumber={flightNumber}
                  homeZip={homeZip}
                  date={date}
                  onFlightNumberChange={setFlightNumber}
                  onHomeZipChange={setHomeZip}
                  onDateChange={setDate}
                  onSubmit={handleStep1Submit}
                  loading={loading}
                  error={error ?? undefined}
                />
              )}
              {step === 2 && selectedFlight && (
                <Step2FlightConfirm
                  flight={selectedFlight}
                  onContinue={handleStep2Continue}
                  onChange={handleStep2Edit}
                  adjustedTime={overrideDepartureTime}
                  onAdjustedTimeChange={setOverrideDepartureTime}
                />
              )}
              {step === 3 && selectedFlight && (
                <>
                  {error && (
                    <p className="mb-4 rounded-xl bg-red-500/15 px-3 py-2 text-sm text-red-200">
                      {error}
                    </p>
                  )}
                  <Step3Preferences
                    flight={selectedFlight}
                    onLockIn={handleLockIn}
                    loading={loading}
                  />
                </>
              )}
              {step === 'result' && result && (
                <ResultPanel result={result} onStartOver={handleStartOver} />
              )}
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
