import React, { useState, useEffect } from 'react';
import ServiceSelection from '../components/User/ServiceSelection';
import DatePicker from '../components/User/DatePicker';
import TimeSlotPicker from '../components/User/TimeSlotPicker';
import UserDetailsForm from '../components/User/UserDetailsForm';
import BookingConfirmation from '../components/User/BookingConfirmation';
import '../styles/App.css';

function BookingPage() {
  // Available services
  const services = [
    {
      id: 'general',
      name: 'General Physician',
      description: 'For general health checkups and common illnesses',
      duration: 15,
      icon: '👨‍⚕️'
    },
    {
      id: 'cardiologist',
      name: 'Cardiologist',
      description: 'Heart specialist for cardiac issues',
      duration: 30,
      icon: '❤️'
    },
    {
      id: 'dermatologist',
      name: 'Dermatologist',
      description: 'Skin, hair, and nail specialist',
      duration: 20,
      icon: '🔬'
    },
    {
      id: 'pediatrician',
      name: 'Pediatrician',
      description: 'Child healthcare specialist',
      duration: 20,
      icon: '👶'
    }
  ];

  // Step management
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [userDetails, setUserDetails] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([]);

  // Load booked slots from localStorage
  useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem('doctorBookings')) || [];
    setBookedSlots(savedBookings);
  }, []);

  const handleServiceSelect = (serviceId) => {
    setSelectedService(serviceId);
    if (step === 1) setStep(2);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date.toISOString());
    if (step === 2) setStep(3);
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    if (step === 3) setStep(4);
  };

  const handleUserDetailsSubmit = (details) => {
    setUserDetails(details);
    setStep(5);
  };

  const handleConfirmBooking = () => {
    // Create booking object
    const booking = {
      id: `booking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      serviceId: selectedService,
      serviceName: services.find(s => s.id === selectedService)?.name || 'Unknown',
      date: selectedDate.split('T')[0],
      time: selectedTime,
      userDetails: userDetails,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    // Save to localStorage
    const existingBookings = JSON.parse(localStorage.getItem('doctorBookings')) || [];
    const updatedBookings = [...existingBookings, booking];
    localStorage.setItem('doctorBookings', JSON.stringify(updatedBookings));

    // Show success message
    alert('Booking confirmed successfully! Your booking ID: ' + booking.id);
    
    // Reset form
    setStep(1);
    setSelectedService('');
    setSelectedDate('');
    setSelectedTime('');
    setUserDetails(null);
  };

  const handleEdit = () => {
    setStep(4); // Go back to user details form
  };

  const getServiceName = () => {
    const service = services.find(s => s.id === selectedService);
    return service ? service.name : '';
  };

  return (
    <div className="container">
      <h1 style={styles.mainTitle}>Book Doctor Appointment</h1>
      
      {/* Progress Bar */}
      <div style={styles.progressBar}>
        {[1, 2, 3, 4, 5].map((stepNumber) => (
          <div key={stepNumber} style={styles.progressStep}>
            <div style={{
              ...styles.progressCircle,
              ...(step >= stepNumber ? styles.activeCircle : {})
            }}>
              {stepNumber}
            </div>
            <div style={styles.progressLabel}>
              {stepNumber === 1 && 'Service'}
              {stepNumber === 2 && 'Date'}
              {stepNumber === 3 && 'Time'}
              {stepNumber === 4 && 'Details'}
              {stepNumber === 5 && 'Confirm'}
            </div>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div style={styles.content}>
        {step === 1 && (
          <ServiceSelection
            services={services}
            selectedService={selectedService}
            onSelect={handleServiceSelect}
          />
        )}

        {step === 2 && (
          <>
            <div style={styles.stepInfo}>
              <h3>Selected: {getServiceName()}</h3>
              <button 
                onClick={() => setStep(1)}
                style={styles.changeButton}
              >
                Change
              </button>
            </div>
            <DatePicker
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
            />
          </>
        )}

        {step === 3 && (
          <>
            <div style={styles.stepInfo}>
              <h3>Selected: {getServiceName()} on {
                selectedDate ? new Date(selectedDate).toLocaleDateString() : ''
              }</h3>
              <button 
                onClick={() => setStep(2)}
                style={styles.changeButton}
              >
                Change
              </button>
            </div>
            <TimeSlotPicker
              slots={[]}
              bookedSlots={bookedSlots}
              selectedSlot={selectedTime}
              onSlotSelect={handleTimeSelect}
            />
          </>
        )}

        {step === 4 && (
          <>
            <div style={styles.stepInfo}>
              <h3>Selected: {getServiceName()} on {
                selectedDate ? new Date(selectedDate).toLocaleDateString() : ''
              } at {selectedTime}</h3>
              <button 
                onClick={() => setStep(3)}
                style={styles.changeButton}
              >
                Change
              </button>
            </div>
            <UserDetailsForm onSubmit={handleUserDetailsSubmit} />
          </>
        )}

        {step === 5 && userDetails && (
          <BookingConfirmation
            bookingDetails={{
              serviceName: getServiceName(),
              date: selectedDate,
              time: selectedTime,
              userDetails: userDetails
            }}
            onConfirm={handleConfirmBooking}
            onEdit={handleEdit}
          />
        )}
      </div>

      {/* Navigation Buttons */}
      {step > 1 && step < 5 && (
        <div style={styles.navigation}>
          <button
            onClick={() => setStep(step - 1)}
            className="btn btn-secondary"
            style={styles.navButton}
          >
            ← Back
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  mainTitle: {
    textAlign: 'center',
    marginBottom: '40px',
    color: '#333',
  },
  progressBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '40px',
    position: 'relative',
  },
  progressBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '40px',
    position: 'relative',
  },
  '::before': {
    content: '""',
    position: 'absolute',
    top: '20px',
    left: '10%',
    right: '10%',
    height: '2px',
    backgroundColor: '#e0e0e0',
    zIndex: -1,
  },
  progressStep: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    flex: 1,
  },
  progressCircle: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#e0e0e0',
    color: '#666',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    marginBottom: '10px',
    transition: 'all 0.3s',
  },
  activeCircle: {
    backgroundColor: '#007bff',
    color: 'white',
  },
  progressLabel: {
    fontSize: '12px',
    color: '#666',
    textAlign: 'center',
  },
  content: {
    marginBottom: '30px',
  },
  stepInfo: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    padding: '15px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
  },
  changeButton: {
    background: 'none',
    border: '1px solid #007bff',
    color: '#007bff',
    padding: '5px 15px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  navigation: {
    display: 'flex',
    justifyContent: 'space-between',
  },
  navButton: {
    minWidth: '100px',
  }
};

export default BookingPage;