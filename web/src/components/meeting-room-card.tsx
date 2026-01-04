import { Link } from '@tanstack/react-router'
import { Trash2, Users, Calendar } from 'lucide-react'
import { Button } from './ui/button'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardFooter,
} from './ui/card'
import { useDeleteMeetingRoom } from '@/hooks/use-delete-meeting-room'

interface MeetingRoomCardProps {
  id: string
  name: string
  capacity: number
}

export function MeetingRoomCard({ id, name, capacity }: MeetingRoomCardProps) {
  const { mutate: deleteMeetingRoom, isPending } = useDeleteMeetingRoom()

  function handleDelete() {
    deleteMeetingRoom(id)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <CardDescription className="flex items-center gap-1">
          <Users className="size-4" />
          Capacidade: {capacity} {capacity === 1 ? 'pessoa' : 'pessoas'}
        </CardDescription>
        <CardAction>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleDelete}
            disabled={isPending}
            title="Excluir sala"
          >
            <Trash2 className="size-4 text-destructive" />
          </Button>
        </CardAction>
      </CardHeader>
      <CardFooter>
        <Button asChild variant="outline" className="w-full">
          <Link to="/rooms/$roomId" params={{ roomId: id }}>
            <Calendar className="size-4" />
            Ver Agendamentos
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

