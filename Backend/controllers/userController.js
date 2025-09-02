const userModel = require("../models/user.model");
const { validateSignupData } = require("../utils/validation");
const validator = require("validator");
const BlackListToken = require("../models/BlackListToken.model");
module.exports.registerUser = async (req, res) => {
  try {
    // 1. Validate incoming data
    validateSignupData(req);

    const { username, email, password } = req.body;

    // 2. Check if user already exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res
        .status(409)
        .json({ message: "User already exists", success: false });
    }

    // 3. Create new user (password will be auto-hashed by pre-save hook)
    const newUser = new userModel({ username, email, password });

    
    // 4. Save user
    await newUser.save();
    
    // 5. Generate token
    const token = newUser.generateAuthToken();
    res.cookie("token", token, { httpOnly: true, secure: true });


    res
      .status(201)
      .json({ message: "User created successfully", success: true, token });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
};

module.exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate email format
    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Email is not valid", success: false });
    }

    // 2. Find user and explicitly select password
    const user = await userModel.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({ message: "User not found", success: false });
    }

    // 3. Compare password
    const passwordMatch = await user.comparePassword(password);
    if (!passwordMatch) {
      return res.status(401).json({ message: "Password is not correct", success: false });
    }

    // 4. Generate token
    const token = user.generateAuthToken();

    // 5. Send token in cookie + response
    res.cookie("token", token, { httpOnly: true, secure: true });
    res.status(200).json({ message: "Login Successful", success: true, token });

  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message
    });
  }
};

module.exports.profile = async (req, res) => {
  try {
    const user = await userModel.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found", success: false });
    }
    res.status(200).json({ message: "User profile", success: true, user });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message
    });
  }
};

module.exports.logoutUser = async (req, res) => {
  try {
    res.clearCookie("token");
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    await BlackListToken.create({ token });
    res.status(200).json({ message: "Logout successful", success: true });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message
    });
  }
};