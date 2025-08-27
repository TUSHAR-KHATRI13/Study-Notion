import React from "react";
import LoginForm from "./LoginForm";
import SignUpForm from "./SignUpForm";
import frameImg from "../assets/frame.png";

const Template = ({ title, desc1, desc2, image, formType, setIsLoggedIn }) => {
  return (
    <div className="flex min-h-screen">
      {/* Left side - Form */}
      <div className="flex-1 flex flex-col justify-center items-center px-8 py-12">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="text-gray-600 mb-8">
            <span className="block">{desc1}</span>
            <span className="block">{desc2}</span>
          </p>

          {formType === "login" ? <LoginForm setIsLoggedIn={setIsLoggedIn}/> : <SignUpForm />}

          <div className="mt-6 flex items-center">
            <div className="flex-1 border-t border-gray-300"></div>
            <p className="px-4 text-gray-500">OR</p>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          <button className="w-full mt-6 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors">
            <p>Sign Up with Google</p>
          </button>
        </div>
      </div>

      {/* Right side - Images */}
      <div className="flex-1 relative hidden lg:flex items-center justify-center">
        {/* Frame image as background */}
        <img 
          src={frameImg} 
          alt="Frame" 
          loading="lazy" 
          className="absolute top-1/2 left-1/2 w-[350px] h-[350px] -translate-x-1/2 -translate-y-1/2 z-10 select-none pointer-events-none"
        />
        {/* Student image on top */}
        <img 
          src={image} 
          alt="students" 
          loading="lazy" 
          className="absolute top-1/2 left-1/2 w-[300px] h-[300px] object-cover rounded-md -translate-x-1/2 -translate-y-1/2 z-20 shadow-lg"
        />
      </div>
    </div>
  );
};

export default Template;
