import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createMeetingRoom } from '../http/create-meeting-room'

export function useCreateMeetingRoom() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createMeetingRoom,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meeting-rooms'] })
    },
  })
}



