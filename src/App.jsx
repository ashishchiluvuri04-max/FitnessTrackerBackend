// ai-fitness-web/src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';

// Import all your pages
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import BMICalculator from './pages/BMICalculator';
import Diet from './pages/Diet';
import Exercises from './pages/Exercises';
import Chatbot from './pages/Chatbot';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div style={{ minHeight: '100vh', color: 'white', backgroundColor: '#000000' }}>
          <Navbar /> 
          
          {/* Main Content Area: Renders the current page */}
          <div style={{ padding: '0 20px' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/bmi" element={<BMICalculator />} />
              <Route path="/diet" element={<Diet />} />
              <Route path="/exercises" element={<Exercises />} />
              <Route path="/chatbot" element={<Chatbot />} />
              <Route path="/contact" element={<Contact />} />
              {/* Fallback for unknown routes */}
              <Route path="*" element={<Home />} /> 
            </Routes>
          </div>
          
          {/* Simple Footer for Details/Contact */}
          <footer style={{ textAlign: 'center', padding: '20px', borderTop: '1px solid #333', marginTop: '40px' }}>
            <p>&copy; 2025 AI Fitness Care Project. CSE Frontend.</p>
          </footer>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;