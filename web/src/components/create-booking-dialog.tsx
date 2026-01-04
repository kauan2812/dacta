import { useState } from 'react'
import { useCreateBooking } from '@/hooks/use-create-booking'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Alert, AlertDescription, AlertTitle } from './ui/alert'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog'
import { CheckCircle2, Plus, XCircle } from 'lucide-react'

interface CreateBookingDialogProps {
  meetingRoomId: string
  selectedDate: Date
}

function formatDateForApi(date: Date): string {
  // Cria uma data com meia-noite no timezone local e converte para ISO (UTC)
  const startOfDay = new Date(date)
  startOfDay.setHours(0, 0, 0, 0)
  return startOfDay.toISOString()
}

export function CreateBookingDialog({
  meetingRoomId,
  selectedDate,
}: CreateBookingDialogProps) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [startTime, setStartTime] = useState('09:00')
  const [endTime, setEndTime] = useState('10:00')
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)

  const dateString = formatDateForApi(selectedDate)
  const { mutate, isPending } = useCreateBooking({
    meetingRoomId,
    date: dateString,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFeedback(null)

    if (!title.trim()) {
      setFeedback({ type: 'error', message: 'O título é obrigatório.' })
      return
    }

    if (!startTime || !endTime) {
      setFeedback({ type: 'error', message: 'Os horários são obrigatórios.' })
      return
    }

    if (startTime >= endTime) {
      setFeedback({
        type: 'error',
        message: 'O horário de término deve ser após o horário de início.',
      })
      return
    }

    // Criar objetos Date com a data selecionada e horários
    const [startHour, startMinute] = startTime.split(':').map(Number)
    const [endHour, endMinute] = endTime.split(':').map(Number)

    const startDate = new Date(selectedDate)
    startDate.setHours(startHour, startMinute, 0, 0)

    const endDate = new Date(selectedDate)
    endDate.setHours(endHour, endMinute, 0, 0)

    // Enviar em formato ISO (UTC) para a API interpretar corretamente
    const startedAt = startDate.toISOString()
    const endedAt = endDate.toISOString()

    mutate(
      {
        title: title.trim(),
        description: description.trim() || undefined,
        startedAt,
        endedAt,
        meetingRoomId,
      },
      {
        onSuccess: () => {
          setFeedback({ type: 'success', message: 'Agendamento criado com sucesso!' })
          setTitle('')
          setDescription('')
          setStartTime('09:00')
          setEndTime('10:00')
          setTimeout(() => {
            setOpen(false)
            setFeedback(null)
          }, 1500)
        },
        onError: (error) => {
          const message =
            error instanceof Error
              ? error.message
              : 'Erro ao criar agendamento. Tente novamente.'
          setFeedback({ type: 'error', message })
        },
      }
    )
  }

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen)
    if (!isOpen) {
      setTitle('')
      setDescription('')
      setStartTime('09:00')
      setEndTime('10:00')
      setFeedback(null)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="size-4" />
          Novo Agendamento
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Novo Agendamento</DialogTitle>
          <DialogDescription>
            Agende uma reunião para{' '}
            {selectedDate.toLocaleDateString('pt-BR', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
            .
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium">
              Título *
            </label>
            <Input
              id="title"
              type="text"
              placeholder="Título do agendamento"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isPending}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium">
              Descrição
            </label>
            <textarea
              id="description"
              placeholder="Descrição opcional..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isPending}
              rows={3}
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="startTime" className="text-sm font-medium">
                Início *
              </label>
              <Input
                id="startTime"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                disabled={isPending}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="endTime" className="text-sm font-medium">
                Término *
              </label>
              <Input
                id="endTime"
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                disabled={isPending}
              />
            </div>
          </div>

          {feedback && (
            <Alert variant={feedback.type === 'error' ? 'destructive' : 'default'}>
              {feedback.type === 'success' ? (
                <CheckCircle2 className="size-4" />
              ) : (
                <XCircle className="size-4" />
              )}
              <AlertTitle>
                {feedback.type === 'success' ? 'Sucesso' : 'Erro'}
              </AlertTitle>
              <AlertDescription>{feedback.message}</AlertDescription>
            </Alert>
          )}

          <DialogFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Criando...' : 'Criar agendamento'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

