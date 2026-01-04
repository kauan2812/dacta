import { describe, it, expect, beforeEach } from 'vitest'
import { CreateBookingUseCase } from './create-booking.use-case'
import { InMemoryBookingRepository } from '@/repositories/in-memory/in-memory-booking.repository'
import { InMemoryMeetingRoomRepository } from '@/repositories/in-memory/in-memory-meeting-room.repository'
import { ResourceNotFoundError } from '../_errors/resource-not-found.error'
import { InvalidDateError } from '../_errors/invalid-date.error'
import dayjs from 'dayjs'

let bookingRepository: InMemoryBookingRepository
let meetingRoomRepository: InMemoryMeetingRoomRepository
let sut: CreateBookingUseCase

describe('CreateBookingUseCase', () => {
  beforeEach(() => {
    bookingRepository = new InMemoryBookingRepository()
    meetingRoomRepository = new InMemoryMeetingRoomRepository()
    sut = new CreateBookingUseCase(bookingRepository, meetingRoomRepository)
  })

  it('deve criar uma reserva com sucesso', async () => {
    const meetingRoom = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    const startedAt = dayjs().add(1, 'hour').toDate()
    const endedAt = dayjs().add(2, 'hour').toDate()

    const booking = await sut.execute({
      title: 'Reunião de equipe',
      description: 'Discussão sobre o projeto',
      startedAt,
      endedAt,
      meetingRoomId: meetingRoom.id,
    })

    expect(booking.id).toBeDefined()
    expect(booking.title).toBe('Reunião de equipe')
    expect(booking.description).toBe('Discussão sobre o projeto')
    expect(booking.meetingRoomId).toBe(meetingRoom.id)
  })

  it('deve lançar erro se a sala de reunião não existir', async () => {
    const startedAt = dayjs().add(1, 'hour').toDate()
    const endedAt = dayjs().add(2, 'hour').toDate()

    await expect(
      sut.execute({
        title: 'Reunião de equipe',
        startedAt,
        endedAt,
        meetingRoomId: 'non-existing-id',
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })

  it('deve lançar erro se a data de início for no passado', async () => {
    const meetingRoom = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    const startedAt = dayjs().subtract(1, 'hour').toDate()
    const endedAt = dayjs().add(2, 'hour').toDate()

    await expect(
      sut.execute({
        title: 'Reunião de equipe',
        startedAt,
        endedAt,
        meetingRoomId: meetingRoom.id,
      }),
    ).rejects.toBeInstanceOf(InvalidDateError)
  })

  it('deve lançar erro se a data de término for no passado', async () => {
    const meetingRoom = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    const startedAt = dayjs().add(1, 'hour').toDate()
    const endedAt = dayjs().subtract(1, 'hour').toDate()

    await expect(
      sut.execute({
        title: 'Reunião de equipe',
        startedAt,
        endedAt,
        meetingRoomId: meetingRoom.id,
      }),
    ).rejects.toBeInstanceOf(InvalidDateError)
  })

  it('deve lançar erro se a data de início for depois da data de término', async () => {
    const meetingRoom = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    const startedAt = dayjs().add(3, 'hour').toDate()
    const endedAt = dayjs().add(2, 'hour').toDate()

    await expect(
      sut.execute({
        title: 'Reunião de equipe',
        startedAt,
        endedAt,
        meetingRoomId: meetingRoom.id,
      }),
    ).rejects.toBeInstanceOf(InvalidDateError)
  })

  it('deve lançar erro se houver sobreposição de horário com outra reserva', async () => {
    const meetingRoom = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    const startedAt = dayjs().add(1, 'hour').toDate()
    const endedAt = dayjs().add(2, 'hour').toDate()

    await sut.execute({
      title: 'Primeira reunião',
      startedAt,
      endedAt,
      meetingRoomId: meetingRoom.id,
    })

    const overlappingStartedAt = dayjs().add(1, 'hour').add(30, 'minutes').toDate()
    const overlappingEndedAt = dayjs().add(2, 'hour').add(30, 'minutes').toDate()

    await expect(
      sut.execute({
        title: 'Segunda reunião',
        startedAt: overlappingStartedAt,
        endedAt: overlappingEndedAt,
        meetingRoomId: meetingRoom.id,
      }),
    ).rejects.toBeInstanceOf(InvalidDateError)
  })

  it('deve lançar erro se a reserva tiver menos de 1 minuto', async () => {
    const meetingRoom = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    const startedAt = dayjs().add(1, 'hour').toDate()
    const endedAt = dayjs().add(1, 'hour').add(30, 'seconds').toDate()

    await expect(
      sut.execute({
        title: 'Reunião curta',
        startedAt,
        endedAt,
        meetingRoomId: meetingRoom.id,
      }),
    ).rejects.toBeInstanceOf(InvalidDateError)
  })

  it('deve permitir reservas consecutivas (sem sobreposição)', async () => {
    const meetingRoom = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    const firstStartedAt = dayjs().add(1, 'hour').toDate()
    const firstEndedAt = dayjs().add(2, 'hour').toDate()

    await sut.execute({
      title: 'Primeira reunião',
      startedAt: firstStartedAt,
      endedAt: firstEndedAt,
      meetingRoomId: meetingRoom.id,
    })

    const secondStartedAt = dayjs().add(2, 'hour').toDate()
    const secondEndedAt = dayjs().add(3, 'hour').toDate()

    const secondBooking = await sut.execute({
      title: 'Segunda reunião',
      startedAt: secondStartedAt,
      endedAt: secondEndedAt,
      meetingRoomId: meetingRoom.id,
    })

    expect(secondBooking.id).toBeDefined()
    expect(bookingRepository.items).toHaveLength(2)
  })
})

