const User = require("../models/ProfileModels");

const getprofile = async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.json({});
        }

        res.json(user);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

};


const updateprofile = async (req, res) => {

    try {

        const user = await User.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                upsert: true
            }

        );

        res.json({
            message: "Profile saved successfully",
            data: user
        });

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

};

module.exports = { getprofile, updateprofile };