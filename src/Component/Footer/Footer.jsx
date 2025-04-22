import React from 'react';
import facebookIcon from '../../assets/fb.png';
import xIcon from '../../assets/twitter.png';
import linkedinIcon from '../../assets/linkin.png';
import youtubeIcon from '../../assets/youtube.png';
import logoIcon from '../../assets/logo-footer.png'; // replace with your own logo

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10">
      <div className="max-w-full text-center px-4">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <img src={logoIcon} alt="Law.BD Logo" className="w-8 h-8" />
          <h1 className="text-2xl font-bold">Law.BD</h1>
        </div>

        {/* Nav Links */}
        <ul className="flex justify-center gap-6 text-sm mb-4">
          <li className="hover:underline cursor-pointer">Home</li>
          <li className="hover:underline cursor-pointer">My-Bookings</li>
          <li className="hover:underline cursor-pointer">Blogs</li>
          <li className="hover:underline cursor-pointer">Contact Us</li>
        </ul>

        {/* Dashed Line */}
        <hr className="border-t border-dashed border-gray-700 mb-4 w-full" />

        {/* Social Icons with Links */}
        <div className="flex justify-center gap-6">
          <a href="https://facebook.com/yourpage" target="_blank" rel="noopener noreferrer">
            <img src={facebookIcon} alt="Facebook" className="w-6 h-6 hover:scale-110 transition" />
          </a>
          <a href="https://x.com/yourhandle" target="_blank" rel="noopener noreferrer">
            <img src={xIcon} alt="X" className="w-6 h-6 hover:scale-110 transition" />
          </a>
          <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
            <img src={linkedinIcon} alt="LinkedIn" className="w-6 h-6 hover:scale-110 transition" />
          </a>
          <a href="https://youtube.com/yourchannel" target="_blank" rel="noopener noreferrer">
            <img src={youtubeIcon} alt="YouTube" className="w-6 h-6 hover:scale-110 transition" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
