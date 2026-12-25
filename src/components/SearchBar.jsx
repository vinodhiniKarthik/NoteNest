import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'

export default function SearchBar() {
  const [params] = useSearchParams()
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const onChange = (e) => {
    const q = e.target.value
    const path = pathname === '/pinned' ? '/pinned' : '/notes'
    navigate(q ? `${path}?q=${encodeURIComponent(q)}` : path, { replace: pathname === path })
  }

  return (
    <input className="search" type="search" aria-label="Search notes" placeholder="Search notes"
      value={params.get('q') ?? ''} onChange={onChange} />
  )
}
