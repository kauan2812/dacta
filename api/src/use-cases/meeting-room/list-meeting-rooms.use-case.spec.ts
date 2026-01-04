import { describe, it, expect, beforeEach } from 'vitest'
import { ListMeetingRoomsUseCase } from './list-meeting-rooms.use-case'
import { InMemoryMeetingRoomRepository } from '@/repositories/in-memory/in-memory-meeting-room.repository'

let meetingRoomRepository: InMemoryMeetingRoomRepository
let sut: ListMeetingRoomsUseCase

describe('ListMeetingRoomsUseCase', () => {
  beforeEach(() => {
    meetingRoomRepository = new InMemoryMeetingRoomRepository()
    sut = new ListMeetingRoomsUseCase(meetingRoomRepository)
  })

  it('deve listar todas as salas de reunião', async () => {
    await meetingRoomRepository.create({
      name: 'Sala 1',
      capacity: 10,
    })

    await meetingRoomRepository.create({
      name: 'Sala 2',
      capacity: 20,
    })

    await meetingRoomRepository.create({
      name: 'Sala 3',
      capacity: 30,
    })

    const result = await sut.execute()

    expect(result).toHaveLength(3)
  })

  it('deve retornar lista vazia quando não houver salas', async () => {
    const result = await sut.execute()

    expect(result).toHaveLength(0)
    expect(result).toEqual([])
  })

  it('deve retornar salas com suas propriedades corretas', async () => {
    await meetingRoomRepository.create({
      name: 'Sala de Conferência',
      capacity: 50,
    })

    const result = await sut.execute()

    expect(result[0].name).toBe('Sala de Conferência')
    expect(result[0].capacity).toBe(50)
    expect(result[0].id).toBeDefined()
  })

  it('deve listar uma única sala quando houver apenas uma', async () => {
    await meetingRoomRepository.create({
      name: 'Sala Única',
      capacity: 5,
    })

    const result = await sut.execute()

    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Sala Única')
  })
})

