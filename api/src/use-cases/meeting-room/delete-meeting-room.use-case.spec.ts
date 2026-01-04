import { describe, it, expect, beforeEach } from 'vitest'
import { DeleteMeetingRoomUseCase } from './delete-meeting-room.use-case'
import { InMemoryMeetingRoomRepository } from '@/repositories/in-memory/in-memory-meeting-room.repository'
import { InMemoryBookingRepository } from '@/repositories/in-memory/in-memory-booking.repository'
import { ResourceNotFoundError } from '../_errors/resource-not-found.error'
import { ResourceHasActiveBookingsError } from '../_errors/resource-has-active-bookings.error'
import dayjs from 'dayjs'

let meetingRoomRepository: InMemoryMeetingRoomRepository
let bookingRepository: InMemoryBookingRepository
let sut: DeleteMeetingRoomUseCase

describe('DeleteMeetingRoomUseCase', () => {
  beforeEach(() => {
    meetingRoomRepository = new InMemoryMeetingRoomRepository()
    bookingRepository = new InMemoryBookingRepository()
    sut = new DeleteMeetingRoomUseCase(meetingRoomRepository, bookingRepository)
  })

  it('deve deletar uma sala de reunião com sucesso', async () => {
    const meetingRoom = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    await sut.execute({ meetingRoomId: meetingRoom.id })

    const deletedRoom = await meetingRoomRepository.findById(meetingRoom.id)
    expect(deletedRoom).toBeNull()
  })

  it('deve lançar erro se a sala de reunião não existir', async () => {
    await expect(
      sut.execute({ meetingRoomId: 'non-existing-id' }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })

  it('deve lançar erro se a sala tiver reservas futuras', async () => {
    const meetingRoom = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    await bookingRepository.create({
      title: 'Reunião futura',
      startedAt: dayjs().add(1, 'day').toDate(),
      endedAt: dayjs().add(1, 'day').add(1, 'hour').toDate(),
      meetingRoomId: meetingRoom.id,
    })

    await expect(
      sut.execute({ meetingRoomId: meetingRoom.id }),
    ).rejects.toBeInstanceOf(ResourceHasActiveBookingsError)
  })

  it('deve permitir deletar sala com reservas passadas', async () => {
    const meetingRoom = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    await bookingRepository.create({
      title: 'Reunião passada',
      startedAt: dayjs().subtract(2, 'day').toDate(),
      endedAt: dayjs().subtract(2, 'day').add(1, 'hour').toDate(),
      meetingRoomId: meetingRoom.id,
    })

    await sut.execute({ meetingRoomId: meetingRoom.id })

    const deletedRoom = await meetingRoomRepository.findById(meetingRoom.id)
    expect(deletedRoom).toBeNull()
  })

  it('deve deletar apenas a sala especificada', async () => {
    const sala1 = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    const sala2 = await meetingRoomRepository.create({
      name: 'Sala 2',
      capacity: 15,
    })

    await sut.execute({ meetingRoomId: sala1.id })

    expect(await meetingRoomRepository.findById(sala1.id)).toBeNull()
    expect(await meetingRoomRepository.findById(sala2.id)).not.toBeNull()
  })
})

