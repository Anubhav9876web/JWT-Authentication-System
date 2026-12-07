
const express = require("express");
const cors = require("cors");
require("dotenv").config();


// Import database connection
const db = require("./db");
console.log("JWT Secret loaded:", !!process.env.JWT_SECRET);

// Import authentication routes
const authRoutes = require("./authRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("JWT Authentication Server is running!");
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Check database connection and start server
const PORT = process.env.PORT || 3000;

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err.message);
        return;
    }

    console.log("MySQL Database connected successfully!");

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
});

