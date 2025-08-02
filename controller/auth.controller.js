const User = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user
    const user = await User.create({ name, email, password: hashedPassword });
    
    // Create token
    const token = jwt.sign(
      { user_id: user._id, email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );
    
    // Send token in HTTP-only cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 2 * 60 * 60 * 1000 // 2 hours
    });
    
    res.status(201).json({ 
      success: true, 
      data: { 
        user: { 
          id: user._id, 
          name: user.name, 
          email: user.email,
          role: user.role 
        } 
      } 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error registering user" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }
    
    // Validate password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }
    
    // Create token
    const token = jwt.sign(
      { user_id: user._id, email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );
    
    // Send token in HTTP-only cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 2 * 60 * 60 * 1000 // 2 hours
    });
    
    res.status(200).json({ 
      success: true, 
      data: { 
        user: { 
          id: user._id, 
          name: user.name, 
          email: user.email,
          role: user.role 
        } 
      } 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error logging in" });
  }
};

const logout = (req, res) => {
  res.clearCookie('token');
  res.json({ success: true, message: "Logged out successfully" });
};

const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.user_id).select('-password');
    res.status(200).json({ success: true, data: user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { register, login, logout, getMe };