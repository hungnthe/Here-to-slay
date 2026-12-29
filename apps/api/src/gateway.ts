import { Logger, NotFoundException } from '@nestjs/common'
import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets'
import { roomCode, type ClientEvents, type Reply, type Room, type ServerEvents } from '@station/engine'
import { Server, Socket } from 'socket.io'
import { Rooms } from './rooms.js'

@WebSocketGateway()
export class RoomGateway {
  @WebSocketServer() private server!: Server<ClientEvents, ServerEvents>
  private readonly logger = new Logger(RoomGateway.name)

  constructor(private readonly rooms: Rooms) {}

  @SubscribeMessage('room:join')
  join(@ConnectedSocket() socket: Socket, @MessageBody() input: unknown) {
    return this.handle(input, async code => {
      await socket.join(code)
      try {
        return await this.rooms.get(code)
      } catch (error) {
        await socket.leave(code)
        throw error
      }
    })
  }

  @SubscribeMessage('room:pulse')
  pulse(@ConnectedSocket() socket: Socket, @MessageBody() input: unknown) {
    return this.handle(input, async code => {
      if (!socket.rooms.has(code)) throw new NotFoundException('Hãy vào phòng trước khi gửi xung.')
      const room = await this.rooms.pulse(code)
      this.server.to(code).emit('room:state', room)
      return room
    })
  }

  private async handle(input: unknown, operation: (code: string) => Promise<Room>): Promise<Reply> {
    const parsed = roomCode.safeParse(input)
    if (!parsed.success) return { ok: false, message: 'Mã phòng gồm 8 ký tự hệ thập lục phân.' }
    try {
      return { ok: true, room: await operation(parsed.data) }
    } catch (error) {
      if (error instanceof NotFoundException) return { ok: false, message: error.message }
      this.logger.error(error)
      return { ok: false, message: 'Trạm đang bận. Vui lòng thử lại.' }
    }
  }
}
