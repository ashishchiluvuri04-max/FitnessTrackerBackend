import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters'],
    maxlength: [30, 'Username cannot exceed 30 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  fullName: {
    type: String,
    trim: true,
    default: ''
  },
  age: {
    type: Number,
    min: [13, 'Age must be at least 13'],
    max: [120, 'Age must be less than 120']
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other', ''],
    default: ''
  },
  height: {
    type: Number,
    min: [0, 'Height must be positive']
  },
  weight: {
    type: Number,
    min: [0, 'Weight must be positive']
  },
  fitnessGoal: {
    type: String,
    enum: ['lose_weight', 'gain_muscle', 'maintain', 'improve_fitness', ''],
    default: ''
  },
  bmiHistory: [{
    bmi: Number,
    height: Number,
    weight: Number,
    date: {
      type: Date,
      default: Date.now
    }
  }],
  currentBMI: {
    bmi: Number,
    height: Number,
    weight: Number,
    calculatedAt: Date
  },
  dietPlan: {
    content: String,
    goal: String,
    dietRestriction: String,
    generatedAt: Date
  },
  workoutPlan: {
    content: String,
    goal: String,
    fitnessLevel: String,
    generatedAt: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to get public profile (without password)
userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  return user;
};

const User = mongoose.model('User', userSchema);

export default User;
