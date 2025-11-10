🚀 AI FITNESS WEB APP - QUICK SETUP
====================================

NO BACKEND NEEDED! Everything runs in your browser.

STEP 1: Get Gemini API Key (FREE)
----------------------------------
Visit: https://makersuite.google.com/app/apikey
- Sign in with Google
- Click "Create API Key"
- Copy the key (starts with AIza...)

STEP 2: Create .env.local File
-------------------------------
In the project root folder, create a file named: .env.local

Add this line (replace with your actual key):
VITE_GEMINI_API_KEY=AIzaSyC...your_actual_key_here

STEP 3: Install & Run
---------------------
npm install
npm run dev

STEP 4: Open Browser
--------------------
http://localhost:5173

✅ DONE! Your AI fitness app is ready!

FEATURES:
---------
✨ BMI Calculator with AI diet & workout plans
✨ AI Chatbot for fitness questions
✨ Personalized recommendations

TROUBLESHOOTING:
----------------
If you see "API key not configured":
1. Check .env.local file exists
2. Verify the variable name: VITE_GEMINI_API_KEY
3. Restart the dev server (Ctrl+C then npm run dev)

For detailed instructions, see: FRONTEND_SETUP.md
