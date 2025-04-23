import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const MyBooking = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);

  // Load the bookings from localStorage
  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    if (storedBookings.length > 0) {
      setBookings(storedBookings);
    } else {
      toast.error("No booking information found.");
      navigate("/"); // Redirect to homepage if no bookings
    }
  }, [navigate]);

  const handleCancel = (index) => {
    // Get the current bookings from localStorage
    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];

    // Remove the booking at the specified index
    storedBookings.splice(index, 1);

    // Save the updated bookings array back to localStorage
    localStorage.setItem("bookings", JSON.stringify(storedBookings));

    // Update the state to reflect the change
    setBookings(storedBookings);

    toast.info("Appointment cancelled.");
  };

  if (bookings.length === 0) {
    return (
      <div className="text-center mt-10 text-xl font-semibold text-red-500">
        No booking information found.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 mt-10 bg-white border shadow-md rounded-2xl">
      <h1 className="text-2xl font-bold text-center text-green-600 mb-6">
        Appointments Confirmed
      </h1>

      {/* Loop through all bookings */}
      {bookings.map((lawyer, index) => (
        <div key={index} className="flex flex-col md:flex-row items-center gap-6 mb-6">
          <img
            src={lawyer.image}
            alt={lawyer.name}
            className="w-40 h-40 rounded-2xl object-cover border"
          />
          <div className="flex-1">
            <p className="text-xl font-semibold text-gray-800">{lawyer.name}</p>
            <p className="text-gray-600">ID: {lawyer.id}</p>
            <p className="text-gray-500 text-sm mt-1">Title: {lawyer.title}</p>
            <p className="text-gray-500 text-sm">License: {lawyer.license.number}</p>
            <p className="text-gray-700 mt-2">
              <strong>Consultation Fees:</strong> Taka {lawyer.fees}
            </p>
          </div>

          {/* Cancel button for each appointment */}
          <button
            onClick={() => handleCancel(index)}
            className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-md transition duration-200"
          >
            Cancel Appointment
          </button>
        </div>
      ))}
    </div>
  );
};

export default MyBooking;
