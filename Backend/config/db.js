const mongoose = require("mongoose");

mongoose
    .connect(process.env.MONGOOSE_CONN)
    .then(() => console.log("Database connected"))
    .catch((err) => console.log(err));
