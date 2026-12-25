const KEY = 'notenest.notes'

export function loadNotes() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

export function saveNotes(notes) {
  try {
    localStorage.setItem(KEY, JSON.stringify(notes))
    return true
  } catch {
    return false
  }
}
