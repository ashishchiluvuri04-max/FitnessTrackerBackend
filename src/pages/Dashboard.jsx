// ai-fitness-web/src/pages/Dashboard.jsx
import React from 'react';

const Dashboard = () => {
  return (
    <div className="fade-in" style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header with Background Image */}
      <div className="card" style={{
        padding: '60px 40px',
        marginBottom: '40px',
        backgroundImage: 'url(https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1200&h=400&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(26, 26, 46, 0.9) 100%)',
          zIndex: 1
        }} />
        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          <h2 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '15px' }}>
            📊 Personal Dashboard
          </h2>
          <p style={{ fontSize: '1.2rem', color: 'rgba(255, 255, 255, 0.8)' }}>
            Welcome back! Track your progress and stay motivated
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px', 
        marginBottom: '40px' 
      }}>
        <div className="card slide-in-left" style={{ padding: '30px', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🔥</div>
          <h3 style={{ color: 'var(--highlight-color)', fontSize: '2rem', marginBottom: '5px' }}>1,250</h3>
          <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Calories Burned Today</p>
        </div>
        <div className="card fade-in" style={{ padding: '30px', textAlign: 'center', animationDelay: '0.1s' }}>
          <div style={{ fontSize: '3rem', marginBottom: '10px' }}>⏱️</div>
          <h3 style={{ color: 'var(--link-color)', fontSize: '2rem', marginBottom: '5px' }}>45</h3>
          <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Minutes Exercised</p>
        </div>
        <div className="card slide-in-right" style={{ padding: '30px', textAlign: 'center', animationDelay: '0.2s' }}>
          <div style={{ fontSize: '3rem', marginBottom: '10px' }}>💧</div>
          <h3 style={{ color: 'var(--accent-orange)', fontSize: '2rem', marginBottom: '5px' }}>2.5L</h3>
          <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Water Intake</p>
        </div>
      </div>

      {/* Progress Charts with Images */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
        gap: '30px', 
        marginBottom: '40px' 
      }}>
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <img 
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=250&fit=crop" 
            alt="Progress"
            style={{ width: '100%', height: '180px', objectFit: 'cover' }}
          />
          <div style={{ padding: '25px' }}>
            <h3 style={{ color: 'var(--link-color)', marginBottom: '15px' }}>📈 Weight Progress</h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '15px' }}>Track your weight changes over the last 30 days</p>
            <div style={{ padding: '20px', background: 'rgba(255, 68, 68, 0.05)', borderRadius: '8px', textAlign: 'center', border: '1px solid rgba(255, 68, 68, 0.2)' }}>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.6)' }}>Chart visualization coming soon</p>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=250&fit=crop" 
            alt="Activity"
            style={{ width: '100%', height: '180px', objectFit: 'cover' }}
          />
          <div style={{ padding: '25px' }}>
            <h3 style={{ color: 'var(--link-color)', marginBottom: '15px' }}>🏃 Activity Log</h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '15px' }}>Monitor your workouts and daily steps</p>
            <div style={{ padding: '20px', background: 'rgba(255, 107, 53, 0.05)', borderRadius: '8px', textAlign: 'center', border: '1px solid rgba(255, 107, 53, 0.2)' }}>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.6)' }}>Chart visualization coming soon</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Activity Logging */}
      <div className="card" style={{ padding: '40px' }}>
          <h3 style={{ color: 'var(--highlight-color)', fontSize: '1.8rem', marginBottom: '25px', textAlign: 'center' }}>
            ✍️ Log New Activity
          </h3>
          <form style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', alignItems: 'end' }}>
              <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--link-color)', fontWeight: '500' }}>Activity Type</label>
                  <select style={{ width: '100%', padding: '12px', borderRadius: '8px' }}>
                      <option>🏋️ Workout</option>
                      <option>🍽️ Meal</option>
                      <option>💧 Water Intake</option>
                      <option>⚖️ Weight Check</option>
                  </select>
              </div>
              <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--link-color)', fontWeight: '500' }}>Value / Duration</label>
                  <input 
                    type="text" 
                    placeholder="e.g., 30 minutes or 2 Liters" 
                    style={{ width: '100%', padding: '12px', borderRadius: '8px' }}
                  />
              </div>
              <button style={{ padding: '15px 30px', borderRadius: '12px', fontSize: '1rem' }}>
                📝 Log Activity
              </button>
          </form>
      </div>
    </div>
  );
};

export default Dashboard;