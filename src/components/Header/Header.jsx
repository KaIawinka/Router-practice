import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

const links = [
  { to: "/", label: "Главная" },
  { to: "/about", label: "О проекте" },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="header">
      <div className="container header__inner">
        <NavLink to="/" className="header__logo" onClick={closeMenu}>
          Prac<span>Router</span>
        </NavLink>

        <button
          type="button"
          className={`header__burger ${isOpen ? "header__burger--active" : ""}`}
          aria-label="Открыть меню"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`header__nav ${isOpen ? "header__nav--open" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                `header__link ${isActive ? "header__link--active" : ""}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
