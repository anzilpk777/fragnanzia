const bcrypt = require('bcrypt')
const jwt = require("jsonwebtoken");
const { Users } = require("../models/SignIn");

let register = async (req, res) => {
  const { name, email, password } = req.body;

  const userExist = await Users.findOne({ email });
  if (userExist) return res.status(400).json({ message: "User already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);

  await Users.create({
    name,
    email,
    password: hashedPassword
  });

  res.status(201).json({ message: "Registered Successfully" });
};

let login = async (req, res) => {
  const { email, password } = req.body;

  const user = await Users.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid Email" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid Password" });

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token, user });
};

let home = async (req, res) => {
  const user = await Users.findById(req.id);
  res.json({ message: "Welcome", user });
};

module.exports = {
  register,
  login,
  home
};