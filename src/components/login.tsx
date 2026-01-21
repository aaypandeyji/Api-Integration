import { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex h-full justify-center items-center bg-gradient-to-r from-blue-100 to-purple-100">
      <div className="w-full max-w-lg bg-gray-50 p-10 rounded-md shadow-sm">
        <h2 className="text-2xl font-bold mb-2 text-center">Login Page</h2>
        <form className="space-y-6">
          <div>
            <label htmlFor="email" className="block mb-2 font-medium">
              Email:
            </label>
            <input
              type="email"
              id="email"
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label htmlFor="password" className="block mb-2 font-medium">
              Password:
            </label>
            <div className="relative">
              <input
                id="password"
                className="w-full p-2 border border-gray-300 rounded-md"
                placeholder="Enter your password"
                type={showPassword ? "text" : "password"}
              />
              {showPassword ? (
                <FaRegEye
                  className="absolute right-3 top-3 cursor-pointer"
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <FaRegEyeSlash
                  className="absolute right-3 top-3 cursor-pointer"
                  onClick={() => setShowPassword(true)}
                />
              )}
            </div>
          </div>
          <button
            className="flex justify-center mx-auto bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 transition duration-200"
            type="submit"
          >
            Login
          </button>
        </form>
      </div>
    </div>  
  );
};

export default Login;
