const BlackListTokenModel = require("../models/BlackListToken.model");
const captainModel = require("../models/captain.model");
const captainValidate = require("../utils/captainValidation");
const validator = require("validator");

module.exports.registerCaptain = async (req, res) => {
  try {
    // 1. Validate incoming data
    captainValidate(req);

    const { username, email, password ,vehicle} = req.body;
    // const { color, plate, capacity, vehicleType } = req.body.vehicle

    // 2. Check if captain already exists
    // console.log("Received Data:", req.body);

    const existingUser = await captainModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: "Captain already exists",
        success: false,
      });
    }
  
   
    // 3. Create new captain (with nested `vehical`)
    const newCaptain = new captainModel({
      username,
      email,
      password,
      vehicle
      // vehicle: {
      //   color,
      //   plate,
      //   capacity,
      //   vehicleType,
      // },
    });

    // 4. Save captain
    await newCaptain.save();

    // 5. Generate JWT
    const token = newCaptain.generateAuthToken();

    // 6. Set cookie (12h expiry)
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      maxAge: 12 * 60 * 60 * 1000, // 12h
    });

    res.status(201).json({
      message: "Captain registered successfully",
      success: true,
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
};

module.exports.loginCaptain = async (req,res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate email format
    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Email is not valid", success: false });
    }

    // 2. Find user and explicitly select password
    const user = await captainModel.findOne({ email }).select("+password");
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
    res.status(200).json({ message: "Login Successful", success: true, token , user});

  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message
    });
  }
}

module.exports.profileCaptain = async (req, res) => {
  try {
    const user = await captainModel.findById(req.user._id);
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

module.exports.logoutCaptain = async (req, res) => {
  try {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    await BlackListTokenModel.create({ token });
    res.clearCookie("token");
    res.status(200).json({ message: "Logout successful", success: true });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message
    });
  }
};


