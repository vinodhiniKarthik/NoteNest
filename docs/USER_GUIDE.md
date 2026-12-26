# NoteNest – User Guide

## 1. Introduction

NoteNest is a web-based Notes Management Application developed using React.js. It allows users to create, view, edit, delete, search, and pin notes through a simple interface.

## 2. Accessing the Application

1. Open the NoteNest application in your web browser.
2. Navigate through the application using the navigation menu.
3. Select the required notes section.

## 3. Managing Notes

### Creating a Note
1. Open the note creation interface.
2. Enter a title.
3. Enter the note content.
4. Save the note.
5. The new note should appear in the notes list.

### Viewing Notes
- Open the All Notes section.
- Browse the available notes.
- Select a note to access its available actions.

### Editing a Note
1. Find the note you want to modify.
2. Select the edit option.
3. Update its title or content.
4. Save your changes.

### Deleting a Note
1. Select the delete option on the note.
2. Review the confirmation dialog.
3. Confirm deletion to remove the note.
4. Cancel if you do not want to delete it.

### Pinning a Note
1. Find the note you want to highlight.
2. Select the pin option.
3. Open the Pinned Notes section to view pinned notes.

## 4. Searching Notes

1. Open the search interface.
2. Enter a word or phrase.
3. View the notes matching the search query.
4. Clear the search query to return to the full list.

## 5. Data Storage

NoteNest stores notes in browser Local Storage.

- Notes remain available after refreshing the page.
- Data is stored in the current browser.
- Clearing browser storage may permanently remove saved notes.
- Notes are not automatically synchronized across devices.

## 6. Navigation

| Section | Description |
|---|---|
| Home | Application home page |
| All Notes | Displays available notes |
| Pinned Notes | Displays pinned notes |
| Not Found | Appears for unsupported routes |

## 7. Troubleshooting

**Application does not open**
- Check whether the development server is running.
- Run `npm run dev` from the project directory.

**Notes are missing**
- Check whether you are using the same browser.
- Ensure browser site data has not been cleared.

**Changes are not appearing**
- Refresh the application.
- Try the operation again.

## 8. Browser Compatibility

Use a modern browser such as Google Chrome, Microsoft Edge, or Mozilla Firefox.

## 9. Important Note

NoteNest is a frontend application that uses browser-based storage. Avoid using it as the only storage location for important information.