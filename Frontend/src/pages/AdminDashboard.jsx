// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';

export default function AdminDashboard(){
  const [subs, setSubs] = useState([]);
  const fetch = async () => {
    try {
      const { data } = await API.get('/submissions');
      setSubs(data);
    } catch(e){ console.error(e); }
  };
  useEffect(()=>{ fetch(); }, []);
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Admin Dashboard</h2>
      <div>
        <ul>
          {subs.map(s => (
            <li key={s._id} className="bg-white p-3 my-2 rounded shadow">
              <div className="flex justify-between">
                <div>
                  <div className="font-semibold">{s.name}</div>
                  <div>Patient: {s.patient?.name || s.patient}</div>
                  <div>Status: {s.status}</div>
                </div>
                <div className="flex gap-2 items-center">
                  <Link to={`/admin/view/${s._id}`} className="text-blue-600">View / Annotate</Link>
                  {/* {s.reportUrl && <a className="text-green-600" href={`http://localhost:5000${s.reportUrl}`} target="_blank" rel="noreferrer">Report</a>} */}
                  {s.reportUrl && <a className="text-green-600" href={`https://assignment-eight-nu.vercel.app${s.reportUrl}`} target="_blank" rel="noreferrer">Report</a>}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
