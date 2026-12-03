const express = require('express');
const cors = require('cors');

const FragRoutes = require("./routes/FragRoutes");
const CategoryRoutes = require("./routes/CategoryRoutes");
const profileRoutes = require("./routes/ProfileRoutes");
const addressRoutes = require("./routes/AddressRoutes");
const signin = require("./routes/UseRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/OrderRoutes");
const wishlistRoutes = require("./routes/WishlistRoutes");

const connectDb = require('./config/db');

require('dotenv').config();

const server = express();
const PORT = process.env.PORT || 5000;

server.use(cors());
server.use(express.json({ limit: "10mb" }));
server.use(express.urlencoded({ extended: true, limit: "10mb" }));

server.get("/api/health", async (req, res) => {
    const db = await connectDb();
    res.json({ ok: true, dbConnected: Boolean(db) });
});

server.use("/api", async (req, res, next) => {
    const db = await connectDb();
    if (!db) {
        return res.status(503).json({
            message: "Database not configured. Set MONGO_URI in Vercel environment variables.",
        });
    }
    next();
});

/* Routes */

server.use('/api/products', FragRoutes);
server.use('/api/category', CategoryRoutes);
server.use("/api/profile", profileRoutes);
server.use("/api/address", addressRoutes);
server.use("/api", signin);
server.use("/api/cart", cartRoutes);
server.use("/api/orders", orderRoutes);
server.use("/api/wishlist", wishlistRoutes);

if (require.main === module) {
    connectDb().then(() => {
        server.listen(PORT, () => {
            console.log(`server running at http://localhost:${PORT}`);
        });
    });
}

module.exports = server;
