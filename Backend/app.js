const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/user.routes");

const app = express();

require('dotenv').config();
require('./config/db')

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/users',userRoutes)


app.get("/", (req, res) => {
    res.send("Hello World!");
});

module.exports = app;