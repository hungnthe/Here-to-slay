import { describe, expect, it } from 'vitest'
import { roomCode, roomState, sendPulse, SIGNAL_GOAL } from '../src/index'

describe('signal station', () => {
  it('adds one pulse without mutating the previous state', () => {
    const room = { code: 'AACCEE00', charge: 0 }
    expect(sendPulse(room)).toEqual({ ...room, charge: 1 })
    expect(room.charge).toBe(0)
  })

  it('stops when the station is online', () => {
    const last = sendPulse({ code: 'AACCEE00', charge: SIGNAL_GOAL - 1 })
    expect(last.charge).toBe(SIGNAL_GOAL)
    expect(sendPulse(last)).toBe(last)
  })

  it('normalizes codes and rejects invalid inputs', () => {
    expect(roomCode.parse(' aabbccdd ')).toBe('AABBCCDD')
    expect(roomCode.safeParse('abc').success).toBe(false)
    expect(roomState.safeParse({ code: 'AACCEE00', charge: -1 }).success).toBe(false)
  })
})
