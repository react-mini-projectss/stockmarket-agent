require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/news", require("./routes/newsRoutes"));
app.use("/api/watchlist", require("./routes/watchlistRoutes"));

app.listen(process.env.PORT, () =>
    console.log("Server running on port 5000")
);
