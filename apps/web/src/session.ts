import { create } from 'zustand'
import { io, type Socket } from 'socket.io-client'
import { roomState, type ClientEvents, type Room, type ServerEvents } from '@station/engine'

interface Session {
  room: Room | null
  online: boolean
  busy: boolean
  error: string
}

export const useSession = create<Session>(() => ({ room: null, online: false, busy: false, error: '' }))
const socket: Socket<ServerEvents, ClientEvents> = io({ autoConnect: false })

function accept(room: Room) {
  const parsed = roomState.safeParse(room)
  if (!parsed.success) return
  const current = useSession.getState().room
  if (current?.code === room.code && current.charge > room.charge) return
  useSession.setState({ room: parsed.data })
}

export function connectRoom(code: string) {
  let active = true
  function join() {
    useSession.setState({ online: false, busy: false, error: '' })
    socket.timeout(7000).emit('room:join', code, (error, reply) => {
      if (!active || !socket.connected) return
      if (error) {
        useSession.setState({ error: 'Trạm phản hồi chậm. Hãy kết nối lại.' })
        return
      }
      if (!reply.ok) {
        useSession.setState({ error: reply.message })
        return
      }
      accept(reply.room)
      useSession.setState({ online: true })
    })
  }
  function offline() {
    useSession.setState({ online: false, busy: false, error: 'Mất kết nối. Đang kết nối lại…' })
  }

  socket.on('connect', join).on('disconnect', offline).on('connect_error', offline).on('room:state', accept)
  socket.connect()
  return () => {
    active = false
    socket.off('connect', join).off('disconnect', offline).off('connect_error', offline).off('room:state', accept)
    socket.disconnect()
    useSession.setState({ room: null, online: false, busy: false, error: '' })
  }
}

export function pulse(code: string) {
  const { online, busy } = useSession.getState()
  if (!socket.connected || !online || busy) return
  useSession.setState({ busy: true, error: '' })
  socket.timeout(7000).emit('room:pulse', code, (error, reply) => {
    useSession.setState({ busy: false })
    if (error) {
      useSession.setState({ error: 'Chưa nhận được xác nhận. Hãy kết nối lại để xem năng lượng.' })
      return
    }
    if (!reply.ok) {
      useSession.setState({ error: reply.message })
      return
    }
    accept(reply.room)
  })
}
