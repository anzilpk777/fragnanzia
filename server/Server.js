const express = require('express');
const cors = require('cors');

const FragRoutes = require("./routes/FragRoutes");
const CategoryRoutes = require("./routes/CategoryRoutes");
const profileRoutes = require("./routes/ProfileRoutes");
const addressRoutes = require("./routes/AddressRoutes");
const signin =require("./routes/UseRoutes")
const cartRoutes =require("./routes/cartRoutes")
const orderRoutes = require("./routes/OrderRoutes");

const connectDb = require('./config/db');

require('dotenv').config();

const server = express();
const PORT = 5000;

connectDb();

server.use(cors());
server.use(express.json({ limit: "10mb" }));
server.use(express.urlencoded({ extended: true, limit: "10mb" }));

/* Routes */

server.use('/api/products', FragRoutes);
server.use('/api/category', CategoryRoutes);
server.use("/api/profile", profileRoutes);
server.use("/api/address", addressRoutes);
server.use("/api", signin);
server.use("/api/cart", cartRoutes);
server.use("/api/orders", orderRoutes);



server.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT}`);
});
