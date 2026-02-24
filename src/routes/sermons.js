const express = require("express");
const router = express.Router(); // ✅ define router
const prisma = require("../db");
const multer = require("multer");

const upload = multer({ dest: "uploads/" });

// Upload route
router.post("/upload", upload.single("audio"), async (req, res) => {
  try {
    const { title, preacher, date, duration, tags, transcript } = req.body;
    const audioUrl = `/uploads/${req.file.filename}`;

    const sermon = await prisma.sermon.create({
      data: {
        title,
        preacher,
        date: new Date(date),
        duration: duration ? parseInt(duration) : null,
        tags,
        transcript,
        audioUrl,
      },
    });

    res.json({ message: "Sermon uploaded successfully", sermon });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Upload failed" });
  }
});

// List route
router.get("/", async (req, res) => {
  try {
    const sermons = await prisma.sermon.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(sermons);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch sermons" });
  }
});

module.exports = router; // ✅ export router
