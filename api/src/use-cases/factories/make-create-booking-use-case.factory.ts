import { PrismaBookingRepository } from '@/repositories/prisma/prisma-booking.repository'
import { PrismaMeetingRoomRepository } from '@/repositories/prisma/prisma-meeting-room.repository'
import { CreateBookingUseCase } from '../booking/create-booking.use-case'

export function makeCreateBookingUseCase() {
  const bookingRepository = new PrismaBookingRepository()
  const meetingRoomRepository = new PrismaMeetingRoomRepository()

  const createBookingUseCase = new CreateBookingUseCase(
    bookingRepository,
    meetingRoomRepository,
  )

  return createBookingUseCase
}
