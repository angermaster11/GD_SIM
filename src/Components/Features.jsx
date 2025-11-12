import React from 'react';

const Features = () => {
  const features = [
    {
      icon: '🤖',
      title: 'AI-Powered Analysis',
      description: 'Get detailed feedback on your communication style, content quality, and participation level.'
    },
    {
      icon: '💬',
      title: 'Realistic Simulations',
      description: 'Practice with AI participants that mimic real human behavior and responses.'
    },
    {
      icon: '📊',
      title: 'Performance Metrics',
      description: 'Track your improvement with comprehensive analytics and personalized recommendations.'
    },
    {
      icon: '🌐',
      title: 'Multiple Topics',
      description: 'Choose from a wide range of current and relevant discussion topics.'
    },
    {
      icon: '⏱️',
      title: 'Time Management',
      description: 'Learn to express your ideas concisely within time constraints.'
    },
    {
      icon: '👥',
      title: 'Group Dynamics',
      description: 'Understand how to navigate different personalities and discussion styles.'
    }
  ];

  return (
    <section id='features'  className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Our GD Simulator?</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">Our platform combines cutting-edge AI technology with expert insights to help you excel in group discussions.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition duration-300">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;