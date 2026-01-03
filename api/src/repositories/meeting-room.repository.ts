import type { Prisma, meetingRoom } from '@/generated/prisma/client'

export interface IMeetingRoomRepository {
  create(data: Prisma.meetingRoomCreateInput): Promise<meetingRoom>
  findByName(name: string): Promise<meetingRoom | null>
  findById(id: string): Promise<meetingRoom | null>
  findAll(): Promise<meetingRoom[]>
  delete(id: string): Promise<void>
}
