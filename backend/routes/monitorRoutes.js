const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const {
    createMonitor,
    getAllMonitors,
    getMonitor,
    updateMonitor,
    deleteMonitor,
    getAnalytics,
    getDashboard,
} = require("../controllers/monitorController");

router.post("/", authMiddleware, createMonitor);

router.get("/", authMiddleware, getAllMonitors);
router.get("/dashboard", authMiddleware, getDashboard);
router.get("/:id", authMiddleware, getMonitor);
router.get("/:id/analytics", authMiddleware, getAnalytics);

router.patch("/:id", authMiddleware, updateMonitor);

router.delete("/:id", authMiddleware, deleteMonitor);

module.exports = router;