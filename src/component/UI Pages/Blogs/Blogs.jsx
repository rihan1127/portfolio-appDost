import React, { useState } from 'react';
import { IoTimeOutline, IoArrowForward, IoSearchOutline } from 'react-icons/io5';

// --- DATA DEFINITION ---

const categories = ['All', 'AI & ML', 'Web Dev', 'Mobile', 'Design', 'Case Studies'];

const blogPosts = [
  {
    id: 1,
    category: 'AI & ML',
    title: 'The Rise of DeepFake Detection: A Look at Computer Vision Models',
    summary: 'Explore the cutting-edge AI models and computer vision techniques used to combat the growing threat of sophisticated deepfake media.',
    author: 'Dr. Priya Sharma',
    date: 'Oct 25, 2025',
    readTime: '8 min read',
    imageUrl: 'https://placehold.co/800x450/3b82f6/ffffff?text=AI+Vision',
  },
  {
    id: 2,
    category: 'Web Dev',
    title: 'Next.js vs. Remix: Choosing the Right Framework for Performance',
    summary: 'A detailed performance comparison between Next.js and Remix, focusing on server-side rendering, data fetching, and bundle size.',
    author: 'John Doe',
    date: 'Oct 18, 2025',
    readTime: '6 min read',
    imageUrl: 'https://placehold.co/400x250/10b981/ffffff?text=NextJS+Code',
  },
  {
    id: 3,
    category: 'Mobile',
    title: 'Flutter and the Future of Cross-Platform Mobile Development',
    summary: 'Why Flutter is rapidly becoming the go-to solution for building beautiful, native-compiled applications for mobile, web, and desktop from a single codebase.',
    author: 'Emily Chen',
    date: 'Oct 10, 2025',
    readTime: '5 min read',
    imageUrl: 'https://placehold.co/400x250/f97316/ffffff?text=Flutter+UI',
  },
  {
    id: 4,
    category: 'Case Studies',
    title: 'Case Study: Scaling a Global E-commerce Platform with Microservices',
    summary: 'Our journey and lessons learned while migrating a monolithic e-commerce application to a resilient, microservices-based architecture on AWS.',
    author: 'David Lee',
    date: 'Oct 01, 2025',
    readTime: '12 min read',
    imageUrl: 'https://placehold.co/400x250/a855f7/ffffff?text=Microservices+Map',
  },
  {
    id: 5,
    category: 'Design',
    title: 'Designing for Accessibility: Making Your UI Inclusive',
    summary: 'A guide to key accessibility principles (WCAG) and practical steps for designers to ensure their interfaces can be used by everyone.',
    author: 'Mia Rodriguez',
    date: 'Sep 22, 2025',
    readTime: '7 min read',
    imageUrl: 'https://placehold.co/400x250/ec4899/ffffff?text=Design+Access',
  },
];


// --- REUSABLE COMPONENTS ---

// Component for a standard grid post card
const PostCard = ({ post }) => (
  <a 
    href={`#blog/${post.id}`} 
    className="block group bg-white rounded-xl shadow-lg overflow-hidden 
               transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl border border-gray-100"
  >
    {/* Image */}
    <div className="h-48 overflow-hidden">
      <img 
        src={post.imageUrl} 
        alt={post.title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
      />
    </div>

    {/* Content */}
    <div className="p-6">
      <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full mb-3 inline-block">
        {post.category}
      </span>
      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
        {post.title}
      </h3>
      <p className="text-gray-600 text-sm line-clamp-3 mb-4">
        {post.summary}
      </p>

      {/* Footer Info */}
      <div className="flex items-center justify-between border-t pt-4 text-sm text-gray-500">
        <div className="flex items-center space-x-2">
          <IoTimeOutline className="w-4 h-4" />
          <span>{post.readTime}</span>
        </div>
        <span>By {post.author}</span>
      </div>
    </div>
  </a>
);

// --- MAIN COMPONENT ---

const Blogs = () => {
  const featuredPost = blogPosts[0];
  const recentPosts = blogPosts.slice(1);

  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPosts = recentPosts.filter(post => {
    const matchesCategory = activeFilter === 'All' || post.category === activeFilter;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      
      {/* ======================================================= */}
      {/* 1. HERO HEADER */}
      {/* ======================================================= */}
      <div className="py-20 px-4 bg-gradient-to-br from-indigo-700 to-purple-800 text-white shadow-xl">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
            Our Insights & Stories
          </h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Deep dives into technology, software development trends, and business strategy.
          </p>
        </div>
      </div>

      {/* ======================================================= */}
      {/* 2. FEATURED POST (Large Card) */}
      {/* ======================================================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-2">Featured Article</h2>
          
          <a 
            href={`#blog/${featuredPost.id}`} 
            className="block lg:flex bg-white rounded-xl shadow-2xl overflow-hidden 
                       transform transition-all duration-500 hover:scale-[1.005] hover:shadow-3xl"
          >
            {/* Image Section */}
            <div className="lg:w-1/2 h-80 lg:h-auto overflow-hidden">
              <img 
                src={featuredPost.imageUrl} 
                alt={featuredPost.title} 
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
              />
            </div>

            {/* Content Section */}
            <div className="lg:w-1/2 p-8 flex flex-col justify-center">
              <span className="text-sm font-semibold text-red-600 uppercase tracking-wider bg-red-50 px-4 py-1 rounded-full mb-4 inline-block self-start">
                {featuredPost.category}
              </span>
              <h3 className="text-3xl font-extrabold text-gray-900 mb-4 transition-colors hover:text-indigo-700">
                {featuredPost.title}
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                {featuredPost.summary}
              </p>
              
              <div className="flex items-center justify-between border-t pt-4 text-sm text-gray-500">
                <div className="space-y-1">
                  <p>By <span className="font-medium text-gray-700">{featuredPost.author}</span></p>
                  <p>{featuredPost.date}</p>
                </div>
                <button className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-800">
                  Read Article <IoArrowForward className="w-5 h-5 ml-1" />
                </button>
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* ======================================================= */}
      {/* 3. RECENT POSTS & FILTER */}
      {/* ======================================================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-2">All Articles</h2>
          
          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
            
            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`
                    px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 shadow-md
                    ${activeFilter === category 
                      ? 'bg-indigo-600 text-white shadow-indigo-400/50'
                      : 'bg-gray-100 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600'
                    }
                  `}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-auto">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-64 border border-gray-300 rounded-full py-2 pl-10 pr-4 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
              <IoSearchOutline className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredPosts.length > 0 ? (
              filteredPosts.map(post => (
                <PostCard key={post.id} post={post} />
              ))
            ) : (
              <p className="col-span-full text-center text-lg text-gray-500 py-10">
                No articles found matching your search or filters.
              </p>
            )}
          </div>
          
          {/* Pagination/Load More (Placeholder) */}
          {filteredPosts.length > 0 && (
            <div className="text-center mt-12">
              <button 
                className="inline-flex items-center justify-center 
                          bg-gray-800 text-white font-semibold py-3 px-8 rounded-full text-lg 
                          shadow-md transform transition-all duration-300 hover:scale-105 hover:bg-gray-700"
              >
                Load More Articles
              </button>
            </div>
          )}
        </div>
      </section>
      
    </div>
  );
};

export default Blogs;