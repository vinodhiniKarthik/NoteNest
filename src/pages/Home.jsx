import { Link } from 'react-router-dom'
import NoteCard from '../components/NoteCard'

export default function Home({ notes, actions, onNew }) {
  const recent = [...notes].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 3)

  if (!notes.length)
    return (
      <section className="empty">
        <h1>Your nest is empty</h1>
        <p>Write your first note. It stays saved in this browser.</p>
        <button className="primary" onClick={onNew}>Write a note</button>
      </section>
    )

  return (
    <section>
      <h1>Recent notes</h1>
      <div className="grid">{recent.map((n) => <NoteCard key={n.id} note={n} {...actions} />)}</div>
      <p><Link to="/notes">See all notes</Link></p>
    </section>
  )
}
