const mongoose = require("mongoose")
const ProductSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    salePrice: {
        type: Number,
    },
    quantity: {
        type: Number,
        required: true,
    },
    
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"Category",
        required: true,
    },
    offer: {
        type: String,
    },
    description: {
        type: String,
    },
    image:{
        type:String,
    }

}, { timestamps: true });
module.exports = mongoose.model("Product", ProductSchema)