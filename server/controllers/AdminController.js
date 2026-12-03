const Product = require("../models/FragModels");

const postproducts = async (req, res) => {
    try {
        const { title, price, salePrice, quantity, category, offer, description, image } = req.body;

        if (!title || !price || !quantity || !category) {
            return res.status(400).json({ message: "Please fill all required fields" });
        }

        const product = await Product.create({
            title,
            price: Number(price),
            salePrice: salePrice ? Number(salePrice) : undefined,
            quantity: Number(quantity),
            category,
            offer,
            description,
            image,
        });

        res.status(201).json({ message: "Product added successfully", product });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
const getProducts = async (req, res) => {
    const products = await Product.find().populate("category");
    res.json(products);
};

const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate("category");

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, price, salePrice, quantity, category, offer, description, image } = req.body;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            {
                title,
                price: Number(price),
                salePrice: salePrice ? Number(salePrice) : undefined,
                quantity: Number(quantity),
                category,
                offer,
                description,
                image,
            },
            { new: true }
        ).populate("category");

        res.json({ message: "Product updated successfully", product: updatedProduct });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        await Product.findByIdAndDelete(id);

        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { postproducts, getProducts, getProductById, updateProduct, deleteProduct };
