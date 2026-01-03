export class ResourceHasActiveBookingsError extends Error {
  constructor() {
    super('Cannot delete resource with active bookings.')
  }
}
