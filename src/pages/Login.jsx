import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!identifier || !password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    const result = await login(identifier, password);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  return (
    <div style={{ 
      minHeight: 'calc(100vh - 200px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{ 
        padding: '40px', 
        maxWidth: '450px', 
        width: '100%',
        backgroundColor: '#111111',
        borderRadius: '15px',
        boxShadow: '0 0 30px rgba(255, 68, 68, 0.2)',
        border: '1px solid rgba(255, 68, 68, 0.3)'
      }}>
        <h2 style={{ 
          color: 'var(--highlight-color)', 
          textAlign: 'center',
          marginBottom: '30px',
          fontSize: '2rem'
        }}>
          Welcome Back
        </h2>
        
        {error && (
          <div style={{
            backgroundColor: 'rgba(255, 68, 68, 0.1)',
            border: '1px solid var(--highlight-color)',
            color: 'var(--highlight-color)',
            padding: '12px',
            borderRadius: '8px',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '20px' 
        }}>
          <div>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px',
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '0.9rem'
            }}>
              Username or Email
            </label>
            <input 
              type="text" 
              placeholder="Enter your username or email"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 15px',
                backgroundColor: '#1a1a1a',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                color: 'white',
                fontSize: '1rem',
                outline: 'none',
                transition: 'border 0.3s ease'
              }}
              onFocus={(e) => e.target.style.border = '1px solid var(--highlight-color)'}
              onBlur={(e) => e.target.style.border = '1px solid rgba(255, 255, 255, 0.1)'}
            />
          </div>

          <div>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px',
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '0.9rem'
            }}>
              Password
            </label>
            <input 
              type="password" 
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 15px',
                backgroundColor: '#1a1a1a',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                color: 'white',
                fontSize: '1rem',
                outline: 'none',
                transition: 'border 0.3s ease'
              }}
              onFocus={(e) => e.target.style.border = '1px solid var(--highlight-color)'}
              onBlur={(e) => e.target.style.border = '1px solid rgba(255, 255, 255, 0.1)'}
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            style={{
              padding: '14px',
              backgroundColor: loading ? '#666' : 'var(--highlight-color)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1.1rem',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              marginTop: '10px'
            }}
            onMouseEnter={(e) => {
              if (!loading) e.target.style.backgroundColor = '#FF5555';
            }}
            onMouseLeave={(e) => {
              if (!loading) e.target.style.backgroundColor = 'var(--highlight-color)';
            }}
          >
            {loading ? 'Logging in...' : 'Log In'}
          </button>

          <p style={{ 
            textAlign: 'center', 
            fontSize: '0.95rem',
            color: 'rgba(255, 255, 255, 0.7)',
            marginTop: '10px'
          }}>
            Don't have an account?{' '}
            <Link 
              to="/register" 
              style={{ 
                color: 'var(--highlight-color)', 
                textDecoration: 'none',
                fontWeight: '600'
              }}
            >
              Register Here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
