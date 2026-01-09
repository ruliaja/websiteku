import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (open && menuRef.current && !menuRef.current.contains(e.target) && !e.target.closest('.nav-toggle')) {
        setOpen(false);
      }
    };

    const handleKey = (e) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };

    window.addEventListener('click', handleClickOutside);
    window.addEventListener('keydown', handleKey);

    return () => {
      window.removeEventListener('click', handleClickOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div className="navbar fixed w-full transition-all py-4 z-30 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="navbar-box flex items-center justify-between">
          <div className="logo">
            <h1 className="text-2xl font-bold">PWEB</h1>
          </div>

          {/* Desktop links */}
          <nav className="hidden sm:flex items-center space-x-4">
            <Link to="/" className="hover:text-blue-200 transition font-semibold">Home</Link>
            <Link to="/tampilkan" className="hover:text-blue-200 transition font-semibold">Tampilkan Data</Link>
            <Link to="/input" className="hover:text-blue-200 transition font-semibold">Input Data</Link>
          </nav>

          <div className="flex items-center">
            <div className="social hidden sm:block mr-3">
              <a href="#" className="bg-sky-400 px-4 py-2 rounded-full text-white font-bold hover:bg-sky-500 transition-all">Social Media</a>
            </div>

            {/* Hamburger for mobile */}
            <button
              className="nav-toggle sm:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
              aria-expanded={open}
              aria-label="Toggle menu"
              onClick={() => setOpen(o => !o)}
            >
              {!open ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div ref={menuRef} className={`sm:hidden mt-3 transition-all ${open ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="bg-white/95 backdrop-blur rounded-md shadow-md p-4">
            <ul className="flex flex-col space-y-2">
              <li>
                <Link to="/" onClick={() => setOpen(false)} className="block px-3 py-2 rounded hover:bg-gray-100">Home</Link>
              </li>
              <li>
                <Link to="/tampilkan" onClick={() => setOpen(false)} className="block px-3 py-2 rounded hover:bg-gray-100">Tampilkan Data</Link>
              </li>
              <li>
                <Link to="/input" onClick={() => setOpen(false)} className="block px-3 py-2 rounded hover:bg-gray-100">Input Data</Link>
              </li>
              <li>
                <a href="#" className="block px-3 py-2 rounded hover:bg-gray-100">Social Media</a>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Navbar;