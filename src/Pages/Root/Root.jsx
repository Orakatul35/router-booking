import React, { useEffect, useState } from 'react';
import Navbar from '../../Component/Header/Navbar';
import Footer from '../../Component/Footer/Footer';
import { Outlet, useLocation } from 'react-router-dom'; 
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Spinner from '../../Component/Spinner/Spinner'; // ✅ Make sure spelling is correct here

const Root = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000); // route transition er jonne kichu time dilam

    return () => clearTimeout(timer);
  }, [location]);

  return (
    <div className="max-w-6xl mx-auto px-4"> 
      {loading && (
        <div className="fixed inset-0 z-50 bg-white bg-opacity-50 flex items-center justify-center">
          <Spinner />
        </div>
      )}

      <Navbar />
      <Outlet />
      <Footer />

      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  );
};

export default Root;