// ai-fitness-web/src/pages/Contact.jsx
import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been sent (Simulated).`);
    setFormData({ name: '', email: '', message: '' });
    // 🔑 In a real app, this data would be sent to your backend for storage/email.
  };

  return (
    <div style={{ padding: '40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Contact Form */}
      <div>
        <h2 style={{ color: 'var(--highlight-color)', borderBottom: '2px solid #333', paddingBottom: '10px' }}>
          Get in Touch 📧
        </h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea 
              id="message" 
              name="message" 
              value={formData.message} 
              onChange={handleChange} 
              required
              rows="6"
              style={{ width: '100%', padding: '10px', background: '#333333', border: '1px solid #555', color: 'white' }}
            ></textarea>
          </div>
          <button type="submit" style={{ padding: '15px' }}>
            Send Message
          </button>
        </form>
      </div>

      {/* Project Details */}
      <div style={{ paddingTop: '45px' }}>
        <h3 style={{ color: 'var(--link-color)', borderBottom: '1px solid #333', paddingBottom: '10px' }}>
            Project Information
        </h3>
        <p><strong>Project Title:</strong> AI Health and Fitness Care System</p>
        <p><strong>Course:</strong> Computer Science Engineering (CSE)</p>
        <p><strong>Role:</strong> Frontend Developer (React Web Application)</p>
        <p><strong>AI Integration:</strong> Google Gemini API (for Diet, Workout, and Chatbot)</p>

        <h3 style={{ color: 'var(--link-color)', borderBottom: '1px solid #333', paddingBottom: '10px', marginTop: '30px' }}>
            Developer Contact
        </h3>
        <p><strong>Student Name:</strong> [Your Name Here]</p>
        <p><strong>Student ID:</strong> [Your ID Here]</p>
        <p><strong>Email:</strong> your.email@example.com</p>
      </div>
    </div>
  );
};

export default Contact;
