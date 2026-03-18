const Product = require("../models/FragModels");

const postproducts = async (req, res) => {
    let { title, price, salePrice, quantity, category, description } = req.body

    console.log(title);

    const product = await Product.create({ title, price, salePrice, quantity, category, description })
    res.json({ message: "added succesfully" })

}
const getProducts = async (req, res) => {
    const products = await Product.find().populate("category");
    res.json(products);
    res.status(500).json();

};

module.exports = { postproducts, getProducts };



