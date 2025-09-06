const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// POST /auth/login { username, password }
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ message: "Username and password required" });

  const user = await User.findOne({ username });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.json({ token, role: user.role, username: user.username });
});

// (Optional) one-time seed for demo/development
// POST /auth/seed  -> creates default dean & watchman if none
router.post("/seed", async (_req, res) => {
  const count = await User.countDocuments();
  if (count > 0) return res.status(400).json({ message: "Users already exist" });

  const dean = new User({
    username: "dean",
    role: "dean",
    passwordHash: await bcrypt.hash("dean123", 10)
  });
  const watchman = new User({
    username: "watchman",
    role: "watchman",
    passwordHash: await bcrypt.hash("guard123", 10)
  });

  await dean.save();
  await watchman.save();

  res.json({ message: "Seeded users: dean/dean123, watchman/guard123" });
});

module.exports = router;
