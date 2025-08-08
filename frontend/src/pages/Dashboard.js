import React, { useState } from 'react';
import API from '../api';

export default function Dashboard() {
  const [slot, setSlot] = useState('');
  const [date, setDate] = useState('');
  const [bookings, setBookings] = useState(null); // null = not loaded

  const book = async () => {
    try {
      await API.post('/bookings', { slot, date });
      alert('Booking successful!');
      window.location.href = '/my-bookings'
    } catch (err) {
      console.error(err.response?.data);
      alert(err.response?.data?.error?.message || 'Booking failed.');
    }
  };

  const loadMyBookings = async () => {
    try {
      const res = await API.get('/bookings/me');
      setBookings(res.data);
      window.location.href = '/my-bookings'; 
    } catch (err) {
      alert('Error fetching bookings');
    }
  };

  return (
    <div style={styles.wrapper}>
      <h2>Book a New Appointment</h2>
      <input
        placeholder="Date (YYYY-MM-DD)"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        style={styles.input}
      />
      <input
        placeholder="Slot (e.g. 10AM-11AM)"
        value={slot}
        onChange={(e) => setSlot(e.target.value)}
        style={styles.input}
      />
      <button onClick={book} style={styles.button}>Book</button>

      <hr style={{ margin: '2rem 0' }} />

      <h2>My Bookings</h2>
      <button onClick={loadMyBookings} style={{ ...styles.button, backgroundColor: '#1d4ed8' }}>
        View My Bookings
      </button>

      {bookings !== null && bookings.length === 0 && (
  <p style={{ marginTop: '1rem' }}>No bookings found.</p>
)}
    </div>
  );
}

const styles = {
  wrapper: {
    padding: '2rem',
    textAlign: 'center',
  },
  input: {
    margin: '0.5rem',
    padding: '0.5rem',
    width: '200px',
  },
  button: {
    padding: '0.6rem 1.5rem',
    marginTop: '1rem',
    backgroundColor: '#111827',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    marginTop: '1rem',
  },
};
