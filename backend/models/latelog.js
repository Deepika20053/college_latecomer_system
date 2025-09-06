const mongoose = require("mongoose");

const lateLogSchema = new mongoose.Schema(
  {
    reg_no: { type: String, required: true, index: true },
    name: { type: String, required: true },
    dept: { type: String, required: true },
    year: { type: String, required: true },
    date: { type: Date, default: Date.now },

    // Status options: recorded (default), need_dean (3rd time+), approved, rejected
    status: {
      type: String,
      enum: ["recorded", "need_dean", "approved", "rejected"],
      default: "recorded"
    },

    // Store file URL or path (e.g., /uploads/letter.pdf)
    letterUrl: { type: String },

    // Dean or user who approved
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    remarks: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.models.LateLog || mongoose.model("LateLog", lateLogSchema);
