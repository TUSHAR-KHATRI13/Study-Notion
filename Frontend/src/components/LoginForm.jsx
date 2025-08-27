import { useEffect, useState } from "react";
import React from "react";
import { IoEyeSharp } from "react-icons/io5";
import { IoEyeOff } from "react-icons/io5";
import toast from "react-hot-toast";

import { Link , useNavigate} from "react-router-dom";

const LoginForm = ({setIsLoggedIn}) => {
  const [FormData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  function changeHandler(e) {
    setFormData((prev) => {
      return { ...prev, [e.target.name]: e.target.value };
    });
  }
  function submitHandler(e){
    e.preventDefault();
    setIsLoggedIn(true);
    toast.success("Logged In SuccessFully");

    navigate("/dashboard");
  }
  function changePassword() {
    setShowPassword(!showPassword);
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Welcome back! Please enter your details.
          </p>
        </div>

        <form onSubmit={submitHandler} className="mt-8 space-y-6 bg-white p-8 rounded-lg shadow-md">
          <div className="space-y-4">
            <label className="block">
              <p className="text-sm font-medium text-gray-700 mb-2">Email</p>
              <input
                type="email"
                name="email"
                placeholder="Enter Your Email"
                required
                onChange={changeHandler}
                value={FormData.email}
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
              />
            </label>

            <label className="block">
              <p className="text-sm font-medium text-gray-700 mb-2">Password</p>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter Your Password"
                  required
                  onChange={changeHandler}
                  value={FormData.password}
                  className="appearance-none relative block w-full px-3 py-2 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                />

                <span
                  onClick={changePassword}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <IoEyeSharp size={20} />
                  ) : (
                    <IoEyeOff size={20} />
                  )}
                </span>
              </div>

              <Link
                to="#"
                className="text-sm text-indigo-600 hover:text-indigo-500 mt-2 inline-block"
              >
                Forgot Password?
              </Link>
            </label>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
            >
              Sign in
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-medium text-indigo-600 hover:text-indigo-500"
              >
                Sign up
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
