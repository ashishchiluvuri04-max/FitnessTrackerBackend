// src/utils/gemini.js - Gemini API Integration
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI with API key from environment variable
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let genAI = null;

// Initialize the API
export const initializeGemini = () => {
  if (!API_KEY) {
    console.error('⚠️ VITE_GEMINI_API_KEY not found in environment variables');
    return false;
  }
  genAI = new GoogleGenerativeAI(API_KEY);
  return true;
};

// Check if API is configured
export const isGeminiConfigured = () => {
  return !!API_KEY;
};

// Generate chatbot response
export const generateChatResponse = async (conversationHistory, currentMessage) => {
  if (!genAI) {
    if (!initializeGemini()) {
      throw new Error('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env.local file.');
    }
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    // Build conversation context
    const prompt = `You are an AI Fitness Assistant. You help users with diet, workout, and fitness motivation.

Previous conversation:
${conversationHistory.slice(-5).map(msg => `${msg.sender}: ${msg.text}`).join('\n')}

User: ${currentMessage}

Provide a helpful, concise, and friendly response about fitness, diet, or workouts:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error(`Failed to generate response: ${error.message}`);
  }
};

// Generate personalized diet plan
export const generateDietPlan = async (userData) => {
  if (!genAI) {
    if (!initializeGemini()) {
      throw new Error('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env.local file.');
    }
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    const prompt = `Create a personalized 7-day meal plan for:
- BMI: ${userData.bmi}
- Goal: ${userData.goal}
- Dietary Restriction: ${userData.diet || 'None'}
- Weight: ${userData.weight} kg
- Height: ${userData.height} meters

**IMPORTANT: DO NOT use tables. Use card-style format instead.**

Format each day as a card with this structure:

## 📅 Day 1 - Monday

### 🌅 Breakfast
- **Main:** [Food item with quantity]
- **Calories:** ~XXX kcal
- **Protein:** XXg | **Carbs:** XXg | **Fats:** XXg

### 🍽️ Lunch
- **Main:** [Food item with quantity]
- **Calories:** ~XXX kcal
- **Protein:** XXg | **Carbs:** XXg | **Fats:** XXg

### 🌙 Dinner
- **Main:** [Food item with quantity]
- **Calories:** ~XXX kcal
- **Protein:** XXg | **Carbs:** XXg | **Fats:** XXg

### 🍎 Snacks
- [Snack 1]
- [Snack 2]

**Daily Total:** ~XXXX kcal

---

Repeat this format for all 7 days. Include:
- Daily calorie targets
- Hydration tips at the end
- Portion control advice
- Shopping list suggestions

Use emojis and make it visually appealing with headers and bullet points.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error(`Failed to generate diet plan: ${error.message}`);
  }
};

// Generate personalized workout plan
export const generateWorkoutPlan = async (userData) => {
  if (!genAI) {
    if (!initializeGemini()) {
      throw new Error('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env.local file.');
    }
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    const prompt = `Create a personalized weekly workout plan for:
- BMI: ${userData.bmi}
- Goal: ${userData.goal}
- Fitness Level: ${userData.fitnessLevel || 'Beginner'}

**IMPORTANT: DO NOT use tables. Use card-style format instead.**

Format each workout day as a card with this structure:

## 💪 Day 1 - Monday (Chest & Triceps)

### Warm-up (10 minutes)
- Light cardio: 5 minutes
- Dynamic stretching: 5 minutes

### Main Workout

#### 1. Bench Press
- **Sets:** 3 sets
- **Reps:** 8-12 reps
- **Rest:** 90 seconds
- **Notes:** Focus on controlled movement, use spotter if needed

#### 2. Incline Dumbbell Press
- **Sets:** 3 sets
- **Reps:** 10-12 reps
- **Rest:** 60 seconds
- **Notes:** Keep elbows at 45-degree angle

#### 3. Triceps Pushdown
- **Sets:** 3 sets
- **Reps:** 12-15 reps
- **Rest:** 45 seconds
- **Notes:** Control the negative motion

### Cool Down (5-10 minutes)
- Static stretching
- Foam rolling

**Estimated Duration:** 45-60 minutes

---

Repeat this format for all workout days. Include:
- Rest days clearly marked
- Progressive overload tips
- Form cues for each exercise
- Alternative exercises for home/gym
- Weekly summary at the end

Use emojis and make it visually appealing with clear sections.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error(`Failed to generate workout plan: ${error.message}`);
  }
};
