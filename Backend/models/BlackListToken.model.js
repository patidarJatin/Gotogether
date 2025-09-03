const mongoose = require("mongoose");

const blackListTokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: true,
        unique: true
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now,
        expires:  43200,//12 hours
    },
});

module.exports = mongoose.model("BlackListToken", blackListTokenSchema);