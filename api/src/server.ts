import { fastify } from 'fastify'
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod'
import { errorHandler } from './http/error-handler'
import cors from '@fastify/cors'
import fastifySwagger from '@fastify/swagger'
import fastifySwaggerUI from '@fastify/swagger-ui'
import { createMeetingRoomController } from './http/controllers/meeting-rooms/create.controller'
import { deleteMeetingRoomController } from './http/controllers/meeting-rooms/delete.controller'
import { listMeetingRoomsController } from './http/controllers/meeting-rooms/list.controller'
import { env } from './lib/env'
import { createBookingController } from './http/controllers/booking/create.controller'
import { listBookingsController } from './http/controllers/booking/list.controller'

const app = fastify()

app.setErrorHandler(errorHandler)

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(cors, {
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
})

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Dacta API',
      description: 'Meeting Room Scheduling System',
      version: '1.0.0',
    },
    servers: [],
  },
  transform: jsonSchemaTransform,
})

app.register(fastifySwaggerUI, {
  routePrefix: '/docs',
})

app.register(createMeetingRoomController)
app.register(deleteMeetingRoomController)
app.register(listMeetingRoomsController)
app.register(createBookingController)
app.register(listBookingsController)

app.listen({ port: Number(env.PORT) }).then(() => {
  console.log(`Server is running on port ${env.PORT}`)
  console.log(`Documentation is available at http://localhost:${env.PORT}/docs`)
})
