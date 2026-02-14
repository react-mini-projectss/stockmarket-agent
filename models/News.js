const mongoose = require("mongoose");

const newsSchema = new mongoose.Schema({
    company: String,
    headline: String,
    sentiment: String,
    impact: String,
    reason: String,
    isBigNews: Boolean
}, { timestamps: true });

module.exports = mongoose.model("News", newsSchema);
