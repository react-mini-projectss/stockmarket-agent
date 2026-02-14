const express = require("express");
const router = express.Router();
const Watchlist = require("../models/Watchlist");

router.post("/", async (req, res) => {
    const item = await Watchlist.create({ company: req.body.company });
    res.json(item);
});

router.get("/", async (req, res) => {
    const list = await Watchlist.find();
    res.json(list);
});

module.exports = router;
