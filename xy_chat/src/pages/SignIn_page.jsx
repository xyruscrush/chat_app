import React from "react";
import { Link } from "react-router-dom";

function SigninPage() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#0f172a] to-[#1e293b] flex items-center justify-center p-4">
      <div className="bg-white/5 backdrop-blur-lg rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-md">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl text-center font-bold text-white mb-4 sm:mb-6">
          Welcome Back
        </h1>
        <p className="text-center text-white/70 mb-6 sm:mb-8 text-sm sm:text-base">
          Login to continue to XY_Chat
        </p>

        {/* Form */}
        <form className="flex flex-col gap-3 sm:gap-4">
          <input
            type="email"
            placeholder="Email"
            className="p-2 sm:p-3 rounded-lg bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="password"
            placeholder="Password"
            className="p-2 sm:p-3 rounded-lg bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <button
            type="submit"
            className="bg-yellow-400 text-black font-semibold py-2 sm:py-3 rounded-lg hover:bg-yellow-300 active:bg-yellow-300 transition duration-300"
          >
            Log In
          </button>
        </form>

        {/* Footer Link */}
        <div className="flex justify-center mt-4 sm:mt-6 text-sm text-white/60">
          <Link to="/signup" className="hover:underline">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SigninPage;
