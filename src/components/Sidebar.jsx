import { NavLink } from 'react-router-dom'

export default function Sidebar({ total, pinned }) {
  return (
    <nav className="sidebar">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/notes">All notes <span>{total}</span></NavLink>
      <NavLink to="/pinned">Pinned <span>{pinned}</span></NavLink>
    </nav>
  )
}
