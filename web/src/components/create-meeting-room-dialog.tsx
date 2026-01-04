import { useState } from 'react'
import { useCreateMeetingRoom } from '@/hooks/use-create-meeting-room'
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
import { CheckCircle2, XCircle } from 'lucide-react'

export function CreateMeetingRoomDialog() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [capacity, setCapacity] = useState('')
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)

  const { mutate, isPending } = useCreateMeetingRoom()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFeedback(null)

    const capacityNumber = parseInt(capacity, 10)

    if (!name.trim()) {
      setFeedback({ type: 'error', message: 'O nome é obrigatório.' })
      return
    }

    if (isNaN(capacityNumber) || capacityNumber < 1) {
      setFeedback({ type: 'error', message: 'A capacidade deve ser um número maior que 0.' })
      return
    }

    mutate(
      { name: name.trim(), capacity: capacityNumber },
      {
        onSuccess: () => {
          setFeedback({ type: 'success', message: 'Sala de reunião criada com sucesso!' })
          setName('')
          setCapacity('')
          setTimeout(() => {
            setOpen(false)
            setFeedback(null)
          }, 1500)
        },
        onError: (error) => {
          const message = error instanceof Error 
            ? error.message 
            : 'Erro ao criar sala de reunião. Tente novamente.'
          setFeedback({ type: 'error', message })
        },
      }
    )
  }

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen)
    if (!isOpen) {
      setName('')
      setCapacity('')
      setFeedback(null)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="ghost">Criar sala de reunião</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Criar sala de reunião</DialogTitle>
          <DialogDescription>
            Preencha os dados abaixo para criar uma nova sala de reunião.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Nome
            </label>
            <Input
              id="name"
              type="text"
              placeholder="Nome da sala"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isPending}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="capacity" className="text-sm font-medium">
              Capacidade
            </label>
            <Input
              id="capacity"
              type="number"
              placeholder="Número de pessoas"
              min={1}
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              disabled={isPending}
            />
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
              {isPending ? 'Criando...' : 'Criar sala'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}


