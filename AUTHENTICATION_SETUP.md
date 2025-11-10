# Authentication Setup Guide

## Overview
This guide will help you set up the complete authentication system for the AI Fitness Care application, including both backend and frontend.

## Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas account)
- npm or yarn package manager

---

## Backend Setup

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

This will install:
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variables
- `express-validator` - Input validation

### 2. Set Up MongoDB

**Option A: Local MongoDB**
1. Download and install MongoDB Community Edition from https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   - Windows: MongoDB should start automatically as a service
   - Mac: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`

**Option B: MongoDB Atlas (Cloud - Recommended)**
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster (free tier available)
3. Create a database user with password
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/ai-fitness-db`)

### 3. Configure Environment Variables
Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-fitness-db
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-fitness-db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

**Important:** Change `JWT_SECRET` to a random, secure string in production!

### 4. Start the Backend Server
```bash
# Development mode with auto-reload
npm run dev

# OR Production mode
npm start
```

The server should start on `http://localhost:5000`

You should see:
```
✅ MongoDB Connected Successfully
🚀 Server is running on http://localhost:5000
```

### 5. Test the Backend
Open a browser or use curl/Postman to test:
```
http://localhost:5000/api/health
```

You should see: `{"status":"OK","message":"AI Fitness Backend is running"}`

---

## Frontend Setup

### 1. The frontend is already configured! Just make sure the backend is running.

### 2. Start the Frontend Development Server
```bash
# From the root directory (ai-fitness-web)
npm run dev
```

The app should start on `http://localhost:5173`

---

## Testing the Authentication Flow

### 1. Register a New User
1. Open `http://localhost:5173` in your browser
2. Click "Login" in the navbar
3. Click "Register Here" link
4. Fill in the registration form:
   - Username: `testuser`
   - Email: `test@example.com`
   - Full Name: `Test User` (optional)
   - Password: `password123`
   - Confirm Password: `password123`
5. Click "Register"
6. You should be redirected to the dashboard

### 2. Check User Profile
- After logging in, you should see a circular profile icon in the navbar with your initials
- Click the profile circle to see a dropdown with:
  - Your name and email
  - Dashboard link
  - Logout button

### 3. Logout and Login Again
1. Click the profile circle and select "Logout"
2. Click "Login" in the navbar
3. Enter your credentials:
   - Username or Email: `testuser` or `test@example.com`
   - Password: `password123`
4. Click "Log In"
5. You should be redirected to the dashboard

---

## API Endpoints Reference

### Authentication Endpoints

#### Register User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "fullName": "John Doe"
}
```

#### Login User
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "identifier": "john_doe",
  "password": "password123"
}
```

#### Verify Token
```
POST http://localhost:5000/api/auth/verify
Content-Type: application/json

{
  "token": "your_jwt_token_here"
}
```

### User Endpoints (Protected - Requires Authentication)

#### Get User Profile
```
GET http://localhost:5000/api/user/profile
Authorization: Bearer your_jwt_token_here
```

#### Update User Profile
```
PUT http://localhost:5000/api/user/profile
Authorization: Bearer your_jwt_token_here
Content-Type: application/json

{
  "fullName": "John Doe Updated",
  "age": 25,
  "gender": "male",
  "height": 175,
  "weight": 70,
  "fitnessGoal": "lose_weight"
}
```

---

## Features Implemented

### Backend Features
✅ User registration with validation
✅ User login with JWT token generation
✅ Password hashing with bcrypt
✅ Token verification
✅ Protected routes with authentication middleware
✅ User profile management
✅ MongoDB database integration
✅ Input validation
✅ Error handling

### Frontend Features
✅ Login page with form validation
✅ Registration page with form validation
✅ Authentication context (React Context API)
✅ Protected routes
✅ Persistent login (localStorage)
✅ User profile display in navbar
✅ Profile dropdown menu
✅ Logout functionality
✅ Automatic token verification on app load

---

## Troubleshooting

### Backend Issues

**Problem:** "MongoDB Connection Error"
- **Solution:** Make sure MongoDB is running locally or check your MongoDB Atlas connection string

**Problem:** "Port 5000 already in use"
- **Solution:** Change the PORT in `.env` file or kill the process using port 5000

**Problem:** "JWT_SECRET not defined"
- **Solution:** Make sure you have a `.env` file in the backend directory with JWT_SECRET defined

### Frontend Issues

**Problem:** "Network error" when logging in
- **Solution:** Make sure the backend server is running on `http://localhost:5000`

**Problem:** "CORS error"
- **Solution:** The backend is already configured for CORS. Make sure you're accessing the frontend from `http://localhost:5173`

**Problem:** User stays logged in after closing browser
- **Solution:** This is expected behavior. The JWT token is stored in localStorage. To change this, modify the AuthContext to use sessionStorage instead.

---

## Security Notes

### For Production:
1. ⚠️ Change `JWT_SECRET` to a strong, random string
2. ⚠️ Use HTTPS for all API calls
3. ⚠️ Set appropriate CORS origins (not `*`)
4. ⚠️ Add rate limiting to prevent brute force attacks
5. ⚠️ Implement refresh tokens for better security
6. ⚠️ Add email verification
7. ⚠️ Use environment-specific configurations
8. ⚠️ Never commit `.env` files to version control

---

## Next Steps

### Recommended Enhancements:
1. Add password reset functionality
2. Implement email verification
3. Add social login (Google, Facebook)
4. Add two-factor authentication (2FA)
5. Implement refresh tokens
6. Add user profile picture upload
7. Add password strength indicator
8. Add "Remember Me" checkbox
9. Add account deletion functionality
10. Add user activity logging

---

## Database Schema

### User Model
```javascript
{
  username: String (unique, required, 3-30 chars),
  email: String (unique, required, valid email),
  password: String (hashed, required, min 6 chars),
  fullName: String (optional),
  age: Number (13-120),
  gender: String (male/female/other),
  height: Number (cm),
  weight: Number (kg),
  fitnessGoal: String (lose_weight/gain_muscle/maintain/improve_fitness),
  createdAt: Date (auto),
  lastLogin: Date,
  updatedAt: Date (auto)
}
```

---

## Support

If you encounter any issues:
1. Check the console for error messages (both browser and terminal)
2. Verify all environment variables are set correctly
3. Make sure MongoDB is running
4. Ensure all dependencies are installed
5. Check that ports 5000 and 5173 are not in use

For more help, check the backend logs in the terminal where you ran `npm run dev`.
