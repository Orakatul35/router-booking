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

// Custom bar shape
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
      toast.info("You have no bookings yet. Book an appointment now!", {
        toastId: "no-booking-info",
      });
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
    <div className="max-w-3xl mx-auto p-6 text-center">
      <ToastContainer />

      {bookings.length > 0 && (
        <div className="bg-white p-4 shadow-md rounded-xl mb-10">
          <h2 className="text-lg font-semibold text-left mb-4">Consultation Fees Chart</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={bookings}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="fees" shape={<ConeBar />} label={{ position: "top" }}>
                {bookings.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={colors[index % colors.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* No bookings message */}
      {bookings.length === 0 && (
        <div className="text-center text-xl mt-10">
          <p>You have not booked any appointment yet.</p>
          <button
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full"
            onClick={() => navigate("/")}
          >
            Book an Appointment
          </button>
        </div>
      )}

<h1 className="text-3xl font-bold mb-2">My Today Appointments</h1>
      <p className="text-sm text-gray-500 mb-8">
        Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience
      </p>
      {/* Booking Cards */}
      {bookings.map((lawyer, i) => (
        <div
          key={i}
          className="bg-white p-6 shadow-md rounded-2xl mb-6 flex flex-col items-center"
        >
          <div className="w-full flex justify-between items-start mb-4">
            <div className="text-left">
              <p className="font-semibold text-lg">{lawyer.name}</p>
              <p className="text-sm text-gray-500">{lawyer.title}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-600">
                Appointment Fee: {lawyer.fees} Taka
              </p>
            </div>
          </div>

          <button
            onClick={() => handleCancel(i)}
            className="w-full py-2 bg-red-400 hover:bg-red-500 text-white font-medium rounded-full transition-all"
          >
            Cancel Appointment
          </button>
        </div>
      ))}
    </div>
  );
};

export default MyBooking;
