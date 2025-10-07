import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar1() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 z-50 w-[75%] 
                 bg-purple-950 text-white shadow-md 
                 [clip-path:polygon(0_0,100%_0,95%_100%,0_100%)]"
    >
      <div className="mx-auto px-6">
        <div className="flex h-16 items-center justify-start">
          {/* Logo */}
          <Link to="/" className="font-semibold italic text-xl whitespace-nowrap">
            Vaishnavi Jaiswal
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8 pl-20">
            <li>
              <Link
                to="/"
                className="transition-transform duration-300 hover:scale-400 hover:font-bold hover:text-cyan-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="transition-transform duration-300 hover:scale-400 hover:font-bold hover:text-cyan-300"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/skills"
                className="transition-transform duration-300 hover:scale-400 hover:font-bold hover:text-cyan-300"
              >
                Skills
              </Link>
            </li>
            <li>
              <Link
                to="/project"
                className="transition-transform duration-300 hover:scale-400 hover:font-bold hover:text-cyan-300"
              >
                Project
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
               className="transition-transform duration-300 hover:scale-400 hover:font-bold hover:text-cyan-300"
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Mobile Toggle */}
          <button
            className="ml-auto md:hidden p-2 focus:outline-none"
            onClick={() => setOpen(!open)}
          >
            {open ? (
              // X icon
              <svg xmlns="http://www.w3.org/4000/svg" className="h-6 w-6" fill="none"
                   viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Hamburger icon
              <svg xmlns="http://www.w3.org/4000/svg" className="h-6 w-6" fill="none"
                   viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 py-3 space-y-2 bg-purple-900">
          <Link to="/" className="block" onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link to="/about" className="block" onClick={() => setOpen(false)}>
            About
          </Link>
          <Link to="/skills" className="block" onClick={() => setOpen(false)}>
            Skills
          </Link>
          <Link to="/project" className="block" onClick={() => setOpen(false)}>
            Project
          </Link>
          <Link to="/contact" className="block" onClick={() => setOpen(false)}>
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
