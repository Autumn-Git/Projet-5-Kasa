import "./Header.scss";
import logo from "../../assets/Logo/logo.png";
import logoMobile from "../../assets/Logo/logoMobile.png";
import { NavLink } from "react-router";

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <picture>
          <source media="(max-width: 768px)" srcSet={logoMobile} />
          <img src={logo} alt="Kasa Logo" className="header-logo" />
        </picture>

        <nav className="nav">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            ACCUEIL
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            À PROPOS
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
