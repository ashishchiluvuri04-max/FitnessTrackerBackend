// ai-fitness-web/src/components/Navbar.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'BMI & Plan', path: '/bmi' },
  { name: 'Diet Plan', path: '/diet' },
  { name: 'Exercises', path: '/exercises' },
  { name: 'Chatbot', path: '/chatbot' },
];

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/');
  };

  const getInitials = (name) => {
    if (!name) return user?.username?.charAt(0).toUpperCase() || 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <nav style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '15px 40px', 
        borderBottom: '2px solid rgba(255, 68, 68, 0.3)',
        background: 'rgba(10, 10, 10, 0.98)',
        backdropFilter: 'blur(10px)',
        position: 'sticky', 
        top: 0,
        zIndex: 1000,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.8)'
    }}>
      
      {/* Centered Web Page Name */}
      <div style={{ flexGrow: 1, textAlign: 'center' }}>
        <h1 style={{ color: 'var(--highlight-color)', margin: 0, fontSize: '1.8rem' }}>
          AI FITNESS CARE
        </h1>
      </div>

      {/* Navigation Links */}
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        {navItems.map(item => (
          <Link 
            key={item.name} 
            to={item.path} 
            style={{ 
              color: 'rgba(255, 255, 255, 0.9)', 
              textDecoration: 'none', 
              fontSize: '1rem',
              fontWeight: '500',
              transition: 'all 0.3s ease',
              padding: '8px 16px',
              borderRadius: '8px',
              position: 'relative'
            }}
            onMouseEnter={(e) => {
              e.target.style.color = 'var(--highlight-color)';
              e.target.style.background = 'rgba(255, 68, 68, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = 'rgba(255, 255, 255, 0.9)';
              e.target.style.background = 'transparent';
            }}
          >
            {item.name}
          </Link>
        ))}
        
        {/* Contact */}
        <Link 
          to="/contact" 
          style={{ 
            color: 'white', 
            textDecoration: 'none', 
            fontSize: '1rem',
            fontWeight: '600',
            padding: '8px 20px',
            borderRadius: '20px',
            border: '2px solid var(--highlight-color)',
            transition: 'all 0.3s ease',
            background: 'var(--highlight-color)'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = '#FF5555';
            e.target.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'var(--highlight-color)';
            e.target.style.transform = 'scale(1)';
          }}
        >
          Contact
        </Link>

        {/* Authentication Section */}
        {isAuthenticated ? (
          <div style={{ position: 'relative' }}>
            <div
              onClick={() => setShowDropdown(!showDropdown)}
              style={{
                width: '45px',
                height: '45px',
                borderRadius: '50%',
                backgroundColor: 'var(--highlight-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '1.1rem',
                fontWeight: '700',
                color: 'white',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                transition: 'all 0.3s ease',
                boxShadow: '0 2px 10px rgba(255, 68, 68, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 68, 68, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(255, 68, 68, 0.3)';
              }}
            >
              {getInitials(user?.fullName)}
            </div>

            {showDropdown && (
              <div style={{
                position: 'absolute',
                top: '55px',
                right: '0',
                backgroundColor: '#1a1a1a',
                borderRadius: '10px',
                padding: '10px',
                minWidth: '200px',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
                border: '1px solid rgba(255, 68, 68, 0.3)',
                zIndex: 1001
              }}>
                <div style={{
                  padding: '12px',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                  marginBottom: '8px'
                }}>
                  <div style={{ 
                    color: 'white', 
                    fontWeight: '600',
                    marginBottom: '4px'
                  }}>
                    {user?.fullName || user?.username}
                  </div>
                  <div style={{ 
                    color: 'rgba(255, 255, 255, 0.6)', 
                    fontSize: '0.85rem'
                  }}>
                    {user?.email}
                  </div>
                </div>
                
                <Link
                  to="/dashboard"
                  onClick={() => setShowDropdown(false)}
                  style={{
                    display: 'block',
                    padding: '10px 12px',
                    color: 'rgba(255, 255, 255, 0.9)',
                    textDecoration: 'none',
                    borderRadius: '6px',
                    transition: 'all 0.2s ease',
                    fontSize: '0.95rem'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 68, 68, 0.1)';
                    e.target.style.color = 'var(--highlight-color)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = 'rgba(255, 255, 255, 0.9)';
                  }}
                >
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    backgroundColor: 'transparent',
                    color: 'var(--highlight-color)',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '0.95rem',
                    textAlign: 'left',
                    transition: 'all 0.2s ease',
                    marginTop: '4px'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 68, 68, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link 
            to="/login" 
            style={{ 
              color: 'white', 
              textDecoration: 'none', 
              fontSize: '1rem',
              fontWeight: '600',
              padding: '8px 20px',
              borderRadius: '20px',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              transition: 'all 0.3s ease',
              background: 'transparent'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
              e.target.style.borderColor = 'white';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            }}
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;