import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.title}>Welcome to the Appointment App</h1>
        <p style={styles.subtitle}>Book your appointment in just a few clicks</p>
        <div style={styles.buttonContainer}>
          <button style={styles.button} onClick={() => navigate('/login')}>Login</button>
          <button style={{ ...styles.button, backgroundColor: '#1d4ed8' }} onClick={() => navigate('/register')}>Register</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    height: '100vh',
    display: 'flex',
    background: 'linear-gradient(to right, #f0f4ff, #dbeafe)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    background: '#fff',
    padding: '3rem',
    borderRadius: '12px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    textAlign: 'center',
    maxWidth: '500px',
    width: '100%',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1rem',
    color: '#555',
    marginBottom: '2rem',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
  },
  button: {
    backgroundColor: '#111827',
    color: '#fff',
    padding: '0.8rem 2rem',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'transform 0.2s ease',
  },
};
