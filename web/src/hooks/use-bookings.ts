import { useQuery } from '@tanstack/react-query'
import { getBookings } from '../http/get-bookings'

interface UseBookingsProps {
  meetingRoomId: string
  date: string
}

export function useBookings({ meetingRoomId, date }: UseBookingsProps) {
  return useQuery({
    queryKey: ['bookings', meetingRoomId, date],
    queryFn: () => getBookings({ meetingRoomId, date }),
    enabled: !!meetingRoomId && !!date,
  })
}

