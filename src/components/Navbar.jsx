import React, { useState } from 'react';
import '../styles/global.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Inline styles for glassmorphism to ensure they apply
  const navStyle = {
    position: 'fixed',
    top: 0,
    width: '100%',
    height: '80px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 5%',
    background: 'rgba(11, 14, 20, 0.3)', // increased transparency
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    zIndex: 1000,
    transition: 'all 0.3s ease'
  };

  const logoStyle = {
    fontFamily: 'Montserrat, sans-serif',
    fontWeight: 800,
    fontSize: '1.5rem',
    color: 'var(--accent-orange)',
    letterSpacing: '1px'
  };

  const linkStyle = {
    marginLeft: '2rem',
    color: 'var(--text-main)',
    fontWeight: 500,
    position: 'relative',
    fontSize: '0.95rem'
  };

  return (
    <nav style={navStyle}>
      <div style={logoStyle}>
        Q-MANIA <span style={{ color: 'var(--accent-cyan)' }}>.</span>
      </div>

      <div className="desktop-menu" style={{ display: 'flex' }}>
        {['Home', 'Journey', 'About', 'Gallery'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} style={linkStyle} className="nav-link">
            {item}
          </a>
        ))}
        <button style={{
          marginLeft: '2rem',
          padding: '0.6rem 1.5rem',
          backgroundColor: 'var(--accent-orange)',
          color: '#000',
          fontWeight: '700',
          borderRadius: '4px',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          Join Us
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
