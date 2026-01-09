import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Tampilkan from './Pages/Tampilkan';
import Input from './Pages/Input';
import Edit from './Pages/Edit'; // Import halaman Edit
import Detail from './Pages/Detail'; // Import halaman Detail

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/tampilkan" element={<Tampilkan />} />
        <Route path="/input" element={<Input />} />
        
        {/* Route baru untuk Edit (menggunakan parameter ID) */}
        <Route path="/edit/:id" element={<Edit />} />
        {/* Route untuk menampilkan detail berdasarkan ID */}
        <Route path="/view/:id" element={<Detail />} />
      </Routes>
    </Router>
  );
} 

export default App;