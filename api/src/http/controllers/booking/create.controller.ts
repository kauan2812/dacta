import { makeCreateBookingUseCase } from '@/use-cases/factories/make-create-booking-use-case.factory'
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import z from 'zod'

export const createBookingController = (app: FastifyInstance) => {
  app.withTypeProvider<ZodTypeProvider>().post(
    '/bookings',
    {
      schema: {
        summary: 'Create a new booking',
        tags: ['bookings'],
        body: z.object({
          startedAt: z.coerce.date('Started at is required'),
          endedAt: z.coerce.date('Ended at is required'),
          title: z.string().nonempty('Title is required'),
          description: z.string().optional(),
          meetingRoomId: z.uuid('Meeting room ID is required'),
        }),
        response: {
          201: z.object({
            id: z.uuid(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { startedAt, endedAt, title, description, meetingRoomId } =
        request.body

      const createBookingUseCase = makeCreateBookingUseCase()

      const booking = await createBookingUseCase.execute({
        startedAt,
        endedAt,
        title,
        description,
        meetingRoomId,
      })

      return reply.status(201).send({ id: booking.id })
    },
  )
}
