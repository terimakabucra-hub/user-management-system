const express = require("express"); // express রিকোয়ার করা না থাকলে এটি লাগবে
const app = express();
const userRoutes = require("./userRoutes"); 

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/users", userRoutes);

// Root route
app.get("/", (req, res) => {
    res.send("User Management System API is running...");
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

module.exports = app;
