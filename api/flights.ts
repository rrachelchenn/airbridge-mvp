import type { VercelRequest, VercelResponse } from '@vercel/node'

export type FlightOption = {
  id: string
  number: string
  departureTime: string // ISO or "08:00"
  departureDate: string // YYYY-MM-DD
  origin: string
  destination: string
  terminal: string
  duration: string
}

// SFO only. Returns matching flight(s); demo auto-picks first. Uses cached/mock UA data when no external API key.
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).setHeader('Allow', 'GET, POST').end()
  }
  const number = (req.query?.number ?? req.body?.number) as string
  const date = (req.query?.date ?? req.body?.date) as string
  if (!number || !date) {
    return res.status(400).json({ error: 'Missing number or date' })
  }
  const normalized = number.replace(/\s/g, '').toUpperCase()
  const dateStr = String(date).slice(0, 10)

  try {
    // Optional: call AeroDataBox or similar when AERODATABOX_API_KEY is set
    const apiKey = process.env.AERODATABOX_API_KEY
    if (apiKey) {
      const flights = await fetchFlightsFromAeroDataBox(apiKey, normalized, dateStr)
      if (flights.length > 0) {
        return res.status(200).json({ flights })
      }
    }

    // Fallback: cached/mock SFO UA flight for demo
    const flights = getMockFlights(normalized, dateStr)
    return res.status(200).json({ flights })
  } catch (e) {
    const fallback = getMockFlights(normalized, dateStr)
    return res.status(200).json({ flights: fallback })
  }
}

function getMockFlights(number: string, dateStr: string): FlightOption[] {
  // UA 542 SFO → ORD is the demo flight
  const match = number.includes('542') || number === 'UA542'
  if (!match) {
    return [{
      id: 'demo-1',
      number: number || 'UA 542',
      departureTime: '08:00',
      departureDate: dateStr,
      origin: 'SFO',
      destination: 'ORD',
      terminal: 'Terminal 1',
      duration: '4h 35m',
    }]
  }
  return [{
    id: 'ua542-sfo',
    number: 'UA 542',
    departureTime: '08:00',
    departureDate: dateStr,
    origin: 'SFO',
    destination: 'ORD',
    terminal: 'Terminal 1',
    duration: '4h 35m',
  }]
}

async function fetchFlightsFromAeroDataBox(apiKey: string, number: string, dateStr: string): Promise<FlightOption[]> {
  const res = await fetch(
    `https://aerodatabox.p.rapidapi.com/flights/number/${number}/${dateStr}`,
    { headers: { 'X-RapidAPI-Key': apiKey, 'X-RapidAPI-Host': 'aerodatabox.p.rapidapi.com' } }
  )
  if (!res.ok) return []
  const data = await res.json()
  const departures = data?.departure ?? data?.departures ?? []
  return (Array.isArray(departures) ? departures : [departures]).slice(0, 5).map((f: Record<string, unknown>, i: number) => ({
    id: (f as { id?: string }).id ?? `ad-${i}`,
    number: String((f as { number?: { iata ?? string } }).number?.iata ?? number),
    departureTime: String((f as { departure?.scheduledTimeLocal?: string }).departure?.scheduledTimeLocal ?? '08:00').slice(11, 16),
    departureDate: dateStr,
    origin: String((f as { departure?.airport?.iata?: string }).departure?.airport?.iata ?? 'SFO'),
    destination: String((f as { arrival?.airport?.iata?: string }).arrival?.airport?.iata ?? 'ORD'),
    terminal: String((f as { departure?.terminal?: string }).departure?.terminal ?? 'Terminal 1'),
    duration: String((f as { duration?: string }).duration ?? '4h 35m'),
  }))
}
