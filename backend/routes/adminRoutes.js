const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Attendance = require("../models/Attendance");

/* ================= ADMIN OVERVIEW STATS ================= */
router.get("/overview", async (req, res) => {
  try {
    // Total students from dataset/users
    const totalStudents = await User.countDocuments({ role: "student" });

    // Today's date (yyyy-mm-dd)
    const today = new Date().toISOString().split("T")[0];

    // Attendance today
    const presentCount = await Attendance.countDocuments({
      date: today,
      status: "Present",
    });

    const lateCount = await Attendance.countDocuments({
      date: today,
      status: "Late",
    });

    const absentCount = totalStudents - presentCount;

    // Attendance %
    const attendancePercent =
      totalStudents === 0
        ? 0
        : Math.round((presentCount / totalStudents) * 100);

    res.json({
      totalStudents,
      present: presentCount,
      absent: absentCount,
      late: lateCount,
      attendancePercent,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;