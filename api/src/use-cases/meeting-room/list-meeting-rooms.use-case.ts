import type { IMeetingRoomRepository } from '@/repositories/'

export class ListMeetingRoomsUseCase {
  constructor(private readonly meetingRoomRepository: IMeetingRoomRepository) {}

  async execute() {
    const meetingRooms = await this.meetingRoomRepository.findAll()

    return meetingRooms
  }
}

