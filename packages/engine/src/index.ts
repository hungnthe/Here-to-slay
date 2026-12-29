import { z } from 'zod'

export const SIGNAL_GOAL = 12
export const roomCode = z.string().trim().toUpperCase().regex(/^[A-F0-9]{8}$/)
export const roomState = z.object({
  code: roomCode,
  charge: z.number().int().min(0).max(SIGNAL_GOAL),
})
export type Room = z.infer<typeof roomState>

export function sendPulse(room: Room): Room {
  if (room.charge >= SIGNAL_GOAL) return room
  return { ...room, charge: room.charge + 1 }
}

export type Reply =
  | { ok: true; room: Room }
  | { ok: false; message: string }

export interface ServerEvents {
  'room:state': (room: Room) => void
}
export interface ClientEvents {
  'room:join': (code: string, reply: (result: Reply) => void) => void
  'room:pulse': (code: string, reply: (result: Reply) => void) => void
}
