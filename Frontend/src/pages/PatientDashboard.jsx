// src/pages/PatientDashboard.jsx
import React, { useEffect, useState } from 'react';
import API from '../api';
import UploadForm from './UploadForm';

export default function PatientDashboard(){
  const [subs, setSubs] = useState([]);
  const fetchSubs = async () => {
    try {
      const { data } = await API.get('/submissions/mine');
      setSubs(data);
    } catch(e){ console.error(e); }
  };
  useEffect(()=>{ fetchSubs(); }, []);
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Patient Dashboard</h2>
      <UploadForm onUploaded={fetchSubs} />
      <div className="mt-6">
        <h3 className="font-semibold">My Submissions</h3>
        <ul>
          {subs.map(s => (
            <li key={s._id} className="bg-white p-3 my-2 rounded shadow">
              <div><strong>{s.name}</strong> — {s.status}</div>
              <div>{s.note}</div>
              <div className="mt-2">
                {s.originalImageUrl && <img src={`http://localhost:5000${s.originalImageUrl}`} alt="orig" className="w-40" />}
                {s.reportUrl && <a className="ml-2 text-blue-600" href={`http://localhost:5000${s.reportUrl}`} target="_blank" rel="noreferrer">Download Report</a>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
