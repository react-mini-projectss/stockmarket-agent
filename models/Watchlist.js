const mongoose = require("mongoose");

const watchlistSchema = new mongoose.Schema({
    company: String
}, { timestamps: true });

module.exports = mongoose.model("Watchlist", watchlistSchema);
