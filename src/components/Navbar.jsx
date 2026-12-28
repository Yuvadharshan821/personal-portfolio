import React, { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

function Navbar() {
  const [menu, setMenu] = useState(false);

  const links = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Education",
    "Contact"
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Portfolio<span>.</span>
      </a>

      <div className={`nav-links ${menu ? "active" : ""}`}>
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setMenu(false)}
          >
            {link}
          </a>
        ))}
      </div>

      <button
        className="menu-btn"
        onClick={() => setMenu(!menu)}
        aria-label="Toggle navigation"
      >
        {menu ? <HiX /> : <HiMenuAlt3 />}
      </button>
    </nav>
  );
}

export default Navbar;