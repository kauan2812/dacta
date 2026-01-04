export class ResourceHasActiveBookingsError extends Error {
  constructor() {
    super('Não é possível excluir um recurso com agendamentos futuros.')
  }
}
