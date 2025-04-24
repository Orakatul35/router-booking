import React from 'react';

const ErrorPage = () => {
  return (
    <div className='max-w-11/12'>
      <img src="https://i.postimg.cc/s2RrMSh6/error.png" alt="" />
      <h1 className='text-3xl text-red-400 font-bold'>404-Error Page</h1>
      <p className='text-gray-700 font-base'>Opps! Something wrong No Doctor Found</p>
      <button className='btn btn-success text-white'>Go to Home</button>
    </div>
  );
};

export default ErrorPage;