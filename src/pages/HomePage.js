import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/App.css';

function HomePage() {
  return (
    <div className="container">
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Smart Doctor Appointment Booking</h1>
        <p style={styles.heroSubtitle}>
          Book appointments with specialist doctors from the comfort of your home
        </p>
        <Link to="/book" className="btn btn-primary" style={styles.heroButton}>
          Book Appointment Now
        </Link>
      </div>

      <div style={styles.features}>
        <h2 style={styles.sectionTitle}>Why Choose Us?</h2>
        <div style={styles.featuresGrid}>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🏥</div>
            <h3 style={styles.featureTitle}>Wide Range of Specialists</h3>
            <p>Choose from various medical specialists including Cardiologists, Dermatologists, Pediatricians, and more.</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>⏰</div>
            <h3 style={styles.featureTitle}>24/7 Availability</h3>
            <p>Book appointments anytime, anywhere. Our system is available round the clock.</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>✅</div>
            <h3 style={styles.featureTitle}>Instant Confirmation</h3>
            <p>Get immediate confirmation of your appointment with all details via email.</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>📱</div>
            <h3 style={styles.featureTitle}>Easy Management</h3>
            <p>Reschedule or cancel appointments easily through our user-friendly interface.</p>
          </div>
        </div>
      </div>

      <div style={styles.cta}>
        <h2 style={styles.ctaTitle}>Ready to Book Your Appointment?</h2>
        <p style={styles.ctaText}>
          Join thousands of patients who trust our booking system for their healthcare needs.
        </p>
        <Link to="/book" className="btn btn-primary" style={styles.ctaButton}>
          Get Started
        </Link>
      </div>
    </div>
  );
}

const styles = {
  hero: {
    textAlign: 'center',
    padding: '60px 20px',
    backgroundColor: 'white',
    borderRadius: '15px',
    marginBottom: '40px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
  heroTitle: {
    fontSize: '36px',
    marginBottom: '20px',
    color: '#333',
  },
  heroSubtitle: {
    fontSize: '18px',
    color: '#666',
    marginBottom: '30px',
    maxWidth: '600px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  heroButton: {
    fontSize: '18px',
    padding: '15px 40px',
  },
  features: {
    marginBottom: '40px',
  },
  sectionTitle: {
    textAlign: 'center',
    marginBottom: '40px',
    color: '#333',
    fontSize: '28px',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
  },
  featureCard: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s',
  },
  featureIcon: {
    fontSize: '40px',
    marginBottom: '20px',
  },
  featureTitle: {
    marginBottom: '15px',
    color: '#007bff',
  },
  cta: {
    textAlign: 'center',
    padding: '50px',
    backgroundColor: '#007bff',
    color: 'white',
    borderRadius: '15px',
  },
  ctaTitle: {
    fontSize: '32px',
    marginBottom: '20px',
  },
  ctaText: {
    fontSize: '18px',
    marginBottom: '30px',
    maxWidth: '600px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  ctaButton: {
    backgroundColor: 'white',
    color: '#007bff',
    fontSize: '18px',
    padding: '15px 40px',
  }
};

export default HomePage;