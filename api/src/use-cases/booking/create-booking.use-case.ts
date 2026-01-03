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
      throw new InvalidDateError('Started at must be in the future')
    }

    if (dayjs(endedAt).isBefore(dayjs())) {
      throw new InvalidDateError('Ended at must be in the future')
    }

    if (dayjs(startedAt).isAfter(dayjs(endedAt))) {
      throw new InvalidDateError('Started at must be before ended at')
    }

    const overlappingBooking = await this.bookingRepository.findOverlapping({
      startedAt,
      endedAt,
      meetingRoomId,
    })

    if (overlappingBooking.length > 0) {
      throw new InvalidDateError('There is a overlapping booking')
    }

    if (dayjs(endedAt).diff(dayjs(startedAt), 'minutes') < 1) {
      throw new InvalidDateError('Booking must be at least 1 minute long')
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
