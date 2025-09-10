// src/pages/Login.jsx
import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [form, setForm] = useState({ email:'', password:'' });
  const nav = useNavigate();
  const handle = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      alert('Logged in');
      if(res.data.user.role === 'admin') nav('/admin');
      else nav('/patient');
    } catch(e){ alert(e.response?.data?.message || 'Error'); }
  };
  return (
    <form className="max-w-md mx-auto bg-white p-6 rounded shadow" onSubmit={handle}>
      <h2 className="text-lg font-bold mb-4">Login</h2>
      <input className="w-full p-2 border mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
      <input type="password" className="w-full p-2 border mb-2" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
      <button className="bg-green-600 text-white px-4 py-2 rounded">Login</button>
    </form>
  );
}
