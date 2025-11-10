// ai-fitness-web/src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import ImageSlider from '../components/ImageSlider';

const Home = () => {
  return (
    <div style={{ paddingBottom: '40px' }}>
      {/* Hero Section */}
      <div className="fade-in" style={{
        background: 'rgba(0, 0, 0, 0.7)',
        padding: '80px 20px',
        textAlign: 'center',
        marginBottom: '60px',
        position: 'relative',
        overflow: 'hidden',
        backgroundImage: 'url(https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920&h=600&fit=crop&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'darken'
      }}>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(255, 68, 68, 0.1) 0%, transparent 70%)',
          animation: 'pulse 4s ease-in-out infinite',
          pointerEvents: 'none'
        }} />
        
        <h1 className="gradient-text" style={{
          fontSize: '4rem',
          fontWeight: '900',
          marginBottom: '20px',
          position: 'relative',
          zIndex: 1
        }}>
          AI FITNESS CARE
        </h1>
        
        <p style={{
          fontSize: '1.5rem',
          color: 'rgba(255, 255, 255, 0.8)',
          marginBottom: '40px',
          maxWidth: '700px',
          margin: '0 auto 40px',
          position: 'relative',
          zIndex: 1
        }}>
          Transform Your Body with AI-Powered Personalized Fitness Plans
        </p>
        
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
          <Link to="/bmi">
            <button className="pulse" style={{
              padding: '15px 40px',
              fontSize: '1.1rem',
              borderRadius: '50px'
            }}>
              🚀 Get Started
            </button>
          </Link>
          <Link to="/chatbot">
            <button style={{
              padding: '15px 40px',
              fontSize: '1.1rem',
              borderRadius: '50px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              color: 'white',
              backdropFilter: 'blur(10px)'
            }}>
              💬 Chat with AI
            </button>
          </Link>
        </div>
      </div>

      {/* Image Slider */}
      <div className="slide-in-left" style={{ marginBottom: '60px' }}>
        <ImageSlider />
      </div>

      {/* Features Section */}
      <div style={{ padding: '0 40px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 className="fade-in" style={{
          textAlign: 'center',
          fontSize: '2.5rem',
          color: 'var(--highlight-color)',
          marginBottom: '50px'
        }}>
          ✨ Powered by Google Gemini AI
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px',
          marginBottom: '60px'
        }}>
          <div className="card slide-in-left" style={{
            textAlign: 'center',
            padding: '0',
            overflow: 'hidden',
            animationDelay: '0.1s'
          }}>
            <img 
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&h=300&fit=crop" 
              alt="Healthy Food"
              style={{
                width: '100%',
                height: '200px',
                objectFit: 'cover',
                borderRadius: '16px 16px 0 0'
              }}
            />
            <div style={{ padding: '30px' }}>
              <h3 style={{ color: 'var(--link-color)', fontSize: '1.5rem', marginBottom: '15px' }}>
                🍎 AI Diet Plans
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6' }}>
                Personalized 7-day meal plans crafted by AI based on your BMI, goals, and dietary restrictions.
              </p>
            </div>
          </div>

          <div className="card fade-in" style={{
            textAlign: 'center',
            padding: '0',
            overflow: 'hidden',
            animationDelay: '0.2s'
          }}>
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=300&fit=crop" 
              alt="Workout"
              style={{
                width: '100%',
                height: '200px',
                objectFit: 'cover',
                borderRadius: '16px 16px 0 0'
              }}
            />
            <div style={{ padding: '30px' }}>
              <h3 style={{ color: 'var(--link-color)', fontSize: '1.5rem', marginBottom: '15px' }}>
                💪 Custom Workouts
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6' }}>
                AI-generated workout routines optimized for your fitness level and desired results.
              </p>
            </div>
          </div>

          <div className="card slide-in-right" style={{
            textAlign: 'center',
            padding: '0',
            overflow: 'hidden',
            animationDelay: '0.3s'
          }}>
            <img 
              src="https://images.unsplash.com/photo-1535914254981-b5012eebbd15?w=500&h=300&fit=crop" 
              alt="AI Technology"
              style={{
                width: '100%',
                height: '200px',
                objectFit: 'cover',
                borderRadius: '16px 16px 0 0'
              }}
            />
            <div style={{ padding: '30px' }}>
              <h3 style={{ color: 'var(--link-color)', fontSize: '1.5rem', marginBottom: '15px' }}>
                🧠 24/7 AI Chatbot
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6' }}>
                Get instant answers, workout tips, and motivational support anytime you need it.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="card" style={{
          background: 'rgba(255, 68, 68, 0.05)',
          padding: '50px',
          textAlign: 'center',
          marginTop: '40px',
          border: '1px solid rgba(255, 68, 68, 0.2)'
        }}>
          <h3 style={{ color: 'var(--highlight-color)', fontSize: '2rem', marginBottom: '30px' }}>
            🎯 Your Fitness Journey Starts Here
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '30px'
          }}>
            <div>
              <div style={{ fontSize: '3rem', color: 'var(--highlight-color)', fontWeight: 'bold' }}>AI</div>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Powered</p>
            </div>
            <div>
              <div style={{ fontSize: '3rem', color: 'var(--link-color)', fontWeight: 'bold' }}>24/7</div>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Available</p>
            </div>
            <div>
              <div style={{ fontSize: '3rem', color: 'var(--accent-orange)', fontWeight: 'bold' }}>100%</div>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Personalized</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;