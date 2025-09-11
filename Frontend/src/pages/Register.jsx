// src/pages/Register.jsx
// import React, { useState } from 'react';
// import API from '../api';
// import { useNavigate } from 'react-router-dom';

// export default function Register(){
//   const [form, setForm] = useState({ name:'', email:'', password:'', role:'patient' });
//   const nav = useNavigate();
//   const handle = async (e) => {
//     e.preventDefault();
//     try {
//       await API.post('/auth/register', form);
//       alert('Registered - now login');
//       nav('/login');
//     } catch(e){ alert(e.response?.data?.message || 'Error'); }
//   };
//   return (
//     <form className="max-w-md mx-auto bg-white p-6 rounded shadow" onSubmit={handle}>
//       <h2 className="text-lg font-bold mb-4">Register</h2>
//       <input className="w-full p-2 border mb-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
//       <input className="w-full p-2 border mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
//       <input type="password" className="w-full p-2 border mb-2" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
//       <select className="w-full p-2 border mb-2" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
//         <option value="patient">Patient</option>
//         <option value="admin">Admin</option>
//       </select>
//       <button className="bg-blue-600 text-white px-4 py-2 rounded">Register</button>
//     </form>
//   );
// }



// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import API from '../api';
// import { useNavigate } from 'react-router-dom';

// export default function Register(){
//   const [form, setForm] = useState({ name:'', email:'', password:'', role:'patient' });
//   const nav = useNavigate();
//   const handle = async (e) => {
//     e.preventDefault();
//     try {
//       await API.post('/auth/register', form);
//       alert('Registered - now login');
//       nav('/login');
//     } catch(e){ alert(e.response?.data?.message || 'Error'); }
//   };

//   // simple motion variants
//   const cardVariants = {
//     hidden: { opacity: 0, y: 16, scale: 0.995 },
//     enter: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: 'easeOut' } }
//   };
//   const fieldFocus = { boxShadow: '0 8px 24px rgba(99,102,241,0.12)' };

//   return (
//     <div className="min-h-[70vh] flex items-center justify-center py-10 px-4 bg-gradient-to-br from-slate-900 via-indigo-900 to-sky-800">
//       {/* decorative gradient glow */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <motion.div
//           animate={{ scale: [1, 1.06, 1], rotate: [0, 2, 0] }}
//           transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
//           className="absolute -left-48 -top-36 w-[640px] h-[640px] bg-gradient-to-tr from-[#7c3aed] to-[#06b6d4] rounded-full opacity-10 blur-3xl"
//         />
//         <motion.div
//           animate={{ scale: [1, 1.04, 1], rotate: [0, -2, 0] }}
//           transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
//           className="absolute -right-48 -bottom-36 w-[560px] h-[560px] bg-gradient-to-tr from-[#06b6d4] to-[#8b5cf6] rounded-full opacity-8 blur-3xl"
//         />
//       </div>

//       <motion.form
//         variants={cardVariants}
//         initial="hidden"
//         animate="enter"
//         onSubmit={handle}
//         className="relative z-10 w-full max-w-md rounded-2xl p-8 bg-gradient-to-br from-white/8 via-white/6 to-white/4 border border-white/10 backdrop-blur-md shadow-2xl"
//       >
//         <div className="mb-6">
//           <motion.h2
//             initial={{ y: -8, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.45 }}
//             className="text-2xl font-extrabold text-white tracking-tight"
//           >
//             Create an account
//           </motion.h2>
//           <p className="mt-1 text-sm text-white/80">Sign up as a Patient or Admin to continue.</p>
//         </div>

//         <div className="space-y-4">
//           <label className="block">
//             <span className="text-sm text-white/80">Name</span>
//             <motion.input
//               whileFocus={fieldFocus}
//               value={form.name}
//               onChange={e=>setForm({...form,name:e.target.value})}
//               placeholder="Full name"
//               className="mt-2 w-full rounded-lg bg-white/6 border border-white/10 px-3 py-2 text-white placeholder-white/40 focus:outline-none"
//             />
//           </label>

//           <label className="block">
//             <span className="text-sm text-white/80">Email</span>
//             <motion.input
//               whileFocus={fieldFocus}
//               value={form.email}
//               onChange={e=>setForm({...form,email:e.target.value})}
//               placeholder="you@example.com"
//               className="mt-2 w-full rounded-lg bg-white/6 border border-white/10 px-3 py-2 text-white placeholder-white/40 focus:outline-none"
//             />
//           </label>

//           <label className="block">
//             <span className="text-sm text-white/80">Password</span>
//             <motion.input
//               whileFocus={fieldFocus}
//               type="password"
//               value={form.password}
//               onChange={e=>setForm({...form,password:e.target.value})}
//               placeholder="Create a password"
//               className="mt-2 w-full rounded-lg bg-white/6 border border-white/10 px-3 py-2 text-white placeholder-white/40 focus:outline-none"
//             />
//           </label>

//           <label className="block">
//             <span className="text-sm text-white/80">Role</span>
//             <motion.select
//               whileFocus={fieldFocus}
//               value={form.role}
//               onChange={e=>setForm({...form,role:e.target.value})}
//               className="mt-2 w-full rounded-lg bg-white/6 border border-white/10 px-3 py-2 text-white focus:outline-none"
//             >
//               <option value="patient text-black">Patient</option>
//               <option value="admin">Admin</option>
//             </motion.select>
//           </label>
//         </div>

//         <div className="mt-6 flex items-center justify-between gap-4">
//           <motion.button
//             type="submit"
//             whileHover={{ scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//             className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold shadow-lg hover:brightness-105"
//           >
//             Register
//           </motion.button>

//           <motion.button
//             type="button"
//             onClick={() => { setForm({ name:'', email:'', password:'', role:'patient' }); }}
//             whileHover={{ scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//             className="px-4 py-2 rounded-lg border border-white/8 text-white/90 bg-white/3"
//           >
//             Reset
//           </motion.button>
//         </div>

//         <div className="mt-4 text-center text-xs text-white/60">
//           By registering you agree to our <span className="underline">terms</span>.
//         </div>
//       </motion.form>
//     </div>
//   );
// }



import React, { useState } from 'react';
import { motion } from 'framer-motion';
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

  // motion variants (unchanged)
  const cardVariants = {
    hidden: { opacity: 0, y: 16, scale: 0.995 },
    enter: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: 'easeOut' } }
  };
  const fieldFocus = { boxShadow: '0 8px 24px rgba(99,102,241,0.12)' };

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-10 px-4   relative">
      {/* decorative gradient glow (unchanged) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.06, 1], rotate: [0, 2, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          className="absolute -left-48 -top-36 w-[640px] h-[640px]   rounded-full opacity-10 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.04, 1], rotate: [0, -2, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className="absolute -right-48 -bottom-36 w-[560px] h-[560px]  rounded-full opacity-8 blur-3xl"
        />
      </div>

      <motion.form
        variants={cardVariants}
        initial="hidden"
        animate="enter"
        onSubmit={handle}
        className="relative  z-10 w-full max-w-md rounded-2xl p-8 bg-gradient-to-br from-white/90 via-white/80 to-white/70 border border-white/10 backdrop-blur-md shadow-2xl"
      >
        <div className="mb-6">
          <motion.h2
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="text-2xl font-extrabold  tracking-tight"
          >
            Create an account
          </motion.h2>
          <p className="mt-1 text-sm  ">Sign up as a Patient or Admin to continue.</p>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="text-sm  ">Name</span>
            <motion.input
              whileFocus={fieldFocus}
              value={form.name}
              onChange={e=>setForm({...form,name:e.target.value})}
              placeholder="Full name"
              className="mt-2 w-full rounded-lg bg-white/95 border border-white/20 px-3 py-2 text-slate-900 placeholder-slate-400 caret-slate-800 focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-sm  ">Email</span>
            <motion.input
              whileFocus={fieldFocus}
              value={form.email}
              onChange={e=>setForm({...form,email:e.target.value})}
              placeholder="you@example.com"
              className="mt-2 w-full rounded-lg bg-white/95 border border-white/20 px-3 py-2 text-slate-900 placeholder-slate-400 caret-slate-800 focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-sm  ">Password</span>
            <motion.input
              whileFocus={fieldFocus}
              type="password"
              value={form.password}
              onChange={e=>setForm({...form,password:e.target.value})}
              placeholder="Create a password"
              className="mt-2 w-full rounded-lg bg-white/95 border border-white/20 px-3 py-2 text-slate-900 placeholder-slate-400 caret-slate-800 focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-sm  ">Role</span>
            <motion.select
              whileFocus={fieldFocus}
              value={form.role}
              onChange={e=>setForm({...form,role:e.target.value})}
              className="mt-2 w-full rounded-lg bg-white/95 border border-white/20 px-3 py-2 text-slate-900 focus:outline-none"
            >
              <option className="text-slate-800" value="patient">Patient</option>
              <option className="text-slate-800" value="admin">Admin</option>
            </motion.select>
          </label>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500  font-semibold shadow-lg hover:brightness-105"
          >
            Register
          </motion.button>

          <motion.button
            type="button"
            onClick={() => { setForm({ name:'', email:'', password:'', role:'patient' }); }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 rounded-lg border border-white/8   bg-white/3"
          >
            Reset
          </motion.button>
        </div>

        <div className="mt-4 text-center text-xs  ">
          By registering you agree to our <span className="underline">terms</span>.
        </div>
      </motion.form>
    </div>
  );
}
