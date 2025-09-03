const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/user.routes");
const captainRoutes = require("./routes/captain.routes");
const cookieParser = require("cookie-parser");

const app = express();

require('dotenv').config();
require('./config/db')

app.use(cors({
    origin: "http://localhost:5173",   // frontend origin
    credentials: true,                // allow credentials
  }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use('/users',userRoutes)
app.use('/captains',captainRoutes)


app.get("/", (req, res) => {
    res.send("Hello World!");
});

module.exports = app;