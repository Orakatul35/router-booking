import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const LawyerProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lawyer, setLawyer] = useState(null);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => item.id === id);
        setLawyer(found);
      })
      .catch((error) => {
        console.error("Error fetching lawyer data:", error);
        toast.error("Failed to load lawyer data.");
      });
  }, [id]);

  const handleBooking = (lawyer) => {
    if (!lawyer) return;

    const current = JSON.parse(localStorage.getItem("bookings")) || [];
    const alreadyBooked = current.some((b) => b.name === lawyer.name);

    if (alreadyBooked) {
      toast.warn("Already booked!", { toastId: "already-booked" });
      return;
    }

    localStorage.setItem("bookings", JSON.stringify([...current, lawyer]));

    const toastId = "booking-success-toast"; // Unique toast ID for success notification
    toast.success("Appointment booked successfully!", {
      toastId,
      onClose: () => {
        // Delay the navigation slightly after the toast closes
        setTimeout(() => {
          navigate("/myBooking");
        }, 500); 
      },
    });
  };

  if (!lawyer)
    return (
      <div className="text-center mt-10 text-xl font-semibold">Loading...</div>
    );

  return (
    <div className="py-12 px-6 md:px-10 max-w-5xl mx-auto">
      {/* Profile Intro Section */}
      <div className="bg-gray-100 rounded-2xl p-6 text-center shadow-sm border my-4">
        <h1 className="text-2xl font-semibold text-gray-800 mb-2">
          Lawyer’s Profile Details
        </h1>
        <p className="text-sm text-gray-500 max-w-2xl mx-auto">
          Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut.
          Suscipit sed est fermentum magna. Quis vitae tempus facilisis turpis imperdiet mattis donec dignissim volutpat.
        </p>
      </div>

      {/* Main Profile Card */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10 p-8 bg-white rounded-2xl shadow-lg border border-gray-200">
        <img
          src={lawyer.image}
          alt={lawyer.name}
          className="w-52 h-52 object-cover rounded-2xl border border-gray-300 shadow-md"
        />
        <div className="flex-1 space-y-2">
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
            {lawyer.experience}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            {lawyer.name}
          </h1>
          <p className="text-xl text-gray-500">{lawyer.title}</p>
          <p className="text-sm text-gray-700">
            <span className="mr-1">ⓘ</span>
            License No: {lawyer.license.number}
          </p>

          {/* Availability Days */}
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="text-gray-600 text-sm font-medium">Availability:</span>
            {lawyer.availableDays.map((day, idx) => (
              <span
                key={idx}
                className="bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full"
              >
                {day}
              </span>
            ))}
          </div>

          <p className="mt-2 text-base font-semibold">
            Consultation Fees: <span className="text-green-600">Taka {lawyer.fees}</span>
          </p>
        </div>
      </div>

      {/* Appointment Section */}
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
        <button
          onClick={() => handleBooking(lawyer)} // Pass the lawyer object
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
};

export default LawyerProfile;
