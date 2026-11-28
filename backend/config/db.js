const mongoose = require("mongoose");
const dns = require("dns");

const connectDB = async () => {
    try {
        dns.setServers(["8.8.8.8", "8.8.4.4"]);

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB Connected Successfully!");
    } catch (error) {
        console.log("MongoDB Error:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;