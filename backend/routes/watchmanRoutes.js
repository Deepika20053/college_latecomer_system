const express = require("express");
const router = express.Router();
const LateLog = require("../models/latelog");

// Get today's late students
router.get("/today", async (req, res) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const logs = await LateLog.find({
      date: { $gte: start, $lte: end },
    }).sort({ date: -1 });

    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: "Error fetching today's late logs" });
  }
});

// Mark that student is sent to dean
router.put("/send-to-dean/:id", async (req, res) => {
  try {
    const log = await LateLog.findByIdAndUpdate(
      req.params.id,
      { status: "sent-to-dean" },
      { new: true }
    );
    res.json(log);
  } catch (error) {
    res.status(500).json({ message: "Error updating status" });
  }
});

module.exports = router;
