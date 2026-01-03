import type { IMeetingRoomRepository } from '@/repositories/'
import { ResourceAlreadyExistsError } from '../_errors/resource-already-exists.error'

interface CreateMeetingRoomUseCaseProps {
  name: string
  capacity: number
}

export class CreateMeetingRoomUseCase {
  constructor(private readonly meetingRoomRepository: IMeetingRoomRepository) {}

  async execute({ name, capacity }: CreateMeetingRoomUseCaseProps) {
    const meetingRoomAlreadyExists =
      await this.meetingRoomRepository.findByName(name)

    if (meetingRoomAlreadyExists) {
      throw new ResourceAlreadyExistsError()
    }

    const meetingRoom = await this.meetingRoomRepository.create({
      name,
      capacity,
    })

    return meetingRoom
  }
}
