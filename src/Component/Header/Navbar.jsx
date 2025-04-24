import React, { useState } from 'react';
import logo from '../../assets/logo.png';
import { Link } from 'react-router'; // keeping your import
import Blogs from '../../Pages/Blog/Blog';

const Navbar = () => {
  const [active, setActive] = useState('Home');

  return (
    <div className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img src={logo} alt="LawBD Logo" className="w-6 h-6" />
        <span className="text-xl font-bold text-gray-800">Law.BD</span>
      </div>

      {/* Nav Links */}
      <ul className="flex gap-6 items-center text-gray-600 font-medium">
        <li>
          <Link
            onClick={() => setActive('Home')}
            className={`cursor-pointer relative pb-1 ${
              active === 'Home' ? 'text-black font-semibold' : ''
            }`}
          >
            Home
            {active === 'Home' && (
              <span className="absolute bottom-0 left-0 h-[2px] w-full bg-black"></span>
            )}
          </Link>
        </li>
        <li>
          <Link
            to="/myBooking"
            onClick={() => setActive('My-Bookings')}
            className={`cursor-pointer relative pb-1 ${
              active === 'My-Bookings' ? 'text-black font-semibold' : ''
            }`}
          >
            My-Bookings
            {active === 'My-Bookings' && (
              <span className="absolute bottom-0 left-0 h-[2px] w-full bg-black"></span>
            )}
          </Link>
        </li>
        <li>
          <Link
           to="/Blogs"
            onClick={() => setActive('Blogs')}
            className={`cursor-pointer relative pb-1 ${
              active === 'Blogs' ? 'text-black font-semibold' : ''
            }`}
          >
            Blogs
            {active === 'Blogs' && (
              <span className="absolute bottom-0 left-0 h-[2px] w-full bg-black"></span>
            )}
          </Link>
        </li>
        <li>
          <Link to="/Contact"
            onClick={() => setActive('Contact Us')}
            className={`cursor-pointer relative pb-1 ${
              active === 'Contact Us' ? 'text-black font-semibold' : ''
            }`}
          >
            Contact Us
            {active === 'Contact Us' && (
              <span className="absolute bottom-0 left-0 h-[2px] w-full bg-black"></span>
            )}
          </Link>
        </li>
      </ul>

      {/* Contact Button */}
      <div>
        <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full font-semibold transition">
          Contact Now
        </button>
      </div>
    </div>
  );
};

export default Navbar;
