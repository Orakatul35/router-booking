import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const LawyerProfile = () => {
  const { id } = useParams();
  const [lawyer, setLawyer] = useState(null);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => item.id === id);
        setLawyer(found);
      });
  }, [id]);

  if (!lawyer)
    return <div className="text-center mt-10 text-xl font-semibold">Loading...</div>;

  return (
    <div className="py-12 px-6 md:px-10 max-w-5xl mx-auto">
       <div className="bg-gray-100 rounded-2xl p-6 text-center shadow-sm border my-4">
        <h1 className="text-2xl font-semibold text-gray-800 mb-2">Lawyer’s Profile Details</h1>
        <p className="text-sm text-gray-500 max-w-2xl mx-auto">
          Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut. 
          Suscipit sed est fermentum magna. Quis vitae tempus facilisis turpis imperdiet mattis donec dignissim volutpat.
        </p>
      </div>
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10 p-8 bg-white rounded-2xl shadow-lg border border-gray-200">
        <img
          src={lawyer.image}
          alt={lawyer.name}
          className="w-52 h-52 object-cover rounded-2xl border border-gray-300 shadow-md"
        />
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">{lawyer.name}</h1>
          <p className="text-lg text-gray-600 mb-1">{lawyer.title}</p>
          <div className="flex flex-wrap gap-2 mt-3 mb-4">
            <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
              {lawyer.status}
            </span>
            <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
              {lawyer.experience}
            </span>
          </div>
          <div className="text-sm text-gray-500 leading-relaxed">
          <p className="text-xs text-gray-500 mt-1">
                <span className="mr-1">ⓘ</span>
                License No: {lawyer.license.number}
              </p>
            <p>
              <strong>License Type:</strong> {lawyer.license.type}
            </p>
          </div>
          <a
            href={lawyer.profile_url}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-6 text-white bg-green-600 hover:bg-green-700 px-6 py-2.5 rounded-xl font-semibold shadow-sm transition"
          >
            Visit Full Profile
          </a>
        </div>
        
      </div>
      <div className="bg-white shadow-md border border-gray-200 rounded-2xl p-6 space-y-4 my-4">
        <h3 className="text-lg font-semibold text-gray-800">Book an Appointment</h3>
        <div className="flex items-center justify-between text-sm">
          <p className="text-gray-600 font-medium">Availability</p>
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
            Lawyer Available Today
          </span>
        </div>
        <div className="text-sm bg-orange-50 text-orange-700 border border-orange-200 px-4 py-2 rounded-md">
          ⚠️ Due to high patient volume, we are currently accepting appointments for today only. 
          We appreciate your understanding and cooperation.
        </div>
        <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition">
          Book Appointment Now
        </button>
      </div>
    </div>
  );
};

export default LawyerProfile;
