import { useEffect, useRef, useState } from 'react'

export default function NoteForm({ note, onSave, onCancel }) {
  const ref = useRef(null)
  const [title, setTitle] = useState(note.title ?? '')
  const [content, setContent] = useState(note.content ?? '')
  const [error, setError] = useState('')

  useEffect(() => { if (!ref.current.open) ref.current.showModal() }, [])

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim()) return setError('Enter a title to save this note.')
    onSave({ title: title.trim(), content: content.trim() })
  }

  return (
    <dialog ref={ref} onCancel={(e) => { e.preventDefault(); onCancel() }}>
      <form onSubmit={submit}>
        <h2>{note.id ? 'Edit note' : 'New note'}</h2>
        <label>Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} autoFocus />
        </label>
        <label>Content
          <textarea rows="7" value={content} onChange={(e) => setContent(e.target.value)} />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions">
          <button type="button" onClick={onCancel}>Cancel</button>
          <button type="submit" className="primary">Save note</button>
        </div>
      </form>
    </dialog>
  )
}
