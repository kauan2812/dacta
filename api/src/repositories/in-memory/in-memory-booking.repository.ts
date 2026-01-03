import type { Booking, Prisma } from '@/generated/prisma/client'
import type { IBookingRepository } from '../booking.repository'
import { randomUUID } from 'node:crypto'
import dayjs from 'dayjs'

export class InMemoryBookingRepository implements IBookingRepository {
  public items: Booking[] = []

  async create(data: Prisma.BookingUncheckedCreateInput) {
    const booking = {
      id: data.id ?? randomUUID(),
      startedAt: new Date(data.startedAt),
      endedAt: new Date(data.endedAt),
      title: data.title,
      description: data.description ?? null,
      meetingRoomId: data.meetingRoomId ?? null,
    }

    this.items.push(booking)

    return booking
  }

  async findOverlapping({
    startedAt,
    endedAt,
    meetingRoomId,
  }: {
    startedAt: Date
    endedAt: Date
    meetingRoomId: string
  }) {
    return this.items.filter(
      (booking) =>
        booking.meetingRoomId === meetingRoomId &&
        startedAt < booking.endedAt &&
        endedAt > booking.startedAt,
    )
  }

  async findFutureByMeetingRoomId(meetingRoomId: string) {
    return this.items.filter(
      (booking) =>
        booking.meetingRoomId === meetingRoomId &&
        booking.startedAt > new Date(),
    )
  }

  async findByMeetingRoomAndDate(meetingRoomId: string, date: Date) {
    const startOfDay = dayjs(date).startOf('day').toDate()
    const endOfDay = dayjs(date).endOf('day').toDate()

    return this.items
      .filter(
        (booking) =>
          booking.meetingRoomId === meetingRoomId &&
          booking.startedAt >= startOfDay &&
          booking.startedAt <= endOfDay,
      )
      .sort((a, b) => a.startedAt.getTime() - b.startedAt.getTime())
  }
}
