import React, { useEffect, useState } from 'react';
import API from '../api';
import styles from '../styles/myBookingStyles';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    API.get('/bookings/me').then((res) => setBookings(res.data));
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>My Bookings</h2>
      
      {bookings.length === 0 ? (
        <p style={styles.noBookings}>No bookings found.</p>
      ) : (
        <div style={styles.cardContainer}>
          {bookings.map(b => (
            <div key={b._id} style={styles.card}>
              <p><strong>Date:</strong> {b.date}</p>
              <p><strong>Slot:</strong> {b.slot}</p>
              <p><strong>Booked At:</strong> {new Date(b.createdAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
