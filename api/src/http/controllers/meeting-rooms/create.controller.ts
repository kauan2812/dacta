import { MakeCreateMeetingRoomUseCase } from '@/use-cases/factories/make-create-meeting-room-use-case.factory'
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import z from 'zod'

export const createMeetingRoomController = (app: FastifyInstance) => {
  app.withTypeProvider<ZodTypeProvider>().post(
    '/meeting-rooms',
    {
      schema: {
        summary: 'Create a new meeting room',
        tags: ['meeting-rooms'],
        body: z.object({
          name: z.string().nonempty('Name is required'),
          capacity: z
            .number()
            .int()
            .positive()
            .min(1, 'Capacity must be greater than 0'),
        }),
        response: {
          201: z.object({
            id: z.uuid(),
            name: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { name, capacity } = request.body

      const createMeetingRoomUseCase = MakeCreateMeetingRoomUseCase()

      const meetingRoom = await createMeetingRoomUseCase.execute({
        name,
        capacity,
      })

      return reply
        .status(201)
        .send({ id: meetingRoom.id, name: meetingRoom.name })
    },
  )
}
