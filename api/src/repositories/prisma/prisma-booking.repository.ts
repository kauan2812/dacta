import type { Prisma } from '@/generated/prisma/client'
import type { IBookingRepository } from '../booking.repository'
import { prisma } from '@/lib/prisma'
import dayjs from 'dayjs'

export class PrismaBookingRepository implements IBookingRepository {
  async create(data: Prisma.BookingUncheckedCreateInput) {
    const booking = await prisma.booking.create({
      data,
    })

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
    return prisma.booking.findMany({
      where: {
        meetingRoomId,
        startedAt: { lt: endedAt },
        endedAt: { gt: startedAt },
      },
    })
  }

  async findFutureByMeetingRoomId(meetingRoomId: string) {
    return prisma.booking.findMany({
      where: {
        meetingRoomId,
        startedAt: { gt: new Date() },
      },
    })
  }

  async findByMeetingRoomAndDate(meetingRoomId: string, date: Date) {
    const startOfDay = dayjs(date).startOf('day').toDate()
    const endOfDay = dayjs(date).endOf('day').toDate()

    return prisma.booking.findMany({
      where: {
        meetingRoomId,
        startedAt: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
      orderBy: {
        startedAt: 'asc',
      },
    })
  }
}
