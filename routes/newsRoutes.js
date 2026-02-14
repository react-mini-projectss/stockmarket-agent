const express = require("express");
const router = express.Router();
const News = require("../models/News");
const analyzeNews = require("../services/geminiService");

router.post("/analyze", async (req, res) => {
    const { headline } = req.body;

    const aiData = await analyzeNews(headline);

    const saved = await News.create({
        company: aiData.company,
        headline,
        sentiment: aiData.sentiment,
        impact: aiData.impact,
        reason: aiData.reason,
        isBigNews: aiData.isBigNews
    });

    res.json(saved);
});

router.get("/big", async (req, res) => {
    const news = await News.find({ isBigNews: true })
        .sort({ createdAt: -1 });
    res.json(news);
});

router.get("/:company", async (req, res) => {
    const news = await News.find({ company: req.params.company })
        .sort({ createdAt: -1 });
    res.json(news);
});

module.exports = router;
