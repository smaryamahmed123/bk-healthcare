const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    doctor: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    message: { type: String, default: "" },
    status: { type: String, default: "pending", enum: ["pending", "confirmed", "cancelled"] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Appointment", appointmentSchema);
