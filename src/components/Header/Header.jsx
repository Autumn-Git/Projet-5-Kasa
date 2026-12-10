import { Link } from 'react-router'
import 'Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-content">

        <img src="/path/to/logo.png" alt="Kasa Logo" className="header-logo" />
        <nav className="nav">
          <Link to="/" className="nav-link">Acceuil</Link>
          <Link to="/about" className="nav-link">À propos</Link>
        </nav>

      </div>
    </header>
  )
}

export default Header