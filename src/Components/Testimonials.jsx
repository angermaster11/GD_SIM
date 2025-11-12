import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'MBA Aspirant',
      content: 'The AI feedback helped me identify my weaknesses in group discussions. I improved my score by 40% in just 2 weeks!',
      avatar: 'PS'
    },
    {
      name: 'Rahul Verma',
      role: 'Job Seeker',
      content: 'Practicing with the simulator gave me the confidence to excel in my final round GD. Got the job offer!',
      avatar: 'RV'
    },
    {
      name: 'Anita Patel',
      role: 'College Student',
      content: 'The realistic simulations prepared me for actual campus placements. Highly recommended for all students.',
      avatar: 'AP'
    }
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">Join thousands of users who have transformed their group discussion skills with our platform.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mr-4">
                  <span className="text-green-500 font-bold">{testimonial.avatar}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-green-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-600 italic">"{testimonial.content}"</p>
              <div className="flex text-yellow-400 mt-4">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="inline-flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-300"></div>
            <div className="w-3 h-3 rounded-full bg-green-300"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;