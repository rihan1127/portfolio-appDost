import React from 'react';
// We need icons for the sparkle and the green check
import { IoSparkles } from 'react-icons/io5';
import { IoCheckbox } from 'react-icons/io5';

// 1. Define the features data in an array
const features = [
  {
    title: 'Complete Lifecycle Expertise',
    description: 'From ideation to deployment and beyond',
  },
  {
    title: 'Cutting-Edge Technology Stack',
    description: 'We work with the latest tools and frameworks',
  },
  {
    title: 'Agile Development Process',
    description: 'Fast iterations, continuous feedback, rapid delivery',
  },
  {
    title: 'Quality-First Approach',
    description: 'Rigorous testing and code reviews ensure excellence',
  },
  {
    title: 'Scalable Solutions',
    description: 'Built to grow with your business',
  },
  {
    title: 'Client-Centric Focus',
    description: 'Your success is our success',
  },
];

// 2. Create the main component
const Feature = () => {
  return (
    // Section wrapper with a light gray background
    <section className="bg-slate-100 py-16 px-4 sm:px-6 lg:px-8">
      {/* Main content card */}
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-8 sm:p-12">
        
        {/* --- Header --- */}
        <div className="text-center">
          <h2 className="flex items-center justify-center text-3xl font-extrabold text-gray-900 sm:text-4xl">
            <IoSparkles className="w-8 h-8 text-yellow-400 mr-3" />
            Why Choose AppDost?
          </h2>
        </div>

        {/* --- Grid of Features --- */}
        <div className="mt-16 grid grid-cols-1 gap-y-10 gap-x-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            // 3. Map over the data to create each feature item
            <div key={feature.title} className="bg-slate-50 p-6 rounded-lg">
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <IoCheckbox className="h-7 w-7 text-green-600" />
                </div>
                {/* Text Content */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-base text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feature;