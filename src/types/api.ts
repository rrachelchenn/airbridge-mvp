export type FlightOption = {
  id: string
  number: string
  departureTime: string
  departureDate: string
  origin: string
  destination: string
  terminal: string
  duration: string
}

export type Segment = {
  name: string
  minutes: number
  source: string
  updatedAt: string
}

export type DepartureResult = {
  leaveAt: string
  confidence: string
  segments: Segment[]
}
