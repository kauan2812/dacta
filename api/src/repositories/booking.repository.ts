import type { Prisma, Booking } from '@/generated/prisma/client'

export interface IBookingRepository {
  create(data: Prisma.BookingUncheckedCreateInput): Promise<Booking>
  findOverlapping(params: {
    startedAt: Date
    endedAt: Date
    meetingRoomId: string
  }): Promise<Booking[]>
  findFutureByMeetingRoomId(meetingRoomId: string): Promise<Booking[]>
  findByMeetingRoomAndDate(
    meetingRoomId: string,
    date: Date,
  ): Promise<Booking[]>
}
