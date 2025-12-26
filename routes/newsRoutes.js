const adminAuth = require("../middleware/adminAuth");
const express = require("express");
const router = express.Router();
const News = require("../models/News");

// TEST
router.get("/test", (req, res) => {
  res.send("NEWS ROUTE WORKING");
});

// GET all news
router.get("/", async (req, res) => {
  const news = await News.find().sort({ createdAt: -1 });
  res.json(news);
});

// POST news
router.post("/", async (req, res) => {
  const { title, description } = req.body;

  const newNews = new News({ title, description });
  const saved = await newNews.save();

  res.json(saved);
});

// CREATE
router.post("/", adminAuth, async (req, res) => {
  const news = new News(req.body);
  await news.save();
  res.json(news);
});

// UPDATE
router.put("/:id", adminAuth, async (req, res) => {
  const updated = await News.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE
router.delete("/:id", adminAuth, async (req, res) => {
  await News.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});


module.exports = router;
