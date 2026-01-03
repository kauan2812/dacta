import { PrismaMeetingRoomRepository } from '@/repositories/prisma/prisma-meeting-room.repository'
import { ListMeetingRoomsUseCase } from '../meeting-room/list-meeting-rooms.use-case'

export function makeListMeetingRoomsUseCase() {
  const meetingRoomRepository = new PrismaMeetingRoomRepository()
  const listMeetingRoomsUseCase = new ListMeetingRoomsUseCase(
    meetingRoomRepository,
  )

  return listMeetingRoomsUseCase
}

