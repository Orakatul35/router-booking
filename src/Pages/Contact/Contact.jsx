import React from 'react';
import { Link } from 'react-router-dom';
import NotFoundImg from '../../assets/404.jpg';

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 p-4 rounded-2xl">

      <div className="w-full max-w-md mb-6">
        <img
          src={NotFoundImg}
          alt="404 Not Found"
          className="w-full"
        />
      </div>

      <h1 className="text-2xl md:text-3xl font-bold text-red-500 mb-2">404- Page not Found</h1>
      <p className="text-gray-700 text-center mb-4">Opps! The page you are looking for doesn't exist</p>

      <Link to="/">
        <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
          Go back Home
        </button>
      </Link>
    </div>
  );
};

export default Contact;
