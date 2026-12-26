# NoteNest – Application Architecture

## 1. Introduction

NoteNest follows a component-based frontend architecture using React.js. The application separates routing, note management, UI components, and browser storage to keep the code organized and maintainable.

## 2. Technology Architecture

- **Frontend:** React.js
- **Build Tool:** Vite
- **Routing:** React Router DOM
- **State Management:** Custom React Hook (`useNotes`)
- **Data Persistence:** Browser Local Storage
- **Styling:** CSS3

## 3. Application Structure

The application follows a modular structure:

| Module | Responsibility |
|---|---|
| `main.jsx` | Application entry point and BrowserRouter setup |
| `App.jsx` | Main application component, routes, note state, and dialogs |
| `components/` | Reusable interface components |
| `pages/` | Application pages |
| `hooks/useNotes.js` | Note creation, updating, deletion, pinning, and state management |
| `utils/storage.js` | Local Storage operations |
| `index.css` | Global application styling |

## 4. Component Responsibilities

### Main Application
`App.jsx` manages the main application workflow, including note state, navigation routes, and dialogs.

### Reusable Components

- `Navbar.jsx` – Navigation interface.
- `Sidebar.jsx` – Sidebar navigation.
- `NoteCard.jsx` – Displays individual notes.
- `NoteForm.jsx` – Note creation and editing interface.
- `SearchBar.jsx` – Search input.
- `ConfirmDialog.jsx` – Confirmation dialog.

### Application Pages

- `Home.jsx` – Home page.
- `AllNotes.jsx` – Displays all notes.
- `PinnedNotes.jsx` – Displays pinned notes.
- `NotFound.jsx` – Handles unmatched routes.

## 5. Routing Architecture

The application uses React Router DOM with the following routes:

| Route | Purpose |
|---|---|
| `/` | Home page |
| `/notes` | All notes |
| `/pinned` | Pinned notes |
| `*` | Not Found page |

The `BrowserRouter` is configured in `main.jsx`.

## 6. State Management

A custom React Hook named `useNotes` handles note-related operations.

Supported operations:

- Create a note.
- Update an existing note.
- Delete a note.
- Pin or unpin a note.
- Save changes when note state changes.

This separates note management logic from the UI components.

## 7. Data Storage Architecture

NoteNest uses browser Local Storage to persist notes.

- Storage key: `notenest.notes`
- Storage utility: `src/utils/storage.js`
- Data format: JSON

The storage utility is the only module responsible for directly accessing Local Storage.

### Note Data Model

Each note follows this structure:

```javascript
{
  id: "unique-note-id",
  title: "Note Title",
  content: "Note Content",
  pinned: false,
  updatedAt: "timestamp"
}
```

| Field | Description |
|---|---|
| `id` | Unique identifier for the note |
| `title` | Note title |
| `content` | Main note content |
| `pinned` | Indicates whether the note is pinned |
| `updatedAt` | Last updated timestamp |

## 8. Search Workflow

Search text is maintained in the URL using the `?q=` query parameter.

This provides a shared source for search state across pages and allows the application to filter notes based on the search query.

## 9. Application Data Flow

1. The user interacts with the application interface.
2. React components trigger note-related actions.
3. The `useNotes` hook updates note state.
4. The updated state is saved through `utils/storage.js`.
5. React re-renders the interface with the updated notes.

## 10. Design Benefits

- Modular and reusable components.
- Separation of application logic and storage operations.
- Centralized note state management.
- Client-side navigation.
- Browser-based data persistence.
- Maintainable project structure.

## 11. Limitations

- Notes are stored locally in the browser.
- There is no cloud synchronization.
- Data is not automatically shared across different browsers or devices.
- No backend database is used.

## 12. Future Enhancements

- User authentication.
- Cloud-based note synchronization.
- Note categories and tags.
- Export and import functionality.
- Additional customization options.