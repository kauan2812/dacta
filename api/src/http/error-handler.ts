import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify'
import { ZodError } from 'zod'
import { ResourceNotFoundError } from '@/use-cases/_errors/resource-not-found.error'
import { InvalidDateError } from '@/use-cases/_errors/invalid-date.error'
import { ResourceAlreadyExistsError } from '@/use-cases/_errors/resource-already-exists.error'
import { ResourceHasActiveBookingsError } from '@/use-cases/_errors/resource-has-active-bookings.error'

export function errorHandler(
  error: FastifyError,
  request: FastifyRequest,
  reply: FastifyReply,
) {
  if (error.validation) {
    return reply.status(400).send({
      message: 'Erro de validação',
      errors: error.validation,
    })
  }

  if (error instanceof ResourceNotFoundError) {
    return reply.status(404).send({ message: error.message })
  }

  if (error instanceof InvalidDateError) {
    return reply.status(400).send({ message: error.message })
  }

  if (error instanceof ResourceAlreadyExistsError) {
    return reply.status(409).send({ message: error.message })
  }

  if (error instanceof ResourceHasActiveBookingsError) {
    return reply.status(409).send({ message: error.message })
  }

  // Erro desconhecido - log e retorna 500
  console.error(error)
  return reply.status(500).send({ message: 'Erro interno do servidor' })
}
