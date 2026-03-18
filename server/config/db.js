const mongoose = require("mongoose");

const connectDb = async () => {

    try {

        const connection = await mongoose.connect(process.env.MONGO_URI);

        console.log(`MongoDB Connected: ${connection.connection.host}`);

    } catch (error) {

        console.log("Database connection failed:", error.message);

        process.exit(1);

    }

};

module.exports = connectDb;