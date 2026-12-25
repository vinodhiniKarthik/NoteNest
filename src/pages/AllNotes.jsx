import { useSearchParams } from 'react-router-dom'
import NoteCard from '../components/NoteCard'

export default function AllNotes({ notes, actions, title = 'All notes', emptyText = 'No notes yet. Select "New note" to add one.' }) {
  const [params] = useSearchParams()
  const q = (params.get('q') ?? '').trim().toLowerCase()
  const shown = notes
    .filter((n) => `${n.title} ${n.content}`.toLowerCase().includes(q))
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt)

  return (
    <section>
      <h1>{title}</h1>
      {shown.length ? (
        <div className="grid">{shown.map((n) => <NoteCard key={n.id} note={n} {...actions} />)}</div>
      ) : (
        <p>{q ? `No notes match "${q}". Try another word.` : emptyText}</p>
      )}
    </section>
  )
}
