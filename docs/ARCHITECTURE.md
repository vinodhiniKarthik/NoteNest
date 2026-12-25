# Architecture
- `main.jsx` mounts the app inside `BrowserRouter`.
- `App.jsx` owns note state (via `useNotes`), routes and dialogs.
- `useNotes` handles create, update, delete and pin, and saves on every change.
- `utils/storage.js` is the only code that touches Local Storage (key `notenest.notes`).
- Search text lives in the URL (`?q=`), so pages filter from one source.

Routes: `/`, `/notes`, `/pinned`, `*` (not found).

Note shape: `{ id, title, content, pinned, updatedAt }`
