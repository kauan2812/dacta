import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { useBookings } from '@/hooks/use-bookings'
import { useMeetingRooms } from '@/hooks/use-meeting-rooms'
import { BookingCard } from '@/components/booking-card'
import { CreateBookingDialog } from '@/components/create-booking-dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { AlertCircle, ArrowLeft, CalendarX } from 'lucide-react'
import { ptBR } from 'date-fns/locale'

export const Route = createFileRoute('/rooms/$roomId')({
  component: RoomBookings,
})

function formatDateForApi(date: Date): string {
  // Cria uma data com meia-noite no timezone local e converte para ISO (UTC)
  const startOfDay = new Date(date)
  startOfDay.setHours(0, 0, 0, 0)
  return startOfDay.toISOString()
}

function BookingSkeleton() {
  return (
    <div className="flex flex-col gap-6 rounded-xl border py-6 shadow-sm">
      <div className="px-6 space-y-2">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="px-6">
        <Skeleton className="h-4 w-full" />
      </div>
    </div>
  )
}

function RoomBookings() {
  const { roomId } = Route.useParams()
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date())

  const { data: roomsData, isLoading: isLoadingRooms } = useMeetingRooms()
  const { data, isLoading, isError } = useBookings({
    meetingRoomId: roomId,
    date: formatDateForApi(selectedDate),
  })

  const room = roomsData?.meetingRooms.find((r) => r.id === roomId)
  const roomName = room?.name ?? 'Sala de Reunião'

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
          <Link to="/">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">
            {isLoadingRooms ? (
              <Skeleton className="h-8 w-48" />
            ) : (
              `Agendamentos - ${roomName}`
            )}
          </h1>
          <p className="text-muted-foreground text-sm">
            Visualize os agendamentos da sala filtrados por data
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="shrink-0">
          <p className="text-sm font-medium mb-2">Filtrar por data:</p>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => date && setSelectedDate(date)}
            locale={ptBR}
            className="rounded-md border"
          />
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium">
              Agendamentos de{' '}
              {selectedDate.toLocaleDateString('pt-BR', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
            <CreateBookingDialog
              meetingRoomId={roomId}
              selectedDate={selectedDate}
            />
          </div>

          {isError && (
            <Alert variant="destructive">
              <AlertCircle className="size-4" />
              <AlertTitle>Erro</AlertTitle>
              <AlertDescription>
                Não foi possível carregar os agendamentos. Tente novamente mais
                tarde.
              </AlertDescription>
            </Alert>
          )}

          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <BookingSkeleton key={index} />
              ))}
            </div>
          )}

          {!isLoading && !isError && data?.isEmpty && (
            <div className="text-center py-12 text-muted-foreground">
              <CalendarX className="size-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">
                Nenhum agendamento para esta data
              </p>
              <p className="text-sm mt-2">
                Não existem agendamentos programados para{' '}
                {selectedDate.toLocaleDateString('pt-BR', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
                .
              </p>
            </div>
          )}

          {!isLoading && !isError && data && !data.isEmpty && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.bookings.map((booking) => (
                <BookingCard
                  key={booking.id}
                  title={booking.title}
                  description={booking.description}
                  startedAt={booking.startedAt}
                  endedAt={booking.endedAt}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
