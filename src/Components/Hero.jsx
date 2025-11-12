import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-gray-50 to-green-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Text Content */}
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              Master Group Discussions with <span className="text-green-500">AI</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Our AI-powered simulator helps you practice and improve your group discussion skills in a realistic environment. Get instant feedback and personalized insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition duration-300 transform hover:-translate-y-1">
                Start Free Trial
              </button>
              <button className="border-2 border-green-500 text-green-500 hover:bg-green-50 font-semibold py-3 px-8 rounded-lg transition duration-300">
                Watch Demo
              </button>
            </div>
            <div className="mt-6 flex items-center text-gray-500">
              <div className="flex -space-x-2 mr-4">
                <div className="w-8 h-8 rounded-full bg-green-200 border-2 border-white"></div>
                <div className="w-8 h-8 rounded-full bg-green-300 border-2 border-white"></div>
                <div className="w-8 h-8 rounded-full bg-green-400 border-2 border-white"></div>
              </div>
              <span>Join 5,000+ users improving their GD skills</span>
            </div>
          </div>
          
          {/* Visual Content */}
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="bg-white rounded-2xl shadow-lg p-6 transform rotate-3">
                <div className="flex items-center mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400 mr-2"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400 mr-2"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="space-y-4">
                  <div className="flex">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
                      <span className="text-green-500 font-bold">AI</span>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                      <p className="text-gray-700">Welcome to today's discussion on "Remote Work: Pros and Cons"</p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-green-500 text-white rounded-lg p-3 max-w-xs">
                      <p>I believe remote work increases productivity by eliminating commute time.</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center ml-3">
                      <span className="text-white font-bold">Y</span>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                      <span className="text-blue-500 font-bold">P2</span>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                      <p className="text-gray-700">But it can lead to isolation and reduced team cohesion.</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-center">
                  <input 
                    type="text" 
                    placeholder="Type your response..." 
                    className="flex-1 border border-gray-300 rounded-l-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <button className="bg-green-500 text-white py-2 px-4 rounded-r-lg hover:bg-green-600 transition duration-300">
                    Send
                  </button>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-green-200 rounded-full opacity-50"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-300 rounded-full opacity-30"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;