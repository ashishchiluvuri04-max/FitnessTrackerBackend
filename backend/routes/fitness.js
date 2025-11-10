import express from 'express';
import { authenticate } from '../middleware/auth.js';
import User from '../models/User.js';

const router = express.Router();

// @route   POST /api/fitness/bmi
// @desc    Save BMI calculation
// @access  Private
router.post('/bmi', authenticate, async (req, res) => {
  try {
    const { bmi, height, weight } = req.body;

    if (!bmi || !height || !weight) {
      return res.status(400).json({
        success: false,
        message: 'BMI, height, and weight are required'
      });
    }

    const user = await User.findById(req.user._id);

    // Add to BMI history
    user.bmiHistory.push({
      bmi: parseFloat(bmi),
      height: parseFloat(height),
      weight: parseFloat(weight),
      date: new Date()
    });

    // Update current BMI
    user.currentBMI = {
      bmi: parseFloat(bmi),
      height: parseFloat(height),
      weight: parseFloat(weight),
      calculatedAt: new Date()
    };

    // Update user's height and weight fields
    user.height = parseFloat(height);
    user.weight = parseFloat(weight);

    await user.save();

    res.json({
      success: true,
      message: 'BMI saved successfully',
      data: {
        currentBMI: user.currentBMI,
        bmiHistory: user.bmiHistory
      }
    });
  } catch (error) {
    console.error('Error saving BMI:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving BMI',
      error: error.message
    });
  }
});

// @route   GET /api/fitness/bmi
// @desc    Get user's BMI history
// @access  Private
router.get('/bmi', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('currentBMI bmiHistory');

    res.json({
      success: true,
      data: {
        currentBMI: user.currentBMI,
        bmiHistory: user.bmiHistory
      }
    });
  } catch (error) {
    console.error('Error fetching BMI:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching BMI data',
      error: error.message
    });
  }
});

// @route   POST /api/fitness/diet-plan
// @desc    Save diet plan
// @access  Private
router.post('/diet-plan', authenticate, async (req, res) => {
  try {
    const { content, goal, dietRestriction } = req.body;

    if (!content) {
      return res.status(400).json({
        success: false,
        message: 'Diet plan content is required'
      });
    }

    const user = await User.findById(req.user._id);

    user.dietPlan = {
      content,
      goal: goal || user.fitnessGoal || '',
      dietRestriction: dietRestriction || 'None',
      generatedAt: new Date()
    };

    await user.save();

    res.json({
      success: true,
      message: 'Diet plan saved successfully',
      data: user.dietPlan
    });
  } catch (error) {
    console.error('Error saving diet plan:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving diet plan',
      error: error.message
    });
  }
});

// @route   GET /api/fitness/diet-plan
// @desc    Get user's diet plan
// @access  Private
router.get('/diet-plan', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('dietPlan');

    res.json({
      success: true,
      data: user.dietPlan || null
    });
  } catch (error) {
    console.error('Error fetching diet plan:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching diet plan',
      error: error.message
    });
  }
});

// @route   POST /api/fitness/workout-plan
// @desc    Save workout plan
// @access  Private
router.post('/workout-plan', authenticate, async (req, res) => {
  try {
    const { content, goal, fitnessLevel } = req.body;

    if (!content) {
      return res.status(400).json({
        success: false,
        message: 'Workout plan content is required'
      });
    }

    const user = await User.findById(req.user._id);

    user.workoutPlan = {
      content,
      goal: goal || user.fitnessGoal || '',
      fitnessLevel: fitnessLevel || 'Beginner',
      generatedAt: new Date()
    };

    await user.save();

    res.json({
      success: true,
      message: 'Workout plan saved successfully',
      data: user.workoutPlan
    });
  } catch (error) {
    console.error('Error saving workout plan:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving workout plan',
      error: error.message
    });
  }
});

// @route   GET /api/fitness/workout-plan
// @desc    Get user's workout plan
// @access  Private
router.get('/workout-plan', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('workoutPlan');

    res.json({
      success: true,
      data: user.workoutPlan || null
    });
  } catch (error) {
    console.error('Error fetching workout plan:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching workout plan',
      error: error.message
    });
  }
});

// @route   GET /api/fitness/dashboard
// @desc    Get all fitness data for dashboard
// @access  Private
router.get('/dashboard', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('currentBMI bmiHistory dietPlan workoutPlan fitnessGoal');

    res.json({
      success: true,
      data: {
        currentBMI: user.currentBMI,
        bmiHistory: user.bmiHistory,
        dietPlan: user.dietPlan,
        workoutPlan: user.workoutPlan,
        fitnessGoal: user.fitnessGoal
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard data',
      error: error.message
    });
  }
});

export default router;
