import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Select a Topic',
      description: 'Choose from our library of relevant discussion topics or create your own.',
      icon: '📝'
    },
    {
      number: '02',
      title: 'Join the Discussion',
      description: 'Enter the virtual discussion room with AI participants.',
      icon: '👥'
    },
    {
      number: '03',
      title: 'Participate Actively',
      description: 'Express your views, respond to others, and practice your communication skills.',
      icon: '💬'
    },
    {
      number: '04',
      title: 'Receive Feedback',
      description: 'Get instant AI-powered analysis of your performance with actionable insights.',
      icon: '📊'
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-green-50 to-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">Getting started with our AI-powered GD simulator is simple and straightforward.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-xl p-6 shadow-md h-full">
                <div className="text-5xl mb-4">{step.icon}</div>
                <div className="text-green-500 text-2xl font-bold mb-2">{step.number}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                  <div className="w-8 h-0.5 bg-green-300"></div>
                  <div className="w-0.5 h-8 bg-green-300 ml-4"></div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition duration-300">
            Get Started Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;