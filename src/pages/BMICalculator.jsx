// ai-fitness-web/src/pages/BMICalculator.jsx
import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { generateDietPlan, generateWorkoutPlan } from '../utils/gemini';
import { useAuth } from '../context/AuthContext';

const BMICalculator = () => {
  const [height, setHeight] = useState(''); // in meters
  const [weight, setWeight] = useState(''); // in kg
  const [fitnessGoal, setFitnessGoal] = useState('Fat Loss'); // UC2 Goal
  const [dietRestriction, setDietRestriction] = useState('None'); // UC2 Restriction
  const [bmi, setBmi] = useState(null);
  const [aiPlan, setAiPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const { token, isAuthenticated } = useAuth();

  const calculateBMI = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (h > 0 && w > 0) {
      const calculatedBmi = (w / (h * h)).toFixed(2);
      setBmi(calculatedBmi);
      generatePlan(calculatedBmi); 
    } else {
      alert('Please enter valid height and weight.');
      setBmi(null);
      setAiPlan(null);
    }
  };

  // Save BMI to backend
  const saveBMI = async (userBmi) => {
    if (!isAuthenticated || !token) return;
    
    try {
      await fetch('http://localhost:5000/api/fitness/bmi', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          bmi: userBmi,
          height: parseFloat(height),
          weight: parseFloat(weight)
        })
      });
    } catch (error) {
      console.error('Error saving BMI:', error);
    }
  };

  // Save diet plan to backend
  const saveDietPlan = async (content) => {
    if (!isAuthenticated || !token) return;
    
    try {
      await fetch('http://localhost:5000/api/fitness/diet-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          content,
          goal: fitnessGoal,
          dietRestriction
        })
      });
    } catch (error) {
      console.error('Error saving diet plan:', error);
    }
  };

  // Save workout plan to backend
  const saveWorkoutPlan = async (content) => {
    if (!isAuthenticated || !token) return;
    
    try {
      await fetch('http://localhost:5000/api/fitness/workout-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          content,
          goal: fitnessGoal,
          fitnessLevel: 'Beginner'
        })
      });
    } catch (error) {
      console.error('Error saving workout plan:', error);
    }
  };

  // Generate AI plans using Gemini API directly
  const generatePlan = async (userBmi) => {
    setLoading(true);
    setAiPlan('Generating personalized diet and workout plans...');
    
    // Save BMI first
    await saveBMI(userBmi);
    
    try {
      const userData = {
        bmi: userBmi,
        goal: fitnessGoal,
        diet: dietRestriction,
        height: height,
        weight: weight,
        fitnessLevel: 'Beginner'
      };

      // Generate both diet and workout plans
      const [dietPlan, workoutPlan] = await Promise.all([
        generateDietPlan(userData),
        generateWorkoutPlan(userData)
      ]);
      
      // Save plans to backend
      await Promise.all([
        saveDietPlan(dietPlan),
        saveWorkoutPlan(workoutPlan)
      ]);
      
      // Combine both plans
      const combinedPlan = `# 🍎 Your Personalized Diet Plan\n\n${dietPlan}\n\n---\n\n# 💪 Your Personalized Workout Plan\n\n${workoutPlan}`;
      setAiPlan(combinedPlan);

    } catch (error) {
      console.error('Error generating AI plan:', error);
      setAiPlan(`⚠️ **Error:** ${error.message}\n\nPlease make sure you have:\n1. Created a \`.env.local\` file in the project root\n2. Added your Gemini API key: \`VITE_GEMINI_API_KEY=your_key_here\`\n3. Get your API key from: https://makersuite.google.com/app/apikey`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in" style={{ padding: '40px 20px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
          📊 BMI Calculator & AI Plan Generator
        </h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '1.1rem' }}>
          Get personalized diet and workout plans powered by AI
        </p>
      </div>
      
      {/* Input Form */}
      <div className="card" style={{ padding: '30px', marginBottom: '30px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <label>Height (meters):</label>
          <input type="number" step="0.01" value={height} onChange={(e) => setHeight(e.target.value)} />
        </div>
        <div>
          <label>Weight (kg):</label>
          <input type="number" step="0.1" value={weight} onChange={(e) => setWeight(e.target.value)} />
        </div>
        <div>
          <label>Fitness Goal:</label>
          <select value={fitnessGoal} onChange={(e) => setFitnessGoal(e.target.value)} style={{ width: '100%', padding: '10px', background: '#333', border: '1px solid #555', color: 'white' }}>
            <option value="Fat Loss">Fat Loss</option>
            <option value="Muscle Gain">Muscle Gain</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>
        <div>
          <label>Dietary Restrictions:</label>
          <select value={dietRestriction} onChange={(e) => setDietRestriction(e.target.value)} style={{ width: '100%', padding: '10px', background: '#333', border: '1px solid #555', color: 'white' }}>
            <option value="None">None</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Vegan">Vegan</option>
            <option value="Keto">Keto</option>
          </select>
        </div>
      </div>
      
      <button onClick={calculateBMI} disabled={loading} style={{ marginTop: '30px', width: '100%', padding: '15px', borderRadius: '12px', fontSize: '1.1rem' }}>
        {loading ? '⏳ Generating...' : '🚀 Calculate BMI & Get AI Plans (Diet/Workout)'}
      </button>
      </div>

      {/* Results & AI Plan */}
      {bmi && (
        <div className="slide-in-right" style={{ marginTop: '40px' }}>
          <div className="card" style={{ padding: '30px', marginBottom: '20px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>
              Your BMI: <span className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{bmi}</span>
            </h3>
          </div>
          
          <div className="card" style={{ padding: '30px' }}>
            <h4 style={{ color: 'var(--highlight-color)', fontSize: '1.8rem', marginBottom: '20px', textAlign: 'center' }}>
              ✨ AI Personalized Plan
            </h4>
            {loading && <div className="spinner"></div>}
            <ReactMarkdown>{aiPlan}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
};

export default BMICalculator;