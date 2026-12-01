const express = require("express");
const router = express.Router();

const User = require("../models/User");
const authenticate = require("../middleware/authMiddleware");
const requireAdmin = require("../middleware/adminMiddleware");

router.get("/users", authenticate, requireAdmin, async (req, res, next) => {
    try {
        const users = await User.find()
            .select("name email role createdAt updatedAt")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
