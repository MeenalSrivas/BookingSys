import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Admin() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    API.get('/bookings/all')
      .then(res => setBookings(res.data))
      .catch(err => {
        setError(err.response?.data?.error?.message || 'Access denied');
      });
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>All Bookings (Admin)</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {bookings.length > 0 ? (
        <table border="1" cellPadding="10" style={{ width: '100%', marginTop: '1rem' }}>
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Email</th>
              <th>Date</th>
              <th>Slot</th>
              <th>Booked At</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(b => (
              <tr key={b._id}>
                <td>{b.patientId?.name || 'Unknown'}</td>
                <td>{b.patientId?.email || 'Unknown'}</td>
                <td>{b.date}</td>
                <td>{b.slot}</td>
                <td>{new Date(b.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : !error && <p>No bookings yet.</p>}
    </div>
  );
}
