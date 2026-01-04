export async function deleteMeetingRoom(id: string): Promise<void> {
  const response = await fetch(`http://localhost:3333/meeting-rooms/${id}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    const json = await response.json()
    throw new Error(json.message || 'Erro ao excluir sala de reunião')
  }
}

