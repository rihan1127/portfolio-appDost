import React from 'react';
import {steps} from '../../../Object Data/OurDevelopData.jsx';

const DevelopmentProcess = () => {


  return (

    <section className="relative py-16 px-4 md:px-8 overflow-hidden bg-gradient-to-r from-indigo-700 to-purple-800 mb-5">
      {/* Background Gradient */}
      <div className="absolute inset-0 z-0"></div>
        {/* Section Header */}
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl animate-fade-in">Our Development Process</h2>
            <div className="mx-auto mb-6 h-1 w-16 bg-cyan-400"></div>
            <p className="text-lg text-blue-100 animate-fade-in animation-delay-100">
              A proven methodology that ensures quality, efficiency, and client satisfaction
            </p>
          </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Vertical Line in the middle for large screens */}
        <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"></div>

        {steps.map((step, index) => (
          <div
            key={step.number}
            className={`
              relative flex items-center mb-16 lg:mb-24
              ${step.position === 'left' ? 'lg:pr-8' : 'lg:pl-8 lg:justify-end'}
            `}
          >
            {/* Number Circle (absolute positioning for diagonal effect) */}
            <div
              className={`
                absolute flex items-center justify-center 
                w-12 h-12 md:w-16 md:h-16 rounded-full 
                bg-blue-500 text-white text-xl md:text-2xl font-bold 
                shadow-lg z-20 
                
                ${step.position === 'left' 
                  ? 'left-0 transform -translate-x-1/2 -top-4 md:-top-6 lg:left-1/2 lg:-translate-x-1/2 lg:top-1/2 lg:-translate-y-1/2 lg:transform' 
                  : 'right-0 transform translate-x-1/2 -top-4 md:-top-6 lg:left-1/2 lg:-translate-x-1/2 lg:top-1/2 lg:-translate-y-1/2 lg:transform'}
              `}
              style={{
                // Custom diagonal positioning for the numbers relative to their content on desktop
                // This will push the numbers "out" from the content boxes
                // On large screens, we want them centered on the vertical line
                '@media (min-width: 1024px)': {
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  top: '50%',
                }
              }}
            >
              {step.number}
            </div>

            {/* Content Card */}
            <div
              className={`
                bg-white p-6 md:p-8 rounded-xl shadow-lg 
                w-full lg:w-[calc(50%-4rem)] xl:w-[calc(50%-5rem)] 
                ml-8 md:ml-12 mr-0
                ${step.position === 'right' ? 'lg:ml-auto lg:mr-0' : 'lg:mr-auto lg:ml-0'}
              hover:shadow-2xl transition-shadow duration-300 border-2 border-transparent hover:border-blue-400`}
            >
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
    
  );
};

export default DevelopmentProcess;