import React from "react";
import { NavLink } from "react-router-dom";
import '../styles/styles.css';
import resume from "../assets/Resume.pdf";
const Navbar: React.FC = () => {
  return (
    <div className="navbar">
      <div className="navbar__brand">Jeremy Yin</div>
      <nav className="navbar__nav">
        <ul className="navbar__list">
          <li className="navbar__item">
            <NavLink to="/" className="link">Home</NavLink>
          </li>
          <li className="navbar__item">
            <NavLink to="/ResearchAndPublications" className="link">Research</NavLink>
          </li>
          <li className="navbar__item">
            <NavLink to="/Projects" className="link">Projects</NavLink>
          </li>
          <li className="navbar__item">
            <NavLink to="/Teaching" className="link">Teaching</NavLink>
          </li>
          <li className="navbar__item">
            <a href={resume} target="_blank" rel="noopener noreferrer" className="link">
              CV
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
