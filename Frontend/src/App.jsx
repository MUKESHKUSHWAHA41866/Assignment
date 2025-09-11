// import { useState } from 'react'
 
// import './App.css'

// function App() {
 

//   return (
//     <>
//      <h1 className="text-3xl bg-red-500 font-bold underline">
//       Hello world!
//     </h1>  
//     </>
//   )
// }

// export default App



// src/App.jsx
// import React from 'react';
// import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// import Register from './pages/Register';
// import Login from './pages/Login';
// import PatientDashboard from './pages/PatientDashboard';
// import AdminDashboard from './pages/AdminDashboard';
// import AdminView from './pages/AdminView';

// function App(){
//   return (
//     <BrowserRouter>
//       <div className="min-h-screen bg-slate-50">
//         <nav className="p-4 bg-white shadow">
//           <div className="container mx-auto flex gap-4">
//             <Link to="/" className="font-bold">OralVis</Link>
//             <Link to="/register">Register</Link>
//             <Link to="/login">Login</Link>
//             <Link to="/patient">Patient</Link>
//             <Link to="/admin">Admin</Link>
//           </div>
//         </nav>
//         <div className="container mx-auto p-6">
//           <Routes>
//             <Route path="/" element={<div>Welcome to OralVis demo</div>} />
//             <Route path="/register" element={<Register />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/patient" element={<PatientDashboard />} />
//             <Route path="/admin" element={<AdminDashboard />} />
//             <Route path="/admin/view/:id" element={<AdminView />} />
//           </Routes>
//         </div>
//       </div>
//     </BrowserRouter>
//   );
// }
// export default App;






// import React from 'react';
// import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import Register from './pages/Register';
// import Login from './pages/Login';
// import PatientDashboard from './pages/PatientDashboard';
// import AdminDashboard from './pages/AdminDashboard';
// import AdminView from './pages/AdminView';

// function App() {
//   return (
//     <BrowserRouter>
//       <div className="min-h-screen relative bg-gradient-to-br from-emerald-600 via-slate-900 to-indigo-800 text-slate-900">
//         {/* Animated gradient blobs for depth */}
//         <div className="absolute inset-0 overflow-hidden pointer-events-none">
//           <motion.div
//             animate={{ scale: [1, 1.06, 1], rotate: [0, 2, 0] }}
//             transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
//             className="absolute -left-48 -top-40 w-[620px] h-[620px] bg-gradient-to-tr from-green-400 to-teal-500 rounded-full opacity-20 blur-3xl"
//           />
//           <motion.div
//             animate={{ scale: [1, 1.04, 1], rotate: [0, -2, 0] }}
//             transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
//             className="absolute -right-48 -bottom-40 w-[540px] h-[540px] bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-full opacity-20 blur-3xl"
//           />
//         </div>

//         {/* Navbar */}
//         <nav className="relative z-10 p-4">
//           <div className="container mx-auto flex items-center justify-between rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg px-6 py-3">
//             <Link
//               to="/"
//               className="text-xl font-extrabold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent"
//             >
//               OralVis
//             </Link>
//             <div className="flex gap-6 text-sm font-medium">
//               <NavLink to="/register" label="Register" />
//               <NavLink to="/login" label="Login" />
//               <NavLink to="/patient" label="Patient" />
//               <NavLink to="/admin" label="Admin" />
//             </div>
//           </div>
//         </nav>

//         {/* Page Content */}
//         <main className="relative z-10 container mx-auto px-4 py-10">
//           <Routes>
//             <Route
//               path="/"
//               element={
//                 <motion.div
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5 }}
//                   className="text-center text-white/90"
//                 >
//                   <h1 className="text-3xl font-bold mb-2">Welcome to OralVis</h1>
//                   <p className="text-white/70">
//                     Demo platform for patient submissions and admin annotations.
//                   </p>
//                 </motion.div>
//               }
//             />
//             <Route path="/register" element={<Register />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/patient" element={<PatientDashboard />} />
//             <Route path="/admin" element={<AdminDashboard />} />
//             <Route path="/admin/view/:id" element={<AdminView />} />
//           </Routes>
//         </main>
//       </div>
//     </BrowserRouter>
//   );
// }

// /** Small helper for nav links with active styles */
// function NavLink({ to, label }) {
//   const location = useLocation();
//   const isActive = location.pathname.startsWith(to);

//   return (
//     <Link
//       to={to}
//       className={`relative transition-colors ${
//         isActive ? 'text-white' : 'text-white/70 hover:text-white'
//       }`}
//     >
//       {label}
//       {isActive && (
//         <motion.span
//           layoutId="nav-underline"
//           className="absolute left-0 -bottom-1 w-full h-[2px] bg-gradient-to-r from-indigo-400 to-pink-400 rounded"
//         />
//       )}
//     </Link>
//   );
// }

// export default App;





import React, { useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Register from './pages/Register';
import Login from './pages/Login';
import PatientDashboard from './pages/PatientDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminView from './pages/AdminView';
import API from './api';
import { Navigate } from 'react-router-dom';
import Patientdetails from './pages/PatientDetails';

/** small helper to decode a JWT payload without external deps */
function decodeJwt(token) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payload = parts[1];
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(decodeURIComponent(escape(json)));
  } catch {
    return null;
  }
}

// Add this RequireAdmin component (below decodeJwt or near other helpers)
function RequireAdmin({ children }) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const payload = token ? decodeJwt(token) : null;
  const role = payload?.role;
  const location = useLocation();

  if (!token || role !== 'admin') {
    // not logged in or not admin — redirect to login (preserve intended path in state)
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  // allowed
  return children;
}

function RequireNoAuth({ children }) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  // if no token, allow access (not logged in)
  if (!token) return children;
  // if token exists, redirect based on role
  const payload = decodeJwt(token);
  const role = payload?.role || 'patient';
  // send admins to /admin, others to /patient
  return <Navigate to={role === 'admin' ? '/admin' : '/patient'} replace />;
}
 
function RequirePatient({ children }) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const payload = token ? decodeJwt(token) : null;
  const role = payload?.role;
  const location = useLocation();

  if (!token ) {
    // not logged in or not patient → redirect to login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}


export function AppShell() {
  const navigate = useNavigate();
  const location = useLocation();

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const payload = useMemo(() => (token ? decodeJwt(token) : null), [token]);
  const role = payload?.role || null;

  const [open, setOpen] = useState(false);

  const logout = async () => {
    try {
      await API.post('/auth/logout'); // call backend route
    } catch (e) {
      console.warn('Logout backend failed', e);
    } finally {
      localStorage.removeItem('token');
      setOpen(false);
      navigate('/login');
    }
  };

  return (
    <div className="relative z-20">
      <nav className="relative z-20 p-4">
        {/* make container overflow-visible so dropdown isn't clipped */}
        <div className="container mx-auto flex items-center justify-between rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg px-6 py-3 overflow-visible">
          <Link
            to="/"
            className="text-xl font-extrabold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent"
          >
            OralVis
          </Link>

          <div className="flex items-center gap-6 text-sm font-medium">
            {/* <div className="hidden md:flex gap-6">
              <NavLink to="/register" label="Register" />
              <NavLink to="/login" label="Login" />
              <NavLink to="/patient" label="Patient" />
              <NavLink to="/admin" label="Admin" />
            </div> */}

            <div className="hidden md:flex gap-6">
  {/* <NavLink to="/register" label="Register" />
  <NavLink to="/login" label="Login" />
  <NavLink to="/patient" label="Patient" /> */}
    
   {!token ? (
    <>
      <NavLink to="/register" label="Register" />
      <NavLink to="/login" label="Login" />
      {/* <NavLink to="/patient" label="Patient" /> */}
    </>
  ) : <NavLink to="/patient" label="Patient" />}

  {role === 'admin' && <NavLink to="/admin" label="Admin" />}
</div>


            {token ? (
              <div className="relative"> {/* keep this relative to anchor the dropdown */}
                <button
                  onClick={() => setOpen((v) => !v)}
                  className="inline-flex items-center gap-3 rounded-full bg-white/10 px-3 py-1 backdrop-blur-sm border border-white/10 hover:brightness-110 relative z-10"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">
                    {payload?.id ? payload.id.slice(0, 1).toUpperCase() : 'U'}
                  </div>
                  <div className="hidden sm:block text-white/90 text-sm">
                    {role ? role.charAt(0).toUpperCase() + role.slice(1) : 'User'}
                  </div>
                </button>

                <AnimatePresence>
                  {open && (
                    // use fixed width, right-aligned and high z-index
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 6, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.14 }}
                      className="absolute right-0 mt-2 w-56 z-50 transform-gpu"
                      style={{ transformOrigin: 'top right' }}
                    >
                      <div className="rounded-lg bg-white/98 border border-slate-100 shadow-2xl p-3">
                        <div className="text-xs text-slate-500 mb-2">Signed in as</div>
                        <div className="text-sm font-semibold text-slate-800 mb-3">{role || 'User'}</div>

                        <div className="flex flex-col gap-2">
                          {role === 'admin' ? (
                            <Link
                              to="/admin"
                              onClick={() => setOpen(false)}
                              className="px-3 py-2 rounded hover:bg-slate-50 text-sm text-slate-700"
                            >
                              Admin Dashboard
                            </Link>
                          ) : (
                            <Link
                              to="/patient"
                              onClick={() => setOpen(false)}
                              className="px-3 py-2 rounded hover:bg-slate-50 text-sm text-slate-700"
                            >
                              Patient Dashboard
                            </Link>
                          )}

                          <button
                            onClick={logout}
                            className="w-full text-left px-3 py-2 rounded bg-gradient-to-r from-red-500 to-rose-500 text-white text-sm font-medium"
                          >
                            Logout
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="md:hidden flex gap-3">
                <NavLink to="/login" label="Login" />
              </div>
            )}
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          <div className="text-sm text-white/80">
            {/* {location.pathname === '/' ? 'Home' : location.pathname.replace('/', '')} */}
          </div>
        </div>
      </div>
    </div>
  );
}


/** Small helper for nav links with active styles */
function NavLink({ to, label }) {
  const location = useLocation();
  const isActive = location.pathname.startsWith(to);
  return (
    <Link
      to={to}
      className={`relative transition-colors px-2 py-1 rounded ${
        isActive ? 'text-white' : 'text-white/70 hover:text-white'
      }`}
    >
      {label}
      {isActive && (
        <motion.span
          layoutId="nav-underline"
          className="absolute left-0 -bottom-1 w-full h-[2px] bg-gradient-to-r from-indigo-400 to-pink-400 rounded"
        />
      )}
    </Link>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen relative bg-gradient-to-br from-emerald-600 via-slate-900 to-indigo-800 text-slate-900">
        {/* Animated gradient blobs for depth */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.06, 1], rotate: [0, 2, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="absolute -left-48 -top-40 w-[620px] h-[620px] bg-gradient-to-tr from-green-400 to-teal-500 rounded-full opacity-20 blur-3xl"
          />
          <motion.div
            animate={{ scale: [1, 1.04, 1], rotate: [0, -2, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -right-48 -bottom-40 w-[540px] h-[540px] bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-full opacity-20 blur-3xl"
          />
        </div>

        {/* Navbar + User menu */}
        <AppShell />

        {/* Page Content */}
        <main className="relative z-10 container mx-auto px-4 py-10">
          <Routes>
            <Route
              path="/"
              element={
                <Patientdetails/>
              }
            />
            {/* <Route path="/register" element={<Register />} /> */}
            {/* <Route path="/login" element={<Login />} /> */}

            <Route path="/register" element={
  <RequireNoAuth>
    <Register />
  </RequireNoAuth>
} />
<Route path="/login" element={
  <RequireNoAuth>
    <Login />
  </RequireNoAuth>
} />

            {/* <Route path="/patient" element={<PatientDashboard />} /> */}
            <Route
  path="/patient"
  element={
    <RequirePatient>
      <PatientDashboard />
    </RequirePatient>
  }
/>

             
            <Route
  path="/admin"
  element={
    <RequireAdmin>
      <AdminDashboard />
    </RequireAdmin>
  }
/>

<Route
  path="/admin/view/:id"
  element={
    <RequireAdmin>
      <AdminView />
    </RequireAdmin>
  }
/>

          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
