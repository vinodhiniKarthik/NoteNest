import { Link } from 'react-router-dom'
import SearchBar from './SearchBar'

export default function Navbar({ onNew }) {
  return (
    <header className="navbar">
      <Link to="/" className="brand">NoteNest</Link>
      <SearchBar />
      <button className="primary" onClick={onNew}>New note</button>
    </header>
  )
}
