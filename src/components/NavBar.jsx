// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css"; // ton CSS que tu m'as donné

export default function NavBar() {
  return (
    <div className="navbar-wrapper">
      <nav className="navbar">
        <div className="navbar-brand">EcoDeli</div>

        <div className="navbar-links">
          <Link className="navbar-link" to="/">
            Accueil
          </Link>
          <Link className="navbar-link" to="/services">
            Services
          </Link>
          <Link className="navbar-link" to="/tarifs">
            Tarifs
          </Link>
          <Link className="navbar-link" to="/contacts">
            Contacts
          </Link>
          <Link className="navbar-button" to="/login">
            Connexion
          </Link>
        </div>
      </nav>
    </div>
  );
}
