import React from 'react';
import { IoLogoGithub} from 'react-icons/io5';
import { innovationProjects } from '../../../Object Data/InnovationProjData.jsx';


const InnovationProjects = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white lg:-mt-18">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* --- Header --- */}
        <h2 className="text-5xl font-bold text-blue-600 mb-2">
          Open Source & Innovation Projects
        </h2>
        <p className="text-gray-600 mb-12 text-xl">
          Explore our contributions to AI, automation, and educational technology
        </p>

        {/* --- Projects Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {innovationProjects.map((project, index) => (
            <div 
              key={index} 
              className={`group bg-white rounded-xl shadow-xl overflow-hidden 
                         transform transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl border gradient-to-r ${project.gradient}`}
            >
              
              {/* Gradient Header Section (Icon & Subtitle) */}
              <div 
                className={`p-6 h-48 md:h-40 lg:h-48 bg-gradient-to-r ${project.gradient} 
                            flex flex-col items-center justify-center text-white`}
              >
                <project.icon className="w-10 h-10 mb-2" />
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-xs opacity-80">{project.subtitle}</p>
              </div>

              {/* Content Section */}
              <div className="p-6 text-left flex flex-col h-full">
                
                {/* Tech Stack Tags */}
                <div className={`flex flex-wrap gap-2 mb-4 `}>
                  {project.tech.map((tech, i) => (
                    <span key={i} className={`text-xs font-medium bg-gradient-to-r ${project.gradient} text-black px-3 py-1 rounded-full`}>
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* Description */}
                <p className="text-sm text-gray-800 mb-6 flex flex-row font-medium">
                  {project.description}
                </p>

                {/* View on GitHub Button */}
                <a 
                  href="#" // Replace with actual GitHub link
                  className={`inline-flex items-center justify-center gap-2 
                             w-full py-2 px-4 rounded-lg text-black font-semibold 
                             bg-gradient-to-r ${project.gradient} 
                             transition duration-300 transform group-hover:shadow-lg group-hover:scale-[1.01] shadow-xl `}
                >
                  View on GitHub <IoLogoGithub className="ml-1" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* --- Footer Call-to-Action --- */}
        <div className="mt-16">
          <p className="text-gray-600 mb-4 font-bold">
            Interested in working with us on your next project?
          </p>
          <button 
            className="inline-flex items-center justify-center 
                       py-3 px-8 rounded-full border-2 border-indigo-500 
                       text-indigo-600 font-semibold 
                       transition-all duration-300 hover:bg-indigo-500 hover:text-white"
          >
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default InnovationProjects;