import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram,FaRegClock } from "react-icons/fa";
import { IoMailOutline,IoLocationOutline } from "react-icons/io5";
import { MdAddIcCall } from "react-icons/md";
import { IoIosArrowRoundForward } from "react-icons/io";
import Logo from "../Header/Logo";

const Footer = () => (
  <footer className="bg-gray-900 text-gray-300 px-6 py-10 relative bottom-0 w-full">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
      {/* Company Overview */}
      <div>
        
        <Logo/>

        <p className="text-[0.95rem] mt-2">
          Delivering innovative IT solutions since 2016. We transform ideas into powerful digital experiences with cutting-edge technology and expert craftsmanship.
        </p>
        <div className="mt-4 space-y-1 text-[0.95rem]">
          <p>10+ Web Projects</p>
          <p>4+ Android Apps</p>
          <p>1 CRM System</p>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-[1.2rem] font-semibold text-white mb-2">Quick Links</h3>
        <ul className="space-y-1 text-[0.95rem]">
          {["Home", "Services", "Careers", "Blog", "Contact"].map(link => (
            <><li key={link}><a href="#" className="hover:text-white flex gap-2 items-center"><IoIosArrowRoundForward />{link}</a></li></>
          ))}
        </ul>
      </div>

      {/* Our Services */}
      <div>
        <h3 className="text-[1.2rem] font-semibold text-white mb-2">Our Services</h3>
        <ul className="space-y-1 text-[0.95rem]">
          {[
            "Android App Development",
            "Web Development",
            "UI/UX Design",
            "CRM Software",
            "Cloud Solutions",
            "Cybersecurity"
          ].map(service => (
            <li key={service} className="flex gap-2 items-center"><IoIosArrowRoundForward />{service}</li>
          ))}
        </ul>
      </div>

      {/* Contact Info */}
      <div>
        <h3 className="text-[1.2rem] font-semibold text-white mb-2">Contact Us</h3>
        <ul className="space-y-1 text-[0.95rem]">
          <li className="flex justify-start items-start gap-1"><span className="text-[1.2rem]"><IoMailOutline className="text-blue-700"/></span><strong>Email:</strong> contact@appdost.in</li>
          <li className="flex justify-start items-start gap-1"><span className="text-[1.2rem]"><MdAddIcCall className="text-blue-700"/></span><strong>Phone:</strong> +91 6201296239, 75426 02700</li>
          <li className="flex justify-start items-start gap-1"><span className="text-[1.2rem]"><FaRegClock className="text-blue-700"/></span><strong>Hours:</strong> Mon - Sat: 8:00 AM - 6:00 PM IST</li>
          <li className="flex justify-start items-start gap-1"><span className="text-[1.2rem]"><IoLocationOutline className="text-blue-700"/></span><strong>Offices:</strong> Bank More, Motihari, Patna</li>
        </ul>
        <div className="flex space-x-4 mt-4 text-white text-lg">
          <div className=" px-2 py-2 rounded-2xl ">
               <FaFacebookF />
          </div>
          <div className=" px-2 py-2 rounded-2xl ">
            <FaTwitter />
          </div>
          <div className=" px-2 py-2 rounded-2xl ">
            <FaLinkedinIn />
          </div>
          <div className=" px-2 py-2 rounded-2xl ">
            <FaInstagram />
          </div>
        </div>
      </div>
    </div>

    {/* Footer Bottom */}
    <div className="mt-10 border-t border-gray-700 pt-4 text-sm text-center">
      <p>© 2023 AppDost - Complete IT Solution. All rights reserved.</p>
      <div className="flex justify-center space-x-4 mt-2">
        <a href="#" className="hover:text-white ">Privacy Policy</a>
        <a href="#" className="hover:text-white">Terms of Service</a>
        <a href="#" className="hover:text-white">Sitemap</a>
      </div>
      <div className="mt-2 text-xs text-gray-400">🌐 India 🇮🇳 | United States 🇺🇸</div>
    </div>
  </footer>
);

export default Footer;
