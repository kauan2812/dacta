import { PrismaMeetingRoomRepository } from '@/repositories/prisma/prisma-meeting-room.repository'
import { CreateMeetingRoomUseCase } from '../meeting-room/create-meeting-room.use-case'

export const MakeCreateMeetingRoomUseCase = () => {
  const meetingRoomRepository = new PrismaMeetingRoomRepository()
  const createMeetingRoomUseCase = new CreateMeetingRoomUseCase(
    meetingRoomRepository,
  )

  return createMeetingRoomUseCase
}
