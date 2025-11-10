// ai-fitness-web/src/pages/Diet.jsx
import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const placeholderDietPlan = `
# 7-Day Fat Loss Meal Plan

| Day | Breakfast | Lunch | Dinner | Snack |
| :--- | :--- | :--- | :--- | :--- |
| **Mon** | Oatmeal with berries | Grilled chicken salad | Baked salmon & veggies | Apple with peanut butter |
| **Tue** | Scrambled eggs | Lentil soup | Turkey stir-fry | Greek yogurt |
| **Wed** | Protein shake | Tuna sandwich (whole wheat) | Chicken breast & brown rice | Handful of almonds |
| **Thu** | Avocado toast | Leftover chicken & rice | Large mixed salad with chickpeas | Protein bar |
| **Fri** | Greek yogurt with granola | Turkey and vegetable wrap | Homemade pizza (whole wheat crust) | Banana |

---

## Notes & Tips
* **Hydration:** Drink at least 3 liters of water daily.
* **Portion Control:** Focus on filling half your plate with vegetables at lunch and dinner.
* **AI Goal:** This plan targets a **1800 kcal** daily intake for **Fat Loss**.
`;

const Diet = () => {
    const [planContent, setPlanContent] = useState(placeholderDietPlan);
    const [loading, setLoading] = useState(true);
    const [hasSavedPlan, setHasSavedPlan] = useState(false);
    const { token, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!isAuthenticated) {
            setLoading(false);
            return;
        }
        loadDietPlan();
    }, [isAuthenticated]);

    const loadDietPlan = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/fitness/diet-plan', {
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
            console.error('Error loading diet plan:', error);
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
                <p style={{ marginBottom: '20px' }}>Please login to view your personalized diet plan.</p>
                <button onClick={() => navigate('/login')}>Go to Login</button>
            </div>
        );
    }

    if (loading) {
        return (
            <div style={{ padding: '40px', textAlign: 'center' }}>
                <div className="spinner"></div>
                <p>Loading your diet plan...</p>
            </div>
        );
    }

    return (
        <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ color: 'var(--highlight-color)', borderBottom: '2px solid #333', paddingBottom: '10px' }}>
                Your Personalized AI Diet Plan 🍎
            </h2>
            
            <p style={{ marginBottom: '30px' }}>
                {hasSavedPlan ? 'This is your saved personalized diet plan.' : 'Sample diet plan. Generate your personalized plan from the BMI Calculator.'}
            </p>

            {/* Display the Markdown content */}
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

export default Diet;