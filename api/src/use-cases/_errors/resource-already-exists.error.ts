export class ResourceAlreadyExistsError extends Error {
  constructor(message?: string) {
    super(message ?? 'Este recurso já existe.')
  }
}
