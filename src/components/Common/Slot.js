import React from 'react';
import '../../styles/App.css';

function Slot({ time, isBooked, isSelected, onClick }) {
  return (
    <button
      onClick={onClick}
      disabled={isBooked}
      style={{
        ...styles.slot,
        ...(isBooked ? styles.booked : {}),
        ...(isSelected ? styles.selected : {}),
      }}
    >
      {time}
      {isBooked && <span style={styles.bookedBadge}>Booked</span>}
    </button>
  );
}

const styles = {
  slot: {
    padding: '10px 20px',
    margin: '5px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    backgroundColor: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  booked: {
    backgroundColor: '#f8f9fa',
    color: '#6c757d',
    cursor: 'not-allowed',
    position: 'relative',
  },
  selected: {
    backgroundColor: '#007bff',
    color: 'white',
    borderColor: '#007bff',
  },
  bookedBadge: {
    position: 'absolute',
    top: '-5px',
    right: '-5px',
    backgroundColor: '#dc3545',
    color: 'white',
    fontSize: '10px',
    padding: '2px 5px',
    borderRadius: '3px',
  }
};

export default Slot;