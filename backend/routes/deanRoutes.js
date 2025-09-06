const express = require("express");
const LateLog = require("../models/latelog");
const { protect, permit } = require("../middleware/authmiddleware");

const router = express.Router();

// All dean routes require auth + role
router.use(protect, permit("dean", "admin"));

// GET /dean/queue  -> items needing decision or approved but letter missing
router.get("/queue", async (_req, res) => {
  const needDecision = await LateLog.find({ status: "need_dean" }).sort({ createdAt: -1 });
  const awaitingLetter = await LateLog.find({
    status: "approved",
    $or: [{ letterUrl: { $exists: false } }, { letterUrl: null }]
  }).sort({ createdAt: -1 });

  res.json({ needDecision, awaitingLetter });
});

// POST /dean/decision
// { logId, action: "approve" | "reject", remarks? }
router.post("/decision", async (req, res) => {
  const { logId, action, remarks } = req.body;
  if (!logId || !["approve", "reject"].includes(action))
    return res.status(400).json({ message: "Invalid payload" });

  const log = await LateLog.findById(logId);
  if (!log) return res.status(404).json({ message: "Log not found" });

  if (action === "approve") log.status = "approved";
  if (action === "reject") log.status = "rejected";
  log.remarks = remarks || log.remarks;
  log.approvedBy = req.user._id;

  await log.save();
  res.json({ message: `Log ${action}d`, log });
});

module.exports = router;
