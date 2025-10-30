import { useState } from "react";
import "./Header.css"
import { FiMenu } from "react-icons/fi";
import { Link } from "react-router-dom";

const NavLink=()=>{

  const [showMenu,setShowMenu]=useState(false);

  const handleMenuToggle=()=>{

    setShowMenu(!showMenu);

  }
  return(
    <>
      <nav className={`navigation-menu flex-1 ml-10 pr-5`}>

          {/* slide bar section */}
          <ul className={`slidebar ${showMenu? 'baropen':'none' }`}>
            <li className={`w-full flex justify-end pr-4 pt-4 `} onClick={handleMenuToggle}>
              <div  className=" text-blue-500 font-bold text-xl hover:bg-black/20 rounded-full px-3
               py-2">X</div>
            </li>
            <li className="link">
              <Link to="/" className="nav-link text-blue-500">Home</Link>
            </li>
            <li className="link">
              <Link to="/about" className="nav-link ">About</Link>
            </li>
            <li className="link">
              <Link to="/services" className="nav-link ">Services</Link>
            </li>
            <li className="link">
              <Link to="/portfolio" className="nav-link ">Portfolio</Link>
            </li>
            <li className="link">
              <Link to="/career" className="nav-link ">Careers</Link>
            </li>
            <li className="link">
              <Link to="/blogs" className="nav-link ">Blog</Link>
            </li>
            <li className="link">
              <Link to="/contact" className="nav-link ">Contact</Link>
            </li>
          </ul>

          {/* navlinks pages  */}
          <ul className="items-menu w-full flex justify-end gap-8 font-medium text-lg">
            <li className="links">
              <Link to="/" className="nav-links  text-blue-500">Home</Link>
            </li>
            <li className="links">
              <Link to="/about" className="nav-links">About</Link>
            </li>
            <li className="links">
              <Link to="/services" className="nav-links ">Services</Link>
            </li>
            <li className="links">
              <Link to="/portfolio" className="nav-links ">Portfolio</Link>
            </li>
            <li className="links">
              <Link to="/career" className="nav-links ">Careers</Link>
            </li>
            <li className="links">
              <Link to="/blogs" className="nav-links ">Blog</Link>
            </li>
            <li className="links">
              <Link to="/contact" className="nav-links ">Contact</Link>
            </li>
             
          </ul>

          {/* pages-menu-items icons */}
          <div className="menu-item md:hidden flex justify-end">
            <button onClick={handleMenuToggle} className="hover:bg-black/20 rounded-full px-3
               py-2">
                <FiMenu className='text-shadow-indigo-100 text-3xl text-blue-500 '/>
            </button>
          </div>
        </nav>
    </>
  )
}
export default NavLink;