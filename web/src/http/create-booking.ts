export interface CreateBookingRequest {
  title: string
  description?: string
  startedAt: string
  endedAt: string
  meetingRoomId: string
}

export interface CreateBookingResponse {
  id: string
}

export async function createBooking(
  data: CreateBookingRequest
): Promise<CreateBookingResponse> {
  const response = await fetch('http://localhost:3333/bookings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  const json = await response.json()

  if (!response.ok) {
    throw new Error(json.message || 'Erro ao criar agendamento')
  }

  return json
}

