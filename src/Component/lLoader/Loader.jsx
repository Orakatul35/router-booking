import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

import lawyerIcon from '../../assets/success-doctor.png';
import reviewsIcon from '../../assets/success-patients.png';
import caseIcon from '../../assets/success-review.png';
import teamIcon from '../../assets/success-staffs.png';

const stats = [
  { icon: lawyerIcon, end: 199, label: 'Total Lawyer' },
  { icon: reviewsIcon, end: 467, label: 'Total Reviews' },
  { icon: caseIcon, end: 1900, label: 'Cases Initiated' },
  { icon: teamIcon, end: 300, label: 'Total Staffs' },
];

const ScrollStats = () => {
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.3,
  });

  return (
    <div className='my-20'>
      <div className="mt-14 flex flex-col items-center gap-5">
        <h1 className="text-3xl md:text-4xl font-bold">We Provide Best Law Services</h1>
        <p className="text-xs text-gray-500 flex justify-center">Our platform connects you with verified, experienced Lawyers across various specialities — all at your convenience. </p>
      </div>
      <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6 max-w-5xl mx-auto">
        {stats.map((stat, i) => (
          <div key={i} className="bg-gray-100 rounded-xl shadow p-6 text-center">
            <img src={stat.icon} alt={stat.label} className="w-12 h-12 mx-auto mb-2" />
            <div className="text-3xl font-bold text-black">
              {inView && <CountUp end={stat.end} duration={2} separator="" />}+
            </div>
            <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollStats;
