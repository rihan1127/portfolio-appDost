import {IoBriefcaseOutline} from 'react-icons/io5';
import {services} from '../../../Object Data/WhatDoData.jsx';


// 2. Create the main component
const WhatDo = () => {
  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 lg:-mt-25 -mt-20 md:-mt-23">
      <div className="max-w-7xl mx-auto ">
        
        {/* --- Header --- */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2">
            <IoBriefcaseOutline className="lg:w-9 h-9 text-gray-700" />
            <h2 className="lg:text-5xl font-extrabold text-blue-900 sm:text-4xl">
              What We Do
            </h2>
          </div>
          <p className="mt-4 text-lg leading-8 text-gray-500 healing-8">
            Our Core Expertise
          </p>
        </div>

        {/* --- Grid of Services --- */}
        <div className="mt-12 grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
          {services.map((service) => (
            // 3. Map over the data to create each card
            <div key={service.title} className="bg-white p-8 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg hover:border border-blue-500 hover:scale-105">
              <div className="flex-shrink-0 ">
                {/* Dynamically render the icon component and its color */}
                <service.icon 
                  className={`h-10 w-10 ${service.iconColor}`} 
                  aria-hidden="true" 
                />
              </div>
              <div className="mt-5">
                <h3 className="text-xl font-semibold text-gray-900">
                  {service.title}
                </h3>
                <p className="mt-3 text-base text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default WhatDo;