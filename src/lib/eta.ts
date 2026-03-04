export type TransportMode = 'rideshare' | 'driving'
export type SecurityType = 'standard' | 'precheck' | 'clear'

export type ConfidenceTierId = 'safety_net' | 'sweet_spot' | 'risk_taker'

export type ConfidenceTier = {
  id: ConfidenceTierId
  label: string
  softLabel: string
  confidencePercent: 99 | 92 | 75
  bufferMinutes: number
  blurb: string
  details: string[]
}

export const CONFIDENCE_TIERS: ConfidenceTier[] = [
  {
    id: 'safety_net',
    label: 'Safety Net',
    softLabel: 'Arrive early, stay calm',
    confidencePercent: 99,
    bufferMinutes: 45,
    blurb: 'Extra protection for surprise surges.',
    details: [
      'Designed for “black swan” variance (adds a larger buffer).',
      'Best for tight connections, critical meetings, or unfamiliar airports.',
      'Trade-off: more waiting time at the gate.',
    ],
  },
  {
    id: 'sweet_spot',
    label: 'Sweet Spot',
    softLabel: 'Balanced efficiency',
    confidencePercent: 92,
    bufferMinutes: 20,
    blurb: 'Efficient, with smart slack.',
    details: [
      'Optimized for frequent flyers who value predictability.',
      'Buffers typical variability without over-padding.',
      'Good default for business travel.',
    ],
  },
  {
    id: 'risk_taker',
    label: 'Risk Taker',
    softLabel: 'Minimal buffer',
    confidencePercent: 75,
    bufferMinutes: 5,
    blurb: 'For maximizing sleep and focus.',
    details: [
      'A lean buffer for confident travelers on familiar routes.',
      'Higher chance of a stressful sprint if conditions shift.',
      'Best when you can pivot quickly.',
    ],
  },
]

export function getTier(tierId: ConfidenceTierId): ConfidenceTier {
  const tier = CONFIDENCE_TIERS.find((t) => t.id === tierId)
  if (!tier) throw new Error(`Unknown tier: ${tierId}`)
  return tier
}

export type EtaInputs = {
  transportMode: TransportMode
  securityType: SecurityType
  airportCode: string
  terminal: string
}

export type WindowBreakdown = {
  trafficMinutes: number
  trafficVarianceMinutes: number
  securityMinutes: number
  walkMinutes: number
  tierBufferMinutes: number
  totalWindowMinutes: number
}

/**
 * Core Logic: calculates "Leave At" time from a base boarding time.
 * The tier buffer is applied as an additional "risk appetite" buffer.
 */
export function calculateDeparture(
  baseBoardingTime: Date,
  tierId: ConfidenceTierId,
  breakdown: Omit<WindowBreakdown, 'tierBufferMinutes' | 'totalWindowMinutes'>,
) {
  const tier = getTier(tierId)
  const totalWindowMinutes =
    breakdown.trafficMinutes +
    breakdown.trafficVarianceMinutes +
    breakdown.securityMinutes +
    breakdown.walkMinutes +
    tier.bufferMinutes

  const leaveAtMs = baseBoardingTime.getTime() - totalWindowMinutes * 60_000
  return {
    leaveAt: new Date(leaveAtMs),
    tier,
    breakdown: {
      ...breakdown,
      tierBufferMinutes: tier.bufferMinutes,
      totalWindowMinutes,
    } satisfies WindowBreakdown,
  }
}

/**
 * Minimal "Unified ETA Engine" mock: produces T + S + W.
 * In MVP, we simulate "live" variance to make the system feel dynamic.
 */
export function calculateUnifiedWindow(inputs: EtaInputs): Omit<
  WindowBreakdown,
  'tierBufferMinutes' | 'totalWindowMinutes'
> {
  // Defaults tuned to match the requested 31-minute blueprint baseline.
  const baseTraffic = inputs.transportMode === 'driving' ? 14 : 12
  const baseSecurity =
    inputs.securityType === 'clear' ? 7 : inputs.securityType === 'precheck' ? 11 : 16
  const baseWalk = 6

  // "Traffic variance" buffer — deterministic-ish but changes over time.
  const minute = new Date().getMinutes()
  const trafficVarianceMinutes = 3 + (minute % 5) // 3..7

  // Terminal surge factor (MVP): nudge security based on terminal string hash.
  const terminalBias = Math.abs(hashString(`${inputs.airportCode}-${inputs.terminal}`)) % 4 // 0..3
  const securityMinutes = baseSecurity + terminalBias

  return {
    trafficMinutes: baseTraffic,
    trafficVarianceMinutes,
    securityMinutes,
    walkMinutes: baseWalk,
  }
}

function hashString(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i)
    h |= 0
  }
  return h
}

