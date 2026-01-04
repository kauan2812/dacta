import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { deleteMeetingRoom } from '../http/delete-meeting-room'

export function useDeleteMeetingRoom() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteMeetingRoom,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meeting-rooms'] })
      toast.success('Sala de reunião excluída com sucesso!')
    },
    onError: (error: Error) => {
      toast.error(error.message)
    },
  })
}

