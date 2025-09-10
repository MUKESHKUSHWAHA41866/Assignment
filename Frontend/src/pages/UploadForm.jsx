// src/pages/UploadForm.jsx
import React, { useState } from 'react';
import API from '../api';

export default function UploadForm({ onUploaded }){
  const [form, setForm] = useState({ name:'', patientId:'', email:'', note:'' });
  const [image, setImage] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if(!image){ alert('Attach image'); return; }
    const fd = new FormData();
    fd.append('image', image);
    fd.append('name', form.name);
    fd.append('patientId', form.patientId);
    fd.append('email', form.email);
    fd.append('note', form.note);
    try {
      await API.post('/submissions/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      alert('Uploaded');
      setForm({ name:'', patientId:'', email:'', note:'' });
      setImage(null);
      if(onUploaded) onUploaded();
    } catch(e){ alert(e.response?.data?.message || 'Upload error'); }
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow max-w-lg">
      <h3 className="font-semibold mb-2">Upload Teeth Photo</h3>
      <input className="w-full p-2 border mb-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
      <input className="w-full p-2 border mb-2" placeholder="Patient ID" value={form.patientId} onChange={e=>setForm({...form, patientId:e.target.value})} />
      <input className="w-full p-2 border mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
      <textarea className="w-full p-2 border mb-2" placeholder="Notes" value={form.note} onChange={e=>setForm({...form, note:e.target.value})} />
      <input type="file" accept="image/*" onChange={e=>setImage(e.target.files[0])} />
      <div className="mt-3">
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Upload</button>
      </div>
    </form>
  );
}
