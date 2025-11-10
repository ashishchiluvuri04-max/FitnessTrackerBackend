# AI Fitness Care 🏋️‍♂️

A comprehensive fitness web application with AI-powered features, user authentication, and personalized fitness plans.

## 🌟 Features

### ✅ User Authentication
- Secure user registration and login
- JWT token-based authentication
- Password hashing with bcrypt
- Persistent login sessions
- User profile management

### 🎯 Fitness Features
- **Dashboard** - Personalized fitness overview
- **BMI Calculator** - Calculate and track your BMI
- **Diet Plans** - AI-generated personalized diet recommendations
- **Exercise Library** - Comprehensive exercise database
- **AI Chatbot** - Get fitness advice and answers
- **Contact** - Get in touch with support

### 🎨 Modern UI
- Sleek dark theme with red accents
- Responsive design
- Smooth animations and transitions
- User profile dropdown in navbar

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd ai-fitness-web
```

2. **Install frontend dependencies**
```bash
npm install
```

3. **Install backend dependencies**
```bash
cd backend
npm install
```

4. **Set up environment variables**

Create `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-fitness-db
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

5. **Start MongoDB**
- Local: Make sure MongoDB service is running
- Cloud: Use MongoDB Atlas connection string

6. **Start the backend server**
```bash
cd backend
npm run dev
```

7. **Start the frontend (new terminal)**
```bash
cd ..
npm run dev
```

8. **Open your browser**
```
http://localhost:5173
```

## 📚 Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Get started in 5 minutes
- **[AUTHENTICATION_SETUP.md](AUTHENTICATION_SETUP.md)** - Complete authentication guide
- **[backend/README.md](backend/README.md)** - Backend API documentation

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Vite** - Build tool
- **Context API** - State management

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
ai-fitness-web/
├── backend/
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── server.js        # Main server file
│   └── package.json
├── src/
│   ├── components/      # React components
│   ├── pages/          # Page components
│   ├── context/        # Auth context
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── public/             # Static assets
└── package.json
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/verify` - Verify JWT token

### User (Protected)
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

## 🎯 Usage

### Register a New Account
1. Click "Login" in the navbar
2. Click "Register Here"
3. Fill in your details
4. Submit the form

### Login
1. Click "Login" in the navbar
2. Enter username/email and password
3. Click "Log In"

### View Profile
- Click on your profile circle in the navbar
- See your user information
- Access dashboard or logout

## 🐛 Troubleshooting

**Backend won't start?**
- Verify MongoDB is running
- Check `.env` file exists in backend folder
- Ensure port 5000 is available

**Can't login?**
- Make sure backend is running
- Check browser console for errors
- Verify you've registered an account

**CORS errors?**
- Backend is configured for `http://localhost:5173`
- Make sure frontend is running on this port

## 🔒 Security Notes

⚠️ **For Production:**
- Change JWT_SECRET to a strong random string
- Use HTTPS
- Implement rate limiting
- Add refresh tokens
- Enable email verification
- Use environment-specific configs

## 📝 License

This project is part of a CSE Frontend project.

## 👥 Contributing

This is a student project. Feel free to fork and modify for your own use.

## 📧 Support

For issues or questions, use the Contact page in the application.

---

**Built with ❤️ for AI Fitness Care Project**
