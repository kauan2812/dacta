import { PrismaBookingRepository } from '@/repositories/prisma/prisma-booking.repository'
import { PrismaMeetingRoomRepository } from '@/repositories/prisma/prisma-meeting-room.repository'
import { DeleteMeetingRoomUseCase } from '../meeting-room/delete-meeting-room.use-case'

export const MakeDeleteMeetingRoomUseCase = () => {
  const meetingRoomRepository = new PrismaMeetingRoomRepository()
  const bookingRepository = new PrismaBookingRepository()
  const deleteMeetingRoomUseCase = new DeleteMeetingRoomUseCase(
    meetingRoomRepository,
    bookingRepository,
  )

  return deleteMeetingRoomUseCase
}

