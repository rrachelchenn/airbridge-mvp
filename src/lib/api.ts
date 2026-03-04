import type { FlightOption } from '../types/api'
import type { DepartureResult } from '../types/api'

function apiBase(): string {
  if (typeof window !== 'undefined') return window.location.origin
  return process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000'
}

export async function fetchFlights(number: string, date: string): Promise<{ flights: FlightOption[] }> {
  const url = `${apiBase()}/api/flights?number=${encodeURIComponent(number)}&date=${encodeURIComponent(date)}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch flights')
  return res.json() as Promise<{ flights: FlightOption[] }>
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
