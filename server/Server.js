const express = require('express');
const cors = require('cors');

const FragRoutes = require("./routes/FragRoutes");
const CategoryRoutes = require("./routes/CategoryRoutes");
const profileRoutes = require("./routes/ProfileRoutes");
const addressRoutes = require("./routes/AddressRoutes");
const signin =require("./routes/UseRoutes")

const connectDb = require('./config/db');

require('dotenv').config();

const server = express();
const PORT = 5000;

connectDb();

server.use(cors());
server.use(express.json());

/* Routes */

server.use('/api/products', FragRoutes);
server.use('/api/category', CategoryRoutes);
// server.use("/api/profile", profileRoutes);
// server.use("/api/address", addressRoutes);
// server.use("/api/register", signin);



server.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT}`);
});