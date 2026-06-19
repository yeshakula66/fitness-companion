import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { logoutUser, isLoggedIn } from '../ProtectedRoute'
import styles from './Navbar.module.css'

const LINKS = [
  { to: '/', label: '🏠 Dashboard' },
  { to: '/workouts', label: '💪 Workouts' },
  { to: '/nutrition', label: '🥗 Nutrition' },
  { to: '/profile', label: '👤 Profile' },
]

// SMART container
export default function Navbar() {
  const { user } = useApp()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const loggedIn = isLoggedIn()

  function handleLogout() {
    logoutUser()
    navigate('/login')
  }

  if (!loggedIn) return null

  return <NavbarUI user={user} open={open} setOpen={setOpen} onLogout={handleLogout} links={LINKS} />
}

// DUMB presenter
function NavbarUI({ user, open, setOpen, onLogout, links }) {
  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <span className={styles.logo}>⚡ FitCompanion</span>
        <ul className={`${styles.links} ${open ? styles.open : ''}`}>
          {links.map(l => (
            <li key={l.to}>
              <NavLink to={l.to} end className={({ isActive }) => isActive ? styles.active : ''} onClick={() => setOpen(false)}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className={styles.right}>
          <span className={styles.username}>Hi, {user.name} 👋</span>
          <button className={styles.logout} onClick={onLogout}>Logout</button>
          <button className={styles.burger} onClick={() => setOpen(o => !o)}>{open ? '✕' : '☰'}</button>
        </div>
      </div>
    </nav>
  )
}
