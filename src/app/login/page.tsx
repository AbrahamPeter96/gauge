import React from 'react';
import { Mail, Lock } from "lucide-react";


export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-blue-200 to-blue-300 flex flex-col">
      {/* Header */}
      <header className="w-full mt-10 flex justify-between items-center px-10 py-4">
        {/* Left: Logo */}
        <h1 className="text-5xl pl-40 font-bold text-gray-900">Gauge</h1>

        {/* Right: Sign up link */}
        <div className="text-2xl pr-40 text-gray-700">
          Don’t have an account?{' '}
          <a href="/signup" className="font-medium text-gray-900 hover:underline">
            Sign up →
          </a>
        </div>
      </header>

      {/* Centered Login Section */}
      <div className="flex-grow flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          {/* Login Form */}
          <div className="text-center">
            <h2 className="text-3xl text-gray-900 mb-6">
              Log in to your account
            </h2>

            <div className="space-y-4 mb-6">
              {/* Google Login Button */}
              <button className="w-full mb-6 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-full overflow-hidden flex items-stretch transition-colors">
                <div className="bg-white flex items-center justify-center px-6 py-0">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 
                      1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 
                      3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 
                      1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 
                      20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 
                      8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 
                      2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 
                      2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                </div>
                <div className="w-px bg-white/40"></div>
                <span className="flex-1 text-center py-4">LOG IN WITH GOOGLE</span>
              </button>

              {/* GitHub Login Button */}
              <button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-full overflow-hidden flex items-stretch transition-colors">
                <div className="bg-gray-700 flex items-center justify-center px-6 py-0">
                  <svg
                    className="w-6 h-6 bg-white rounded-full text-gray-900"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.477 2 
                      12c0 4.42 2.865 8.17 6.839 
                      9.49.5.092.682-.217.682-.482 
                      0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34
                      -.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 
                      1.003.07 1.531 1.03 1.531 1.03.892 
                      1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336
                      -2.22-.253-4.555-1.11-4.555-4.943 
                      0-1.091.39-1.984 1.029-2.683
                      -.103-.253-.446-1.27.098-2.647 
                      0 0 .84-.269 2.75 1.025A9.578 
                      9.578 0 0112 6.836c.85.004 1.705.114 
                      2.504.336 1.909-1.294 2.747-1.025 
                      2.747-1.025.546 1.377.203 2.394.1 
                      2.647.64.699 1.028 1.592 1.028 
                      2.683 0 3.842-2.339 4.687-4.566 
                      4.935.359.309.678.919.678 
                      1.852 0 1.336-.012 2.415-.012 
                      2.743 0 .267.18.578.688.48C19.138 
                      20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"
                    />
                  </svg>
                </div>
                <div className="w-px bg-white/40"></div>
                <span className="flex-1 text-left pl-6 py-4">LOG IN WITH GITHUB</span>
              </button>
            </div>

            {/* Divider */}
            <div className="my-6 text-sm text-gray-600">or</div>

            {/* Email / Password Inputs */}
            <form className="space-y-4">
            {/* Email Field */}
            {/* Email Field */}
                <div className="relative">
                
                <input
                
                    type="email"
                    placeholder="Email"
                    className="w-full bg-white/50 backdrop-blur-sm border-0 rounded-full py-3.5 pl-12 pr-4 text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="absolute inset-y-0 left-4 flex items-center text-gray-700">
                    <Mail className="w-5 h-5" />
                </span>
                </div>

                {/* Password Field */}
                <div className="relative">
                
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full bg-white/50 backdrop-blur-sm border-0 rounded-full py-3.5 pl-12 pr-4 text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="absolute inset-y-0 left-4 flex items-center text-gray-700">
                    <Lock className="w-5 h-5" />
                </span>
                </div>

                <div>
                    <a
                    href="/forgot-password"
                    className="text-lg font-semibold text-center text-blue-600 hover:underline"
                    >
                    Don't remember your password?
                    </a>
                </div>

                <button
                    type="submit"
                    className="w-full bg-black hover:bg-gray-900 text-white font-medium py-3.5 px-6 rounded-full transition-colors"
                >
                    Log In
                </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}
