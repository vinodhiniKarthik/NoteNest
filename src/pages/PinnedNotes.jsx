import AllNotes from './AllNotes'

export default function PinnedNotes({ notes, actions }) {
  return <AllNotes notes={notes.filter((n) => n.pinned)} actions={actions}
    title="Pinned notes" emptyText="Nothing pinned. Select Pin on a note to keep it here." />
}
