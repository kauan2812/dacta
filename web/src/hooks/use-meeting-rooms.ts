import { useQuery } from '@tanstack/react-query'
import { getMeetingRooms } from '../http/get-meeting-rooms'

export function useMeetingRooms() {
  return useQuery({
    queryKey: ['meeting-rooms'],
    queryFn: getMeetingRooms,
  })
}

