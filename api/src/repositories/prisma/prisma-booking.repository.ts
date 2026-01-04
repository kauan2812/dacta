import type { Prisma } from '@/generated/prisma/client'
import type { IBookingRepository } from '../booking.repository'
import { prisma } from '@/lib/prisma'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'

dayjs.extend(utc)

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
    // A data recebida é o início do dia no timezone do usuário (já em UTC)
    // Adicionamos 24h para obter o fim do dia
    const startOfDay = dayjs.utc(date).toDate()
    const endOfDay = dayjs.utc(date).add(24, 'hour').toDate()

    return prisma.booking.findMany({
      where: {
        meetingRoomId,
        startedAt: {
          gte: startOfDay,
          lt: endOfDay,
        },
      },
      orderBy: {
        startedAt: 'asc',
      },
    })
  }
}
