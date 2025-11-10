# Quick Start Guide - AI Fitness Care

## 🚀 Get Started in 5 Minutes

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Set Up Environment Variables
Create a file named `.env` in the `backend` folder with this content:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-fitness-db
JWT_SECRET=my_super_secret_key_12345
NODE_ENV=development
```

### Step 3: Install and Start MongoDB

**Windows:**
1. Download MongoDB from: https://www.mongodb.com/try/download/community
2. Install with default settings
3. MongoDB will start automatically

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

**OR Use MongoDB Atlas (Cloud - No Installation):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free
3. Create a cluster
4. Get connection string and update `MONGODB_URI` in `.env`

### Step 4: Start Backend Server
```bash
# Make sure you're in the backend folder
npm run dev
```

You should see:
```
✅ MongoDB Connected Successfully
🚀 Server is running on http://localhost:5000
```

### Step 5: Start Frontend (New Terminal)
```bash
# Go back to root folder
cd ..
npm run dev
```

### Step 6: Open Your Browser
Go to: `http://localhost:5173`

### Step 7: Test Authentication
1. Click "Login" in the navbar
2. Click "Register Here"
3. Create an account
4. You'll see your profile circle in the navbar!

---

## ✅ What You Get

### Backend Features:
- ✅ User registration and login
- ✅ Secure password hashing
- ✅ JWT token authentication
- ✅ MongoDB database
- ✅ User profile management
- ✅ Protected API routes

### Frontend Features:
- ✅ Beautiful login/register pages
- ✅ User profile circle in navbar
- ✅ Dropdown menu with user info
- ✅ Persistent login (stays logged in)
- ✅ Logout functionality

---

## 🎯 Quick Test

### Register a User:
```
Username: testuser
Email: test@example.com
Password: password123
```

### Login:
```
Username or Email: testuser
Password: password123
```

---

## 📝 Important Files

### Backend:
- `backend/server.js` - Main server file
- `backend/models/User.js` - User database model
- `backend/routes/auth.js` - Login/register routes
- `backend/.env` - Configuration (create this!)

### Frontend:
- `src/context/AuthContext.jsx` - Authentication logic
- `src/pages/Login.jsx` - Login page
- `src/pages/Register.jsx` - Register page
- `src/components/Navbar.jsx` - Updated with auth

---

## 🐛 Troubleshooting

**Backend won't start?**
- Make sure MongoDB is running
- Check if port 5000 is available
- Verify `.env` file exists in backend folder

**Frontend can't connect?**
- Make sure backend is running on port 5000
- Check browser console for errors

**Can't login?**
- Make sure you registered first
- Check backend terminal for error messages

---

## 📚 Full Documentation
See `AUTHENTICATION_SETUP.md` for complete details.

---

## 🎉 You're All Set!
Start building your fitness app with authentication!
