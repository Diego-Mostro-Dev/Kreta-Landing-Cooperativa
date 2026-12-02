import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "../assets/css/Header.css";
import Logo from "../assets/statics/Logo Kreta (colores RGB).svg";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!hash) return undefined;

    const target = document.getElementById(hash.replace("#", ""));
    if (!target) return undefined;

    const timer = window.setTimeout(() => {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }, 100);

    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  const scrollToSomos = () => {
    setMenuOpen(false);
    if (pathname !== "/") return;

    const target = document.getElementById("Somos-Kreta");
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const navClass = ({ isActive }) =>
    `nav-link${isActive ? " nav-link--active" : ""}`;

  return (
    <header className="header">
      <Link to="/" className="header__logo" aria-label="Kreta, ir al inicio">
        <img src={Logo} alt="Logo de Kreta" />
      </Link>

      <button
        type="button"
        className={`menu-toggle${menuOpen ? " menu-toggle--open" : ""}`}
        aria-expanded={menuOpen}
        aria-controls="nav-principal"
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="menu-toggle__bar" aria-hidden="true" />
        <span className="menu-toggle__bar" aria-hidden="true" />
        <span className="menu-toggle__bar" aria-hidden="true" />
      </button>

      <nav
        id="nav-principal"
        className={`nav${menuOpen ? " nav--open" : ""}`}
        aria-label="Navegación principal"
      >
        <NavLink to="/" end className={navClass}>
          Inicio
        </NavLink>
        <NavLink to="/audiovisual" className={navClass}>
          Audiovisual
        </NavLink>
        <NavLink to="/fotografia" className={navClass}>
          Fotografía
        </NavLink>
        <Link
          to="/#Somos-Kreta"
          className="nav-link"
          onClick={scrollToSomos}
        >
          Somos KRETA
        </Link>
      </nav>
    </header>
  );
}
