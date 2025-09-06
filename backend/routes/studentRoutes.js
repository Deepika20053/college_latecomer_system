const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const Student = require("../models/Student");
const LateLog = require("../models/lateLog");

const router = express.Router();

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

// Multer storage for letters
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + "-" + file.originalname.replace(/\s+/g, "_"));
  }
});
const upload = multer({ storage });

// Helper: Count late logs since last reset
async function countSinceReset(reg_no) {
  const student = await Student.findOne({ reg_no });
  const since = student?.lastResetAt || new Date(0);
  return LateLog.countDocuments({ reg_no, date: { $gt: since } });
}

// ================== ROUTES ==================

// POST /student/submit (for watchman/student entry)
router.post("/submit", async (req, res) => {
  try {
    const { reg_no, name, dept, year } = req.body;
    if (!reg_no || !name || !dept || !year) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Upsert student
    const student = await Student.findOneAndUpdate(
      { reg_no },
      { reg_no, name, dept, year },
      { upsert: true, new: true }
    );

    const currentCount = await countSinceReset(reg_no);

    let status = "recorded";
    let message = "Late entry recorded. You may attend class.";

    if (currentCount >= 2) {
      status = "need_dean";
      message = "3rd time late. Please meet the Dean for approval.";
    }

    const log = await LateLog.create({ reg_no, name, dept, year, status });

    return res.status(status === "need_dean" ? 400 : 201).json({
      message,
      status,
      logId: log._id
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /student/upload-letter (upload dean letter)
router.post("/upload-letter", upload.single("letter"), async (req, res) => {
  try {
    const { logId } = req.body;
    if (!logId || !req.file) {
      return res.status(400).json({ message: "logId and letter file required" });
    }

    const log = await LateLog.findById(logId);
    if (!log) return res.status(404).json({ message: "Log not found" });

    log.letterUrl = `/uploads/${req.file.filename}`;

    // Reset counter if approved
    if (log.status === "approved") {
      await Student.findOneAndUpdate(
        { reg_no: log.reg_no },
        { lastResetAt: new Date() }
      );
    }

    await log.save();
    res.json({ message: "Letter uploaded", letterUrl: log.letterUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
