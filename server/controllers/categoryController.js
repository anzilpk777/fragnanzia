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
    const categories = await Category.find();
    res.json(categories);
    res.status(500).json({ message: error.message });

};


module.exports = { postcategory,getcategory };