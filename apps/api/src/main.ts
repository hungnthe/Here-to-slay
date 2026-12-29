import 'reflect-metadata'
import { Module } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { Database } from './database.js'
import { RoomGateway } from './gateway.js'
import { ApiController, Rooms } from './rooms.js'

@Module({ controllers: [ApiController], providers: [Database, Rooms, RoomGateway] })
class AppModule {}

const app = await NestFactory.create(AppModule)
app.enableShutdownHooks()
await app.listen(Number(process.env.PORT ?? 3000), '0.0.0.0')
