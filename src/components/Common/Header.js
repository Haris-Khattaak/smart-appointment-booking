import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/App.css';

function Header() {
  return (
    <header className="header" style={styles.header}>
      <div className="container">
        <nav style={styles.nav}>
          <Link to="/" style={styles.logo}>
            Smart Doctor Booking
          </Link>
          <div style={styles.navLinks}>
            <Link to="/" style={styles.navLink}>Home</Link>
            <Link to="/book" style={styles.navLink}>Book Appointment</Link>
            <Link to="/admin" style={styles.navLink}>Admin</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '15px 0',
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: 'white',
    textDecoration: 'none',
  },
  navLinks: {
    display: 'flex',
    gap: '20px',
  },
  navLink: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '16px',
  }
};

export default Header;