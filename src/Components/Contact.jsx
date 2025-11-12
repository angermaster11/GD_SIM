// src/Components/Contact.jsx
import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactMethods = [
    {
      icon: "📧",
      title: "Email Us",
      detail: "support@gdsimulator.com",
      description: "Send us an email anytime"
    },
    {
      icon: "💬",
      title: "Live Chat",
      detail: "Available 24/7",
      description: "Get instant support"
    },
    {
      icon: "📞",
      title: "Call Us",
      detail: "+1 (555) 123-4567",
      description: "Mon-Fri from 9am to 6pm"
    }
  ];

  const faqs = [
    {
      question: "How does the AI feedback work?",
      answer: "Our AI analyzes your speech patterns, content quality, and participation level to provide personalized feedback."
    },
    {
      question: "Is there a free trial?",
      answer: "Yes, we offer a 7-day free trial with full access to all features."
    },
    {
      question: "Can I practice specific topics?",
      answer: "Absolutely! We have 50+ topics covering business, technology, current affairs, and more."
    }
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-text-primary mb-6">Contact Information</h3>
            
            <div className="space-y-6 mb-8">
              {contactMethods.map((method, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{method.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary">{method.title}</h4>
                    <p className="text-primary font-medium">{method.detail}</p>
                    <p className="text-text-secondary text-sm">{method.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ Section */}
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-6">Quick Answers</h3>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-card rounded-lg p-4 shadow-sm">
                    <h4 className="font-semibold text-text-primary mb-2">{faq.question}</h4>
                    <p className="text-text-secondary text-sm">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-text-primary mb-6">Send us a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-text-primary mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="support">Technical Support</option>
                    <option value="billing">Billing Question</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-primary bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 transform hover:-translate-y-1"
                >
                  Send Message
                </button>
                
                <p className="text-text-secondary text-sm text-center">
                  We typically respond within 2-4 hours during business days.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Map/Location Section */}
        <div className="mt-16 bg-card rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-text-primary mb-6 text-center">Our Location</h3>
          <div className="bg-background rounded-lg h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-4">📍</div>
              <p className="text-text-primary font-semibold">San Francisco, California</p>
              <p className="text-text-secondary">123 Innovation Drive, Suite 500</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;