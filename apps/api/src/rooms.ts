import { randomBytes } from 'node:crypto'
import { Controller, Get, Injectable, NotFoundException, Post } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { sendPulse, type Room } from '@station/engine'
import { Database } from './database.js'

@Injectable()
export class Rooms {
  constructor(private readonly db: Database) {}

  async create(): Promise<Room> {
    for (;;) {
      try {
        return await this.db.room.create({ data: { code: randomBytes(4).toString('hex').toUpperCase() } })
      } catch (error) {
        if (!(error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002')) throw error
      }
    }
  }

  async get(code: string): Promise<Room> {
    const room = await this.db.room.findUnique({ where: { code } })
    if (!room) throw new NotFoundException('Không tìm thấy phòng với mã này.')
    return room
  }

  async pulse(code: string): Promise<Room> {
    // Another player can advance the room between the read and the update.
    for (;;) {
      const current = await this.get(code)
      const next = sendPulse(current)
      if (next === current) return current
      const result = await this.db.room.updateMany({
        where: { code, charge: current.charge },
        data: { charge: next.charge },
      })
      if (result.count === 1) return next
    }
  }
}

@Controller('api')
export class ApiController {
  constructor(private readonly rooms: Rooms, private readonly db: Database) {}

  @Post('rooms')
  create() { return this.rooms.create() }

  @Get('health')
  async health() {
    await this.db.$queryRaw`SELECT 1`
    return { status: 'ok' }
  }
}
