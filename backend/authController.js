
const db = require("./db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
const register = async (req, res) => {

    const { username, email, password } = req.body;

    try {

        // Check whether email already exists
        db.query(
            "SELECT * FROM users WHERE email = ?",
            [email],
            async (err, results) => {

                if (err) {
                    return res.status(500).json({
                        message: "Database error"
                    });
                }

                if (results.length > 0) {
                    return res.status(409).json({
                        message: "Email already registered"
                    });
                }

                // Hash password
                const hashedPassword = await bcrypt.hash(password, 10);

                // Insert user into database
                db.query(
                    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
                    [username, email, hashedPassword],
                    (err, result) => {

                        if (err) {
                            return res.status(500).json({
                                message: "Registration failed"
                            });
                        }

                        res.status(201).json({
                            message: "Registration successful"
                        });

                    }
                );

            }
        );

    }
    catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
};


// LOGIN
const login = (req, res) => {

    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        async (err, results) => {

            if (err) {
                return res.status(500).json({
                    message: "Database error"
                });
            }

            if (results.length === 0) {
                return res.status(401).json({
                    message: "User not found"
                });
            }

            const user = results[0];

            // Compare entered password with hashed password
            const isMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!isMatch) {
                return res.status(401).json({
                    message: "Incorrect password"
                });
            }

            // Generate JWT token
            const token = jwt.sign(
                {
                    id: user.id,
                    email: user.email
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: process.env.JWT_EXPIRES_IN || "1d"
                }
            );

            res.json({
                message: "Login successful",
                token: token
            });

        }
    );

};

// GET PROFILE
const getProfile = (req, res) => {

    const userId = req.user.id;

    db.query(
        "SELECT id, name, email FROM users WHERE id = ?",
        [userId],
        (err, results) => {

            if (err) {
                return res.status(500).json({
                    message: "Database error"
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            const user = results[0];

            res.json({
                user: {
                    id: user.id,
                    username: user.name,
                    email: user.email
                }
            });

        }
    );

};

console.log("getProfile declaration:", typeof getProfile);

module.exports = { register, login, getProfile };

console.log("Exported functions:", Object.keys(module.exports));
