import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell
} from "recharts";

const ConeBar = (props) => {
  const { x, y, width, height, fill } = props;
  const path = `
    M${x},${y + height}
    L${x + width / 2},${y}
    L${x + width},${y + height}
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
      toast.error("No booking found.");
      navigate("/");
    } else {
      setBookings(stored);
    }
  }, [navigate]);

  const handleCancel = (index) => {
    const updated = [...bookings];
    updated.splice(index, 1);
    localStorage.setItem("bookings", JSON.stringify(updated));
    setBookings(updated);
    toast.info("Appointment cancelled.");
    if (updated.length === 0) {
      setTimeout(() => navigate("/"), 1500);
    }
  };

  const colors = ["#3b82f6", "#f59e0b", "#10b981", "#ef4444", "#ec4899", "#fb923c"];

  return (
    <div className="max-w-5xl mx-auto p-6">
      <ToastContainer />

      {bookings.length > 0 && (
        <div className="mb-10 bg-white p-4 shadow rounded-xl">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bookings} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="fees"
                shape={<ConeBar />}
                label={{ position: "top" }}
              >
                {bookings.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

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
