export class InvalidDateError extends Error {
  constructor(message?: string) {
    super(message ?? 'Data inválida.')
  }
}
