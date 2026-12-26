# NoteNest – Notes Management Application

A responsive Notes Management Application built using **React.js and Vite**. NoteNest helps users create, organize, search, edit, and manage personal notes through a clean and simple interface.

## Overview

NoteNest is a frontend web application developed to demonstrate practical React development concepts, reusable components, application routing, and browser-based data storage.

## Features

- **Create Notes:** Add new notes.
- **View Notes:** Display saved notes.
- **Edit Notes:** Update existing notes.
- **Delete Notes:** Remove unwanted notes.
- **Search Notes:** Find notes quickly.
- **Pin Notes:** Keep important notes easily accessible.
- **Local Storage:** Store notes in the browser.
- **Responsive Layout:** Adapt the interface to different screen sizes.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | User interface development |
| JavaScript | Application functionality |
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| Vite | Development server and build tool |
| React Router DOM | Application navigation |
| Local Storage | Browser-based data persistence |

## Project Structure

```text
NoteNest/
├── public/
├── screenshots/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ConfirmDialog.jsx
│   │   ├── Navbar.jsx
│   │   ├── NoteCard.jsx
│   │   ├── NoteForm.jsx
│   │   ├── SearchBar.jsx
│   │   └── Sidebar.jsx
│   ├── hooks/
│   │   └── useNotes.js
│   ├── pages/
│   │   ├── AllNotes.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   └── PinnedNotes.jsx
│   ├── utils/
│   │   └── storage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── docs/
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/vinodhiniKarthik/NoteNest.git
   ```

2. Navigate to the project directory:

   ```bash
   cd NoteNest
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal, usually:

   ```text
   http://localhost:5173
   ```

### Production Build

To generate a production build:

```bash
npm run build
```

The generated files will be available in the `dist/` directory.

To preview the production build:

```bash
npm run preview
```

## Data Storage

NoteNest uses browser Local Storage to retain notes between sessions. The stored data remains in the browser where the application is used.

## Learning Outcomes

This project provided practical experience with:

- Building user interfaces using React.
- Organizing applications with reusable components.
- Working with React Hooks.
- Implementing application navigation.
- Managing browser Local Storage.
- Developing responsive web interfaces.
- Using Vite for development and production builds.

## Future Enhancements

- Add user authentication.
- Add note categories and tags.
- Implement cloud synchronization.
- Add dark mode.
- Support exporting and importing notes.

## Author

**Vinodhini K**

GitHub: [vinodhiniKarthik](https://github.com/vinodhiniKarthik)

## Internship

Developed as part of the **Web Development Internship at Codomax Digital Solutions**.
## Application Screenshots

### All Notes
![All Notes](screenshots/Allnotes.png)

### Pinned Notes
![Pinned Notes](screenshots/Pinned.png)