const express = require("express");
const router = express.Router();

const { register, login, getProfile } = require("./authController");
const verifyToken = require("./authMiddleware");

router.post("/register", register);
router.post("/login", login);

// Protected profile route

console.log("verifyToken:", typeof verifyToken);
console.log("getProfile:", typeof getProfile);

router.get("/profile", verifyToken, getProfile);

module.exports = router;
