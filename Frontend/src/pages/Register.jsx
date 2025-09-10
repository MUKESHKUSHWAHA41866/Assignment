// src/pages/Register.jsx
import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'patient' });
  const nav = useNavigate();
  const handle = async (e) => {
    e.preventDefault();
    try {
      await API.post('/auth/register', form);
      alert('Registered - now login');
      nav('/login');
    } catch(e){ alert(e.response?.data?.message || 'Error'); }
  };
  return (
    <form className="max-w-md mx-auto bg-white p-6 rounded shadow" onSubmit={handle}>
      <h2 className="text-lg font-bold mb-4">Register</h2>
      <input className="w-full p-2 border mb-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
      <input className="w-full p-2 border mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
      <input type="password" className="w-full p-2 border mb-2" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
      <select className="w-full p-2 border mb-2" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
        <option value="patient">Patient</option>
        <option value="admin">Admin</option>
      </select>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Register</button>
    </form>
  );
}
