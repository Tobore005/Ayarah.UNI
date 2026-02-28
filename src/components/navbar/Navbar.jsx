import React, { useEffect, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    window.addEventListener('scroll', () => {
      window.scrollY > 100 ? setSticky(true) : setSticky(false);
    });
  }, []);

  const toggleMenu = () => {
    setMenuOpen(open => !open);
  };

  return (
    <nav className={`container ${sticky ? 'dark-nav' : ''} ${menuOpen ? 'nav-open' : ''}`}>
      <img src={logo} alt="" className='logo' />
      <button
        className="menu-toggle"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={toggleMenu}
      >
        {menuOpen ? '✕' : '☰'}
      </button>
      <ul onClick={() => setMenuOpen(false)}>
        <li>Home</li>
        <li>Program</li>
        <li>About us</li>
        <li>Campus</li>
        <li>Testimonials</li>
        <li>
          <button className='btn'>Contact us</button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar