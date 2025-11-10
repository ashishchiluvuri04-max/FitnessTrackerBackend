// ai-fitness-web/src/pages/Exercises.jsx
import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const placeholderWorkoutPlan = `
# 4-Week Beginner Full-Body Gym Workout

This plan targets **Muscle Gain** for a beginner, 3 days per week.

## Day 1: Push Focus (Chest, Shoulders, Triceps)

| Exercise | Sets | Reps | Rest | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Warmup** | 1 | 5 min | - | Light cardio and stretching |
| Bench Press | 3 | 8-12 | 90s | Focus on form, use a spotter |
| Dumbbell Shoulder Press | 3 | 10-15 | 60s | Seated for stability |
| Cable Triceps Pushdown | 3 | 12-15 | 60s | Control the negative |

## Day 2: Pull Focus (Back, Biceps, Legs)

| Exercise | Sets | Reps | Rest | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Warmup** | 1 | 5 min | - | Row machine and leg swings |
| Lat Pulldown | 3 | 10-15 | 90s | Squeeze your back muscles |
| Barbell Squat | 3 | 8-10 | 120s | Go deep, but maintain back straight |
| Dumbbell Bicep Curl | 3 | 12 | 60s | Slow and controlled |

---
* **Frequency:** Rest on Day 3 and 7. Repeat the cycle starting on Day 4.
* **Cool Down:** Always end with 5 minutes of stretching.
`;

const Exercises = () => {
    const [planContent, setPlanContent] = useState(placeholderWorkoutPlan);
    const [loading, setLoading] = useState(true);
    const [hasSavedPlan, setHasSavedPlan] = useState(false);
    const { token, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!isAuthenticated) {
            setLoading(false);
            return;
        }
        loadWorkoutPlan();
    }, [isAuthenticated]);

    const loadWorkoutPlan = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/fitness/workout-plan', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            const data = await response.json();
            
            if (data.success && data.data && data.data.content) {
                setPlanContent(data.data.content);
                setHasSavedPlan(true);
            }
        } catch (error) {
            console.error('Error loading workout plan:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleGenerateNew = () => {
        navigate('/bmi');
    };

    if (!isAuthenticated) {
        return (
            <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                <h2 style={{ color: 'var(--highlight-color)', marginBottom: '20px' }}>🔒 Login Required</h2>
                <p style={{ marginBottom: '20px' }}>Please login to view your personalized workout plan.</p>
                <button onClick={() => navigate('/login')}>Go to Login</button>
            </div>
        );
    }

    if (loading) {
        return (
            <div style={{ padding: '40px', textAlign: 'center' }}>
                <div className="spinner"></div>
                <p>Loading your workout plan...</p>
            </div>
        );
    }

    return (
        <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ color: 'var(--highlight-color)', borderBottom: '2px solid #333', paddingBottom: '10px' }}>
                Your AI Workout Routine 🏋️
            </h2>
            
            <p style={{ marginBottom: '30px' }}>
                {hasSavedPlan ? 'This is your saved personalized workout plan.' : 'Sample workout plan. Generate your personalized plan from the BMI Calculator.'}
            </p>

            <div style={{ backgroundColor: '#111111', padding: '25px', borderRadius: '8px', border: '1px solid #333', lineHeight: '1.6' }}>
                <ReactMarkdown>
                    {planContent}
                </ReactMarkdown>
            </div>
            
            <button onClick={handleGenerateNew} style={{ marginTop: '30px', background: 'var(--highlight-color)', color: 'white' }}>
                {hasSavedPlan ? 'Generate New Plan' : 'Create Your Personalized Plan'}
            </button>
        </div>
    );
};

export default Exercises;