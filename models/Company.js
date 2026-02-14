const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
    name: String,
    symbol: String
}, { timestamps: true });

module.exports = mongoose.model("Company", companySchema);
