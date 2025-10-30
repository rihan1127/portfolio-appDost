import React, { useState } from 'react';
import { 
  IoLocationOutline, 
  IoMailOutline, 
  IoCallOutline, 
  IoTimeOutline, 
  IoArrowForward
} from 'react-icons/io5';

// --- DATA DEFINITION ---
const contactInfo = [
  { icon: IoLocationOutline, title: 'Our Main Office', detail: 'Patna, Bihar, India - 800001' },
  { icon: IoMailOutline, title: 'Email Address', detail: 'hello@appdost.com', link: 'mailto:hello@appdost.com' },
  { icon: IoCallOutline, title: 'Phone Number', detail: '+91 123 456 7890', link: 'tel:+911234567890' },
  { icon: IoTimeOutline, title: 'Working Hours', detail: 'Mon - Fri: 9:00 AM - 6:00 PM IST' },
];

const Contact= () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    // In a real application, you would send this data to an API endpoint
    alert('Thank you for your message! We will get back to you shortly.'); // Using alert() as a required placeholder
    setFormData({ name: '', email: '', subject: '', message: '' });
  };
  
  // Custom alert placeholder function
  const alert = (message) => {
      const modal = document.getElementById('custom-alert-modal');
      const msgElement = document.getElementById('custom-alert-message');
      
      if (modal && msgElement) {
          msgElement.textContent = message;
          modal.classList.remove('hidden');
          setTimeout(() => {
              modal.classList.add('hidden');
          }, 3000); // Hide after 3 seconds
      } else {
          // Fallback if elements not mounted yet
          console.log(message);
      }
  };


  return (
    <div className="bg-gray-50 min-h-screen">
        {/* Custom Alert Modal (Non-alert() replacement) */}
        <div id="custom-alert-modal" className="hidden fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center pt-20">
            <div className="bg-green-500 text-white p-4 rounded-lg shadow-xl animate-bounce-in">
                <p id="custom-alert-message" className="font-semibold"></p>
            </div>
        </div>
        <style>{`
          /* Animation for the alert box */
          @keyframes bounceIn {
            0% { transform: scale(0.5); opacity: 0; }
            70% { transform: scale(1.1); opacity: 1; }
            100% { transform: scale(1); }
          }
          .animate-bounce-in {
            animation: bounceIn 0.3s ease-out;
          }
        `}</style>
      
      {/* ======================================================= */}
      {/* 1. HERO HEADER */}
      {/* ======================================================= */}
      <div className="py-20 px-4 bg-gradient-to-r from-indigo-700 to-purple-800 text-white shadow-xl">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
            Let's Start a Conversation
          </h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Ready to kick off your project? We're here to answer your questions and provide custom quotes.
          </p>
        </div>
      </div>

      {/* ======================================================= */}
      {/* 2. CONTACT GRID (Form + Details) */}
      {/* ======================================================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 bg-white rounded-2xl shadow-2xl overflow-hidden">
            
            {/* --- LEFT COLUMN: Contact Form --- */}
            <div className="lg:col-span-2 p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-2">
                Send Us a Message
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name and Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      name="name" 
                      id="name" 
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg py-3 px-4 focus:ring-indigo-500 focus:border-indigo-500 transition" 
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input 
                      type="email" 
                      name="email" 
                      id="email" 
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg py-3 px-4 focus:ring-indigo-500 focus:border-indigo-500 transition" 
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <input 
                    type="text" 
                    name="subject" 
                    id="subject" 
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-lg py-3 px-4 focus:ring-indigo-500 focus:border-indigo-500 transition" 
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Your Message</label>
                  <textarea 
                    name="message" 
                    id="message" 
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-lg py-3 px-4 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  className="inline-flex items-center justify-center gap-2 
                             bg-indigo-600 text-white font-semibold py-3 px-8 rounded-lg text-lg 
                             shadow-md transform transition-all duration-300 hover:scale-[1.01] hover:bg-indigo-700"
                >
                  Send Message <IoArrowForward className="w-5 h-5 ml-1" />
                </button>
              </form>
            </div>

            {/* --- RIGHT COLUMN: Contact Details (Styled Block) --- */}
            <div className="
              lg:col-span-1 p-8 md:p-12 
              bg-gradient-to-br from-indigo-600 to-purple-800 text-white 
              lg:rounded-l-none rounded-b-2xl lg:rounded-r-2xl
            ">
              <h2 className="text-3xl font-bold mb-8">
                Contact Information
              </h2>
              <p className="opacity-90 mb-10">
                Reach out to our team directly. We look forward to hearing about your project!
              </p>

              <div className="space-y-8">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start gap-4 transition duration-300 hover:bg-white hover:bg-opacity-10 p-3 -m-3 rounded-lg">
                    <div className="flex-shrink-0 pt-1">
                      <item.icon className="h-6 w-6 text-blue-300" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                      {item.link ? (
                        <a href={item.link} className="text-white opacity-90 hover:underline">
                          {item.detail}
                        </a>
                      ) : (
                        <p className="text-white opacity-90">{item.detail}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* 3. MAP PLACEHOLDER */}
      {/* ======================================================= */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="h-96 w-full rounded-xl shadow-xl overflow-hidden border border-gray-200">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122283.68866796138!2d74.15646514219269!3d16.708616657336623!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1000cdec07a29%3A0xece8ea642952e42f!2sKolhapur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1761765628866!5m2!1sen!2sin" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" frameborder="0" className="w-full h-full object-cover"></iframe>
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default Contact;