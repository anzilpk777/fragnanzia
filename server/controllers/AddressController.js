const { Address } = require("../models/AddressModel");

const toAddressPayload = (body) => {
  const {
    userId,
    user,
    fullName,
    name,
    phone,
    street,
    address,
    city,
    state,
    zip,
    pincode,
    country,
    type,
    landmark,
    altPhone,
  } = body;

  const payload = {
    user: user || userId,
    userId: user || userId,
    type: type || "Home",
    fullName: fullName || name,
    name: fullName || name,
    phone,
    street: street || address,
    address: street || address,
    city,
    state,
    zip: zip || pincode,
    pincode: zip || pincode,
    country: country || "India",
    landmark,
    altPhone,
  };

  Object.keys(payload).forEach((key) => {
    if (payload[key] === undefined || payload[key] === "") {
      delete payload[key];
    }
  });

  return payload;
};

const postaddress = async (req, res) => {
  try {
    const payload = toAddressPayload(req.body);

    if (!payload.user) {
      return res.status(400).json({ message: "User is required" });
    }

    await Address.updateMany(
      { $or: [{ user: payload.user }, { userId: payload.user }] },
      { isDefault: false }
    );

    const newAddress = await Address.create({
      ...payload,
      isDefault: true,
    });

    res.json(newAddress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getaddress = async (req, res) => {
  try {
    const addresses = await Address.find({
      $or: [{ user: req.params.userId }, { userId: req.params.userId }],
    }).sort({
      isDefault: -1,
      createdAt: -1,
    });

    res.json(addresses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const setDefaultAddress = async (req, res) => {
  try {
    const address = await Address.findById(req.params.addressId);

    if (!address) {
      return res.status(404).json({ message: "Address not found" });
    }

    const owner = address.user || address.userId;

    await Address.updateMany(
      { $or: [{ user: owner }, { userId: owner }] },
      { isDefault: false }
    );

    address.isDefault = true;
    await address.save();

    res.json(address);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateAddress = async (req, res) => {
  try {
    const { addressId } = req.params;
    const payload = toAddressPayload(req.body);
    delete payload.user;
    delete payload.userId;

    const updated = await Address.findByIdAndUpdate(addressId, payload, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Address not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message || "Update failed" });
  }
};

const deleteAddress = async (req, res) => {
  try {
    const { addressId } = req.params;

    const deleted = await Address.findByIdAndDelete(addressId);

    if (!deleted) {
      return res.status(404).json({ message: "Address not found" });
    }

    if (deleted.isDefault) {
      const owner = deleted.user || deleted.userId;
      const nextAddress = await Address.findOne({
        $or: [{ user: owner }, { userId: owner }],
      }).sort({ createdAt: -1 });

      if (nextAddress) {
        nextAddress.isDefault = true;
        await nextAddress.save();
      }
    }

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};

module.exports = {
  postaddress,
  getaddress,
  setDefaultAddress,
  updateAddress,
  deleteAddress,
};
