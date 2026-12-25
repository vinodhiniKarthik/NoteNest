import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import NoteForm from './components/NoteForm'
import ConfirmDialog from './components/ConfirmDialog'
import Home from './pages/Home'
import AllNotes from './pages/AllNotes'
import PinnedNotes from './pages/PinnedNotes'
import NotFound from './pages/NotFound'
import { useNotes } from './hooks/useNotes'

export default function App() {
  const { notes, saveFailed, addNote, updateNote, deleteNote, togglePin } = useNotes()
  const [editing, setEditing] = useState(null) // null = closed, {} = new note
  const [deleting, setDeleting] = useState(null)

  const actions = { onEdit: setEditing, onDelete: setDeleting, onPin: togglePin }
  const onNew = () => setEditing({})

  const save = (data) => {
    editing.id ? updateNote(editing.id, data) : addNote(data)
    setEditing(null)
  }

  return (
    <>
      <Navbar onNew={onNew} />
      <div className="layout">
        <Sidebar total={notes.length} pinned={notes.filter((n) => n.pinned).length} />
        <main>
          {saveFailed && <p role="alert" className="error">Notes could not be saved. Free up browser storage.</p>}
          <Routes>
            <Route path="/" element={<Home notes={notes} actions={actions} onNew={onNew} />} />
            <Route path="/notes" element={<AllNotes notes={notes} actions={actions} />} />
            <Route path="/pinned" element={<PinnedNotes notes={notes} actions={actions} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
      {editing && <NoteForm note={editing} onSave={save} onCancel={() => setEditing(null)} />}
      {deleting && (
        <ConfirmDialog
          message={`Delete "${deleting.title}"? This cannot be undone.`}
          onConfirm={() => { deleteNote(deleting.id); setDeleting(null) }}
          onCancel={() => setDeleting(null)}
        />
      )}
    </>
  )
}
