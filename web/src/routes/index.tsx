import { createFileRoute } from '@tanstack/react-router'
import { useMeetingRooms } from '@/hooks/use-meeting-rooms'
import { MeetingRoomCard } from '@/components/meeting-room-card'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Index,
})

function MeetingRoomSkeleton() {
  return (
    <div className="flex flex-col gap-6 rounded-xl border py-6 shadow-sm">
      <div className="px-6 space-y-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-4 w-40" />
      </div>
      <div className="px-6">
        <Skeleton className="h-9 w-full" />
      </div>
    </div>
  )
}

function Index() {
  const { data, isLoading, isError } = useMeetingRooms()

  if (isError) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="size-4" />
        <AlertTitle>Erro</AlertTitle>
        <AlertDescription>
          Não foi possível carregar as salas de reunião. Tente novamente mais
          tarde.
        </AlertDescription>
      </Alert>
    )
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <MeetingRoomSkeleton key={index} />
        ))}
      </div>
    )
  }

  const meetingRooms = data?.meetingRooms ?? []

  if (meetingRooms.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>Nenhuma sala de reunião cadastrada.</p>
        <p className="text-sm mt-2">
          Clique em "Nova Sala" para criar uma sala de reunião.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {meetingRooms.map((room) => (
        <MeetingRoomCard
          key={room.id}
          id={room.id}
          name={room.name}
          capacity={room.capacity}
        />
      ))}
    </div>
  )
}
