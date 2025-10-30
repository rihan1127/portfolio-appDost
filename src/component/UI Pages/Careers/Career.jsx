import React, { useState } from 'react';
import { 
  IoPeopleOutline, IoFlashOutline, IoBookOutline, IoStatsChartOutline, 
  IoTimeOutline, IoGiftOutline, IoChevronDown, IoChevronUp, 
  IoBriefcaseOutline, IoLocationOutline, IoArrowForward 
} from 'react-icons/io5';

// --- DATA DEFINITION ---

const jobOpenings = [
  {
    id: 1,
    title: 'Senior Full-Stack Developer (React/Node)',
    location: 'Patna, IN (Remote/Hybrid)',
    department: 'Engineering',
    type: 'Full-time',
    description: 'Lead the development of scalable web applications, mentor junior team members, and ensure high-quality code across the stack.',
    requirements: ['5+ years experience', 'Expert in React, Node.js', 'Experience with PostgreSQL'],
  },
  {
    id: 2,
    title: 'UI/UX Designer',
    location: 'Motihari, IN',
    department: 'Design',
    type: 'Full-time',
    description: 'Design intuitive, user-centric interfaces for mobile and web products, from wireframing to final mockups.',
    requirements: ['3+ years UI/UX experience', 'Proficient in Figma/Sketch', 'Strong portfolio'],
  },
  {
    id: 3,
    title: 'Cloud Solutions Architect',
    location: 'Banka, IN (Remote)',
    department: 'Cloud & DevOps',
    type: 'Full-time',
    description: 'Design and implement robust cloud infrastructure (AWS/Azure) and establish CI/CD pipelines.',
    requirements: ['5+ years cloud experience', 'AWS/Azure certification', 'Terraform/Ansible skills'],
  },
  {
    id: 4,
    title: 'Digital Marketing Specialist',
    location: 'Remote',
    department: 'Marketing',
    type: 'Full-time',
    description: 'Develop and execute multi-channel digital marketing campaigns, focusing on SEO, SEM, and content strategy.',
    requirements: ['3+ years digital marketing experience', 'SEO expertise', 'Analytics proficiency'],
  },
];

const coreValues = [
  { icon: IoFlashOutline, title: 'Innovation First', description: 'Encouraging creative problem-solving' },
  { icon: IoPeopleOutline, title: 'Collaborative Environment', description: 'Cross-functional teamwork' },
  { icon: IoBookOutline, title: 'Continuous Learning', description: 'Regular training & workshops' },
  { icon: IoStatsChartOutline, title: 'Growth Mindset', description: 'Diverse projects & new technologies' },
  { icon: IoTimeOutline, title: 'Work-Life Balance', description: 'Flexible arrangements' },
  { icon: IoGiftOutline, title: 'Recognition & Rewards', description: 'Celebrating achievements' },
];




// --- JOB CARD COMPONENT (to handle collapse/expand) ---
const JobCard = ({ job }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-4 cursor-pointer 
                 transition duration-300 hover:shadow-xl hover:border-indigo-200"
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
          <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
            <span className="flex items-center gap-1">
              <IoBriefcaseOutline className="w-4 h-4" /> {job.type}
            </span>
            <span className="flex items-center gap-1">
              <IoLocationOutline className="w-4 h-4" /> {job.location}
            </span>
            <span className="font-medium text-indigo-600">{job.department}</span>
          </div>
        </div>
        <button className="text-indigo-600 p-2 rounded-full bg-indigo-50 hover:bg-indigo-100 transition-colors">
          {isOpen ? <IoChevronUp className="w-5 h-5" /> : <IoChevronDown className="w-5 h-5" />}
        </button>
      </div>

      {/* Collapsible Details */}
      {isOpen && (
        <div className="mt-6 pt-4 border-t border-gray-100 animate-slide-down">
          <p className="text-gray-700 mb-4">{job.description}</p>
          <h4 className="font-semibold text-gray-800 mb-2">Key Requirements:</h4>
          <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
            {job.requirements.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>
          <a 
            href={`mailto:hr@appdost.in?subject=Application for ${job.title}`}
            className="mt-6 inline-flex items-center justify-center gap-2 
                       bg-indigo-600 text-white font-semibold py-2 px-6 rounded-lg 
                       transition duration-300 hover:bg-indigo-700 shadow-md transform hover:scale-[1.01]"
          >
            Apply Now <IoArrowForward className="w-4 h-4" />
          </a>
        </div>
      )}
    </div>
  );
};















// --- CAREERS PAGE MAIN COMPONENT ---
const Career = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      
      {/* Custom Keyframe for Animation (must be outside the component in a real setup, but defined here for single-file mandate) */}
      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-down {
          animation: slideDown 0.3s ease-out forwards;
        }
      `}</style>
      
      {/* ======================================================= */}
      {/* 1. HERO SECTION */}
      {/* ======================================================= */}
      <div className="py-24 px-4 bg-gradient-to-r from-indigo-700 to-purple-800 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
            Join Our Team. Build the Future.
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-4xl mx-auto">
            We're a team of innovators, thinkers, and builders. Find your next great opportunity with us and help shape the next generation of digital solutions.
          </p>
          <a href="#openings" className="mt-8 inline-block bg-blue-400 text-gray-900 font-bold py-3 px-10 rounded-full text-lg shadow-lg 
                                      transition duration-300 hover:bg-blue-300 transform hover:scale-105">
            View Open Positions
          </a>
        </div>
      </div>

      {/* ======================================================= */}
      {/* 2. CORE VALUES / WORK CULTURE (image_131b05.jpg style) */}
      {/* ======================================================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Our Culture & Benefits
            </h2>
            <p className="mt-2 text-lg text-gray-600">
              Work with passion, grow with purpose, and be rewarded for your impact.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, index) => (
              <div 
                key={index} 
                className="p-6 rounded-xl bg-gray-50 border border-gray-100 transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-indigo-100 text-indigo-600 flex-shrink-0">
                    <value.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {value.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* 3. OPEN JOB POSITIONS */}
      {/* ======================================================= */}
      <section id="openings" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Current Openings ({jobOpenings.length})
            </h2>
            <p className="mt-2 text-lg text-gray-600">
              Find the perfect role to challenge your skills and advance your career.
            </p>
          </div>

          <div className="space-y-4">
            {jobOpenings.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* 4. GENERIC CTA */}
      {/* ======================================================= */}
      <section className="py-16 px-4 bg-indigo-900 mb-7">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h3 className="text-2xl font-bold mb-3">Don't See Your Dream Role?</h3>
          <p className="mb-6 opacity-90">
            We are always looking for exceptional talent. Send us your resume and tell us how you can make an impact.
          </p>
          <a 
            href="mailto:hr@appdost.in?subject=General%20Talent%20Inquiry"
            className="inline-flex items-center justify-center gap-2 
                       bg-white text-indigo-700 font-semibold py-3 px-8 rounded-lg 
                       shadow-xl transition duration-300 hover:bg-gray-100 transform hover:scale-[1.03]"
          >
            Submit General Inquiry
          </a>
        </div>
      </section>
      
    </div>
  );
};

export default Career;