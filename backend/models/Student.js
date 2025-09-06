const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    reg_no: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    dept: { type: String, required: true },
    year: { type: String, required: true },
    // When dean approves + letter uploaded, we reset the counting window
    lastResetAt: { type: Date, default: new Date(0) }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
