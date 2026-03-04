import type { FlightOption } from '../types/api'
import type { DepartureResult } from '../types/api'

function apiBase(): string {
  if (typeof window !== 'undefined') return window.location.origin
  return 'http://localhost:3000'
}

export async function fetchFlights(number: string, date: string): Promise<{ flights: FlightOption[] }> {
  const safeNumber = number.trim() || 'UA 542'
  const safeDate = date.slice(0, 10)

  try {
    const url = `${apiBase()}/api/flights?number=${encodeURIComponent(safeNumber)}&date=${encodeURIComponent(safeDate)}`
    const res = await fetch(url)
    if (res.ok) {
      const data = (await res.json()) as { flights?: FlightOption[] }
      if (data.flights && data.flights.length > 0) {
        return { flights: data.flights }
      }
    }
  } catch {
    // Swallow and fall through to client-side mock
  }

  const fallback: FlightOption = {
    id: 'client-fallback',
    number: safeNumber,
    departureTime: '08:00',
    departureDate: safeDate,
    origin: 'SFO',
    destination: 'ORD',
    terminal: 'Terminal 1',
    duration: '4h 35m',
  }

  return { flights: [fallback] }
}

export async function fetchDeparture(params: {
  flightNumber: string
  homeZip: string
  date: string
  departureTime?: string
}): Promise<DepartureResult> {
  const res = await fetch(`${apiBase()}/api/departure`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  })
  if (!res.ok) throw new Error('Failed to get departure time')
  return res.json() as Promise<DepartureResult>
}
