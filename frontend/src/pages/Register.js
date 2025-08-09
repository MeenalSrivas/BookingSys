import React, { useState } from 'react';
import API from '../api';
import styles from '../styles/authStyles';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '',role: 'patient' });
  const [err, setErr] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [focus, setFocus] = useState({ name: false, email: false, password: false });

  const onChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    if (!form.name || !form.email || !form.password) {
      return setErr('Please fill in all fields.');
    }
    try {
      setSubmitting(true);
      const res = await API.post('/auth/register', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      window.location.href = res.data.role === 'admin' ? '/admin' : '/dashboard';
    } catch (error) {
      setErr(error?.response?.data?.error?.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Create your account</h1>
          <p style={styles.subtitle}>It takes less than a minute</p>
        </div>

        {err && <div style={styles.error}>{err}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>Full name</label>
          <input
            style={{ 
              ...styles.input, 
              ...(focus.name ? styles.inputFocus : {}) 
            }}
            value={form.name}
            onFocus={() => setFocus(f => ({ ...f, name: true }))}
            onBlur={() => setFocus(f => ({ ...f, name: false }))}
            onChange={onChange('name')}
            placeholder="Jane Doe"
          />

          <label style={styles.label}>Email</label>
          <input
            style={{ 
              ...styles.input, 
              ...(focus.email ? styles.inputFocus : {}) 
            }}
            value={form.email}
            onFocus={() => setFocus(f => ({ ...f, email: true }))}
            onBlur={() => setFocus(f => ({ ...f, email: false }))}
            onChange={onChange('email')}
            placeholder="jane@example.com"
          />

          <label style={styles.label}>Password</label>
          <input
            type="password"
            style={{ 
              ...styles.input, 
              ...(focus.password ? styles.inputFocus : {}) 
            }}
            value={form.password}
            onFocus={() => setFocus(f => ({ ...f, password: true }))}
            onBlur={() => setFocus(f => ({ ...f, password: false }))}
            onChange={onChange('password')}
            placeholder="••••••••"
          />

          <div style={styles.radioGroup}>
            <label>
              <input
                type="radio"
                name="role"
                value="patient"
                checked={form.role === 'patient'}
                onChange={onChange('role')}
              />{' '}
              Patient
            </label>
            <label>
              <input
                type="radio"
                name="role"
                value="admin"
                checked={form.role === 'admin'}
                onChange={onChange('role')}
              />{' '}
              Admin
            </label>
          </div>

          <div style={styles.actions}>
            <button
              type="submit"
              style={{ 
                ...styles.button, 
                ...(submitting ? styles.buttonDisabled : {}) 
              }}
              disabled={submitting}
            >
              {submitting ? 'Creating…' : 'Register'}
            </button>
          </div>
        </form>

        <p style={styles.helper}>
          Already have an account?
          <button
            onClick={() => (window.location.href = '/login')}
            style={styles.linkBtn}
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
