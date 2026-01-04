export interface MeetingRoom {
  id: string
  name: string
  capacity: number
}

interface GetMeetingRoomsResponse {
  meetingRooms: MeetingRoom[]
}

export async function getMeetingRooms(): Promise<GetMeetingRoomsResponse> {
  const response = await fetch('http://localhost:3333/meeting-rooms')
  return response.json()
}

