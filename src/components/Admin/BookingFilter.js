import React, { useState } from 'react';
import '../../styles/App.css';

function BookingFilter({ onFilter }) {
  const [filterDate, setFilterDate] = useState('');

  const handleDateChange = (e) => {
    const date = e.target.value;
    setFilterDate(date);
    onFilter(date);
  };

  const handleClearFilter = () => {
    setFilterDate('');
    onFilter('');
  };

  return (
    <div className="card">
      <h3 style={styles.title}>Filter Bookings</h3>
      <div style={styles.filterContainer}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Filter by Date:</label>
          <input
            type="date"
            value={filterDate}
            onChange={handleDateChange}
            style={styles.input}
          />
        </div>
        {filterDate && (
          <button 
            onClick={handleClearFilter}
            className="btn btn-secondary"
            style={styles.clearBtn}
          >
            Clear Filter
          </button>
        )}
      </div>
      {filterDate && (
        <div style={styles.filterInfo}>
          Showing bookings for: <strong>{new Date(filterDate).toLocaleDateString()}</strong>
        </div>
      )}
    </div>
  );
}

const styles = {
  title: {
    marginBottom: '15px',
    color: '#333',
  },
  filterContainer: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '15px',
    flexWrap: 'wrap',
  },
  inputGroup: {
    flex: 1,
    minWidth: '200px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold',
    color: '#555',
  },
  input: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px',
  },
  clearBtn: {
    height: '40px',
  },
  filterInfo: {
    marginTop: '15px',
    padding: '10px',
    backgroundColor: '#e7f3ff',
    borderRadius: '5px',
  }
};

export default BookingFilter;