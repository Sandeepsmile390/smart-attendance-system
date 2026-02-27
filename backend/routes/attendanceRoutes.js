const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");
const { Parser } = require("json2csv");

/* ================= MARK ATTENDANCE (FROM PYTHON) ================= */
router.post("/mark", async (req, res) => {
  try {
    const { studentId, name, status } = req.body;

    // 🔒 Validation
    if (!studentId || !name) {
      return res.status(400).json({
        message: "studentId and name are required",
      });
    }

    const today = new Date().toISOString().split("T")[0];

    // 🔁 Prevent duplicate attendance (per student per day)
    const alreadyMarked = await Attendance.findOne({
      studentId,
      date: today,
    });

    if (alreadyMarked) {
      return res.status(200).json({
        message: "Attendance already marked",
      });
    }

    // ✅ Create attendance record
    await Attendance.create({
      studentId,
      name,
      status: status || "Present",
      date: today,
      time: new Date().toLocaleTimeString(),
    });

    res.status(201).json({
      message: "Attendance marked successfully",
    });
  } catch (err) {
    console.error("ATTENDANCE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});

/* ================= DASHBOARD STATS ================= */
router.get("/stats", async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];

    // Unique students present today
    const presentToday = await Attendance.distinct("studentId", {
      date: today,
    });

    const TOTAL_STUDENTS = 50; // 👈 SET YOUR DATASET SIZE HERE

    res.json({
      totalStudents: TOTAL_STUDENTS,
      present: presentToday.length,
      absent: Math.max(TOTAL_STUDENTS - presentToday.length, 0),
      late: 0,
    });
  } catch (err) {
    console.error("STATS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});

/* ================= EXPORT CSV ================= */
router.get("/export", async (req, res) => {
  try {
    const { date } = req.query;

    const filter = date ? { date } : {};
    const records = await Attendance.find(filter).lean();

    if (!records.length) {
      return res.status(404).json({
        message: "No attendance data found",
      });
    }

    const fields = ["studentId", "name", "status", "date", "time"];
    const parser = new Parser({ fields });
    const csv = parser.parse(records);

    res.header("Content-Type", "text/csv");
    res.attachment(`attendance_${date || "all"}.csv`);
    res.send(csv);
  } catch (err) {
    console.error("CSV EXPORT ERROR:", err);
    res.status(500).json({ message: "CSV export failed" });
  }
});

module.exports = router;