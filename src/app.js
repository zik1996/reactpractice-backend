const express = require("express");
const cors = require("cors");

const categoryRoutes = require("./routes/categoryRoutes");
const userRoutes = require("./routes/userRoutes");
const videoRoutes = require("./routes/videoRoutes");
const adminRoutes = require("./routes/adminRoutes")

const app = express();

app.use(cors());
app.use(express.json());

// ROUTES
app.use("/categories", categoryRoutes);
app.use("/users", userRoutes);
app.use("/admin", adminRoutes)
app.use("/videos", videoRoutes);

app.get("/", (req, res) => {
    res.send("<h1>Welcome to our Home</h1>");
});

module.exports = app;
