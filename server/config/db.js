const mongoose = require("mongoose");

let connectionPromise = null;

const connectDb = async () => {
    if (!process.env.MONGO_URI) {
        console.warn("MONGO_URI is not set; skipping database connection.");
        return null;
    }

    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (!connectionPromise) {
        connectionPromise = mongoose
            .connect(process.env.MONGO_URI)
            .then((connection) => {
                console.log(`MongoDB Connected: ${connection.connection.host}`);
                return connection;
            })
            .catch((error) => {
                connectionPromise = null;
                console.log("Database connection failed:", error.message);
                if (!process.env.VERCEL) {
                    process.exit(1);
                }
                return null;
            });
    }

    return connectionPromise;
};

module.exports = connectDb;
