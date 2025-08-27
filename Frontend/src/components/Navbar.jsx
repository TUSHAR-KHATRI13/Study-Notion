import React from "react";
import logo from "../assets/Logo.svg";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
const Navbar = (props) => {
  const isLoggedIn = props.login; 
  const setIsLoggedIn = props.setLogin; 
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
      {/* Logo on extreme left */}
      <Link to="/" className="flex-shrink-0">
        <img src={logo} alt="Logo" width={150} height={30} loading="lazy" />
      </Link>

      {/* Navigation tabs in center */}
      <nav className="flex-1 flex justify-center">
        <ul className="flex gap-8">
          <li>
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">Home</Link>
          </li>
          <li>
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">About</Link>
          </li>
          <li>
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</Link>
          </li>
        </ul>
      </nav>

      {/* Buttons on extreme right */}
      <div className="flex gap-3 flex-shrink-0">
        {!isLoggedIn && (
          <Link to="/login">
            <button 
              className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
            >
              Login
            </button>
          </Link>
        )}
        {!isLoggedIn && (
          <Link to="/signup">
            <button
             className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">SignUp</button>
          </Link>
        )}
        {isLoggedIn && (
          <button 
            onClick={() => {
              setIsLoggedIn(false);
              toast.success("Logged Out");
            }} 
            className="px-4 py-2 text-gray-700 hover:text-red-600 transition-colors"
          >
            LogOut
          </button>
        )}
        {isLoggedIn && (
          <Link to="/dashboard">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">Dashboard</button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
