export interface Booking {
  id: string
  title: string
  description: string | null
  startedAt: string
  endedAt: string
  meetingRoomId: string | null
}

interface GetBookingsRequest {
  meetingRoomId: string
  date: string
}

interface GetBookingsResponse {
  bookings: Booking[]
  isEmpty: boolean
}

export async function getBookings({
  meetingRoomId,
  date,
}: GetBookingsRequest): Promise<GetBookingsResponse> {
  const response = await fetch(
    `http://localhost:3333/meeting-rooms/${meetingRoomId}/bookings?date=${date}`
  )

  if (!response.ok) {
    throw new Error('Failed to fetch bookings')
  }

  return response.json()
}

