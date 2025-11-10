// ai-fitness-web/src/components/LoginForm.jsx
import React, { useState } from 'react';

const LoginForm = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // 🔑 Replace with a real API call to your backend for UC1
    
    // Simulate login success:
    if (username && password) {
      alert('Simulated Login Success! Proceeding to Home...');
      onLoginSuccess();
    } else {
      alert('Please enter credentials to continue.');
    }
  };

  return (
    <div style={{ 
        padding: '40px', 
        maxWidth: '450px', 
        margin: '100px auto', 
        backgroundColor: '#111111',
        borderRadius: '10px',
        boxShadow: '0 0 20px rgba(0, 255, 192, 0.1)'
    }}>
      <h2 style={{ color: 'var(--highlight-color)', textAlign: 'center' }}>AI FITNESS LOGIN</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="text" 
          placeholder="Username / Email"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input 
          type="password" 
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button 
          type="submit"
        >
          Log In
        </button>
        <p style={{ textAlign: 'center', fontSize: '0.9rem' }}>
          Don't have an account? <span style={{ color: 'var(--link-color)', cursor: 'not-allowed', opacity: 0.6 }}>Register Here (Coming Soon)</span>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;