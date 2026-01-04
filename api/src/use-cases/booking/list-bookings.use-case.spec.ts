import { describe, it, expect, beforeEach } from 'vitest'
import { ListBookingsUseCase } from './list-bookings.use-case'
import { InMemoryBookingRepository } from '@/repositories/in-memory/in-memory-booking.repository'
import { InMemoryMeetingRoomRepository } from '@/repositories/in-memory/in-memory-meeting-room.repository'
import { ResourceNotFoundError } from '../_errors/resource-not-found.error'
import dayjs from 'dayjs'

let bookingRepository: InMemoryBookingRepository
let meetingRoomRepository: InMemoryMeetingRoomRepository
let sut: ListBookingsUseCase

describe('ListBookingsUseCase', () => {
  beforeEach(() => {
    bookingRepository = new InMemoryBookingRepository()
    meetingRoomRepository = new InMemoryMeetingRoomRepository()
    sut = new ListBookingsUseCase(bookingRepository, meetingRoomRepository)
  })

  it('deve listar as reservas de uma sala para uma data específica', async () => {
    const meetingRoom = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    const today = dayjs().startOf('day')

    await bookingRepository.create({
      title: 'Reunião 1',
      startedAt: today.add(9, 'hour').toDate(),
      endedAt: today.add(10, 'hour').toDate(),
      meetingRoomId: meetingRoom.id,
    })

    await bookingRepository.create({
      title: 'Reunião 2',
      startedAt: today.add(14, 'hour').toDate(),
      endedAt: today.add(15, 'hour').toDate(),
      meetingRoomId: meetingRoom.id,
    })

    const result = await sut.execute({
      meetingRoomId: meetingRoom.id,
      date: today.toDate(),
    })

    expect(result.bookings).toHaveLength(2)
    expect(result.isEmpty).toBe(false)
  })

  it('deve retornar lista vazia quando não houver reservas para a data', async () => {
    const meetingRoom = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    const result = await sut.execute({
      meetingRoomId: meetingRoom.id,
      date: new Date(),
    })

    expect(result.bookings).toHaveLength(0)
    expect(result.isEmpty).toBe(true)
  })

  it('deve lançar erro se a sala de reunião não existir', async () => {
    await expect(
      sut.execute({
        meetingRoomId: 'non-existing-id',
        date: new Date(),
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })

  it('deve retornar apenas reservas da data especificada', async () => {
    const meetingRoom = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    const today = dayjs().startOf('day')
    const tomorrow = today.add(1, 'day')

    await bookingRepository.create({
      title: 'Reunião de hoje',
      startedAt: today.add(9, 'hour').toDate(),
      endedAt: today.add(10, 'hour').toDate(),
      meetingRoomId: meetingRoom.id,
    })

    await bookingRepository.create({
      title: 'Reunião de amanhã',
      startedAt: tomorrow.add(9, 'hour').toDate(),
      endedAt: tomorrow.add(10, 'hour').toDate(),
      meetingRoomId: meetingRoom.id,
    })

    const resultToday = await sut.execute({
      meetingRoomId: meetingRoom.id,
      date: today.toDate(),
    })

    const resultTomorrow = await sut.execute({
      meetingRoomId: meetingRoom.id,
      date: tomorrow.toDate(),
    })

    expect(resultToday.bookings).toHaveLength(1)
    expect(resultToday.bookings[0].title).toBe('Reunião de hoje')

    expect(resultTomorrow.bookings).toHaveLength(1)
    expect(resultTomorrow.bookings[0].title).toBe('Reunião de amanhã')
  })

  it('deve retornar reservas ordenadas por horário de início', async () => {
    const meetingRoom = await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    const today = dayjs().startOf('day')

    await bookingRepository.create({
      title: 'Reunião às 14h',
      startedAt: today.add(14, 'hour').toDate(),
      endedAt: today.add(15, 'hour').toDate(),
      meetingRoomId: meetingRoom.id,
    })

    await bookingRepository.create({
      title: 'Reunião às 9h',
      startedAt: today.add(9, 'hour').toDate(),
      endedAt: today.add(10, 'hour').toDate(),
      meetingRoomId: meetingRoom.id,
    })

    await bookingRepository.create({
      title: 'Reunião às 11h',
      startedAt: today.add(11, 'hour').toDate(),
      endedAt: today.add(12, 'hour').toDate(),
      meetingRoomId: meetingRoom.id,
    })

    const result = await sut.execute({
      meetingRoomId: meetingRoom.id,
      date: today.toDate(),
    })

    expect(result.bookings[0].title).toBe('Reunião às 9h')
    expect(result.bookings[1].title).toBe('Reunião às 11h')
    expect(result.bookings[2].title).toBe('Reunião às 14h')
  })
})

