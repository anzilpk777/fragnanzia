const Address = require("../models/AddressModel");


const postaddress = async (req, res) => {

    try {

        const {
            userId,
            type,
            name,
            phone,
            address,
            city,
            state,
            landmark,
            pincode,
            altPhone
        } = req.body;

        const newAddress = await Address.create({
            userId,
            type,
            name,
            phone,
            address,
            city,
            state,
            landmark,
            pincode,
            altPhone
        });

        res.json(newAddress);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

};



const getaddress = async (req, res) => {

    try {

        const addresses = await Address.find({ userId: req.params.userId });

        res.json(addresses);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

};


module.exports = { postaddress, getaddress };