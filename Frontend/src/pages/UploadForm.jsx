// src/pages/UploadForm.jsx
// import React, { useState } from 'react';
// import API from '../api';

// export default function UploadForm({ onUploaded }){
//   const [form, setForm] = useState({ name:'', patientId:'', email:'', note:'' });
//   const [image, setImage] = useState(null);

//   const submit = async (e) => {
//     e.preventDefault();
//     if(!image){ alert('Attach image'); return; }
//     const fd = new FormData();
//     fd.append('image', image);
//     fd.append('name', form.name);
//     fd.append('patientId', form.patientId);
//     fd.append('email', form.email);
//     fd.append('note', form.note);
//     try {
//       await API.post('/submissions/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
//       alert('Uploaded');
//       setForm({ name:'', patientId:'', email:'', note:'' });
//       setImage(null);
//       if(onUploaded) onUploaded();
//     } catch(e){ alert(e.response?.data?.message || 'Upload error'); }
//   };

//   return (
//     <form onSubmit={submit} className="bg-white p-4 rounded shadow max-w-lg">
//       <h3 className="font-semibold mb-2">Upload Teeth Photo</h3>
//       <input className="w-full p-2 border mb-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
//       <input className="w-full p-2 border mb-2" placeholder="Patient ID" value={form.patientId} onChange={e=>setForm({...form, patientId:e.target.value})} />
//       <input className="w-full p-2 border mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
//       <textarea className="w-full p-2 border mb-2" placeholder="Notes" value={form.note} onChange={e=>setForm({...form, note:e.target.value})} />
//       <input type="file" accept="image/*" onChange={e=>setImage(e.target.files[0])} />
//       <div className="mt-3">
//         <button className="bg-blue-600 text-white px-4 py-2 rounded">Upload</button>
//       </div>
//     </form>
//   );
// }




import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import API from '../api';

export default function UploadForm({ onUploaded }){
  const [form, setForm] = useState({ name:'', patientId:'', email:'', note:'' });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const fileRef = useRef();

  // unchanged submit logic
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
      setPreview(null);
      if(onUploaded) onUploaded();
    } catch(e){ alert(e.response?.data?.message || 'Upload error'); }
  };

  // UI-only helpers (do not change backend logic)
  const handleFile = (f) => {
    if(!f) return;
    setImage(f);
    try { setPreview(URL.createObjectURL(f)); } catch { setPreview(null); }
  };

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="max-w-2xl mx-auto rounded-2xl p-6 relative z-10 bg-gradient-to-br from-white/8 via-white/6 to-white/4 border border-white/10 backdrop-blur-md shadow-xl"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-800">Upload Teeth Photo</h3>
          <p className="text-sm text-slate-500">Add patient details & attach a clear teeth image.</p>
        </div>
        <div className="text-xs text-slate-400">Tip: Good lighting = better annotation</div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <label className="block">
            <span className="text-sm text-slate-600">Name</span>
            <input
              value={form.name}
              onChange={e=>setForm({...form, name:e.target.value})}
              placeholder="Patient name"
              className="mt-2 w-full rounded-lg bg-white/95 border border-slate-200 px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-sm text-slate-600">Patient ID</span>
            <input
              value={form.patientId}
              onChange={e=>setForm({...form, patientId:e.target.value})}
              placeholder="e.g. P-12345"
              className="mt-2 w-full rounded-lg bg-white/95 border border-slate-200 px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-sm text-slate-600">Email</span>
            <input
              value={form.email}
              onChange={e=>setForm({...form, email:e.target.value})}
              placeholder="patient@example.com"
              className="mt-2 w-full rounded-lg bg-white/95 border border-slate-200 px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-sm text-slate-600">Notes</span>
            <textarea
              value={form.note}
              onChange={e=>setForm({...form, note:e.target.value})}
              placeholder="Additional details or instructions"
              className="mt-2 w-full rounded-lg bg-white/95 border border-slate-200 px-3 py-2 h-28 text-slate-900 placeholder-slate-400 resize-none focus:outline-none"
            />
          </label>
        </div>

        <div>
          <div
            onDragOver={(e)=>e.preventDefault()}
            onDrop={(e)=>{ e.preventDefault(); const f = e.dataTransfer.files[0]; handleFile(f); }}
            className="relative rounded-lg border-2 border-dashed border-slate-200 p-4 flex flex-col items-center justify-center bg-white"
            style={{ minHeight: 240 }}
          >
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={e=>handleFile(e.target.files[0])}
              className="hidden"
            />

            {!preview ? (
              <div className="text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 10l5-5 5 5" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 5v12" />
                </svg>
                <p className="mt-2 text-sm text-slate-600">Drag & drop image here, or</p>
                <motion.button
                  type="button"
                  onClick={()=>fileRef.current?.click()}
                  whileTap={{ scale: 0.98 }}
                  className="mt-3 inline-flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-indigo-500 to-pink-500 text-white rounded-md shadow-sm"
                >
                  Choose File
                </motion.button>
                <p className="mt-3 text-xs text-slate-400">Accepted: JPG, PNG — try to keep below 5MB</p>
              </div>
            ) : (
              <div className="w-full">
                <div className="relative">
                  <img src={preview} alt="preview" className="w-full rounded-lg object-cover max-h-60" />
                  <button
                    type="button"
                    onClick={() => { setImage(null); setPreview(null); }}
                    className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded-full shadow"
                    title="Remove"
                  >✕</button>
                </div>

                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={()=>fileRef.current?.click()} className="flex-1 px-3 py-2 border rounded-md">Replace</button>
                  <button type="button" onClick={() => { setImage(null); setPreview(null); }} className="px-3 py-2 bg-red-50 text-red-600 rounded-md">Remove</button>
                </div>

                <div className="mt-3 text-sm text-slate-500">
                  <div>File: {image?.name || '-'}</div>
                  <div>Size: {image ? (image.size / 1024 / 1024).toFixed(2) + ' MB' : '-'}</div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-3 text-xs text-slate-500">Ensure teeth are visible and image is in focus.</div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div />
        <div className="flex items-center gap-3">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold shadow"
          >
            Upload
          </motion.button>

          <motion.button
            type="button"
            onClick={() => { setForm({ name:'', patientId:'', email:'', note:'' }); setImage(null); setPreview(null); }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 bg-white/80"
          >
            Reset
          </motion.button>
        </div>
      </div>
    </motion.form>
  );
}
