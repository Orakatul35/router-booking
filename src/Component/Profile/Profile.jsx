import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // 

const ProfileCard = () => {
  const [lawyers, setLawyers] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetch("data.json")
      .then((response) => response.json())
      .then((data) => setLawyers(data))
      .catch((error) => console.error("Error loading JSON:", error));
  }, []);

  const displayedLawyers = showAll ? lawyers : lawyers.slice(0, 6);

  return (
    <div className="my-5 flex flex-col items-center gap-7">
      <h1 className="text-3xl md:text-4xl font-bold">Our Best Lawyers</h1>
      <p className="text-xl text-gray-500 w-11/12">
        Our platform connects you with verified, experienced Lawyers across
        various specialties — all at your convenience. Whether it's a routine
        checkup or urgent consultation, book appointments in minutes and receive
        quality care you can trust.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-12 w-full max-w-4xl px-4">
        {displayedLawyers.map((lawyer, index) => (
          <div
            key={index}
            className="flex items-start gap-11 p-4 border-gray-300 border-2 rounded-xl shadow-md bg-white w-full"
          >
            <img
              src={lawyer.image}
              alt={lawyer.name}
              className="w-30 h-30 object-cover rounded-lg"
            />
            <div className="flex flex-col">
              <div className="flex gap-2 mb-1">
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                  {lawyer.status}
                </span>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                  {lawyer.experience}
                </span>
              </div>
              <h2 className="text-lg font-semibold leading-tight">
                {lawyer.name}
              </h2>
              <p className="text-sm text-gray-600">{lawyer.title}</p>
              <p className="text-xs text-gray-500 mt-1">
                <span className="mr-1">ⓘ</span>
                License No: {lawyer.license.number}
              </p>
              <Link to={`/lawyerProfile/${lawyer.id}`}>
                <button className="btn btn-success text-white mt-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg">
                  View Details
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {lawyers.length > 6 && (
        <button
          onClick={() => setShowAll((prev) => !prev)}
          className="mt-6 px-20 py-2 font-bold text-white bg-green-600 hover:bg-green-700 rounded-full shadow transition"
        >
          {showAll ? "Show Less" : "View More"}
        </button>
      )}
    </div>
  );
};

export default ProfileCard;
