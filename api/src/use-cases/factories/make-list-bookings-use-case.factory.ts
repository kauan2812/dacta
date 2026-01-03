import { PrismaBookingRepository } from '@/repositories/prisma/prisma-booking.repository'
import { PrismaMeetingRoomRepository } from '@/repositories/prisma/prisma-meeting-room.repository'
import { ListBookingsUseCase } from '../booking/list-bookings.use-case'

export function makeListBookingsUseCase() {
  const bookingRepository = new PrismaBookingRepository()
  const meetingRoomRepository = new PrismaMeetingRoomRepository()

  const listBookingsUseCase = new ListBookingsUseCase(
    bookingRepository,
    meetingRoomRepository,
  )

  return listBookingsUseCase
}

