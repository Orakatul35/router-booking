import React from 'react';
import Navbar from '../../Component/Header/Navbar';
import Footer from '../../Component/Footer/Footer';
import { Outlet } from 'react-router-dom'; 
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Spinner from '../../Component/Spinner/Spinner';

const Root = () => {
  return (
    <div className="max-w-6xl mx-auto px-4"> 
      <Navbar />
      <Spinner></Spinner>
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
