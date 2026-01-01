import React from 'react';
import StatusChanger from './StatusChanger';
import '../../styles/App.css';

function BookingList({ bookings, onStatusChange }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'approved': return '#28a745';
      case 'pending': return '#ffc107';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  };

  if (bookings.length === 0) {
    return (
      <div className="card">
        <h3 style={styles.title}>Bookings</h3>
        <div style={styles.emptyState}>
          <p>No bookings found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 style={styles.title}>Bookings ({bookings.length})</h3>
      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Patient</th>
              <th style={styles.th}>Service</th>
              <th style={styles.th}>Date & Time</th>
              <th style={styles.th}>Contact</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id} style={styles.tr}>
                <td style={styles.td}>{booking.id.substring(0, 8)}</td>
                <td style={styles.td}>
                  <div style={styles.patientInfo}>
                    <strong>{booking.userDetails.name}</strong>
                    {booking.userDetails.age && (
                      <span style={styles.age}>Age: {booking.userDetails.age}</span>
                    )}
                  </div>
                </td>
                <td style={styles.td}>{booking.serviceName}</td>
                <td style={styles.td}>
                  <div>{formatDate(booking.date)}</div>
                  <div style={styles.time}>{booking.time}</div>
                </td>
                <td style={styles.td}>
                  <div>{booking.userDetails.email}</div>
                  <div style={styles.phone}>{booking.userDetails.phone}</div>
                </td>
                <td style={styles.td}>
                  <span style={{
                    ...styles.statusBadge,
                    backgroundColor: getStatusColor(booking.status)
                  }}>
                    {booking.status.toUpperCase()}
                  </span>
                </td>
                <td style={styles.td}>
                  <StatusChanger
                    currentStatus={booking.status}
                    bookingId={booking.id}
                    onStatusChange={onStatusChange}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  title: {
    marginBottom: '20px',
    color: '#333',
  },
  emptyState: {
    textAlign: 'center',
    padding: '40px',
    color: '#666',
  },
  tableContainer: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    backgroundColor: '#f8f9fa',
    padding: '12px',
    textAlign: 'left',
    borderBottom: '2px solid #dee2e6',
    color: '#495057',
    fontWeight: 'bold',
  },
  tr: {
    borderBottom: '1px solid #dee2e6',
  },
  td: {
    padding: '12px',
    verticalAlign: 'top',
  },
  patientInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  age: {
    fontSize: '12px',
    color: '#666',
    marginTop: '2px',
  },
  time: {
    fontSize: '12px',
    color: '#007bff',
    fontWeight: 'bold',
  },
  phone: {
    fontSize: '12px',
    color: '#666',
  },
  statusBadge: {
    padding: '4px 8px',
    borderRadius: '4px',
    color: 'white',
    fontSize: '12px',
    fontWeight: 'bold',
    display: 'inline-block',
  }
};

export default BookingList;