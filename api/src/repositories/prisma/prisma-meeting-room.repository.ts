import type { meetingRoomCreateInput } from '@/generated/prisma/models'
import type { IMeetingRoomRepository } from '../meeting-room.repository'
import { prisma } from '@/lib/prisma'

export class PrismaMeetingRoomRepository implements IMeetingRoomRepository {
  async create(data: meetingRoomCreateInput) {
    const meetingRoom = await prisma.meetingRoom.create({
      data,
    })

    return meetingRoom
  }

  async findByName(name: string) {
    const meetingRoom = await prisma.meetingRoom.findUnique({
      where: {
        name,
      },
    })

    return meetingRoom
  }

  async findById(id: string) {
    const meetingRoom = await prisma.meetingRoom.findUnique({
      where: {
        id,
      },
    })

    return meetingRoom
  }

  async findAll() {
    return prisma.meetingRoom.findMany()
  }

  async delete(id: string) {
    await prisma.meetingRoom.delete({
      where: {
        id,
      },
    })
  }
}
