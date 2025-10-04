const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const captainSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Please provide username"],
        trim: true,
        minlength: 3,
        maxlength: 30,
        index: true,
      },
      email: {
        type: String,
        required: [true, "Please provide an email"],
        unique: true,
        lowercase: true,
        validate: [validator.isEmail, "Please provide a valid Email"],
      },
      password: {
        type: String,
        required: [true, "Please provide a password"],
        minlength: 8,
        select: false, // never return password by default
      },
      socketId: {
        type: String,
        default: null,
      },
      status: {
        type: String,
        enum: ["active", "inactive"],
        default: "inactive",
      },
      vehicle:{
        color:{
            type: String,
            // required: [true, "Please provide a color"],
            trim: true,
            minlength: 3,
            maxlength: 30,
        },
        plate:{
            type: String,
            // required: [true, "Please provide a plate"],
            trim: true,
            minlength: 3,
            maxlength: 30,
            sparse: true, 
            // unique: true,
            
        },
        capacity:{
            type: Number,
            // required: true,
            min: [1, "Capacity must be at least 1"]
        },
        vehicleType:{
            type: String,
            // required: true,
            trim: true,
            enum:["car","bike","scooter"]
        }
     
      },
      location: {
        lat:{//latitiude
         type: Number,
        },
        long:{//longitude
         type: Number,
        }
    }
    },
    { timestamps: true });

// 🔑 Auto-hash password before saving
captainSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// 🔑 Generate JWT token
captainSchema.methods.generateAuthToken = function () {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// 🔑 Compare passwords
captainSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("Captain", captainSchema);