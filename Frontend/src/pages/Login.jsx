// src/pages/Login.jsx
// import React, { useState } from 'react';
// import API from '../api';
// import { useNavigate } from 'react-router-dom';

// export default function Login(){
//   const [form, setForm] = useState({ email:'', password:'' });
//   const nav = useNavigate();
//   const handle = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await API.post('/auth/login', form);
//       localStorage.setItem('token', res.data.token);
//       alert('Logged in');
//       if(res.data.user.role === 'admin') nav('/admin');
//       else nav('/patient');
//     } catch(e){ alert(e.response?.data?.message || 'Error'); }
//   };
//   return (
//     <form className="max-w-md mx-auto bg-white p-6 rounded shadow" onSubmit={handle}>
//       <h2 className="text-lg font-bold mb-4">Login</h2>
//       <input className="w-full p-2 border mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
//       <input type="password" className="w-full p-2 border mb-2" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
//       <button className="bg-green-600 text-white px-4 py-2 rounded">Login</button>
//     </form>
//   );
// }






import React, { useState } from 'react';
import { motion } from 'framer-motion';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const nav = useNavigate();
  const handle = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      alert('Logged in');
      if (res.data.user.role === 'admin') nav('/admin');
      else nav('/patient');
    } catch (e) {
      alert(e.response?.data?.message || 'Error');
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 18, scale: 0.98 },
    enter: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } }
  };
  const fieldFocus = { boxShadow: '0 8px 24px rgba(34,197,94,0.25)' }; // green glow

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-10 px-4   relative">
      {/* Glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.08, 1], rotate: [0, 3, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          className="absolute -left-44 -top-32 w-[520px] h-[520px]   rounded-full opacity-20 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.05, 1], rotate: [0, -3, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className="absolute -right-44 -bottom-32 w-[480px] h-[480px]   rounded-full opacity-20 blur-3xl"
        />
      </div>

      <motion.form
        variants={cardVariants}
        initial="hidden"
        animate="enter"
        onSubmit={handle}
        className="relative z-10 w-full max-w-md rounded-2xl p-8 bg-gradient-to-br from-white/90 via-white/80 to-white/70 border border-white/20 backdrop-blur-md shadow-2xl"
      >
        <div className="mb-6 text-center">
          <motion.h2
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-extrabold text-slate-800"
          >
            Welcome back
          </motion.h2>
          <p className="mt-1 text-sm text-slate-600">Login to access your dashboard</p>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="text-sm text-slate-700">Email</span>
            <motion.input
              whileFocus={fieldFocus}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="mt-2 w-full rounded-lg bg-white/95 border border-slate-200 px-3 py-2 text-slate-900 placeholder-slate-400 caret-slate-800 focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-sm text-slate-700">Password</span>
            <motion.input
              whileFocus={fieldFocus}
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Enter your password"
              className="mt-2 w-full rounded-lg bg-white/95 border border-slate-200 px-3 py-2 text-slate-900 placeholder-slate-400 caret-slate-800 focus:outline-none"
            />
          </label>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-lg hover:brightness-105"
          >
            Login
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setForm({ email: '', password: '' })}
            className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 bg-white/70"
          >
            Reset
          </motion.button>
        </div>

        <div className="mt-4 text-center text-xs text-slate-500">
          Trouble logging in? <span className="underline cursor-pointer">Contact support</span>.
        </div>
      </motion.form>
    </div>
  );
}
