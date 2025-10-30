import React, { useState } from 'react';
import { IoEyeOutline, IoGlobeOutline, IoLogoGithub, IoArrowForward } from 'react-icons/io5';

// --- DATA DEFINITION ---
const projectData = [
  {
    id: 1,
    category: 'Web App',
    title: 'BEU Mate - Educational Platform',
    description: 'A fully responsive, AI-powered study companion offering personalized learning, career guidance, and placement preparation for engineering students.',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'AI/ML'],
    image: 'https://placehold.co/600x400/007bff/ffffff?text=BEU+Mate+App',
    demoLink: '#',
    repoLink: '#',
  },
  {
    id: 2,
    category: 'Mobile App',
    title: 'The Weddings Chapter',
    description: 'A premium mobile application connecting couples with top wedding vendors, venues, and services. Features include vendor management and planning tools.',
    techStack: ['React Native', 'Firebase', 'Redux'],
    image: 'https://placehold.co/600x400/663399/ffffff?text=Weddings+App',
    demoLink: '#',
    repoLink: '#',
  },
  {
    id: 3,
    category: 'Open Source',
    title: 'DeepFake Detection Model',
    description: 'An advanced deep learning model utilizing computer vision and neural networks for real-time detection of manipulated media content.',
    techStack: ['Python', 'TensorFlow', 'Jupyter', 'AI/ML'],
    image: 'https://placehold.co/600x400/f87171/ffffff?text=DeepFake+Model',
    repoLink: '#',
  },
  {
    id: 4,
    category: 'Web App',
    title: 'HR Management Dashboard',
    description: 'A robust enterprise dashboard for managing employee data, payroll, and performance reviews with role-based access control and analytics.',
    techStack: ['Angular', 'TypeScript', 'MongoDB'],
    image: 'https://placehold.co/600x400/10b981/ffffff?text=HR+Dashboard',
    demoLink: '#',
  },
  {
    id: 5,
    category: 'Mobile App',
    title: 'Devskillquest Learning App',
    description: 'An interactive mobile learning platform designed for aspiring developers to master coding skills through hands-on, gamified projects.',
    techStack: ['Flutter', 'Dart', 'API Gateway'],
    image: 'https://placehold.co/600x400/3b82f6/ffffff?text=Devskillquest',
    demoLink: '#',
  },
  {
    id: 6,
    category: 'Open Source',
    title: 'DialogFlow Conversational Bot',
    description: 'A smart conversational assistant integrated via Google DialogFlow CX for seamless natural language processing and customer support automation.',
    techStack: ['DialogFlow', 'Node.js', 'NLP'],
    image: 'https://placehold.co/600x400/a855f7/ffffff?text=DialogFlow+Bot',
    repoLink: '#',
  },
];

const Portfolio = () => {
  
  const categories = ['All', 'Web App', 'Mobile App', 'Open Source'];
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = projectData.filter(project => 
    activeFilter === 'All' || project.category === activeFilter
  );

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Header Section --- */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
            Our Work
          </p>
          <h2 className="text-4xl font-extrabold text-gray-900 mt-2 sm:text-5xl">
            Featured Case Studies & Projects
          </h2>
          <div className="w-20 h-1 bg-indigo-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* --- Filter Tabs --- */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`
                px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 shadow-md
                ${activeFilter === category 
                  ? 'bg-indigo-600 text-white shadow-indigo-400/50 transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-600'
                }
              `}
            >
              {category}
            </button>
          ))}
        </div>

        {/* --- Projects Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProjects.map(project => (
            <div 
              key={project.id} 
              className="bg-white rounded-xl shadow-xl overflow-hidden 
                         group transform transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl hover:border-indigo-500 border border-transparent"
            >
              
              {/* Project Image/Placeholder */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-md">
                  {project.category}
                </span>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="text-xs font-medium bg-gray-100 text-indigo-700 px-3 py-1 rounded-full border border-indigo-100">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4 border-t border-gray-100">
                  {project.demoLink && (
                    <a 
                      href={project.demoLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center gap-1 text-sm text-indigo-600 font-semibold 
                                 transition duration-300 hover:text-indigo-800 hover:underline"
                    >
                      <IoEyeOutline className="w-4 h-4" /> View Demo
                    </a>
                  )}
                  {project.repoLink && (
                    <a 
                      href={project.repoLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center gap-1 text-sm text-gray-600 font-semibold 
                                 transition duration-300 hover:text-gray-800 hover:underline"
                    >
                      <IoLogoGithub className="w-4 h-4" /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- View More CTA --- */}
        <div className="text-center mt-16">
          <button 
            className="inline-flex items-center justify-center gap-2 
                       bg-gray-800 text-white font-semibold py-3 px-10 rounded-full text-lg 
                       shadow-md transform transition-all duration-300 hover:scale-105 hover:bg-gray-700"
          >
            Load More Projects <IoArrowForward className="ml-2" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Portfolio;