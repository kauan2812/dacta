import { makeListBookingsUseCase } from '@/use-cases/factories/make-list-bookings-use-case.factory'
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import z from 'zod'

export const listBookingsController = (app: FastifyInstance) => {
  app.withTypeProvider<ZodTypeProvider>().get(
    '/meeting-rooms/:meetingRoomId/bookings',
    {
      schema: {
        summary: 'List bookings for a meeting room filtered by date',
        tags: ['bookings'],
        params: z.object({
          meetingRoomId: z.string().uuid('Meeting room ID must be a valid UUID'),
        }),
        querystring: z.object({
          date: z.coerce.date(),
        }),
        response: {
          200: z.object({
            bookings: z.array(
              z.object({
                id: z.string().uuid(),
                title: z.string(),
                description: z.string().nullable(),
                startedAt: z.coerce.date(),
                endedAt: z.coerce.date(),
                meetingRoomId: z.string().uuid().nullable(),
              }),
            ),
            isEmpty: z.boolean(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { meetingRoomId } = request.params
      const { date } = request.query

      const listBookingsUseCase = makeListBookingsUseCase()

      const result = await listBookingsUseCase.execute({
        meetingRoomId,
        date,
      })

      return reply.status(200).send(result)
    },
  )
}

