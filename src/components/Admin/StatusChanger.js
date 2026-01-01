import React, { useState } from 'react';
import '../../styles/App.css';

function StatusChanger({ currentStatus, bookingId, onStatusChange }) {
  const [isChanging, setIsChanging] = useState(false);

  const handleStatusChange = (newStatus) => {
    onStatusChange(bookingId, newStatus);
    setIsChanging(false);
  };

  const getStatusOptions = () => {
    const allStatuses = ['pending', 'approved', 'cancelled'];
    return allStatuses.filter(status => status !== currentStatus);
  };

  if (isChanging) {
    return (
      <div style={styles.dropdown}>
        <select
          onChange={(e) => handleStatusChange(e.target.value)}
          style={styles.select}
          defaultValue=""
        >
          <option value="" disabled>Change to...</option>
          {getStatusOptions().map(status => (
            <option key={status} value={status}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </option>
          ))}
        </select>
        <button 
          onClick={() => setIsChanging(false)}
          style={styles.cancelBtn}
        >
          ×
        </button>
      </div>
    );
  }

  return (
    <button 
      onClick={() => setIsChanging(true)}
      className="btn btn-secondary"
      style={styles.changeBtn}
    >
      Change Status
    </button>
  );
}

const styles = {
  dropdown: {
    display: 'flex',
    gap: '5px',
  },
  select: {
    padding: '5px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    minWidth: '120px',
  },
  cancelBtn: {
    padding: '5px 10px',
    border: 'none',
    backgroundColor: '#dc3545',
    color: 'white',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  changeBtn: {
    padding: '5px 10px',
    fontSize: '12px',
  }
};

export default StatusChanger;