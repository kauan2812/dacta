export interface CreateMeetingRoomRequest {
  name: string
  capacity: number
}

export interface CreateMeetingRoomResponse {
  id: string
  name: string
}

export async function createMeetingRoom(
  data: CreateMeetingRoomRequest
): Promise<CreateMeetingRoomResponse> {
  const response = await fetch('http://localhost:3333/meeting-rooms', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  const json = await response.json()

  if (!response.ok) {
    throw new Error(json.message || 'Erro ao criar sala de reunião')
  }

  return json
}



