const Category = require("../models/CategoryModels");

const postcategory = async (req, res) => {

    console.log('frontend data',req.body);
    
    // let { title, description } = req.body

    // console.log(title);
try {
    
    const category = await Category.create(req.body)
    res.status(201).json(category,{message:'category added'})
} catch (error) {
    res.status(500).json(
        {
            message : 'server errror'
        }
    )
}

}


const getcategory = async (req, res) => {
    try {
        const categories = await Category.find();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description } = req.body;

        const category = await Category.findById(id);

        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        const updatedCategory = await Category.findByIdAndUpdate(
            id,
            { title, description },
            { new: true }
        );

        res.json({ message: "Category updated successfully", category: updatedCategory });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const category = await Category.findById(id);

        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        await Category.findByIdAndDelete(id);

        res.json({ message: "Category deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { postcategory, getcategory, updateCategory, deleteCategory };