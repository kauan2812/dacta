import type { Booking, Prisma } from '@/generated/prisma/client'
import type { IBookingRepository } from '../booking.repository'
import { randomUUID } from 'node:crypto'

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
}
