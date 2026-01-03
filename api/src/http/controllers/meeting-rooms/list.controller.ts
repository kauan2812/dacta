import { makeListMeetingRoomsUseCase } from '@/use-cases/factories/make-list-meeting-rooms-use-case.factory'
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import z from 'zod'

export const listMeetingRoomsController = (app: FastifyInstance) => {
  app.withTypeProvider<ZodTypeProvider>().get(
    '/meeting-rooms',
    {
      schema: {
        summary: 'List all meeting rooms',
        tags: ['meeting-rooms'],
        response: {
          200: z.object({
            meetingRooms: z.array(
              z.object({
                id: z.string().uuid(),
                name: z.string(),
                capacity: z.number(),
              }),
            ),
          }),
        },
      },
    },
    async (request, reply) => {
      const listMeetingRoomsUseCase = makeListMeetingRoomsUseCase()

      const meetingRooms = await listMeetingRoomsUseCase.execute()

      return reply.status(200).send({ meetingRooms })
    },
  )
}

