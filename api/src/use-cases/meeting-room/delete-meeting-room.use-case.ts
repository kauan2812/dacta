import type {
  IBookingRepository,
  IMeetingRoomRepository,
} from '@/repositories/'
import { ResourceNotFoundError } from '../_errors/resource-not-found.error'
import { ResourceHasActiveBookingsError } from '../_errors/resource-has-active-bookings.error'

interface DeleteMeetingRoomUseCaseProps {
  meetingRoomId: string
}

export class DeleteMeetingRoomUseCase {
  constructor(
    private readonly meetingRoomRepository: IMeetingRoomRepository,
    private readonly bookingRepository: IBookingRepository,
  ) {}

  async execute({ meetingRoomId }: DeleteMeetingRoomUseCaseProps) {
    const meetingRoom = await this.meetingRoomRepository.findById(meetingRoomId)

    if (!meetingRoom) {
      throw new ResourceNotFoundError()
    }

    const futureBookings =
      await this.bookingRepository.findFutureByMeetingRoomId(meetingRoomId)

    if (futureBookings.length > 0) {
      throw new ResourceHasActiveBookingsError()
    }

    await this.meetingRoomRepository.delete(meetingRoomId)
  }
}
