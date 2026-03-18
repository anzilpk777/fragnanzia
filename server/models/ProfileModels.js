const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({

    name: String,

    email: String,

    phone: String,

    dob: String,

    gender: String,

    password: String

});

module.exports = mongoose.model("profile", profileSchema);