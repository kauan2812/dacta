import type { IMeetingRoomRepository, IBookingRepository } from '@/repositories'
import dayjs from 'dayjs'
import { ResourceNotFoundError } from '../_errors/resource-not-found.error'
import { InvalidDateError } from '../_errors/invalid-date.error'

interface CreateBookingUseCaseProps {
  startedAt: Date
  endedAt: Date
  title: string
  description?: string
  meetingRoomId: string
}

export class CreateBookingUseCase {
  constructor(
    private readonly bookingRepository: IBookingRepository,
    private readonly meetingRoomRepository: IMeetingRoomRepository,
  ) {}

  async execute({
    startedAt,
    endedAt,
    title,
    description,
    meetingRoomId,
  }: CreateBookingUseCaseProps) {
    const meetingRoomFromIdExists =
      await this.meetingRoomRepository.findById(meetingRoomId)

    if (!meetingRoomFromIdExists) {
      throw new ResourceNotFoundError()
    }

    if (dayjs(startedAt).isBefore(dayjs())) {
      throw new InvalidDateError('A data de início deve ser no futuro')
    }

    if (dayjs(endedAt).isBefore(dayjs())) {
      throw new InvalidDateError('A data de término deve ser no futuro')
    }

    if (dayjs(startedAt).isAfter(dayjs(endedAt))) {
      throw new InvalidDateError('A data de início deve ser antes da data de término')
    }

    const overlappingBooking = await this.bookingRepository.findOverlapping({
      startedAt,
      endedAt,
      meetingRoomId,
    })

    if (overlappingBooking.length > 0) {
      throw new InvalidDateError('Já existe um agendamento neste horário')
    }

    if (dayjs(endedAt).diff(dayjs(startedAt), 'minutes') < 1) {
      throw new InvalidDateError('O agendamento deve ter pelo menos 1 minuto de duração')
    }

    const booking = await this.bookingRepository.create({
      startedAt,
      endedAt,
      title,
      description,
      meetingRoomId,
    })

    return booking
  }
}
