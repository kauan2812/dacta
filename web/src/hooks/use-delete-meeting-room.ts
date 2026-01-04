import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteMeetingRoom } from '../http/delete-meeting-room'

export function useDeleteMeetingRoom() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteMeetingRoom,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meeting-rooms'] })
    },
  })
}

