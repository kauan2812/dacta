import { MakeDeleteMeetingRoomUseCase } from '@/use-cases/factories/make-delete-meeting-room-use-case.factory'
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import z from 'zod'

export const deleteMeetingRoomController = (app: FastifyInstance) => {
  app.withTypeProvider<ZodTypeProvider>().delete(
    '/meeting-rooms/:id',
    {
      schema: {
        summary: 'Delete a meeting room',
        tags: ['meeting-rooms'],
        params: z.object({
          id: z.uuid(),
        }),
        response: {
          204: z.null(),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params

      const deleteMeetingRoomUseCase = MakeDeleteMeetingRoomUseCase()

      await deleteMeetingRoomUseCase.execute({ meetingRoomId: id })
      return reply.status(204).send()
    },
  )
}

