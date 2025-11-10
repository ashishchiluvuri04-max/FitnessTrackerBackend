# 🚀 AI Fitness Web App - Frontend-Only Setup

## ✨ Overview
This app uses **Gemini AI directly in the frontend** - no backend server needed! Everything runs in your browser.

---

## 📋 Step-by-Step Setup

### Step 1: Get Your Gemini API Key (FREE)

1. Visit: **https://makersuite.google.com/app/apikey**
2. Sign in with your Google account
3. Click **"Create API Key"** button
4. Copy the API key (starts with `AIza...`)

---

### Step 2: Create Environment File

1. In your project root folder (`ai-fitness-web`), create a new file named **`.env.local`**
2. Add this line to the file:

```
VITE_GEMINI_API_KEY=AIzaSyC...paste_your_actual_key_here
```

**Important Notes:**
- Replace `AIzaSyC...paste_your_actual_key_here` with your actual API key
- The file must be named exactly `.env.local` (with the dot at the start)
- This file is automatically ignored by Git (safe from being committed)
- Vite requires the `VITE_` prefix for environment variables

---

### Step 3: Install Dependencies

Open terminal in the project folder and run:

```bash
npm install
```

This will install:
- `@google/generative-ai` - Gemini AI SDK
- React and other frontend dependencies

---

### Step 4: Run the Application

```bash
npm run dev
```

The app will start at: **http://localhost:5173**

---

## 🎯 Features & How They Work

### 1. **BMI Calculator & AI Plans** (`/bmi`)
- Calculate your BMI
- Get personalized diet AND workout plans
- Uses Gemini API to generate custom plans based on your:
  - BMI
  - Fitness goal (Fat Loss, Muscle Gain, Maintenance)
  - Dietary restrictions (None, Vegetarian, Vegan, Keto)

### 2. **AI Chatbot** (`/chatbot`)
- Ask any fitness-related questions
- Get personalized advice on:
  - Diet and nutrition
  - Workout routines
  - Fitness motivation
- Maintains conversation context

### 3. **Diet Plan** (`/diet`)
- View sample diet plans
- (Can be enhanced to generate custom plans)

### 4. **Exercises** (`/exercises`)
- View sample workout routines
- (Can be enhanced to generate custom workouts)

---

## 🐛 Troubleshooting

### Error: "Gemini API key not configured"

**Solution:**
1. Make sure `.env.local` file exists in project root
2. Check that the variable name is exactly: `VITE_GEMINI_API_KEY`
3. Verify your API key is correct (no extra spaces)
4. Restart the dev server (`Ctrl+C` then `npm run dev`)

### Error: "Failed to generate response"

**Possible causes:**
1. Invalid API key
2. API quota exceeded (free tier has limits)
3. Network connection issues

**Solution:**
- Check your API key at https://makersuite.google.com/app/apikey
- Verify you haven't exceeded the free tier quota
- Check your internet connection

### API Key Not Working

1. Make sure you're using the correct key from Google AI Studio
2. The key should start with `AIza`
3. Try creating a new API key
4. Check if your Google account has API access enabled

---

## 🔒 Security Best Practices

### ⚠️ Important Security Notes:

**Frontend API Key Exposure:**
- Since this is a frontend-only app, the API key is exposed in the browser
- This is acceptable for:
  - Personal projects
  - Learning/educational purposes
  - Small-scale applications
  
**For Production Apps:**
- Use a backend server to hide the API key
- Implement rate limiting
- Add user authentication
- Monitor API usage

**Current Setup:**
- ✅ `.env.local` is gitignored (won't be committed)
- ✅ API key is not hardcoded in source files
- ⚠️ API key is visible in browser (acceptable for personal use)

---

## 📁 Project Structure

```
ai-fitness-web/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── LoginForm.jsx
│   │   └── ImageSlider.jsx
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── Dashboard.jsx
│   │   ├── BMICalculator.jsx   # ✨ Uses Gemini API
│   │   ├── Diet.jsx
│   │   ├── Exercises.jsx
│   │   ├── Chatbot.jsx         # ✨ Uses Gemini API
│   │   └── Contact.jsx
│   ├── utils/
│   │   └── gemini.js           # 🔑 Gemini API integration
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.local              # 🔑 Your API key (create this!)
├── .env.example            # Template
├── package.json
└── vite.config.js
```

---

## 🎨 Customization

### Change AI Model
Edit `src/utils/gemini.js`:
```javascript
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
// Change to: 'gemini-1.5-pro', 'gemini-1.5-flash', etc.
```

### Modify Prompts
Edit the prompt templates in `src/utils/gemini.js` to customize AI responses.

---

## 📊 API Usage & Limits

**Gemini API Free Tier:**
- 60 requests per minute
- 1,500 requests per day
- Sufficient for personal projects and testing

**Monitor Usage:**
Visit: https://makersuite.google.com/app/apikey

---

## 🚀 Next Steps

1. ✅ Get your API key
2. ✅ Create `.env.local` file
3. ✅ Run `npm install`
4. ✅ Run `npm run dev`
5. 🎉 Start using your AI Fitness App!

---

## 💡 Tips

- Test the chatbot first to verify API key is working
- BMI calculator generates both diet AND workout plans (takes ~10-20 seconds)
- Keep your API key private
- Monitor your API usage to stay within free tier limits

---

## 🆘 Need Help?

1. Check the troubleshooting section above
2. Verify `.env.local` file is correctly formatted
3. Check browser console for error messages
4. Ensure you're using a valid Gemini API key

---

**Enjoy your AI-powered fitness journey! 💪🏋️‍♂️**
