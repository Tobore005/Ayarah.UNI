import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../../assets/logos/logo.png"; // Adjust the path as necessary

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img src={logo} alt="University Logo" />
        </Link>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Home</Link>
          </li>
          <li className="navbar-item">
            <Link to="/about" className="navbar-link">About</Link>
          </li>
          <li className="navbar-item">
            <Link to="/programs" className="navbar-link">Programs</Link>
          </li>
          <li className="navbar-item">
            <Link to="/campus" className="navbar-link">Campus</Link>
          </li>
          <li className="navbar-item">
            <Link to="/testimonials" className="navbar-link">Testimonials</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;