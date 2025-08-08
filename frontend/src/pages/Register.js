import React, { useState } from 'react';
import API from '../api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '',role: 'patient' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/register', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      window.location.href = res.data.role === 'admin' ? '/admin' : '/dashboard';
    } catch (err) {
      alert(err.response?.data?.error?.message || 'Login failed.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      
      <div>
        <label><input type="radio" name="role" value="patient" checked={form.role === 'patient'} onChange={(e) => setForm({ ...form, role: e.target.value })} /> Patient</label>
        <label><input type="radio" name="role" value="admin" checked={form.role === 'admin'} onChange={(e) => setForm({ ...form, role: e.target.value })} /> Admin</label>
      </div>
      <button type="submit">Register</button>
    </form>
  );
}
