import {IoCallOutline, IoGlobeOutline, IoMailOutline,
  IoLocationOutline, IoArrowForward,IoPeopleOutline
} from 'react-icons/io5';

import {coreValues} from '../../../Object Data/WorkCultureData.jsx';

const WorkCulture = () => {
  

  return (
    <div className="p-5 sm:p-12 bg-gray-50">
      {/* Main container: Flexbox for side-by-side layout on large screens */}
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-8">

        {/* --- 1. Work Culture & Values Card (White) --- */}
        <div className="bg-white rounded-xl shadow-xl p-8 lg:w-1/2">
          
          <div className="flex items-center gap-3 mb-6">
            <IoPeopleOutline className="w-8 h-8 text-gray-900" />
            <h2 className="text-2xl font-bold text-gray-900">
              Work Culture & Values
            </h2>
          </div>
          <p className="text-gray-600 mb-8">At AppDost, we believe in:</p>

          <div className="divide-y divide-gray-100">
            {coreValues.map((value) => (
              <div key={value.title} className="flex items-start gap-4 py-4">
                {/* Icon with Color */}
                <div className={`p-1.5 rounded-md ${value.color} flex-shrink-0`}>
                  <value.icon className="w-6 h-6" />
                </div>
                {/* Text Content */}
                <div>
                  <h3 className="font-semibold text-gray-900">{value.title}</h3>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- 2. Get In Touch Card (Gradient) --- */}
        <div className={`rounded-xl shadow-xl p-8 text-white lg:w-1/2 bg-gradient-to-br from-indigo-600 to-purple-800`}>
          
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <IoCallOutline className="w-8 h-8 text-white" />
            <h2 className="text-2xl font-bold">Get In Touch</h2>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <div className="flex items-start gap-3">
                <IoGlobeOutline className="w-5 h-5 mt-1 opacity-75 flex-shrink-0" />
                <div>
                    <p className="font-semibold text-gray-200">Website:</p>
                    <a href="https://www.appdost.in" className="text-white hover:underline">www.appdost.in</a>
                </div>
            </div>
            <div className="flex items-start gap-3">
                <IoMailOutline className="w-5 h-5 mt-1 opacity-75 flex-shrink-0" />
                <div>
                    <p className="font-semibold text-gray-200">Email:</p>
                    <a href="mailto:contact@appdost.in" className="text-white hover:underline block">contact@appdost.in</a>
                    <a href="mailto:hr@appdost.in" className="text-white hover:underline">hr@appdost.in</a>
                </div>
            </div>
            <div className="flex items-start gap-3">
                <IoLocationOutline className="w-5 h-5 mt-1 opacity-75 flex-shrink-0" />
                <div>
                    <p className="font-semibold text-gray-200">Locations:</p>
                    <p>HQ-Patna, Motihari, Banka</p>
                </div>
            </div>
            <div className="flex items-start gap-3">
                <IoCallOutline className="w-5 h-5 mt-1 opacity-75 flex-shrink-0" />
                <div>
                    <p className="font-semibold text-gray-200">Phone:</p>
                    <a href="tel:+917635075422" className="block">+91 76350 75422</a>
                    <a href="tel:+911169290750">+91 11 6929 0750</a>
                </div>
            </div>
          </div>

          {/* Buttons */}
          <button className="w-full bg-white text-indigo-700 font-semibold py-3 px-6 rounded-lg mt-10 hover:bg-gray-100 transition-colors flex items-center justify-center">
            Join Our Team <IoArrowForward className="ml-2 w-4 h-4" />
          </button>
          <button className="w-full bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg mt-4 hover:bg-purple-600 transition-colors shadow-lg">
            Start Your Project
          </button>
        </div>
      </div>
    </div>
  );
};

export default WorkCulture;