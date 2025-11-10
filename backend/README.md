# AI Fitness Care - Backend API

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-fitness-db
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

### 3. Install and Start MongoDB
- **Option 1: Local MongoDB**
  - Download and install MongoDB from https://www.mongodb.com/try/download/community
  - Start MongoDB service
  
- **Option 2: MongoDB Atlas (Cloud)**
  - Create a free account at https://www.mongodb.com/cloud/atlas
  - Create a cluster and get your connection string
  - Update `MONGODB_URI` in `.env` with your Atlas connection string

### 4. Start the Server
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication Routes

#### Register User
- **POST** `/api/auth/register`
- **Body:**
  ```json
  {
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123",
    "fullName": "John Doe"
  }
  ```

#### Login User
- **POST** `/api/auth/login`
- **Body:**
  ```json
  {
    "identifier": "john_doe",  // username or email
    "password": "password123"
  }
  ```

#### Verify Token
- **POST** `/api/auth/verify`
- **Body:**
  ```json
  {
    "token": "your_jwt_token"
  }
  ```

### User Routes (Protected)

#### Get Profile
- **GET** `/api/user/profile`
- **Headers:** `Authorization: Bearer <token>`

#### Update Profile
- **PUT** `/api/user/profile`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
    "fullName": "John Doe",
    "age": 25,
    "gender": "male",
    "height": 175,
    "weight": 70,
    "fitnessGoal": "lose_weight"
  }
  ```

### Health Check
- **GET** `/api/health`

## Database Schema

### User Model
```javascript
{
  username: String (unique, required),
  email: String (unique, required),
  password: String (hashed, required),
  fullName: String,
  age: Number,
  gender: String (enum: male/female/other),
  height: Number,
  weight: Number,
  fitnessGoal: String (enum: lose_weight/gain_muscle/maintain/improve_fitness),
  createdAt: Date,
  lastLogin: Date
}
```

## Security Features
- Password hashing with bcrypt
- JWT token authentication
- Input validation with express-validator
- CORS configuration
- Environment variable protection
