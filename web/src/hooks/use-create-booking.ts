import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createBooking } from '../http/create-booking'

interface UseCreateBookingOptions {
  meetingRoomId: string
  date: string
}

export function useCreateBooking({ meetingRoomId, date }: UseCreateBookingOptions) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings', meetingRoomId, date] })
    },
  })
}

