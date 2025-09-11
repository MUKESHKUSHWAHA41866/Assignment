// src/pages/PatientDashboard.jsx
// import React, { useEffect, useState } from 'react';
// import API from '../api';
// import UploadForm from './UploadForm';

// export default function PatientDashboard(){
//   const [subs, setSubs] = useState([]);
//   const fetchSubs = async () => {
//     try {
//       const { data } = await API.get('/submissions/mine');
//       setSubs(data);
//     } catch(e){ console.error(e); }
//   };
//   useEffect(()=>{ fetchSubs(); }, []);
//   return (
//     <div>
//       <h2 className="text-xl font-bold mb-4">Patient Dashboard</h2>
//       <UploadForm onUploaded={fetchSubs} />
//       <div className="mt-6">
//         <h3 className="font-semibold">My Submissions</h3>
//         <ul>
//           {subs.map(s => (
//             <li key={s._id} className="bg-white p-3 my-2 rounded shadow">
//               <div><strong>{s.name}</strong> — {s.status}</div>
//               <div>{s.note}</div>
//               <div className="mt-2">
//                 {s.originalImageUrl && <img src={`http://localhost:5000${s.originalImageUrl}`} alt="orig" className="w-40" />}
//                 {s.reportUrl && <a className="ml-2 text-blue-600" href={`http://localhost:5000${s.reportUrl}`} target="_blank" rel="noreferrer">Download Report</a>}
//               </div>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }




import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import API from '../api';
import UploadForm from './UploadForm';

export default function PatientDashboard() {
  const [subs, setSubs] = useState([]);

  const fetchSubs = async () => {
    try {
      const { data } = await API.get('/submissions/mine');
      setSubs(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchSubs();
  }, []);

  return (
    <div className="relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto p-6 rounded-2xl bg-gradient-to-br from-white/8 via-white/6 to-white/4 border border-white/10 backdrop-blur-md shadow-xl"
      >
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Patient Dashboard</h2>

        {/* Upload form */}
        <UploadForm onUploaded={fetchSubs} />

        {/* Submissions */}
        <div className="mt-10">
          <h3 className="text-lg font-semibold text-slate-700 mb-4">My Submissions</h3>
          {subs.length === 0 ? (
            <p className="text-slate-500">No submissions yet. Upload your first image above.</p>
          ) : (
            <ul className="grid gap-4 md:grid-cols-2">
              {subs.map((s) => (
                <motion.li
                  key={s._id}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/90 border border-slate-200 rounded-xl shadow p-4 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-semibold text-slate-800">{s.name}</div>
                    <span
                      className={`px-2 py-0.5 text-xs rounded-full ${
                        s.status === 'uploaded'
                          ? 'bg-yellow-100 text-yellow-700'
                          : s.status === 'annotated'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {s.status}
                    </span>
                  </div>
                  <div className="text-sm text-slate-600">{s.note || 'No notes'}</div>

                  <div className="mt-3 flex items-center gap-3">
                    {s.originalImageUrl && (
                      <img
                        src={`https://assignment-eight-nu.vercel.app${s.originalImageUrl}`}
                        alt="orig"
                        className="w-24 h-24 object-cover rounded-lg border"
                      />
                    )}
                    {/* {s.originalImageUrl && (
                      <img
                        src={`http://localhost:5000${s.originalImageUrl}`}
                        alt="orig"
                        className="w-24 h-24 object-cover rounded-lg border"
                      />
                    )} */}
                    {s.reportUrl && (
                      <a
                        href={`https://assignment-eight-nu.vercel.app${s.reportUrl}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-indigo-600 hover:underline"
                      >
                        Download Report
                      </a>
                    )}
                    {/* {s.reportUrl && (
                      <a
                        href={`http://localhost:5000${s.reportUrl}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-indigo-600 hover:underline"
                      >
                        Download Report
                      </a>
                    )} */}
                  </div>
                </motion.li>
              ))}
            </ul>
          )}
        </div>
      </motion.div>
    </div>
  );
}
