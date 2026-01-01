import React, { useState, useEffect } from 'react';
import BookingList from './BookingList';
import BookingFilter from './BookingFilter';
import '../../styles/App.css';

function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [filterDate, setFilterDate] = useState('');

  useEffect(() => {
    // Load bookings from localStorage
    const savedBookings = JSON.parse(localStorage.getItem('doctorBookings')) || [];
    setBookings(savedBookings);
    setFilteredBookings(savedBookings);
  }, []);

  const handleFilter = (date) => {
    setFilterDate(date);
    if (!date) {
      setFilteredBookings(bookings);
    } else {
      const filtered = bookings.filter(booking => 
        booking.date === date
      );
      setFilteredBookings(filtered);
    }
  };

  const handleStatusChange = (bookingId, newStatus) => {
    const updatedBookings = bookings.map(booking => {
      if (booking.id === bookingId) {
        return { ...booking, status: newStatus };
      }
      return booking;
    });
    
    setBookings(updatedBookings);
    setFilteredBookings(
      filterDate 
        ? updatedBookings.filter(b => b.date === filterDate)
        : updatedBookings
    );
    
    // Save to localStorage
    localStorage.setItem('doctorBookings', JSON.stringify(updatedBookings));
  };

  const getStats = () => {
    return {
      total: bookings.length,
      pending: bookings.filter(b => b.status === 'pending').length,
      approved: bookings.filter(b => b.status === 'approved').length,
      cancelled: bookings.filter(b => b.status === 'cancelled').length,
    };
  };

  const stats = getStats();

  return (
    <div className="container">
      <h1 style={styles.title}>Admin Dashboard</h1>
      
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <h3 style={styles.statNumber}>{stats.total}</h3>
          <p style={styles.statLabel}>Total Bookings</p>
        </div>
        <div style={{...styles.statCard, ...styles.pending}}>
          <h3 style={styles.statNumber}>{stats.pending}</h3>
          <p style={styles.statLabel}>Pending</p>
        </div>
        <div style={{...styles.statCard, ...styles.approved}}>
          <h3 style={styles.statNumber}>{stats.approved}</h3>
          <p style={styles.statLabel}>Approved</p>
        </div>
        <div style={{...styles.statCard, ...styles.cancelled}}>
          <h3 style={styles.statNumber}>{stats.cancelled}</h3>
          <p style={styles.statLabel}>Cancelled</p>
        </div>
      </div>

      <BookingFilter onFilter={handleFilter} />
      
      <BookingList 
        bookings={filteredBookings}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}

const styles = {
  title: {
    marginBottom: '30px',
    color: '#333',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  statCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  pending: {
    borderTop: '4px solid #ffc107',
  },
  approved: {
    borderTop: '4px solid #28a745',
  },
  cancelled: {
    borderTop: '4px solid #dc3545',
  },
  statNumber: {
    fontSize: '36px',
    fontWeight: 'bold',
    marginBottom: '5px',
  },
  statLabel: {
    color: '#666',
    fontSize: '14px',
  }
};

export default AdminDashboard;