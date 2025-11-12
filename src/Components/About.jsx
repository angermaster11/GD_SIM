// src/Components/About.jsx
import React from 'react';

const About = () => {
  const teamMembers = [
    {
      name: "Dr. Sarah Chen",
      role: "AI Research Lead",
      description: "PhD in Computational Linguistics with 10+ years in AI education",
      avatar: "SC"
    },
    {
      name: "Michael Rodriguez",
      role: "Product Director",
      description: "Former HR professional specializing in corporate assessments",
      avatar: "MR"
    },
    {
      name: "Priya Patel",
      role: "UX Designer",
      description: "Expert in creating intuitive learning experiences",
      avatar: "PP"
    }
  ];

  const milestones = [
    { year: "2022", event: "Founded with vision to revolutionize GD practice" },
    { year: "2023", event: "Launched AI-powered feedback system" },
    { year: "2024", event: "10,000+ users trained successfully" }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-card">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            About <span className="text-primary">GD Simulator</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            We're revolutionizing how people prepare for group discussions through cutting-edge AI technology 
            and expert insights.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Mission Section */}
          <div>
            <h3 className="text-2xl font-bold text-text-primary mb-6">Our Mission</h3>
            <div className="space-y-4">
              <p className="text-text-secondary">
                GD Simulator was born from a simple observation: traditional group discussion practice 
                methods are inaccessible, expensive, and lack personalized feedback.
              </p>
              <p className="text-text-secondary">
                We believe everyone deserves the opportunity to develop their communication skills 
                in a supportive, intelligent environment that adapts to their learning pace.
              </p>
              <div className="bg-green-50 border-l-4 border-primary p-4 rounded">
                <p className="text-text-primary font-medium">
                  "Our goal is to make professional communication skills accessible to all, 
                  breaking down barriers to career advancement."
                </p>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-background rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">10K+</div>
              <div className="text-text-secondary">Users Trained</div>
            </div>
            <div className="bg-background rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-text-secondary">Success Rate</div>
            </div>
            <div className="bg-background rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-text-secondary">Discussion Topics</div>
            </div>
            <div className="bg-background rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-text-secondary">AI Availability</div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        

        {/* Timeline Section */}
        
      </div>
    </section>
  );
};

export default About;