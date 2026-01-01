import React from 'react';
import '../../styles/App.css';

function DatePicker({ selectedDate, onDateSelect }) {
  // Generate next 7 days
  const getDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const dates = getDates();

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  return (
    <div className="card">
      <h2 style={styles.title}>Select Date</h2>
      <div style={styles.datesContainer}>
        {dates.map((date, index) => {
          const isSelected = selectedDate && 
            date.toDateString() === new Date(selectedDate).toDateString();
          
          return (
            <button
              key={index}
              onClick={() => onDateSelect(date)}
              style={{
                ...styles.dateButton,
                ...(isSelected ? styles.selectedDate : {}),
                ...(isToday(date) ? styles.todayDate : {})
              }}
            >
              <div style={styles.weekday}>
                {date.toLocaleDateString('en-US', { weekday: 'short' })}
              </div>
              <div style={styles.day}>{date.getDate()}</div>
              <div style={styles.month}>
                {date.toLocaleDateString('en-US', { month: 'short' })}
              </div>
              {isToday(date) && (
                <div style={styles.todayLabel}>Today</div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  title: {
    marginBottom: '20px',
    color: '#333',
  },
  datesContainer: {
    display: 'flex',
    gap: '10px',
    overflowX: 'auto',
    padding: '10px 0',
  },
  dateButton: {
    minWidth: '100px',
    padding: '15px 10px',
    border: '2px solid #e0e0e0',
    borderRadius: '10px',
    backgroundColor: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  selectedDate: {
    borderColor: '#007bff',
    backgroundColor: '#f0f8ff',
  },
  todayDate: {
    borderColor: '#28a745',
  },
  weekday: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '5px',
  },
  day: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '5px',
  },
  month: {
    fontSize: '14px',
    color: '#666',
  },
  todayLabel: {
    marginTop: '5px',
    fontSize: '10px',
    backgroundColor: '#28a745',
    color: 'white',
    padding: '2px 5px',
    borderRadius: '3px',
  }
};

export default DatePicker;