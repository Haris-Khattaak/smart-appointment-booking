// Utility functions for localStorage operations

export const saveBooking = (booking) => {
  const existingBookings = JSON.parse(localStorage.getItem('doctorBookings')) || [];
  const updatedBookings = [...existingBookings, booking];
  localStorage.setItem('doctorBookings', JSON.stringify(updatedBookings));
  return booking;
};

export const getBookings = () => {
  return JSON.parse(localStorage.getItem('doctorBookings')) || [];
};

export const updateBookingStatus = (bookingId, newStatus) => {
  const bookings = getBookings();
  const updatedBookings = bookings.map(booking => {
    if (booking.id === bookingId) {
      return { ...booking, status: newStatus };
    }
    return booking;
  });
  localStorage.setItem('doctorBookings', JSON.stringify(updatedBookings));
  return updatedBookings;
};

export const getBookedSlots = (date) => {
  const bookings = getBookings();
  return bookings.filter(booking => 
    booking.date === date && booking.status !== 'cancelled'
  );
};