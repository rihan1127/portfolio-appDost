import React from 'react';
import { IoCheckmarkCircle } from 'react-icons/io5';
import { services } from '../../../Object Data/ServiceData';


const ServicesSection = () => {
  return (
    <div className="py-16 px-4 bg-white">
      <div className="max-w-4xl mx-auto">  
        {/* ======================================================= */}
        {/* 1. Gradient Heading (from image_0742d0.png) */}
        {/* ======================================================= */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900 mb-2">
            Our Services
          </h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto mb-4"></div>
          <p className="max-w-xl mx-auto text-gray-600 text-sm lg:text-xl">
            We deliver end-to-end IT solutions that drive business growth and digital transformation
          </p>
        </div>
        
        {/* ======================================================= */}
        {/* 2. Web Development Card (from image_139bc0.png) */}
        {/* ======================================================= */}
        
          

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
                // 3. Map over the data to create each card
                <div key={service.title} className="bg-white p-8 rounded-3xl shadow-xl border-t-4 border-t-blue-500 transition duration-300 hover:shadow-2xl hover:scale-105 flex flex-col hover:border-2 to-blue-400">
                  
                  {/* Icon */}
                  <div 
                    className={`w-12 h-12 rounded-full ${service.borderColor} border-2 p-2 mb-4 flex items-center justify-center ${service.color}`}
                  >
                    <service.icon className="w-full h-full" />
                  </div>
                  
                  {/* Title and Description */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 flex-grow">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2 border-t pt-4 mt-auto">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                        <IoCheckmarkCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
      </div>
    </div>
  );
};

export default ServicesSection;