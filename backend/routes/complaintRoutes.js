const express = require("express");
const router = express.Router();
const Complaint = require("../models/Complaint");

/* CREATE COMPLAINT */
router.post("/", async (req, res) => {
  try {
    const { name, reason } = req.body;

    const complaint = new Complaint({
      name,
      reason,
      status: "Pending",
    });

    await complaint.save();
    res.status(201).json(complaint);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* GET ALL COMPLAINTS */
router.get("/", async (req, res) => {
  const complaints = await Complaint.find();
  res.json(complaints);
});

/* UPDATE STATUS */
router.put("/:id", async (req, res) => {
  const { status } = req.body;

  const updated = await Complaint.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.json(updated);
});

module.exports = router;