import { useEffect, useState } from 'react'
import { loadNotes, saveNotes } from '../utils/storage'

export function useNotes() {
  const [notes, setNotes] = useState(loadNotes)
  const [saveFailed, setSaveFailed] = useState(false)

  useEffect(() => setSaveFailed(!saveNotes(notes)), [notes])

  const addNote = (data) =>
    setNotes((all) => [
      { ...data, id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, pinned: false, updatedAt: Date.now() },
      ...all,
    ])

  const updateNote = (id, data) =>
    setNotes((all) => all.map((n) => (n.id === id ? { ...n, ...data, updatedAt: Date.now() } : n)))

  const deleteNote = (id) => setNotes((all) => all.filter((n) => n.id !== id))

  const togglePin = (id) =>
    setNotes((all) => all.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)))

  return { notes, saveFailed, addNote, updateNote, deleteNote, togglePin }
}
