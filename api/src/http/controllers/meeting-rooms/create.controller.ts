import { PrismaMeetingRoomRepository } from "@/repositories/prisma/prisma-meeting-room.repository";
import { CreateMeetingRoomUseCase } from "@/use-cases/meeting-room/create-meeting-room.use-case";
import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import z from "zod";

export const createMeetingRoomController = (app: FastifyInstance) => {
  app.withTypeProvider<ZodTypeProvider>().post('/meeting-rooms', {
    schema: {
      summary: 'Create a new meeting room',
      tags: ['meeting-rooms'],
      body: z.object({
        name: z.string().nonempty('Name is required'),
        capacity: z.number().int().positive().min(1, 'Capacity must be greater than 0'),
      }),
      response: {
        201: z.object({
          id: z.uuid(),
        })
      }
    }
  }, async (request, reply) => {
    const { name, capacity } = request.body

    // TODO: Criar factory para criar o use case
    const createMeetingRoomUseCase = new CreateMeetingRoomUseCase(new PrismaMeetingRoomRepository())

    const meetingRoom = await createMeetingRoomUseCase.execute({ name, capacity })

    return reply.status(201).send({ id: meetingRoom.id })
  })
}
