import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Member1 from './pages/Member1';
import Member2 from './pages/Member2';
import Member3 from './pages/Member3';
import Member4 from './pages/Member4';
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/member1" replace />} />
            <Route path="/member1" element={<Member1 />} />
            <Route path="/member2" element={<Member2 />} />
            <Route path="/member3" element={<Member3 />} />
            <Route path="/member4" element={<Member4 />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
