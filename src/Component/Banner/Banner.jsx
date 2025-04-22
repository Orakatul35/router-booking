import React from 'react';
const Banner = () => {
    return (
      <div
      className="hero min-h-screen"
      style={{
        backgroundImage:
          "url(https://i.postimg.cc/kG6ZFx7x/banner-img-1.png)",
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className='max-w-3xl'>
        <h1 className="mb-5 text-4xl md:text-5xl font-bold leading-tight">
            It avoids subjective claims or <br /> exaggeration that might raise red flags legally
          </h1>
          <p className="text-sm md:text-base text-gray-300 mt-6">
            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
            Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
          </p>
        </div>
      </div>
    </div>
    )
};

export default Banner;