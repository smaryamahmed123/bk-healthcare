const express = require("express");
const multer = require("multer");
const path = require("path");
const Prescription = require("../models/Prescription");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../uploads")),
  filename: (req, file, cb) => {
    const uniqueName = `prescription-${Date.now()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

// GET /api/prescriptions - list all (admin only)
router.get("/", authMiddleware, async (req, res) => {
  try {
    const prescriptions = await Prescription.find().sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/prescriptions - upload (public)
router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload a prescription file" });
    }
    const data = {
      ...req.body,
      file: `/uploads/${req.file.filename}`,
    };
    const prescription = await Prescription.create(data);
    res.status(201).json({ message: "Prescription uploaded successfully!", prescription });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/prescriptions/:id/status
router.put("/:id/status", authMiddleware, async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!prescription) return res.status(404).json({ message: "Prescription not found" });
    res.json(prescription);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/prescriptions/:id
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await Prescription.findByIdAndDelete(req.params.id);
    res.json({ message: "Prescription deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
