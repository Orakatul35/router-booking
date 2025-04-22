import React from 'react';
import { Link } from 'react-router';

const Books = () => {
    return (
        <div>
     <div className="mt-40 mb-96 flex flex-col items-center gap-7">
      <h1 className="text-3xl md:text-4xl font-bold">You Have Not Booked Any Appointment Yet</h1>
      <p className="text-xl text-gray-500 w-11/12">
        Our platform connects you with verified, experienced Lawyers across
        various specialties — all at your convenience. 
      </p>
      <Link to={`/`}>
      <button className='btn btn-primary'>Book An Appointment</button>
      </Link>
          </div>
        </div>
    );
};

export default Books;