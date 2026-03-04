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
  // Use Flight History & Schedule endpoint by number with a 1-day window.
  const url = `https://aerodatabox.p.rapidapi.com/flights/number/${encodeURIComponent(
    number,
  )}/${dateStr}/${dateStr}`

  const res = await fetch(url, {
    headers: {
      'X-RapidAPI-Key': apiKey,
      'X-RapidAPI-Host': 'aerodatabox.p.rapidapi.com',
    },
  })

  if (!res.ok) {
    return []
  }

  const data: unknown = await res.json()
  const rawList: any[] = Array.isArray(data)
    ? data
    : Array.isArray((data as any)?.flights)
      ? (data as any).flights
      : []

  const mapped = rawList.map((f: any, i: number) => {
    const num = (f.number && (f.number.iata || f.number.default || f.number)) || number
    const dep = f.departure || {}
    const arr = f.arrival || {}
    const depAirport = dep.airport || {}
    const arrAirport = arr.airport || {}

    const scheduledLocal: string =
      dep.scheduledTimeLocal || dep.scheduledTime || dep.scheduledTimeUtc || ''

    const timePart =
      scheduledLocal && typeof scheduledLocal === 'string'
        ? scheduledLocal.slice(11, 16)
        : '08:00'

    // Try to compute a more accurate duration from scheduled times.
    const arrivalLocal: string =
      arr.scheduledTimeLocal || arr.scheduledTime || arr.scheduledTimeUtc || ''

    let durationLabel = '4h 35m'
    const depDateIso = scheduledLocal && typeof scheduledLocal === 'string' ? scheduledLocal : null
    const arrDateIso = arrivalLocal && typeof arrivalLocal === 'string' ? arrivalLocal : null

    if (depDateIso && arrDateIso) {
      const depDate = new Date(depDateIso)
      const arrDate = new Date(arrDateIso)
      const minutes = Math.max(0, Math.round((arrDate.getTime() - depDate.getTime()) / 60000))
      if (Number.isFinite(minutes) && minutes > 0) {
        const h = Math.floor(minutes / 60)
        const m = minutes % 60
        durationLabel = `${h}h ${m.toString().padStart(2, '0')}m`
      }
    } else if (typeof f.duration === 'number' && Number.isFinite(f.duration)) {
      // Some variants use duration in minutes.
      const minutes = f.duration
      const h = Math.floor(minutes / 60)
      const m = minutes % 60
      durationLabel = `${h}h ${m.toString().padStart(2, '0')}m`
    } else if (typeof f.blockTime === 'number' && Number.isFinite(f.blockTime)) {
      const minutes = f.blockTime
      const h = Math.floor(minutes / 60)
      const m = minutes % 60
      durationLabel = `${h}h ${m.toString().padStart(2, '0')}m`
    } else if (typeof f.duration === 'string') {
      durationLabel = f.duration
    }

    const sortMinutes = (() => {
      if (!depDateIso) return Number.POSITIVE_INFINITY
      const d = new Date(depDateIso)
      return d.getHours() * 60 + d.getMinutes()
    })()

    const option: FlightOption = {
      id: f.id || f.flightId || `ad-${i}`,
      number: String(num || number),
      departureTime: timePart,
      departureDate: dateStr,
      origin: String(depAirport.iata || depAirport.icao || 'SFO'),
      destination: String(arrAirport.iata || arrAirport.icao || 'ORD'),
      terminal: String(dep.terminal || 'Terminal 1'),
      duration: durationLabel,
    }

    return { option, sortMinutes }
  })

  // Prefer the earliest departure in the day so we don't accidentally pick a later leg.
  mapped.sort((a, b) => a.sortMinutes - b.sortMinutes)

  return mapped.slice(0, 5).map((x) => x.option)
}
