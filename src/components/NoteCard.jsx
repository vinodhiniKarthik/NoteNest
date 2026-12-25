export default function NoteCard({ note, onEdit, onDelete, onPin }) {
  return (
    <article className={note.pinned ? 'card pinned' : 'card'}>
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <time>{new Date(note.updatedAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}</time>
      <div className="actions">
        <button onClick={() => onPin(note.id)} aria-pressed={note.pinned}>{note.pinned ? 'Unpin' : 'Pin'}</button>
        <button onClick={() => onEdit(note)}>Edit</button>
        <button className="danger" onClick={() => onDelete(note)}>Delete</button>
      </div>
    </article>
  )
}
