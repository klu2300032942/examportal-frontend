import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'
import './Navbar.css'   // ✅ Import the CSS file

function Navbar() {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="navbar">
      {/* Brand */}
      <Link to="/" className="brand">Online Exam</Link>

      {/* Hamburger menu button */}
      <button
        className={`menu-toggle ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Navigation links */}
      <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link to="/exams" onClick={() => setMenuOpen(false)}>Exams</Link>
        <Link to="/results" onClick={() => setMenuOpen(false)}>Results</Link>

        {/* Auth links inside nav for mobile too */}
        <div className="auth">
          {user ? (
            <>
              <span className="muted">Hi, {user.name}</span>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)}>Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
