import type { IBookingRepository, IMeetingRoomRepository } from '@/repositories/'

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
      throw new Error('Meeting room not found')
    }

    const futureBookings =
      await this.bookingRepository.findFutureByMeetingRoomId(meetingRoomId)

    if (futureBookings.length > 0) {
      throw new Error('Cannot delete meeting room with future bookings')
    }

    await this.meetingRoomRepository.delete(meetingRoomId)
  }
}

