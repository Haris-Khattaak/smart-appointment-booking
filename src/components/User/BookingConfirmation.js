import React from 'react';
import '../../styles/App.css';

function BookingConfirmation({ bookingDetails, onConfirm, onEdit }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="card">
      <h2 style={styles.title}>Confirm Your Appointment</h2>
      
      <div style={styles.confirmationBox}>
        <div style={styles.detailsSection}>
          <h3 style={styles.sectionTitle}>Appointment Details</h3>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Doctor Type:</span>
            <span style={styles.detailValue}>{bookingDetails.serviceName}</span>
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Date:</span>
            <span style={styles.detailValue}>{formatDate(bookingDetails.date)}</span>
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Time:</span>
            <span style={styles.detailValue}>{bookingDetails.time}</span>
          </div>
        </div>

        <div style={styles.detailsSection}>
          <h3 style={styles.sectionTitle}>Your Information</h3>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Name:</span>
            <span style={styles.detailValue}>{bookingDetails.userDetails.name}</span>
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Email:</span>
            <span style={styles.detailValue}>{bookingDetails.userDetails.email}</span>
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Phone:</span>
            <span style={styles.detailValue}>{bookingDetails.userDetails.phone}</span>
          </div>
          {bookingDetails.userDetails.reason && (
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Reason:</span>
              <span style={styles.detailValue}>{bookingDetails.userDetails.reason}</span>
            </div>
          )}
        </div>
      </div>

      <div style={styles.buttonGroup}>
        <button 
          onClick={onEdit}
          className="btn btn-secondary"
          style={styles.button}
        >
          Edit Details
        </button>
        <button 
          onClick={onConfirm}
          className="btn btn-primary"
          style={styles.button}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

const styles = {
  title: {
    marginBottom: '20px',
    color: '#333',
  },
  confirmationBox: {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px',
  },
  detailsSection: {
    marginBottom: '20px',
  },
  sectionTitle: {
    fontSize: '18px',
    color: '#007bff',
    marginBottom: '10px',
    paddingBottom: '5px',
    borderBottom: '2px solid #007bff',
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px',
    padding: '5px 0',
  },
  detailLabel: {
    fontWeight: 'bold',
    color: '#555',
  },
  detailValue: {
    color: '#333',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'flex-end',
  },
  button: {
    minWidth: '150px',
  }
};

export default BookingConfirmation;