import type { IMeetingRoomRepository, IBookingRepository } from '@/repositories'
import { ResourceNotFoundError } from '../_errors/resource-not-found.error'

interface ListBookingsUseCaseProps {
  meetingRoomId: string
  date: Date
}

export class ListBookingsUseCase {
  constructor(
    private readonly bookingRepository: IBookingRepository,
    private readonly meetingRoomRepository: IMeetingRoomRepository,
  ) {}

  async execute({ meetingRoomId, date }: ListBookingsUseCaseProps) {
    const meetingRoom =
      await this.meetingRoomRepository.findById(meetingRoomId)

    if (!meetingRoom) {
      throw new ResourceNotFoundError()
    }

    const bookings = await this.bookingRepository.findByMeetingRoomAndDate(
      meetingRoomId,
      date,
    )

    return {
      bookings,
      isEmpty: bookings.length === 0,
    }
  }
}

