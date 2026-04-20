const bcrypt = require("bcrypt");
const { User } = require("../models/signIn");

const withoutPassword = (user) => {
  const profile = user.toObject();
  delete profile.password;
  return profile;
};

const updateprofile = async (req, res) => {
  try {
    const { name, email, phone, dob, gender, password } = req.body;

    const updates = { name, email, phone, dob, gender };

    Object.keys(updates).forEach((key) => {
      if (updates[key] === undefined || updates[key] === "") {
        delete updates[key];
      }
    });

    if (updates.email) {
      updates.email = updates.email.trim().toLowerCase();
    }

    if (password && password.trim() !== "") {
      updates.password = await bcrypt.hash(password, 10);
    }

    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "Profile updated successfully",
      data: withoutPassword(user),
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }

    res.status(500).json({ message: error.message });
  }
};

const getprofile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(withoutPassword(user));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getprofile,
  updateprofile,
};
