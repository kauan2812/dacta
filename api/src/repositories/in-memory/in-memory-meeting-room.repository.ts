import type { meetingRoom } from '@/generated/prisma/client'
import type { IMeetingRoomRepository } from '../meeting-room.repository'
import type { meetingRoomCreateInput } from '@/generated/prisma/models'
import { randomUUID } from 'node:crypto'

export class InMemoryMeetingRoomRepository implements IMeetingRoomRepository {
  public items: meetingRoom[] = []

  async create(data: meetingRoomCreateInput) {
    const meetingRoom = {
      id: data.id ?? randomUUID(),
      name: data.name,
      capacity: data.capacity,
    }

    this.items.push(meetingRoom)

    return meetingRoom
  }

  async findByName(name: string) {
    const meetingRoom = this.items.find((item) => item.name === name)

    return meetingRoom ?? null
  }

  async findById(id: string) {
    const meetingRoom = this.items.find((item) => item.id === id)

    return meetingRoom ?? null
  }

  async findAll() {
    return this.items
  }

  async delete(id: string) {
    this.items = this.items.filter((item) => item.id !== id)
  }
}
