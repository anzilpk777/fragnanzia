const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User } = require("../models/signIn");

const jwtSecret = () => process.env.JWT_SECRET || "fragranzia_secret";

const createToken = (userId) =>
  jwt.sign({ id: userId }, jwtSecret(), { expiresIn: "30m" });

const toSafeUser = (user) => {
  const safeUser = user.toObject();
  delete safeUser.password;
  return safeUser;
};

let register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const userExist = await User.findOne({ email: normalizedEmail });
    if (userExist) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Registered Successfully",
      token: createToken(user._id),
      user: toSafeUser(user),
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "User already exists" });
    }

    res.status(500).json({ message: error.message });
  }
};

let login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) return res.status(400).json({ message: "Invalid Email" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid Password" });

    res.json({ token: createToken(user._id), user: toSafeUser(user) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

let home = async (req, res) => {
  try {
    const user = await User.findById(req.id).select("-password");
    res.json({ message: "Welcome", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

let getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: "user" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  register,
  login,
  home,
  getUsers,
};
