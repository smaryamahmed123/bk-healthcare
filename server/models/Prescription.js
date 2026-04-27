const mongoose = require("mongoose");

const prescriptionSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    file: { type: String, required: true },
    notes: { type: String, default: "" },
    status: { type: String, default: "pending", enum: ["pending", "processing", "completed"] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Prescription", prescriptionSchema);
