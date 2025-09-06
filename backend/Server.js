const express = require("express");
const path = require("path");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();

const connectDB = require("./config/db");

const studentRoutes = require("./routes/studentRoutes");
const deanRoutes = require("./routes/deanRoutes");
const authRoutes = require("./routes/authRoutes");
const watchmanRoutes = require("./routes/watchmanRoutes");
const protectedRoutes = require("./routes/protectedRoutes");



// Add this line after studentRoutes



const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));
app.use(morgan("dev"));

// Static for uploaded letters
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// DB
connectDB();

// Routes
app.use("/student", studentRoutes);
app.use("/watchman", watchmanRoutes);
app.use("/dean", deanRoutes);
app.use("/auth", authRoutes);
app.use("/protected-route", protectedRoutes);

app.get("/", (_req, res) => res.send("Latecomer Management API ✅"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
