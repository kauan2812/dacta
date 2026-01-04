import { describe, it, expect, beforeEach } from 'vitest'
import { CreateMeetingRoomUseCase } from './create-meeting-room.use-case'
import { InMemoryMeetingRoomRepository } from '@/repositories/in-memory/in-memory-meeting-room.repository'
import { ResourceAlreadyExistsError } from '../_errors/resource-already-exists.error'

let meetingRoomRepository: InMemoryMeetingRoomRepository
let sut: CreateMeetingRoomUseCase

describe('CreateMeetingRoomUseCase', () => {
  beforeEach(() => {
    meetingRoomRepository = new InMemoryMeetingRoomRepository()
    sut = new CreateMeetingRoomUseCase(meetingRoomRepository)
  })

  it('deve criar uma sala de reunião com sucesso', async () => {
    const meetingRoom = await sut.execute({
      name: 'Sala de Conferência A',
      capacity: 20,
    })

    expect(meetingRoom.id).toBeDefined()
    expect(meetingRoom.name).toBe('Sala de Conferência A')
    expect(meetingRoom.capacity).toBe(20)
  })

  it('deve lançar erro se já existir uma sala com o mesmo nome', async () => {
    await sut.execute({
      name: 'Sala Única',
      capacity: 10,
    })

    await expect(
      sut.execute({
        name: 'Sala Única',
        capacity: 15,
      }),
    ).rejects.toBeInstanceOf(ResourceAlreadyExistsError)
  })

  it('deve permitir criar salas com nomes diferentes', async () => {
    const sala1 = await sut.execute({
      name: 'Sala A',
      capacity: 10,
    })

    const sala2 = await sut.execute({
      name: 'Sala B',
      capacity: 15,
    })

    expect(sala1.id).not.toBe(sala2.id)
    expect(meetingRoomRepository.items).toHaveLength(2)
  })

  it('deve criar sala com capacidade mínima', async () => {
    const meetingRoom = await sut.execute({
      name: 'Sala Pequena',
      capacity: 1,
    })

    expect(meetingRoom.capacity).toBe(1)
  })

  it('deve criar sala com capacidade grande', async () => {
    const meetingRoom = await sut.execute({
      name: 'Auditório',
      capacity: 500,
    })

    expect(meetingRoom.capacity).toBe(500)
  })
})

