const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    type: String,

    name: String,

    phone: String,

    address: String,

    city: String,

    state: String,

    landmark: String,

    pincode: String,

    altPhone: String

});

module.exports = mongoose.model("Address", addressSchema);