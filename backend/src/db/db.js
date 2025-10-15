const mongoose = require("mongoose");

const MONGO_URI = process.env.MONGO_URI


require("dotenv").config();

function connectDB() {
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB connected");
}).catch((err) => {
    console.log("MongoDB connection error: ", err);
})
}
module.exports = connectDB;