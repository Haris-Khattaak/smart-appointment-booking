import React from 'react';
import Slot from '../Common/Slot';
import '../../styles/App.css';

function TimeSlotPicker({ slots, bookedSlots, selectedSlot, onSlotSelect }) {
  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const checkIfBooked = (slot) => {
    if (!bookedSlots) return false;
    return bookedSlots.some(booked => 
      booked.time === slot && booked.date === new Date().toISOString().split('T')[0]
    );
  };

  return (
    <div className="card">
      <h2 style={styles.title}>Select Time Slot</h2>
      <div style={styles.slotsGrid}>
        {timeSlots.map((slot) => {
          const isBooked = checkIfBooked(slot);
          const isSelected = selectedSlot === slot;
          
          return (
            <Slot
              key={slot}
              time={slot}
              isBooked={isBooked}
              isSelected={isSelected}
              onClick={() => !isBooked && onSlotSelect(slot)}
            />
          );
        })}
      </div>
      {selectedSlot && (
        <div style={styles.selectedInfo}>
          Selected time: <strong>{selectedSlot}</strong>
        </div>
      )}
    </div>
  );
}

const styles = {
  title: {
    marginBottom: '20px',
    color: '#333',
  },
  slotsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    gap: '10px',
  },
  selectedInfo: {
    marginTop: '20px',
    padding: '10px',
    backgroundColor: '#e7f3ff',
    borderRadius: '5px',
    textAlign: 'center',
  }
};

export default TimeSlotPicker;