/** Convert a Clock Position like "10:30" to CSS degrees (0 = 12:00, CW positive). */
export function clockPositionToDegrees(clock: string): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(clock)
  if (!match) return 0
  const hours = Number(match[1]) % 12
  const minutes = Number(match[2])
  return hours * 30 + minutes * 0.5
}
