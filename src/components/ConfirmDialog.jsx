import { useEffect, useRef } from 'react'

export default function ConfirmDialog({ message, onConfirm, onCancel }) {
  const ref = useRef(null)
  useEffect(() => { if (!ref.current.open) ref.current.showModal() }, [])

  return (
    <dialog ref={ref} onCancel={(e) => { e.preventDefault(); onCancel() }}>
      <p>{message}</p>
      <div className="actions">
        <button onClick={onCancel} autoFocus>Cancel</button>
        <button className="danger" onClick={onConfirm}>Delete note</button>
      </div>
    </dialog>
  )
}
