import React from "react";
import { Link } from "react-router-dom";

function SignUpPage() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#0f172a] to-[#1e293b] flex items-center justify-center p-4">
      <div className="bg-white/5 backdrop-blur-lg rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-md">
        {/* Header */}
        <h1 className="text-2xl sm:text-3xl text-center font-bold text-white mb-4 sm:mb-6">
          Create Account
        </h1>
        <p className="text-center text-white/70 mb-6 sm:mb-8 text-sm sm:text-base">
          Join XY_Chat and experience the future of messaging
        </p>

        {/* Sign Up Form */}
        <form className="flex flex-col gap-3 sm:gap-4">
          <input
            type="text"
            placeholder="Username"
            className="p-2 sm:p-3 rounded-lg bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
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
            Sign Up
          </button>
        </form>

        {/* Footer Links */}
        <div className="flex flex-col sm:flex-row justify-between mt-4 sm:mt-6 text-sm text-white/60 gap-2 sm:gap-0">
          <Link to="/signin" className="hover:underline">
            Already have an account?
          </Link>
          <a href="#" className="hover:underline">
            Forgot Password?
          </a>
        </div>
      </div>
    </div>
  );
}

export default SignUpPage;
