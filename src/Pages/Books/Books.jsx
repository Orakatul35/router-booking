import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

// Custom Cone Shape Bar
const ConeBar = ({ x, y, width, height, fill }) => {
  const centerX = x + width / 2;
  const baseY = y + height;

  const path = `
    M${x},${baseY}
    Q${centerX},${y + height * 0.8} ${centerX},${y}
    Q${centerX},${y + height * 0.8} ${x + width},${baseY}
    Z
  `;

  return <path d={path} stroke="none" fill={fill} />;
};

const MyBooking = () => {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("bookings")) || [];
    if (stored.length === 0) {
      toast.info("You have no bookings yet. Book an appointment now!", { toastId: "no-booking-info" });
    } else {
      setBookings(stored);
    }
  }, []);

  const handleCancel = (index) => {
    const updated = [...bookings];
    updated.splice(index, 1);
    localStorage.setItem("bookings", JSON.stringify(updated));
    setBookings(updated);
    toast.info("Appointment cancelled.", { toastId: "cancel-toast" });

    if (updated.length === 0) {
      setTimeout(() => navigate("/"), 1500);
    }
  };

  const colors = [
    "#3b82f6",
    "#f59e0b",
    "#10b981",
    "#ef4444",
    "#ec4899",
    "#8b5cf6",
    "#0ea5e9",
    "#22c55e",
  ];

  return (
    <div className="max-w-5xl mx-auto p-6">
      <ToastContainer />

      {/* Display chart if there are bookings */}
      {bookings.length > 0 && (
        <div className="mb-10 bg-white p-4 shadow rounded-xl">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Consultation Fees Chart</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bookings} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="fees" shape={<ConeBar />} label={{ position: "top" }}>
                {bookings.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Display message if no bookings */}
      {bookings.length === 0 && (
        <div className="text-center text-4xl font-semibold mt-30 mb-80 p-10">
          You Have Not Booked Any Appointment Yet <br />
          <span className="text-gray-600 text-xs p-4">Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience</span> <br />
          <button className="btn btn-primary mt-5">Book An Appoinment</button>
        </div>
      )}

      {/* Display bookings if available */}
      {bookings.map((lawyer, i) => (
        <div key={i} className="bg-white shadow p-4 mb-4 rounded-xl flex justify-between items-center">
          <div>
            <p className="font-semibold">{lawyer.name}</p>
            <p className="text-sm text-gray-500">{lawyer.title}</p>
            <p className="text-sm text-gray-700">Fee: {lawyer.fees} Taka</p>
          </div>
          <button
            onClick={() => handleCancel(i)}
            className="px-4 py-2 border border-red-500 text-red-500 rounded hover:bg-red-50"
          >
            Cancel
          </button>
        </div>
      ))}
    </div>
  );
};

export default MyBooking;
