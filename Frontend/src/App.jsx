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
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import PatientDashboard from './pages/PatientDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminView from './pages/AdminView';

function App(){
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <nav className="p-4 bg-white shadow">
          <div className="container mx-auto flex gap-4">
            <Link to="/" className="font-bold">OralVis</Link>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
            <Link to="/patient">Patient</Link>
            <Link to="/admin">Admin</Link>
          </div>
        </nav>
        <div className="container mx-auto p-6">
          <Routes>
            <Route path="/" element={<div>Welcome to OralVis demo</div>} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/patient" element={<PatientDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/view/:id" element={<AdminView />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
export default App;

